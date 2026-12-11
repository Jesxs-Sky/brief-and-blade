import { useEffect } from "react";

const LEGAL_DOCS = {
  privacidad: {
    code: "01 · PRIVACIDAD",
    updatedAt: "Dic 2026",
    title: "Aviso de Privacidad (Borrador Base)",
    paragraphs: [
      "En esta versión promocional de Brief & Blade no se exige registro ni se recaban datos personales sensibles para navegar por la landing o probar encargos de muestra.",
      "Si en etapas posteriores se habilitan formularios de contacto, listas de espera o almacenamiento en base de datos, únicamente se tratarán los datos que decidas enviar voluntariamente para responder mensajes o compartir avances del proyecto.",
      "No envíes información confidencial de clientes reales ni datos sensibles en pruebas o formularios. No se venden datos personales a terceros.",
    ],
  },
  cookies: {
    code: "02 · ALMACENAMIENTO",
    updatedAt: "Dic 2026",
    title: "Política de Cookies y Almacenamiento Local",
    paragraphs: [
      "Brief & Blade puede utilizar el almacenamiento local del navegador (localStorage) únicamente para recordar preferencias de interfaz —como el modo Papel o Taller nocturno— sin fines de rastreo publicitario.",
      "Si más adelante se incorporan herramientas de medición o cookies no esenciales, se especificará claramente qué información se registra, con qué fin y cómo gestionarla.",
    ],
  },
  terminos: {
    code: "03 · USO Y SEGURIDAD",
    updatedAt: "Dic 2026",
    title: "Términos de Uso y Seguridad",
    paragraphs: [
      "Los encargos (briefs) son escenarios ficticios creados para practicar, experimentar o destrabar bloqueos creativos. Las reglas de márgenes, sangrado, zonas seguras o cortes son referencias visuales de apoyo y no sustituyen la revisión técnica final de imprenta o producción.",
      "El sitio se sirve sobre HTTPS y no solicita contraseñas ni datos financieros. Se prohíbe el uso abusivo, los intentos de alterar el servicio o el envío de contenido ilícito o que infrinja derechos de terceros.",
    ],
  },
};

export function LegalModal({ docKey, onClose }) {
  const doc = docKey ? LEGAL_DOCS[docKey] : null;

  useEffect(() => {
    if (!doc) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-enter"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-hairline bg-surface text-ink p-6 sm:p-7 shadow-xl transition-colors duration-200 ease-[var(--ease-editorial)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-hairline">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-mono text-blade tabular-nums">
              <span>{doc.code}</span>
              <span className="text-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-muted">{doc.updatedAt}</span>
            </div>
            <h2
              id="legal-modal-title"
              className="text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink"
            >
              {doc.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-8 px-3 rounded-lg border border-hairline bg-paper hover:bg-raised text-[12px] font-mono font-normal text-ink transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
          >
            Cerrar
          </button>
        </div>

        <div className="space-y-3.5 text-[14px] leading-[1.65] text-secondary font-normal">
          {doc.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-muted tabular-nums">
          <span>Brief &amp; Blade · Transparencia</span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
}