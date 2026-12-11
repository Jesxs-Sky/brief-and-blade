const CONCEPTS = [
  {
    code: "01 · BRIEF",
    badgeLabel: "El encargo",
    title: "Contexto, límites y fricción realista",
    description:
      "Olvídate de prompts vacíos. Cada reto plantea un rubro, un formato y restricciones concretas de cliente o producción para entrenar tu criterio visual y editorial.",
    highlights: [
      { label: "Restricción", value: "Formato y presupuesto simulados" },
      { label: "Enfoque", value: "Jerarquía, síntesis y decisión" },
    ],
    accented: false,
  },
  {
    code: "02 · BLADE",
    badgeLabel: "El límite y el corte",
    title: "Sangrado, zona segura y filo de guillotina",
    description:
      "Las reglas de margen, sangrado y recorte te ayudan a detectar qué información puede quedar apretada, desplazada o cortada antes de dar una pieza por terminada.",
    highlights: [
      { label: "Sangrado", value: "3 mm perimetrales de extensión" },
      { label: "Zona segura", value: "12 mm internos libres de texto" },
    ],
    accented: true,
  },
];

export function ConceptSection() {
  return (
    <section
      id="concepto"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3 animate-enter">
          <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
            El concepto · Dos piezas que trabajan juntas
          </p>
          <h2 className="font-display font-normal text-[38px] sm:text-[46px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-ink">
            Un encargo con intención y un{" "}
            <span className="italic text-blade">filo</span> que verifica el borde
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.6] text-secondary font-normal">
            Brief define qué resolver y por qué; Blade recuerda dónde ocurre el
            corte físico o el recorte de encuadre para evitar entregas a ciegas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-enter-delay-1">
          {CONCEPTS.map((item) => (
            <article
              key={item.code}
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-editorial)] hover:-translate-y-0.5 ${
                item.accented
                  ? "bg-surface border-blade/35"
                  : "bg-surface border-hairline"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 text-[12px] font-mono font-normal tabular-nums ${
                      item.accented ? "text-blade" : "text-secondary"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.accented ? "bg-blade" : "bg-ink/60"
                      }`}
                      aria-hidden="true"
                    />
                    {item.code}
                  </span>

                  <span className="px-2.5 py-1 rounded-md bg-raised border border-hairline text-[12px] font-mono text-secondary tabular-nums">
                    {item.badgeLabel}
                  </span>
                </div>

                <h3 className="font-display font-normal text-[30px] sm:text-[34px] leading-[1.1] text-ink">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-[1.6] text-secondary font-normal">
                  {item.description}
                </p>
              </div>

              <dl className="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.highlights.map((detail) => (
                  <div key={detail.label} className="space-y-1">
                    <dt className="text-[11px] font-mono text-muted tabular-nums">
                      {detail.label}
                    </dt>
                    <dd className="text-[13px] font-medium text-ink tabular-nums">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}