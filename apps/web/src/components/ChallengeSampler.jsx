import { useEffect, useMemo, useRef, useState } from "react";
import { SAMPLE_BRIEFS } from "../data/sampleBriefs";

const REFERENCE_UNITS = [
  { id: "mm", label: "mm" },
  { id: "px", label: "px · 300 dpi" },
  { id: "pct", label: "% pliego" },
];

function parseMmValue(rawValue, fallback) {
  if (typeof rawValue === "number" && Number.isFinite(rawValue)) {
    return rawValue;
  }
  if (typeof rawValue === "string") {
    const match = rawValue.match(/(\d+(?:\.\d+)?)/);
    if (match) return Number.parseFloat(match[1]);
  }
  return fallback;
}

function formatMeasurement(rawValue, unit, fallbackMm, referenceSideMm = 297) {
  const mm = parseMmValue(rawValue, fallbackMm);

  if (unit === "px") {
    // 1 pulgada = 25.4 mm -> px = mm * (300 / 25.4)
    const px = Math.round((mm * 300) / 25.4);
    return `${px} px`;
  }

  if (unit === "pct") {
    const pct = ((mm / referenceSideMm) * 100).toFixed(1);
    return `${pct}%`;
  }

  return `${mm} mm`;
}

function formatBriefForClipboard(item, unit) {
  const bleedFormatted = formatMeasurement(item.bleed, unit, 3, 297);
  const safeFormatted = formatMeasurement(item.safeMargin, unit, 12, 297);
  const constraintsText = item.constraints.map((c) => `- ${c}`).join("\n");
  const checklistText = item.checklist.map((chk) => `- [ ] ${chk}`).join("\n");

  return [
    `${item.code} · ${item.title}`,
    `Rubro: ${item.sector} | Categoría: ${item.category} | Formato: ${item.format}`,
    `Referencia (${unit}): Sangrado ${bleedFormatted} | Zona segura ${safeFormatted}`,
    "",
    `Encargo: ${item.brief}`,
    `Regla Blade: ${item.bladeRule}`,
    "",
    "Restricciones:",
    constraintsText,
    "",
    "Checklist Blade:",
    checklistText,
  ].join("\n");
}

async function copyTextSafe(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  if (typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }

  return false;
}

