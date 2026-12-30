import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Globe, Smartphone, X } from "lucide-react";
import { Check, Reveal, SectionHeader, Tape } from "./sketch";
import { cn } from "@/lib/utils";

type TechFilter = "all" | "react" | "angular" | "nodejs" | "springboot" | "python";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  techFilter: TechFilter[];
  image: string;
  github: string;
  demo?: string;
  /** Fiches de l'application sur les stores. */
  stores?: { label: string; url: string }[];
  features: string[];
  screenshots: string[];
  badge?: string;
}

const projects: Project[] = [
  {
    id: "piqbit",
    title: "PIQBIT",
    description: "Plateforme de recrutement intelligente assistée par IA : du dépôt du CV à la signature du contrat, avec scoring explicable, prédiction salariale et aide à la décision.",
    longDescription: "PIQBIT est une plateforme web de recrutement (ATS) réalisée comme projet de fin d'études sur 6 mois, qui numérise l'ensemble du processus : publication d'offres, candidature, test technique, entretiens, décision, négociation salariale et signature électronique du contrat. Côté IA, un classifieur TF-IDF + régression logistique vérifie qu'un document déposé est bien un CV (exactitude 97,2 %, F1 0,94), le CV est analysé puis noté de façon explicable par rapport à l'offre, et un modèle Gradient Boosting retenu parmi 8 candidats estime une fourchette de salaire du marché tunisien (MAE ≈ 402 TND, R² 0,89). Les appels LLM passent par un routeur qui garde les données personnelles sur un modèle local (Ollama) et réserve Claude / Gemini aux données non sensibles, avec observabilité Langfuse. Le principe directeur : l'IA propose, l'humain décide. La plateforme est livrée avec 750 tests backend, une CI GitHub Actions (Semgrep, Gitleaks, Lighthouse) et un déploiement Docker.",
    tags: ["Angular", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Scikit-learn", "Ollama", "Claude", "Gemini", "WebSocket", "Docker", "GitHub Actions"],
    techFilter: ["python", "angular"],
    image: "/Piqbit/image1.png",
    github: "#",
    badge: "PFE · 6 mois",
    features: ["Scoring CV explicable", "Détection de CV (F1 0,94)", "Prédiction salariale (R² 0,89)", "Test technique chronométré", "Entretiens Google Meet", "Négociation temps réel", "Signature électronique", "LLM local pour données sensibles"],
    screenshots: ["/Piqbit/image1.png", "/Piqbit/image 2.png", "/Piqbit/image 3.png", "/Piqbit/image 4.png", "/Piqbit/image 5.png"],
  },
  {
    id: "lesrangs",
    title: "LesRangs",
    description: "Plateforme de recrutement dédiée aux métiers de l'hôtellerie-restauration (CHR) : offres, vivier de talents, entretiens vidéo et messagerie temps réel.",
    longDescription: "LesRangs est une plateforme de recrutement spécialisée CHR (cafés, hôtels, restaurants) que j'ai développée en freelance sur 6 mois, de la conception à la mise en production. Elle combine l'accompagnement d'une agence et un outil digital : espaces candidat, établissement, agence et super-admin, missions ponctuelles ou abonnement premium avec accès au vivier de talents, tableaux de bord et suivi des candidatures. Les entretiens se déroulent en visioconférence intégrée (LiveKit SFU, avec repli WebRTC pair à pair), la messagerie et les notifications sont en temps réel via Socket.IO, et l'agenda se synchronise avec Google Calendar. La plateforme intègre aussi le parsing de CV PDF/DOCX, l'import Excel de candidats et d'établissements, la géolocalisation des établissements avec temps de trajet et arrêts de transport proches (Leaflet, Nominatim, OSRM, Overpass), et un déploiement continu via GitHub Actions.",
    tags: ["React", "Node.js", "Express", "MySQL", "Socket.IO", "LiveKit", "WebRTC", "Tailwind CSS", "Google OAuth", "Cloudinary", "GitHub Actions"],
    techFilter: ["react", "nodejs"],
    image: "/LesRangs/image 1.png",
    github: "#",
    demo: "https://lesrangs.com",
    badge: "Freelance · 6 mois",
    features: ["Entretiens vidéo LiveKit", "Chat temps réel", "Vivier de talents", "Abonnements", "Agenda Google Calendar", "Cartes & temps de trajet", "Parsing de CV", "Import Excel"],
    screenshots: ["/LesRangs/image 1.png", "/LesRangs/image 2.png", "/LesRangs/image 3.png", "/LesRangs/image 4.png", "/LesRangs/image 5.png"],
  },
  {
    id: "velox",
    title: "Velox",
    description: "Application mobile de livraison et de taxi en production à Bizerte. J'ai rejoint l'équipe Velox et créé le service Velox Taxi : app client, espace chauffeur et dashboard web et mobile.",
    longDescription: "Velox est une application de services du quotidien à Bizerte (restaurants, courses, colis, pressing, factures), en production sur Android, iOS et le web. J'ai travaillé avec l'équipe Velox et j'y ai ajouté mon propre service, Velox Taxi, lui aussi en production : commande immédiate ou programmée avec un prix fixe calculé par le serveur, attribution automatique au chauffeur libre le plus proche, suivi sur la carte, courses enchaînées, notifications push, notation et bouton SOS. L'espace chauffeur couvre l'inscription, la validation des documents, les gains et le portefeuille. Un dashboard d'administration, utilisable sur ordinateur et sur mobile, permet de piloter les courses, la carte en temps réel, les chauffeurs, les paiements, la tarification et les réclamations, avec quatre rôles d'administration. Les règles métier sont appliquées côté serveur (PostgreSQL avec RLS et fonctions Edge Supabase). J'ai aussi ajouté la mise à jour obligatoire de l'application et les messages hors connexion. Les captures du dashboard utilisent des données fictives.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Edge Functions", "Google Maps", "Firebase Cloud Messaging"],
    techFilter: [],
    image: "/Velox/image1.webp",
    github: "#",
    demo: "https://veloxlivraison.com",
    stores: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.velox.livraison" },
      { label: "App Store", url: "https://apps.apple.com/tn/app/velox-livraison/id6796027152" },
    ],
    badge: "En production · Mobile & web",
    features: ["App mobile Android et iOS", "Dashboard web et mobile", "Attribution automatique des courses", "Suivi du chauffeur en direct", "Prix fixe calculé côté serveur", "Courses programmées", "Portefeuille chauffeur", "Notifications push", "Bouton SOS"],
    screenshots: ["/Velox/image1.webp", "/Velox/image2.webp", "/Velox/image6.webp", "/Velox/image3.webp", "/Velox/image4.webp", "/Velox/image5.webp"],
  },
  {
    id: "dalistore",
    title: "DaliStore",
    description: "Boutique en ligne de montres et d'accessoires pour la Tunisie : catalogue, commande en invité, paiement à la livraison et back-office complet.",
    longDescription: "DaliStore est un site e-commerce de montres, bijoux, lunettes et maroquinerie pour femme et homme, que j'ai réalisé de bout en bout : cahier des charges, architecture, développement, tests et mise en ligne. Le client filtre le catalogue, choisit une variante, commande avec ou sans compte, paie à la livraison et suit sa commande avec des notifications en direct. Il peut aussi gérer ses favoris, laisser un avis après achat et publier dans l'espace communauté. Le back-office gère produits, stock, commandes, clients, avis et paramètres. L'API recalcule toujours les prix et retire le stock dans une transaction : un double clic ne crée qu'une commande et un article épuisé ne peut pas être vendu. Le site est en ligne en version de démonstration.",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Tailwind CSS", "Zustand", "Cloudinary", "Playwright", "Docker"],
    techFilter: ["react", "nodejs"],
    image: "/DaliStore/image1.webp",
    github: "https://github.com/EmnaOuerghemmi/DaliMontre",
    demo: "https://dali-montre.vercel.app",
    badge: "E-commerce",
    features: ["Paiement à la livraison", "Commande sans compte", "Stock garanti par transaction", "Back-office complet", "Filtres et variantes", "Notifications en direct", "Avis et communauté", "Tests de bout en bout"],
    screenshots: ["/DaliStore/image1.webp", "/DaliStore/image2.webp", "/DaliStore/image3.webp", "/DaliStore/image4.webp", "/DaliStore/image5.webp"],
  },
  {
    id: "analyse-dash-ai",
    title: "AnalyseDashAI",
    description: "Plateforme collaborative exploitant 23+ agents IA pour transformer des données brutes en insights actionnables avec architecture hybride Cloud/On-Premise.",
    longDescription: "AnalyseDashAI est une plateforme d'analyse collaborative exploitant 23+ agents IA pour transformer des données brutes en insights actionnables. Elle offre une architecture hybride Cloud (Google Gemini/OpenAI) ou On-Premise (Ollama) pour maximiser la confidentialité des données. Les utilisateurs uploadent fichiers (CSV/Excel/JSON), génèrent automatiquement dashboards interactifs, rapports PDF et prévisions statistiques via un moteur RAG augmenté. Gain : analyses complètes en moins de 2 minutes, scalabilité millions de lignes, zéro exposition données cloud optionnelle.",
    tags: ["Python", "Flask", "Angular", "Gemini API", "OpenAI", "Ollama", "ChromaDB", "Plotly", "Scikit-learn", "RAG"],
    techFilter: ["python", "angular"],
    image: "/FileAnalyser/image1.png",
    github: "#",
    badge: "Featured",
    features: ["23+ Agents IA", "RAG Augmenté", "Dashboards Interactifs", "Cloud/On-Premise"],
    screenshots: [
      "/FileAnalyser/image1.png",
      "/FileAnalyser/image2.png",
      "/FileAnalyser/image3.png",
      "/FileAnalyser/image4.png",
      "/FileAnalyser/image5.png",
      "/FileAnalyser/image6.png",
      "/FileAnalyser/image7.png",
      "/FileAnalyser/image8.png",
      "/FileAnalyser/image9.png",
      "/FileAnalyser/image10.png",
      "/FileAnalyser/image11.png",
      "/FileAnalyser/image12.png",
      "/FileAnalyser/image13.png",
      "/FileAnalyser/image14.png",
      "/FileAnalyser/image15.png",
    ],
  },
  {
    id: "chatbot-rag",
    title: "Assistant Intelligent RAG",
    description: "Chatbot multimodal avec architecture RAG, Whisper speech-to-text et analyse émotionnelle.",
    longDescription: "Développement d'un chatbot multimodal avec architecture RAG (Retrieval-Augmented Generation). Intégration de Whisper pour la conversion audio→texte en temps réel. Analyse émotionnelle via NLP et détection de tonalité. Pipeline complet: embedding, retrieval, re-ranking, generation.",
    tags: ["Python", "Django", "PostgreSQL", "LLMs", "RAG", "NLP", "FAISS"],
    techFilter: ["python"],
    image: "/IntelligentJournalIA/acceil.jpg",
    github: "https://github.com/walaammar/journal-personnel-ai",
    features: ["RAG Pipeline", "Speech-to-Text", "Emotion Analysis", "Multimodal"],
    screenshots: [
      "/IntelligentJournalIA/acceil.jpg",
      "/IntelligentJournalIA/1762816168813.jpg",
      "/IntelligentJournalIA/1762816169581.jpg",
      "/IntelligentJournalIA/1764188284022.jpg",
      "/IntelligentJournalIA/1764188292871.jpg",
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce Platform",
    description: "Plateforme e-commerce complète avec système de recommandation IA.",
    longDescription: "Plateforme e-commerce complète développée lors du stage chez Smart IT Partner. Implémentation de modules métier avec intégration d'un module IA de recommandation des achats. Développement backend microservices et système de notifications automatisées.",
    tags: ["Spring Boot", "Angular", "PostgreSQL", "Docker", "API REST", "IA"],
    techFilter: ["angular", "springboot"],
    image: "/SmartItPartner/img6.png",
    github: "https://github.com/EmnaOuerghemmi/magasin_pi-ce_echange",
    features: ["AI Recommendations", "Microservices", "Notifications"],
    screenshots: [
      "/SmartItPartner/img1.jpg",
      "/SmartItPartner/img2.jpg",
      "/SmartItPartner/img3.jpg",
      "/SmartItPartner/img4.jpg",
      "/SmartItPartner/img5.jpg",
    ],
  },
  {
    id: "hospital-system",
    title: "Système Hospitalier Intelligent",
    description: "Triage et optimisation avec prédiction des temps d'attente et OCR médical.",
    longDescription: "Système de triage et optimisation hospitalier avec prédiction des temps d'attente par modélisation de flux. Module OCR pour extraction et classification de documents médicaux. Pipeline d'analyse et visualisation de données temps-réel.",
    tags: ["React", "Node.js", "MongoDB", "Docker", "Tesseract", "Pandas"],
    techFilter: ["react", "nodejs"],
    image: "/EmergencyDepartment/img2.png",
    github: "https://github.com/oumaimagaidi/PIFullStack-EmergencyDepartment",
    features: ["OCR Medical", "Predictive Waiting", "Real-time Dashboard"],
    screenshots: [
      "/EmergencyDepartment/img3.png",
      "/EmergencyDepartment/img9.png",
      "/EmergencyDepartment/image (8).png",
      "/EmergencyDepartment/image (10).png",
      "/EmergencyDepartment/image (11).png",
      "/EmergencyDepartment/image (12).png",
      "/EmergencyDepartment/image (13).png",
      "/EmergencyDepartment/image (14).png",
    ],
  },
  {
    id: "smart-city",
    title: "Smart City — Gestion Urbaine",
    description: "Plateforme de gestion urbaine intelligente avec microservices et analytics.",
    longDescription: "Plateforme de gestion urbaine intelligente permettant la gestion des infrastructures, services publics et données citoyennes. Architecture microservices avec Spring Boot et interface Angular moderne.",
    tags: ["Spring Boot", "Angular", "Microservices", "Docker", "PostgreSQL"],
    techFilter: ["angular", "springboot"],
    image: "/SMartCity/aceil.jpg",
    github: "https://github.com/MicrroServiceProject/MicroProject",
    features: ["Microservices", "Urban Analytics", "Real-time Monitoring"],
    screenshots: [
      "/SMartCity/aceil.jpg",
      "/SMartCity/1763376559480.jpg",
      "/SMartCity/1763376560428.jpg",
      "/SMartCity/1763376560811.jpg",
      "/SMartCity/1763376560951.jpg",
    ],
  },
  {
    id: "laravel-app",
    title: "Laravel Web Application",
    description: "Application web complète avec architecture MVC et gestion utilisateurs.",
    longDescription: "Application web complète développée avec le framework Laravel. Architecture MVC propre, système d'authentification complet, gestion des rôles et permissions. Interface utilisateur moderne avec Blade templates.",
    tags: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    techFilter: [],
    image: "/Laravel/aceil.jpg",
    github: "https://github.com/EmnaOuerghemmi/LaravelProject",
    features: ["MVC Architecture", "Full CRUD", "Auth System"],
    screenshots: [
      "/Laravel/1762456766250.jpg",
      "/Laravel/1762456765300.jpg",
      "/Laravel/1762456765335.jpg",
      "/Laravel/1762456765375.jpg",
      "/Laravel/1762456765841.jpg",
      "/Laravel/1762456766953.jpg",
    ],
  },
];

