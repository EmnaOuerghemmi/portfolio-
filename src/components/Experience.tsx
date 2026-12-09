import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeader } from "./sketch";

const experiences = [
  {
    role: "Ingénieure Full-Stack & IA",
    type: "Projet de fin d'études",
    duration: "6 mois · 2026",
    name: "PIQBIT",
    project: "Plateforme de recrutement intelligente",
    note: "750 tests ✓",
    link: undefined as string | undefined,
    points: [
      "Conception et réalisation d'un ATS complet, de la publication de l'offre jusqu'à la signature électronique du contrat.",
      "Module IA : détection de CV (TF-IDF + régression logistique, F1 0,94), scoring explicable et prédiction salariale par Gradient Boosting (R² 0,89).",
      "Routage LLM respectueux des données personnelles : Ollama en local pour les données sensibles, Claude / Gemini pour le reste.",
      "Industrialisation : 750 tests backend automatisés, CI GitHub Actions (Semgrep, Gitleaks, Lighthouse) et images Docker publiées sur GHCR.",
    ],
    tech: ["Angular", "FastAPI", "PostgreSQL / pgvector", "Redis", "Scikit-learn", "Docker"],
  },
  {
    role: "Développeuse Full-Stack",
    type: "Freelance",
    duration: "6 mois · 2026",
    name: "LesRangs",
    project: "Recrutement hôtellerie-restauration (CHR)",
    note: "en production !",
    link: "https://lesrangs.com",
    points: [
      "Développement de bout en bout d'une plateforme de recrutement dédiée aux métiers du CHR, mise en production sur lesrangs.com.",
      "Espaces candidat, établissement, agence et super-admin, avec missions ponctuelles, abonnement premium et vivier de talents.",
      "Entretiens vidéo temps réel (LiveKit SFU avec repli WebRTC pair à pair), messagerie Socket.IO et agenda synchronisé avec Google Calendar.",
      "Cartes et temps de trajet (Leaflet, Nominatim, OSRM), parsing de CV PDF/DOCX, imports Excel et déploiement continu via GitHub Actions.",
    ],
    tech: ["React", "Node.js / Express", "MySQL", "Socket.IO", "LiveKit", "Tailwind CSS"],
  },
  {
    role: "Développeuse Full-Stack & IA",
    type: "Freelance",
    duration: "3 mois",
    name: "Dashy",
    project: "Plateforme d'analyse de données par IA",
    note: "23+ agents IA",
    link: undefined as string | undefined,
    points: [
      "Développement d'une plateforme qui transforme des fichiers CSV, Excel et JSON en dashboards interactifs, rapports et prévisions.",
      "Orchestration de 23+ agents IA spécialisés : profilage et nettoyage des données, statistiques avancées, prévisions, insights et visualisations.",
      "Architecture hybride Cloud (Gemini) ou On-Premise (Ollama) avec adaptateurs LLM interchangeables (Ollama, Azure OpenAI, API REST).",
      "RAG augmenté avec connecteurs vectoriels interchangeables (ChromaDB, Pinecone, Weaviate) et chatbot conversationnel sur les données.",
    ],
    tech: ["Python", "Flask", "Angular", "Gemini", "Ollama", "ChromaDB", "Plotly", "Scikit-learn"],
  },
];

