import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ArrowDownToLine } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { Monogram, Underline } from "./sketch";

const links = [
  { id: "about", label: "À propos", n: "01" },
  { id: "experience", label: "Parcours", n: "02" },
  { id: "projects", label: "Projets", n: "03" },
  { id: "contact", label: "Contact", n: "04" },
];

const CV_HREF = "/CV_Emna_Ouerghemmi.pdf";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = "";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const themeLabel = theme === "dark" ? "Passer au thème clair" : "Passer au thème sombre";

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 border-b",
        scrolled || open ? "bg-background/90 backdrop-blur-md border-foreground/15" : "bg-transparent border-transparent",
      )}
    >
      <nav className="container mx-auto px-5 md:px-8 h-16 md:h-[76px] flex items-center justify-between gap-6" aria-label="Navigation principale">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-serif text-[17px] font-semibold tracking-tight">Emna Ouerghemmi</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1.5">Full-Stack · IA</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative inline-block py-2 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="text-pen mr-1.5">{l.n}</span>
                  {l.label}
                  <Underline
                    className={cn(
                      "absolute -bottom-0.5 left-0 w-full h-2 text-pen transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70",
                    )}
                    strokeWidth={2.2}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button type="button" onClick={toggleTheme} className="icon-btn hover-wiggle" aria-label={themeLabel} title={themeLabel}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <a href={CV_HREF} download="CV_Emna_Ouerghemmi.pdf" className="hidden md:inline-flex btn btn-teal btn-sm">
            <ArrowDownToLine />
            Télécharger CV
          </a>
          <button
            type="button"
            className="md:hidden icon-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>

      {open && (
        <div id="mobile-menu" className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-background px-6 pt-8 pb-10 flex flex-col overflow-y-auto">
          <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" aria-hidden="true" />
          <ul className="relative space-y-1">
            {links.map((l) => (
              <li key={l.id} className="border-b border-dashed border-foreground/20">
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-serif text-4xl tracking-tight"
                >
                  <span className="font-mono text-xs text-pen">{l.n}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="relative mt-auto pt-10 space-y-6">
            <p className="font-hand text-2xl text-pen -rotate-1">Ouverte aux postes & aux missions freelance</p>
            <a href={CV_HREF} download="CV_Emna_Ouerghemmi.pdf" className="btn btn-teal w-full">
              <ArrowDownToLine />
              Télécharger le CV
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
