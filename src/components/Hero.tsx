import { ArrowRight, ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Arrow, Circled, Reveal, Sparkle, Tape, Underline } from "./sketch";

const STACK = [
  "Angular",
  "React",
  "TypeScript",
  "FastAPI",
  "Spring Boot",
  "Node.js",
  "Python",
  "LangChain",
  "RAG",
  "Ollama",
  "Claude & Gemini",
  "PostgreSQL · pgvector",
  "Docker",
  "GitHub Actions",
];

const SPEC = [
  { k: "Rôle", v: "Ingénieure Full-Stack & IA" },
  { k: "Formation", v: "ESPRIT · 2023 – 2026" },
  { k: "Base", v: "Tunis, Tunisie" },
];

const SOCIALS = [
  { href: "https://github.com/EmnaOuerghemmi", label: "GitHub" },
  { href: "https://linkedin.com/in/ouerghemmi-emna-10a468217", label: "LinkedIn" },
  { href: "mailto:emna.ouerghemmi@esprit.tn", label: "Email" },
];

const Hero = () => {
  return (
    <section id="top" className="relative pt-24 md:pt-28 overflow-hidden">
      <div
        className="absolute inset-0 dot-grid pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent_92%)]"
        aria-hidden="true"
      />

      <div className="container mx-auto px-5 md:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Texte */}
          <div className="lg:col-span-7 relative z-10">
            <Reveal>
              <p className="inline-flex items-end gap-1 font-hand text-[2rem] md:text-[2.4rem] leading-none text-pen -rotate-2 origin-left">
                Bonjour, moi c'est Emna
                <Arrow className="w-14 h-11 md:w-16 md:h-12 translate-y-6 rotate-[8deg]" delay={0.9} />
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <h1 className="mt-5 font-serif font-medium text-[clamp(3.1rem,8.4vw,6.9rem)] leading-[0.9] tracking-[-0.04em]">
                Ingénieure
                <br />
                full-stack{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <em className="text-pen">&amp; IA.</em>
                  <Circled className="absolute -left-[16%] -top-[14%] w-[130%] h-[128%] text-pen" delay={0.75} />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-9 max-w-[36rem] text-lg md:text-xl leading-relaxed text-muted-foreground text-pretty">
                Je construis des plateformes web <mark className="mark text-foreground">qui pensent</mark> — Angular,
                React, FastAPI, LLMs — et je les mène de la première maquette jusqu'à la mise en production.
              </p>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
                <a href="#projects" className="btn btn-ink group">
                  Voir mes projets
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="/CV_Emna_Ouerghemmi.pdf" download="CV_Emna_Ouerghemmi.pdf" className="btn btn-teal">
                  <ArrowDownToLine />
                  Télécharger le CV
                </a>
                <a href="#contact" className="relative font-hand text-2xl text-foreground hover:text-pen transition-colors px-1">
                  ou me contacter →
                  <Underline className="absolute left-0 -bottom-1 w-full h-2.5 text-pen" delay={1.2} strokeWidth={2.2} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.42}>
              <ul className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
                {SOCIALS.map(({ href, label }) => (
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
            </Reveal>
          </div>

          {/* Polaroïd + fiche technique */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={0.2} className="relative mx-auto w-[78%] max-w-[360px] lg:w-full lg:max-w-[370px] lg:ml-auto lg:mr-6">
              <figure className="polaroid relative rotate-[2.5deg] transition-transform duration-500 hover:rotate-[0.5deg]">
                <Tape className="-top-3.5 left-1/2 -translate-x-1/2 -rotate-[4deg] z-10" />
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d6]">
                  <img
                    src="/profile.png"
                    alt="Portrait d'Emna Ouerghemmi"
                    className="w-full h-full object-cover object-top"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="font-hand text-[1.6rem] text-center pt-2.5 leading-none pb-1">Emna — Tunis, 2026</figcaption>
              </figure>

              {/* Post-it */}
              <div className="sticky-note absolute -right-4 sm:-right-10 lg:-right-12 bottom-24 sm:bottom-auto sm:top-8 w-[140px] sm:w-[150px] px-4 pt-5 pb-4 rotate-[7deg] wobbly-sm">
                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[3deg] !w-16 !h-5" />
                <p className="font-hand text-[1.45rem] leading-[1.05]">
                  Disponible :
                  <br />
                  CDI & freelance ✓
                </p>
              </div>

              <Sparkle className="absolute -left-10 top-4 w-9 h-9 text-pen hidden sm:block" delay={1.1} />
            </Reveal>

            {/* Fiche technique */}
            <Reveal delay={0.38} className="relative mt-10 lg:mt-0 lg:absolute lg:-left-24 lg:-bottom-32 z-10">
              <div className="sheet-ink wobbly-sm w-full max-w-[330px] mx-auto lg:mx-0 -rotate-2 px-5 pt-4 pb-5">
                <div className="flex items-center justify-between border-b-2 border-foreground pb-2 mb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">Fiche technique</span>
                  <span className="font-mono text-[10px] text-muted-foreground">N° 001</span>
                </div>
                <dl className="space-y-2 font-mono text-[12px]">
                  {SPEC.map(({ k, v }) => (
                    <div key={k} className="flex items-baseline gap-2">
                      <dt className="text-muted-foreground shrink-0">{k}</dt>
                      <span className="flex-1 border-b border-dotted border-foreground/40 -translate-y-[3px]" aria-hidden="true" />
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline gap-2">
                    <dt className="text-muted-foreground shrink-0">Statut</dt>
                    <span className="flex-1 border-b border-dotted border-foreground/40 -translate-y-[3px]" aria-hidden="true" />
                    <dd className="flex items-center gap-2 font-medium">
                      <span className="status-dot" aria-hidden="true" />
                      Ouverte aux opportunités
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bandeau de technologies */}
      <div className="relative mt-28 md:mt-36 -mx-6 -rotate-[1.6deg]">
        <p className="sr-only">Technologies : {STACK.join(", ")}</p>
        <div className="marquee bg-foreground text-background py-3.5 overflow-hidden" aria-hidden="true">
          <div className="marquee-track">
            {[...STACK, ...STACK].map((s, i) => (
              <span key={i} className="flex items-center gap-7 pl-7 font-mono text-[13px] uppercase tracking-[0.18em] whitespace-nowrap">
                {s}
                <span className="text-marker text-base">✳</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