/** Met en valeur (surligneur) les passages chiffrés d'une phrase */
function emphasize(text: string, terms: string[]) {
  const present = terms.filter((t) => text.includes(t));
  if (present.length === 0) return text;
  const escaped = present.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return parts.map((part, i) =>
    present.includes(part) ? (
      <mark key={i} className="mark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

const HIGHLIGHTS = ["F1 0,94", "R² 0,89", "750 tests backend", "mise en production", "23+ agents IA"];

const Experience = () => {
  return (
    <section id="experience" className="relative kraft py-28 md:py-36">
      {/* Bords déchirés */}
      <svg className="absolute -top-[13px] inset-x-0 w-full h-[14px] text-secondary" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 14 L0 8 L22 5 L41 9 L63 3 L88 8 L104 4 L131 10 L150 5 L177 7 L199 2 L224 8 L246 5 L270 9 L291 3 L318 7 L342 4 L361 9 L389 6 L410 2 L436 8 L458 5 L481 10 L503 4 L529 7 L552 3 L574 8 L600 5 L622 9 L645 4 L671 7 L693 2 L716 8 L741 6 L763 10 L786 4 L811 7 L833 3 L858 9 L880 5 L905 8 L927 3 L952 7 L975 4 L999 9 L1022 5 L1046 8 L1070 3 L1093 7 L1117 4 L1141 9 L1163 5 L1185 8 L1200 6 L1200 14 Z"
        />
      </svg>
      <svg className="absolute -bottom-[13px] inset-x-0 w-full h-[14px] text-secondary rotate-180" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 14 L0 7 L25 4 L47 9 L70 5 L96 8 L118 3 L141 7 L167 5 L190 10 L213 4 L238 8 L262 3 L285 7 L309 5 L333 9 L356 4 L380 8 L404 2 L427 7 L452 5 L475 9 L499 4 L522 8 L547 3 L570 7 L594 5 L618 10 L641 4 L666 8 L689 3 L713 7 L737 5 L760 9 L784 4 L808 8 L832 2 L855 7 L879 5 L903 9 L926 4 L951 8 L974 3 L998 7 L1022 5 L1045 9 L1069 4 L1094 8 L1117 3 L1141 7 L1166 5 L1200 8 L1200 14 Z"
        />
      </svg>

      <div className="container mx-auto px-5 md:px-8">
        <SectionHeader
          index="02"
          kicker="Parcours"
          title={
            <>
              Expérience
              <br />
              <em className="text-pen">professionnelle</em>
            </>
          }
          note="des plateformes full-stack & IA, de la conception à la livraison"
        />

        <ol className="relative">
          {experiences.map((exp, i) => (
            <li key={exp.name} className="group grid md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-x-12">
              {/* Marge : date, tampon, annotation */}
              <Reveal className="md:text-right md:pt-9 pb-5 md:pb-0">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{exp.duration}</p>
                <span className="stamp mt-4">{exp.type}</span>
                <p className="font-hand text-[1.6rem] leading-none text-pen mt-5 -rotate-2 hidden md:block">{exp.note}</p>
              </Reveal>

              {/* Fil du temps + fiche */}
              <div className="relative md:pl-12 pb-16 group-last:pb-0 md:border-l-2 md:border-dashed md:border-foreground/30">
                <span
                  className="hidden md:block absolute -left-[10px] top-10 w-[18px] h-[18px] rounded-full bg-secondary border-2 border-foreground"
                  aria-hidden="true"
                />
                <Reveal delay={0.08}>
                  <article className="sheet p-6 md:p-9 transition-transform duration-300 hover:-translate-y-1">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-pen">
                      N°0{i + 1} — {exp.name}
                    </p>
                    <h3 className="font-serif text-[1.9rem] md:text-[2.3rem] leading-tight tracking-[-0.02em] mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground mt-1.5 text-lg">{exp.project}</p>

                    <ul className="mt-7 space-y-3.5">
                      {exp.points.map((p) => (
                        <li key={p} className="flex gap-3.5 leading-relaxed">
                          <span className="font-hand text-2xl leading-6 text-pen shrink-0 select-none" aria-hidden="true">
                            →
                          </span>
                          <span>{emphasize(p, HIGHLIGHTS)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 pt-6 border-t border-dashed border-foreground/20 flex flex-wrap items-center justify-between gap-4">
                      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                        {exp.tech.map((t) => (
                          <li key={t} className="chip">
                            {t}
                          </li>
                        ))}
                      </ul>
                      {exp.link && (
                        <a href={exp.link} target="_blank" rel="noopener noreferrer" className="link-mono">
                          {exp.link.replace("https://", "")}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
