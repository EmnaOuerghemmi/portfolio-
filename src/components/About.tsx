import { Brain, Server, Database, Wrench, GraduationCap, Award, type LucideIcon } from "lucide-react";
import { Check, Circled, Reveal, SectionHeader, Tape } from "./sketch";
import { cn } from "@/lib/utils";

const skills: { icon: LucideIcon; title: string; items: string[]; tilt: string }[] = [
  {
    icon: Brain,
    title: "IA & LLMs",
    items: ["Python Avancé", "LangChain / LlamaIndex", "RAG Architecture", "Claude / Gemini / Ollama", "NLP & Embeddings"],
    tilt: "-rotate-[1.4deg]",
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Spring Boot", "Django / Flask / FastAPI", "Node.js / Express", "Microservices", "API REST"],
    tilt: "rotate-[1deg]",
  },
  {
    icon: Database,
    title: "Data & DB",
    items: ["PostgreSQL / pgvector", "MySQL / MongoDB", "Redis", "FAISS / ChromaDB", "Pandas / Scikit-learn"],
    tilt: "-rotate-[0.6deg]",
  },
  {
    icon: Wrench,
    title: "Frontend & DevOps",
    items: ["React", "Angular", "Docker", "CI/CD GitHub Actions", "AWS"],
    tilt: "rotate-[1.6deg]",
  },
];

const stats = [
  { value: "7+", label: "Projets IA", sub: "multi-agents" },
  { value: "23+", label: "Agents IA", sub: "orchestrés" },
  { value: "4", label: "Stages", sub: "en entreprise" },
  { value: "3", label: "Projets pro", sub: "PFE & freelance" },
];

const credentials = [
  {
    icon: GraduationCap,
    title: "ESPRIT — Diplôme d'Ingénieur en Informatique",
    sub: "Développement Web • 2023 – 2026 • Tunis",
  },
  {
    icon: Award,
    title: "AWS Cloud Foundations",
    sub: "Certification • Novembre 2025",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container mx-auto px-5 md:px-8">
        <SectionHeader
          index="01"
          kicker="À propos"
          title={
            <>
              Du code solide,
              <br />
              <em className="text-pen">de l'IA utile.</em>
            </>
          }
          note="passionnée par l'IA collaborative et les systèmes intelligents"
        />

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Récit */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-serif text-[1.6rem] md:text-[2rem] leading-[1.3] tracking-[-0.01em] text-pretty">
                <span className="relative inline-block">
                  Ingénieure en informatique
                  <Circled className="absolute -left-[5%] -top-[22%] w-[110%] h-[150%] text-pen/80" delay={0.6} strokeWidth={2} />
                </span>{" "}
                diplômée d'ESPRIT, spécialisée en développement web. Je conçois des systèmes intelligents combinant le
                full-stack moderne et l'intelligence artificielle.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 text-[1.05rem] leading-relaxed text-muted-foreground">
                <p>
                  Mon expertise couvre le développement d'applications avec{" "}
                  <strong className="font-semibold text-foreground">React, Angular, Spring Boot, FastAPI</strong> et
                  l'intégration de pipelines IA avancés (RAG, multi-agents, LLMs).
                </p>
                <p>
                  J'ai réalisé mon projet de fin d'études sur <mark className="mark text-foreground font-semibold">PIQBIT</mark>,
                  une plateforme de recrutement assistée par IA, et développé en freelance{" "}
                  <mark className="mark text-foreground font-semibold">LesRangs</mark>, une plateforme de recrutement dédiée à
                  l'hôtellerie-restauration — deux projets de 6 mois menés de la conception à la mise en production.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-12 grid sm:grid-cols-2 gap-5">
                {credentials.map(({ icon: Icon, title, sub }) => (
                  <li key={title} className="flex gap-4 items-start border-t-2 border-foreground pt-4">
                    <span className="icon-btn !w-11 !h-11 shrink-0 pointer-events-none">
                      <Icon />
                    </span>
                    <div>
                      <p className="font-serif text-lg leading-snug">{title}</p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mt-1.5">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* En chiffres */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative sheet lined rotate-[1.2deg] pl-14 pr-6 pt-10 pb-8 max-w-[460px] mx-auto lg:ml-auto">
              <Tape className="-top-3 left-10 -rotate-[5deg]" />
              <Tape className="-top-3 right-8 rotate-[6deg]" />
              <p className="font-hand text-3xl text-pen leading-8 -mt-1">En chiffres…</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block font-serif text-[3.4rem] leading-none tracking-[-0.04em] font-medium">{s.value}</span>
                      <span className="block font-semibold mt-2">{s.label}</span>
                      <span className="block font-hand text-xl text-muted-foreground leading-6">{s.sub}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Boîte à outils */}
        <div className="mt-28 md:mt-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="kicker mb-3">Compétences</p>
              <h3 className="font-serif text-4xl md:text-5xl tracking-[-0.03em]">
                Ma boîte <em className="text-pen">à outils</em>
              </h3>
            </div>
            <p className="font-hand text-2xl text-muted-foreground -rotate-1">ce que j'utilise au quotidien ↓</p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {skills.map(({ icon: Icon, title, items, tilt }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <article
                  className={cn(
                    "relative sheet h-full px-5 pt-8 pb-6 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1",
                    tilt,
                  )}
                >
                  <Tape className={cn("-top-3", i % 2 ? "right-6 rotate-[5deg]" : "left-6 -rotate-[4deg]")} />
                  <header className="flex items-center justify-between gap-3 border-b-2 border-pen/70 pb-3 mb-1">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-5 h-5 text-pen" aria-hidden="true" />
                      <h4 className="font-serif text-xl tracking-tight">{title}</h4>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{i + 1}/0{skills.length}
                    </span>
                  </header>
                  <ul>
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 h-10 border-b border-dashed border-foreground/15 last:border-0 text-[0.95rem]">
                        <Check className="w-4 h-4 text-pen" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
