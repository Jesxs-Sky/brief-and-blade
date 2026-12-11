import { useState } from "react";

const LAYER_MODES = [
  { id: "guides", label: "Guías Blade" },
  { id: "final", label: "Vista final" },
  { id: "trim", label: "Simular corte" },
];

export function Hero() {
  const [layerMode, setLayerMode] = useState("guides");

  const showGuides = layerMode === "guides";
  const showTrimmed = layerMode === "trim";

  return (
    <section
      id="top"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Columna izquierda: titular editorial y acciones */}
        <div className="lg:col-span-6 space-y-6 animate-enter">
          <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
            Brief &amp; Blade · Encargos y preprensa · v0.1
          </p>

          <h1 className="font-display font-normal text-[48px] sm:text-[60px] md:text-[68px] leading-[1.03] tracking-[-0.02em] text-ink">
            Encargos reales,{" "}
            <span className="italic text-blade">márgenes</span> que no perdonan
          </h1>

          <p className="text-[16px] md:text-[17px] leading-[1.6] text-secondary max-w-xl font-normal">
            Brief &amp; Blade combina retos de diseño creíbles con reglas de
            formato, sangrado y corte pensadas para practicar, destrabar
            bloqueos y revisar piezas desde web y móvil.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#probar"
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-blade text-white text-[14px] font-medium hover:brightness-110 active:scale-[0.98] transition-[filter,transform] duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
            >
              Generar encargo de prueba
            </a>

            <a
              href="#concepto"
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-hairline bg-surface hover:bg-raised text-ink text-[14px] font-medium transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
            >
              Explorar Brief + Blade
            </a>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-mono text-muted tabular-nums">
            <span>Sangrado: 3 mm</span>
            <span aria-hidden="true">/</span>
            <span>Zona segura: 12 mm</span>
            <span aria-hidden="true">/</span>
            <span>Formato base: A3 (2:3)</span>
          </div>
        </div>

        {/* Columna derecha: lienzo Blade interactivo */}
        <div className="lg:col-span-6 animate-enter-delay-1">
          <div className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5 transition-colors duration-200 ease-[var(--ease-editorial)]">
            {/* Barra superior de inspector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-hairline">
              <div className="flex items-center gap-2 text-[12px] font-mono text-secondary tabular-nums">
                <span className="inline-block w-2 h-2 rounded-full bg-blade" />
                <span>Lienzo · Tostaduría Sierra Madre</span>
              </div>

              <div
                role="group"
                aria-label="Capas de revisión del lienzo Blade"
                className="inline-flex items-center p-1 rounded-lg bg-raised border border-hairline"
              >
                {LAYER_MODES.map((mode) => {
                  const active = layerMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLayerMode(mode.id)}
                      className={`px-2.5 py-1 rounded-md text-[12px] font-mono tabular-nums transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade ${
                        active
                          ? "bg-ink text-paper font-medium"
                          : "text-secondary hover:text-ink"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Marco del pliego / cartel interactivo */}
            <div className="relative mx-auto max-w-[360px] aspect-[2/3] rounded-xl overflow-hidden border border-hairline bg-raised select-none">
              {/* Fondo del cartel (se extiende hasta el sangrado) */}
              <div
                className={`absolute inset-0 bg-ink text-paper transition-all duration-300 ease-[var(--ease-editorial)] ${
                  showTrimmed ? "inset-5 rounded-lg" : "inset-0"
                }`}
              >
                {/* Franja decorativa cálida que cruza el borde de corte */}
                <div
                  className={`h-24 bg-blade/90 transition-opacity duration-200 ease-[var(--ease-editorial)] ${
                    showTrimmed ? "opacity-85" : "opacity-100"
                  }`}
                />

                {/* Capa de zona segura interior (12 mm) */}
                <div
                  className={`m-5 sm:m-6 h-[calc(100%-7.5rem)] flex flex-col justify-between rounded-md transition-[border-color,padding] duration-200 ease-[var(--ease-editorial)] ${
                    showGuides
                      ? "border border-dashed border-paper/45 p-3.5"
                      : "border border-transparent p-2"
                  }`}
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono tracking-wider text-paper/75 tabular-nums">
                      Lote 04 · Altura 1,450 m
                    </p>
                    <h2 className="font-display font-normal text-[30px] sm:text-[34px] leading-[1.05] text-paper">
                      Cosecha de otoño y tueste medio
                    </h2>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[12px] leading-relaxed text-paper/80">
                      Notas de cacao tostado, panela y ciruela madura.
                      Edición limitada de taller.
                    </p>
                    <div className="pt-2 border-t border-paper/15 flex items-center justify-between text-[11px] font-mono text-paper/75 tabular-nums">
                      <span>250 g · Grano entero</span>
                      <span>A3 · 300 dpi</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guías de sangrado (3 mm) y marcas de corte en esquinas */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ease-[var(--ease-editorial)] ${
                  showGuides ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* Línea de corte perimetral */}
                <div className="absolute inset-4 border border-dashed border-blade" />

                {/* Esquinas de registro / corte */}
                <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-blade" />
                <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-blade" />
                <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-blade" />
                <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-blade" />

                {/* Cota superior de sangrado */}
                <span className="absolute top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-surface/95 text-[10px] font-mono text-blade tabular-nums">
                  sangrado 3 mm
                </span>
              </div>
            </div>

            {/* Pie técnico inferior con cotas en JetBrains Mono */}
            <div className="mt-4 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted tabular-nums">
              <span>
                Estado:{" "}
                <strong className="font-medium text-ink">
                  {layerMode === "guides"
                    ? "Guías activas (sangrado + zona segura)"
                    : layerMode === "final"
                      ? "Composición sin guías"
                      : "Recorte simulado al borde final"}
                </strong>
              </span>
              <span>Margen seguro: 12 mm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}