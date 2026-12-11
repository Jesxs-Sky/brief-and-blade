const githubUrl = import.meta.env.VITE_GITHUB_URL || "";

const PHASES = [
  {
    code: "01",
    status: "En curso",
    active: true,
    title: "Landing promocional",
    description:
      "Presentación del concepto, probador de encargos de muestra, selector de tema claro/oscuro y apartados de privacidad, cookies y seguridad.",
    milestoneLabel: "Entrega base",
    milestoneValue: "Web en React + esquema JSON",
  },
  {
    code: "02",
    status: "Siguiente",
    active: false,
    title: "App móvil en Flutter",
    description:
      "Generador de encargos y visor con guías de márgenes, sangrado y zonas de corte sobre imágenes para revisar piezas desde el teléfono.",
    milestoneLabel: "Foco móvil",
    milestoneValue: "Guías 3 mm / 12 mm + exportación",
  },
  {
    code: "03",
    status: "Más adelante",
    active: false,
    title: "Catálogo y mejoras",
    description:
      "Más retos y reglas de formato, nuevos paquetes temáticos, guardado y persistencia cuando aporte valor real al flujo de diseño.",
    milestoneLabel: "Evolución",
    milestoneValue: "Paquetes, favoritos y comunidad",
  },
];

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-enter">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
              04 · Hoja de ruta · Construcción incremental
            </p>
            <h2 className="font-display font-normal text-[38px] sm:text-[46px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-ink">
              Construido{" "}
              <span className="italic text-blade">paso a paso</span> con
              código abierto
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.6] text-secondary font-normal">
              Brief &amp; Blade avanza en etapas pequeñas: primero la landing
              promocional, luego la aplicación móvil en Flutter y su
              repositorio abierto.
            </p>
          </div>

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center justify-center h-10 px-4 rounded-lg border border-hairline bg-surface hover:bg-raised text-ink text-[13px] font-medium transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
            >
              Ver repositorio en GitHub
            </a>
          )}
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter-delay-1">
          {PHASES.map((phase) => (
            <li
              key={phase.code}
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-editorial)] hover:-translate-y-0.5 ${
                phase.active
                  ? "bg-surface border-blade/35"
                  : "bg-surface border-hairline"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12px] font-mono tabular-nums px-2.5 py-1 rounded-md ${
                      phase.active
                        ? "bg-blade-soft text-blade font-medium"
                        : "bg-raised border border-hairline text-secondary"
                    }`}
                  >
                    {phase.active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-blade"
                        aria-hidden="true"
                      />
                    )}
                    <span>{phase.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{phase.status}</span>
                  </span>
                </div>

                <h3 className="font-display font-normal text-[28px] sm:text-[32px] leading-[1.1] text-ink">
                  {phase.title}
                </h3>

                <p className="text-[15px] leading-[1.6] text-secondary font-normal">
                  {phase.description}
                </p>
              </div>

              <dl className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                <dt className="text-[11px] font-mono text-muted tabular-nums">
                  {phase.milestoneLabel}
                </dt>
                <dd className="text-[12px] font-mono font-medium text-ink tabular-nums text-right">
                  {phase.milestoneValue}
                </dd>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}