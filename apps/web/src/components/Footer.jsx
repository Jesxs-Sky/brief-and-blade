import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const THEME_STORAGE_KEY = "bb_theme_mode";

function getCurrentThemeMode() {
  if (typeof document === "undefined") return "paper";
  return document.documentElement.classList.contains("theme-night") ||
    document.documentElement.dataset.theme === "night"
    ? "night"
    : "paper";
}

export function Footer({ onOpenLegal }) {
  const year = new Date().getFullYear();
  const [themeMode, setThemeMode] = useState(getCurrentThemeMode);

  useEffect(() => {
    const root = document.documentElement;
    const syncMode = () => setThemeMode(getCurrentThemeMode());

    syncMode();

    const observer = new MutationObserver(syncMode);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    window.addEventListener("storage", syncMode);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", syncMode);
    };
  }, []);

  const isNight = themeMode === "night";

  return (
    <footer className="bg-surface text-ink font-sans pt-16 pb-12 transition-colors duration-200 ease-[var(--ease-editorial)]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-3">
          <a
            href="#top"
            className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blade"
            aria-label="Brief & Blade — Volver arriba"
          >
            <Logo size={28} variant={isNight ? "reversed" : "default"} />
          </a>

          <p className="text-[14px] leading-[1.6] text-secondary max-w-sm font-normal">
            Encargos realistas y reglas de formato, márgenes y sangrado para
            diseñadores gráficos, acompañados de visor móvil y código abierto.
          </p>

          <p className="text-[11px] font-mono text-muted tabular-nums">
            Sangrado base 3 mm · Zona segura 12 mm
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="text-[12px] font-mono font-medium text-ink">
            Secciones
          </p>
          <ul className="space-y-2.5 text-[14px] text-secondary">
            <li>
              <a
                href="#concepto"
                className="hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                El concepto
              </a>
            </li>
            <li>
              <a
                href="#probar"
                className="hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Probar reto
              </a>
            </li>
            <li>
              <a
                href="#como-funciona"
                className="hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Cómo funciona
              </a>
            </li>
            <li>
              <a
                href="#roadmap"
                className="hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Hoja de ruta
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className="text-[12px] font-mono font-medium text-ink">
            Transparencia
          </p>
          <ul className="space-y-2.5 text-[14px] text-secondary">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal?.("privacidad")}
                className="hover:text-blade transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Aviso de Privacidad
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal?.("cookies")}
                className="hover:text-blade transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Cookies y Almacenamiento
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal?.("terminos")}
                className="hover:text-blade transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade rounded-sm"
              >
                Términos y Seguridad
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-[12px] text-muted">
        <span>
          ©{" "}
          <span className="font-mono tabular-nums text-secondary">{year}</span>{" "}
          Brief &amp; Blade. Borradores legales sujetos a actualización conforme
          evolucione el proyecto.
        </span>

        <span className="inline-flex items-center gap-2 font-mono tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-blade" aria-hidden="true" />
          <span>{isNight ? "Taller nocturno" : "Papel"} · v0.1</span>
        </span>
      </div>
    </footer>
  );
}