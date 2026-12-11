import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const THEME_STORAGE_KEY = "bb_theme_mode";

const navItems = [
  { href: "#concepto", label: "El concepto" },
  { href: "#probar", label: "Probar reto" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#roadmap", label: "Hoja de ruta" },
  { href: "#proyecto-faq", label: "Proyecto y FAQ" },
];

function getInitialTheme() {
  if (typeof window === "undefined") return "paper";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "paper" || saved === "night") return saved;
  } catch {
    // Ignorar si localStorage no está disponible
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "night"
    : "paper";
}

export function Navbar() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  const isNight = theme === "night";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-night", isNight);
    root.dataset.theme = isNight ? "night" : "paper";

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isNight ? "#141210" : "#1F1B16");
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }, [theme, isNight]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "night" ? "paper" : "night"));
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur-md border-b border-hairline font-sans transition-colors duration-200 ease-[var(--ease-editorial)]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blade"
          aria-label="Brief & Blade — Inicio"
        >
          <Logo size={30} variant={isNight ? "reversed" : "default"} />
        </a>

        <nav
          className="hidden md:flex items-center gap-6 text-[14px] font-normal text-secondary"
          aria-label="Navegación principal"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 rounded-sm hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blade whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={isNight}
            aria-label={
              isNight
                ? "Cambiar a tema claro Papel"
                : "Cambiar a tema oscuro Taller nocturno"
            }
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-hairline bg-surface hover:bg-raised text-ink text-[12px] font-mono font-normal tabular-nums transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
          >
            {isNight ? (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blade shrink-0"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blade shrink-0"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span>{isNight ? "Taller nocturno" : "Papel"}</span>
          </button>

          <a
            href="#probar"
            className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-ink text-paper text-[14px] font-medium hover:bg-blade hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150 ease-[var(--ease-editorial)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade whitespace-nowrap"
          >
            Probar reto
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-hairline bg-surface text-ink hover:bg-raised transition-colors duration-150 ease-[var(--ease-editorial)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blade"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden border-t border-hairline bg-surface px-6 py-4 flex flex-col gap-2"
          aria-label="Navegación móvil"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-[15px] font-normal text-secondary hover:text-ink transition-colors duration-150 ease-[var(--ease-editorial)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}