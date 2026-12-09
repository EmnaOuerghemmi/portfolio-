import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Underline } from "./sketch";

const links = [
  { href: "https://github.com/EmnaOuerghemmi", label: "GitHub" },
  { href: "https://linkedin.com/in/ouerghemmi-emna-10a468217", label: "LinkedIn" },
  { href: "mailto:emna.ouerghemmi@esprit.tn", label: "Email" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-foreground">
      <div className="container mx-auto px-5 md:px-8 py-16 md:py-20 grid md:grid-cols-12 gap-12 items-end">
        <div className="md:col-span-7">
          <p className="font-serif font-medium text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] tracking-[-0.03em]">
            Merci pour
            <br />
            votre <em className="text-pen">visite.</em>
          </p>
          <p className="relative inline-block mt-6 font-hand text-[3.2rem] leading-none text-pen -rotate-3">
            Emna O.
            <Underline className="absolute -bottom-2 left-0 w-full h-3" strokeWidth={2} delay={0.4} />
          </p>
        </div>

        <div className="md:col-span-5 md:text-right">
          <ul className="flex flex-wrap md:justify-end gap-x-6 gap-y-3">
            {links.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="link-mono"
                >
                  {label}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="btn btn-paper btn-sm mt-8">
            <ArrowUp />
            Retour en haut
          </a>
        </div>
      </div>

      <div className="border-t border-dashed border-foreground/25">
        <div className="container mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row gap-2 md:items-center md:justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>© {year} Emna Ouerghemmi</span>
          <span>Conçu & codé à la main — Tunis</span>
          <span>React · TypeScript · Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