export function ChallengeSampler() {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(SAMPLE_BRIEFS.map((item) => item.category)),
    );
    return ["Todos", ...unique];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [filteredIndex, setFilteredIndex] = useState(0);
  const [unit, setUnit] = useState("mm");
  const [checkedIds, setCheckedIds] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const copyTimeoutRef = useRef(null);

  const visibleBriefs = useMemo(() => {
    if (selectedCategory === "Todos") return SAMPLE_BRIEFS;
    return SAMPLE_BRIEFS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const safeIndex =
    visibleBriefs.length > 0 ? filteredIndex % visibleBriefs.length : 0;
  const current = visibleBriefs[safeIndex] || SAMPLE_BRIEFS[0];

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const completedCount = useMemo(() => {
    return current.checklist.filter(
      (_, i) => Boolean(checkedIds[`${current.id}-${i}`]),
    ).length;
  }, [current, checkedIds]);

  const bleedLabel = useMemo(
    () => formatMeasurement(current.bleed, unit, 3, 297),
    [current.bleed, unit],
  );

  const safeMarginLabel = useMemo(
    () => formatMeasurement(current.safeMargin, unit, 12, 297),
    [current.safeMargin, unit],
  );

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setFilteredIndex(0);
    setCopiedId(null);
  };

  const handleNext = () => {
    if (visibleBriefs.length <= 1) return;
    setFilteredIndex((prev) => (prev + 1) % visibleBriefs.length);
    setCopiedId(null);
  };

  const handleRandom = () => {
    if (visibleBriefs.length <= 1) return;
    const candidates = visibleBriefs
      .map((_, idx) => idx)
      .filter((idx) => idx !== safeIndex);
    const chosen =
      candidates[Math.floor(Math.random() * candidates.length)] ?? safeIndex;
    setFilteredIndex(chosen);
    setCopiedId(null);
  };

  const handleToggleRule = (ruleIdx) => {
    const key = `${current.id}-${ruleIdx}`;
    setCheckedIds((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopyBrief = async () => {
    try {
      const ok = await copyTextSafe(formatBriefForClipboard(current, unit));
      if (!ok) return;
      setCopiedId(current.id);
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      // Ignorar si el navegador bloquea el acceso al portapapeles
    }
  };

  const isCopied = copiedId === current.id;

  return (
    <section
      id="probar"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-enter">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
              Probar reto · Muestra interactiva de Brief + Blade
            </p>
            <h2 className="font-display font-normal text-[38px] sm:text-[46px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-ink">
              Alterna encargos y verifica el{" "}
              <span className="italic text-blade">margen</span> antes de cerrar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={handleRandom}
              disabled={visibleBriefs.length <= 1}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-hairline bg-surface hover:bg-raised text-ink text-[13px] font-medium disabled:opacity-45 disabled:pointer-events-none transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blade shrink-0"
                aria-hidden="true"
              >
                <path d="M10.5 2.5H13.5V5.5" />
                <path d="M13.5 2.5L9.5 6.5" />
                <path d="M2.5 5.5H5.2L9.5 13.5H13.5" />
                <path d="M10.5 13.5H13.5V10.5" />
                <path d="M2.5 12.5H5.2L6.8 9.6" />
              </svg>
              <span>Aleatorio</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={visibleBriefs.length <= 1}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-ink text-paper text-[13px] font-medium hover:bg-blade hover:text-white active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
            >
              <span>Siguiente encargo</span>
              <span className="font-mono text-[11px] opacity-80 tabular-nums">
                {safeIndex + 1} / {visibleBriefs.length}
              </span>
            </button>
          </div>
        </div>

        {/* Barra de filtros por categoría + selector de unidad de referencia */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-enter">
          <div
            role="group"
            aria-label="Filtrar encargos por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(category)}
                  className={`h-8 px-3 rounded-lg text-[12px] font-mono tabular-nums border transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade ${
                    active
                      ? "bg-blade-soft border-blade/45 text-blade font-medium"
                      : "bg-surface border-hairline text-secondary hover:text-ink hover:bg-raised"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-[11px] font-mono text-muted tabular-nums">
              Ref:
            </span>
            <div
              role="group"
              aria-label="Unidad de referencia de márgenes"
              className="inline-flex items-center p-1 rounded-lg bg-raised border border-hairline"
            >
              {REFERENCE_UNITS.map((refUnit) => {
                const active = unit === refUnit.id;
                return (
                  <button
                    key={refUnit.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setUnit(refUnit.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono tabular-nums transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade ${
                      active
                        ? "bg-ink text-paper font-medium"
                        : "text-secondary hover:text-ink"
                    }`}
                  >
                    {refUnit.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          key={`${selectedCategory}-${current.id}`}
          className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-enter transition-colors duration-200 ease-[var(--ease-editorial)]"
        >
          {/* Columna izquierda: encargo (Brief) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-mono tabular-nums">
                <span className="px-2.5 py-1 rounded-md bg-blade-soft text-blade font-medium">
                  {current.code}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-raised border border-hairline text-secondary">
                  {current.category}
                </span>
                <span className="text-muted">{current.format}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyBrief}
                aria-live="polite"
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-[12px] font-mono tabular-nums transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade ${
                  isCopied
                    ? "bg-blade-soft border-blade/50 text-blade font-medium"
                    : "bg-paper border-hairline text-ink hover:bg-raised"
                }`}
              >
                {isCopied ? (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                    </svg>
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="5" width="8" height="8" rx="1.5" />
                      <path d="M3 10.5V3.5C3 2.67 3.67 2 4.5 2H10.5" />
                    </svg>
                    <span>Copiar brief</span>
                  </>
                )}
              </button>
            </div>

            <h3 className="font-display font-normal text-[32px] sm:text-[38px] leading-[1.08] text-ink">
              {current.title}
            </h3>

            <p className="text-[15px] md:text-[16px] leading-[1.6] text-secondary font-normal">
              {current.brief}
            </p>

            <div className="rounded-xl border border-blade/25 bg-blade-soft/60 px-4 py-3 text-[13px] text-ink">
              <span className="font-mono text-[11px] font-medium text-blade mr-2">
                Regla Blade:
              </span>
              <span>{current.bladeRule}</span>
            </div>

            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-mono text-muted tabular-nums">
                Restricciones del encargo
              </p>
              <ul className="space-y-1.5 text-[13px] text-secondary">
                {current.constraints.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blade/80 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-mono text-muted tabular-nums">
              <span>
                Sangrado:{" "}
                <strong className="font-medium text-ink">{bleedLabel}</strong>
              </span>
              <span>
                Zona segura:{" "}
                <strong className="font-medium text-ink">
                  {safeMarginLabel}
                </strong>
              </span>
            </div>
          </div>

          {/* Columna derecha: revisión Blade */}
          <div className="lg:col-span-5 rounded-xl border border-hairline bg-raised/75 p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline">
                <span className="text-[12px] font-mono font-medium text-ink tabular-nums">
                  Checklist Blade
                </span>
                <span className="text-[12px] font-mono text-blade tabular-nums">
                  {completedCount} / {current.checklist.length} listos
                </span>
              </div>

              <ul className="space-y-2.5">
                {current.checklist.map((rule, idx) => {
                  const isChecked = Boolean(checkedIds[`${current.id}-${idx}`]);
                  return (
                    <li key={rule}>
                      <button
                        type="button"
                        aria-pressed={isChecked}
                        onClick={() => handleToggleRule(idx)}
                        className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg border border-hairline bg-surface hover:border-blade/40 transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                            isChecked
                              ? "bg-blade border-blade text-white"
                              : "border-hairline bg-paper text-transparent"
                          }`}
                        >
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2.5 6.5L5 9L9.5 3.5" />
                          </svg>
                        </span>
                        <span
                          className={`text-[13px] leading-[1.45] transition-colors duration-150 ${
                            isChecked ? "line-through text-muted" : "text-ink"
                          }`}
                        >
                          {rule}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-3 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-muted tabular-nums">
              <span>Revisión de borde activa</span>
              <span>
                {bleedLabel} / {safeMarginLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}