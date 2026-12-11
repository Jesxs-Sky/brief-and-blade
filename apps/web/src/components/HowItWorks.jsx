const STEPS = [
  {
    step: "01",
    phase: "Brief",
    title: "Recibe un encargo con contexto real",
    description:
      "Elige o genera un reto con rubro, formato y restricciones claras para salir de la hoja en blanco sin perder libertad creativa.",
    metricLabel: "Definición",
    metricValue: "Formato, tono y límite de pieza",
    accented: false,
  },
  {
    step: "02",
    phase: "Blade",
    title: "Compón respetando márgenes y sangrado",
    description:
      "Mantén los textos dentro de la zona segura y extiende fondos o pliegos hasta el sangrado para evitar cortes accidentales.",
    metricLabel: "Cotas base",
    metricValue: "3 mm sangrado · 12 mm seguridad",
    accented: true,
  },
  {
    step: "03",
    phase: "Revisión",
    title: "Comprueba el filo antes de exportar",
    description:
      "Revisa la jerarquía, el contraste y el encuadre final entre modo claro Papel y Taller nocturno con un flujo rápido y claro.",
    metricLabel: "Salida",
    metricValue: "Listo para prueba y entrega",
    accented: false,
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3 animate-enter">
          <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
            Cómo funciona · Flujo en tres pasos
          </p>
          <h2 className="font-display font-normal text-[38px] sm:text-[46px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-ink">
            Del encargo inicial al{" "}
            <span className="italic text-blade">corte</span> limpio sin rodeos
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.6] text-secondary font-normal">
            Un recorrido directo pensado para practicar decisiones de diseño y
            preprensa sin menús pesados ni pasos innecesarios.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter-delay-1">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-editorial)] hover:-translate-y-0.5 ${
                item.accented
                  ? "bg-surface border-blade/35"
                  : "bg-surface border-hairline"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-[12px] font-mono font-medium tabular-nums ${
                      item.accented ? "text-blade" : "text-secondary"
                    }`}
                  >
                    Paso {item.step}
                  </span>

                  <span className="px-2.5 py-1 rounded-md bg-raised border border-hairline text-[11px] font-mono text-secondary tabular-nums">
                    {item.phase}
                  </span>
                </div>

                <h3 className="font-display font-normal text-[28px] sm:text-[32px] leading-[1.1] text-ink">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-[1.6] text-secondary font-normal">
                  {item.description}
                </p>
              </div>

              <dl className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                <dt className="text-[11px] font-mono text-muted tabular-nums">
                  {item.metricLabel}
                </dt>
                <dd className="text-[12px] font-mono font-medium text-ink tabular-nums text-right">
                  {item.metricValue}
                </dd>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}