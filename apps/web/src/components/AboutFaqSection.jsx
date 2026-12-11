import { useState } from "react";

const PILLARS = [
  {
    code: "01 · PROYECTO",
    title: "Nacido entre diseño gráfico y código",
    description:
      "Brief & Blade surge para unir encargos realistas con reglas de margen, sangrado y corte en una herramienta ligera, directa y sin rodeos.",
  },
  {
    code: "02 · QUÉ HACEMOS",
    title: "Entrenar el ojo antes del corte",
    description:
      "Proponemos retos con contexto y restricciones claras para practicar jerarquía, espacio y bordes antes de exportar, imprimir o recortar.",
  },
  {
    code: "03 · ALCANCE",
    title: "Web promocional, app en Flutter y repo abierto",
    description:
      "Avanza por etapas: primero la landing y el catálogo base, luego la app móvil para revisar guías y, más adelante, mejoras cuando sumen valor.",
  },
];

const FAQS = [
  {
    id: "cuenta-backend",
    question: "¿Necesito cuenta o conexión a base de datos en esta etapa?",
    answer:
      "No. La landing funciona en el navegador sin registro ni backend: puedes alternar encargos, filtrar categorías, marcar el checklist y copiar el brief al instante.",
  },
  {
    id: "cotas-imprenta",
    question: "¿Las cotas de 3 mm y 12 mm aplican a cualquier pieza?",
    answer:
      "Son valores de referencia pensados para practicar criterios de sangrado y zona segura. Cada taller, imprenta o formato digital puede requerir medidas distintas según el acabado.",
  },
  {
    id: "relacion-flutter",
    question: "¿Cómo se conecta la web con la aplicación móvil en Flutter?",
    answer:
      "Comparten la misma lógica de encargos y reglas Blade (sangrado, márgenes y revisión) para que el lenguaje visual y técnico sea coherente entre la web y el teléfono.",
  },
  {
    id: "almacenamiento-privacidad",
    question: "¿Qué se guarda en el navegador y qué pasa con los datos?",
    answer:
      "Solo se guarda tu preferencia de tema (Papel o Taller nocturno) en localStorage, sin rastreo publicitario. Los detalles completos están disponibles en los modales legales del pie de página.",
  },
];

export function AboutFaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="proyecto-faq"
      className="py-16 md:py-24 px-6 bg-paper text-ink font-sans border-b border-hairline transition-colors duration-200 ease-[var(--ease-editorial)]"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Bloque 1: Sobre el proyecto y qué hacemos */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-3 animate-enter">
            <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
              Sobre el proyecto · Qué hacemos y por qué existe
            </p>
            <h2 className="font-display font-normal text-[38px] sm:text-[46px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-ink">
              Un taller práctico para cuidar el{" "}
              <span className="italic text-blade">oficio</span> y el borde
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.6] text-secondary font-normal">
              Pensado para diseñadores gráficos, estudiantes y creadores que
              quieren destrabar encargos con criterio y revisar márgenes antes de
              dar una pieza por cerrada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter-delay-1">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="rounded-2xl border border-hairline bg-surface p-6 flex flex-col justify-between gap-4 transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-editorial)] hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <span className="text-[12px] font-mono text-blade tabular-nums">
                    {pillar.code}
                  </span>
                  <h3 className="font-display font-normal text-[26px] sm:text-[30px] leading-[1.12] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-secondary font-normal">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bloque 2: Preguntas frecuentes cortas (FAQ) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-hairline items-start">
          <div className="lg:col-span-5 space-y-3 animate-enter">
            <p className="text-[12px] font-mono font-normal tracking-wide text-secondary tabular-nums">
              FAQ · Dudas frecuentes
            </p>
            <h2 className="font-display font-normal text-[34px] sm:text-[40px] leading-[1.08] tracking-[-0.02em] text-ink">
              Respuestas cortas antes de{" "}
              <span className="italic text-blade">empezar</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-secondary font-normal">
              Lo esencial sobre el funcionamiento actual de la web, las reglas
              de referencia y el avance del proyecto.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3 animate-enter-delay-1">
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors duration-150 ease-[var(--ease-editorial)] ${
                    isOpen
                      ? "bg-surface border-blade/35"
                      : "bg-surface border-hairline hover:bg-raised/50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-2xl"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-muted tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] font-medium text-ink leading-snug">
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`text-[14px] font-mono tabular-nums shrink-0 transition-transform duration-150 ${
                        isOpen ? "text-blade" : "text-secondary"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 pb-5 pl-11 pr-6 text-[14px] leading-[1.65] text-secondary font-normal animate-enter"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}