const FEATURED = 5;
const pad = (n: number) => String(n).padStart(2, "0");
const hasGithub = (p: Project) => p.github && p.github !== "#";

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);

  const open = (p: Project) => {
    setSelected(p);
    setIndex(0);
  };
  const close = useCallback(() => setSelected(null), []);
  const next = useCallback(() => {
    if (selected) setIndex((i) => (i + 1) % selected.screenshots.length);
  }, [selected]);
  const prev = useCallback(() => {
    if (selected) setIndex((i) => (i === 0 ? selected.screenshots.length - 1 : i - 1));
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [selected, close, next, prev]);

  const featured = projects.slice(0, FEATURED);
  const others = projects.slice(FEATURED);

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="container mx-auto px-5 md:px-8">
        <SectionHeader
          index="03"
          kicker="Projets"
          title={
            <>
              Ce que j'ai
              <br />
              <em className="text-pen">construit.</em>
            </>
          }
          note="réalisations en développement full-stack et intégration IA"
        />

        {/* Études de cas */}
        <div className="space-y-28 md:space-y-36">
          {featured.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.id} className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
                  <button
                    type="button"
                    onClick={() => open(p)}
                    className="group relative block w-full text-left"
                    aria-label={`Ouvrir le dossier du projet ${p.title}`}
                  >
                    <Tape className="-top-3 left-8 -rotate-[6deg] z-10" />
                    <Tape className="-top-3 right-8 rotate-[5deg] z-10" />
                    <div
                      className={cn(
                        "browser-frame overflow-hidden transition-transform duration-500 group-hover:rotate-0 group-hover:-translate-y-1",
                        flip ? "rotate-[1.2deg]" : "-rotate-[1.2deg]",
                      )}
                    >
                      <div className="flex items-center gap-3 px-4 py-2.5 border-b-2 border-foreground">
                        <span className="flex gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-foreground" />
                          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-foreground" />
                          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-foreground bg-pen" />
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground truncate">
                          fig. {pad(i + 1)} — {p.title.toLowerCase()}
                        </span>
                        <span className="ml-auto font-mono text-[11px] text-muted-foreground shrink-0">
                          {p.screenshots.length} captures
                        </span>
                      </div>
                      <div className="overflow-hidden bg-secondary">
                        <img
                          src={p.image}
                          alt={`Capture du projet ${p.title}`}
                          loading="lazy"
                          className="block w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                    <span className="mt-6 flex items-center justify-center gap-2 font-hand text-[1.45rem] text-muted-foreground group-hover:text-pen transition-colors">
                      cliquez pour feuilleter le dossier ↗
                    </span>
                  </button>
                </Reveal>

                <Reveal delay={0.1} className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-pen">Projet N°{pad(i + 1)}</p>
                  <h3 className="font-serif font-medium text-5xl md:text-6xl tracking-[-0.035em] mt-3">{p.title}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">{p.description}</p>

                  <ul className="mt-7 grid sm:grid-cols-2 gap-x-5 gap-y-2.5">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.95rem] font-medium">
                        <Check className="w-4 h-4 mt-1 text-pen" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tags.slice(0, 6).map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                    {p.tags.length > 6 && <li className="chip text-muted-foreground">+{p.tags.length - 6}</li>}
                  </ul>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <button type="button" onClick={() => open(p)} className="btn btn-ink">
                      Ouvrir le dossier
                    </button>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                        <Globe />
                        Voir le site
                      </a>
                    )}
                    {p.stores?.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                        <Smartphone />
                        {s.label}
                      </a>
                    ))}
                    {hasGithub(p) && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                        <Github />
                        Code
                      </a>
                    )}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>

        {/* Autres travaux */}
        <div className="mt-32 md:mt-40">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-12 border-b-2 border-foreground pb-6">
            <div>
              <p className="kicker mb-3">Archives</p>
              <h3 className="font-serif text-4xl md:text-5xl tracking-[-0.03em]">
                Autres <em className="text-pen">travaux</em>
              </h3>
            </div>
            <p className="font-hand text-2xl text-muted-foreground -rotate-1">stages & projets d'équipe</p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {others.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={() => open(p)}
                  className={cn(
                    "group sheet block w-full h-full text-left p-3 pb-6 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5",
                    i % 2 ? "rotate-[0.8deg]" : "-rotate-[0.8deg]",
                  )}
                >
                  <div className="aspect-[2/1] overflow-hidden border border-foreground/15 bg-secondary">
                    <img
                      src={p.image}
                      alt={`Capture du projet ${p.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pt-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-serif text-[1.4rem] leading-tight tracking-tight group-hover:text-pen transition-colors">{p.title}</h4>
                      <span className="font-mono text-[11px] text-muted-foreground shrink-0">N°{pad(i + FEATURED + 1)}</span>
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground line-clamp-2">{p.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 3).map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                      {p.tags.length > 3 && <li className="chip text-muted-foreground">+{p.tags.length - 3}</li>}
                    </ul>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Dossier projet */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto bg-[hsl(228_40%_6%/0.72)] backdrop-blur-sm p-3 sm:p-6 md:p-10"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <div
            className="relative mx-auto w-full max-w-5xl bg-background border-2 border-foreground shadow-[10px_10px_0_hsl(var(--pen))]"
            style={{ backgroundImage: "var(--grain)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 px-5 md:px-8 py-5 md:py-6 border-b-2 border-foreground">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-pen">
                  Dossier projet{selected.badge && selected.badge !== "Featured" ? ` · ${selected.badge}` : ""}
                </p>
                <h3 id="dossier-title" className="font-serif font-medium text-3xl md:text-5xl tracking-[-0.03em] mt-1.5">
                  {selected.title}
                </h3>
              </div>
              <button type="button" onClick={close} className="icon-btn shrink-0" aria-label="Fermer le dossier" autoFocus>
                <X />
              </button>
            </header>

            <div className="px-5 md:px-8 py-6 md:py-8">
              {/* Visionneuse */}
              <div className="relative border-2 border-foreground bg-secondary">
                <img
                  src={selected.screenshots[index]}
                  alt={`${selected.title} — capture ${index + 1} sur ${selected.screenshots.length}`}
                  className="w-full max-h-[62vh] object-contain"
                />
                {selected.screenshots.length > 1 && (
                  <>
                    <button type="button" onClick={prev} className="icon-btn absolute left-3 top-1/2 -translate-y-1/2" aria-label="Capture précédente">
                      <ChevronLeft />
                    </button>
                    <button type="button" onClick={next} className="icon-btn absolute right-3 top-1/2 -translate-y-1/2" aria-label="Capture suivante">
                      <ChevronRight />
                    </button>
                  </>
                )}
                <span className="absolute bottom-3 right-3 font-mono text-[11px] px-2 py-1 bg-foreground text-background">
                  {pad(index + 1)} / {pad(selected.screenshots.length)}
                </span>
              </div>

              {selected.screenshots.length > 1 && (
                <div className="mt-4 flex gap-2.5 overflow-x-auto pb-2">
                  {selected.screenshots.map((src, i) => (
                    <button
                      type="button"
                      key={src}
                      onClick={() => setIndex(i)}
                      aria-label={`Afficher la capture ${i + 1}`}
                      aria-current={i === index ? "true" : undefined}
                      className={cn(
                        "shrink-0 w-24 md:w-28 aspect-video overflow-hidden border-2 transition-all",
                        i === index ? "border-pen -translate-y-0.5" : "border-foreground/20 opacity-60 hover:opacity-100",
                      )}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-10 grid md:grid-cols-5 gap-10">
                <div className="md:col-span-3">
                  <p className="kicker mb-4">Le projet</p>
                  <p className="text-[1.05rem] leading-[1.8] text-pretty">{selected.longDescription}</p>
                </div>
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <p className="kicker mb-4">Fonctionnalités</p>
                    <ul className="space-y-2.5">
                      {selected.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 font-medium">
                          <Check className="w-4 h-4 mt-1 text-pen" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="kicker mb-4">Stack</p>
                    <ul className="flex flex-wrap gap-2">
                      {selected.tags.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {(selected.demo || hasGithub(selected)) && (
                    <div className="flex flex-wrap gap-4 pt-2">
                      {selected.demo && (
                        <a href={selected.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ink btn-sm">
                          <Globe />
                          Voir le site
                        </a>
                      )}
                      {selected.stores?.map((s) => (
                        <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-paper btn-sm">
                          <Smartphone />
                          {s.label}
                        </a>
                      ))}
                      {hasGithub(selected) && (
                        <a href={selected.github} target="_blank" rel="noopener noreferrer" className="btn btn-paper btn-sm">
                          <Github />
                          Code source
                          <ArrowUpRight />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
