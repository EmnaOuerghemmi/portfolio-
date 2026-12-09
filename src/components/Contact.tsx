import { useState } from "react";
import { Mail, MapPin, Phone, Calendar, Send, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { openAssistant } from "@/lib/assistant";
import { Arrow, Monogram, Reveal, SectionHeader, Tape } from "./sketch";

const EMAIL = "emna.ouerghemmi@esprit.tn";

const details = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Téléphone", value: "+216 51 865 355", href: "tel:+21651865355" },
  { icon: MapPin, label: "Localisation", value: "Tunis, Tunisie", href: undefined },
  { icon: Calendar, label: "Disponibilité", value: "Ouverte aux opportunités", href: undefined },
];

const socials = [
  { href: "https://linkedin.com/in/ouerghemmi-emna-10a468217", label: "LinkedIn" },
  { href: "https://github.com/EmnaOuerghemmi", label: "GitHub" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact Portfolio - ${form.name}`);
    const body = encodeURIComponent(`Nom: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    toast({
      title: "Redirection vers votre client email",
      description: "Envoyez le message depuis votre application email.",
    });
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-70 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" aria-hidden="true" />

      <div className="container mx-auto px-5 md:px-8 relative">
        <SectionHeader
          index="04"
          kicker="Contact"
          title={
            <>
              Un projet, un poste,
              <br />
              <em className="text-pen">une mission ?</em>
            </>
          }
          note="Discutons-en !"
        />

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-14 items-start">
          {/* Carte de visite */}
          <Reveal className="lg:col-span-5">
            <div className="relative sheet-ink -rotate-[1.8deg] p-7 md:p-8 max-w-[440px]">
              <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[2deg]" />
              <div className="flex items-center gap-4">
                <Monogram className="w-14 h-14 [&>span]:text-2xl" />
                <div>
                  <p className="font-serif text-2xl leading-tight tracking-tight">Emna Ouerghemmi</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mt-1">Ingénieure Full-Stack & IA</p>
                </div>
              </div>

              <dl className="mt-7 pt-6 border-t-2 border-dashed border-foreground/25 space-y-4">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <Icon className="w-[18px] h-[18px] mt-0.5 text-pen shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
                      <dd className="mt-0.5 font-medium break-words">
                        {href ? (
                          <a href={href} className="hover:text-pen transition-colors">
                            {value}
                          </a>
                        ) : label === "Disponibilité" ? (
                          <span className="inline-flex items-center gap-2">
                            <span className="status-dot" aria-hidden="true" />
                            {value}
                          </span>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex gap-6">
                {socials.map(({ href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link-mono">
                    {label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-12 max-w-[440px] pl-1">
              <p className="font-hand text-[1.7rem] leading-tight text-pen -rotate-1">Ouverte aux opportunités !</p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Ingénieure Full-Stack & IA, ouverte aux postes comme aux missions freelance. Passionnée par l'IA collaborative, les
                architectures RAG et les systèmes multi-agents.
              </p>
              <button type="button" onClick={openAssistant} className="link-ink mt-6 text-[15px] text-left">
                Une question rapide ? Posez-la à mon assistant IA →
              </button>
            </div>
          </Reveal>

          {/* Lettre */}
          <Reveal delay={0.12} className="lg:col-span-7 relative">
            <Arrow className="hidden lg:block absolute -left-20 top-16 w-20 h-14 text-pen -scale-x-100 rotate-[160deg]" delay={0.8} />
            <form onSubmit={handleSubmit} className="relative sheet rotate-[0.6deg] px-6 md:px-12 pt-10 pb-10">
              <Tape className="-top-3 right-12 rotate-[4deg]" />
              <p className="font-hand text-[2.2rem] leading-none">Bonjour Emna,</p>

              <div className="mt-9 grid sm:grid-cols-2 gap-x-8 gap-y-7">
                <div>
                  <label htmlFor="name" className="kicker">
                    Nom
                  </label>
                  <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={update("name")} className="field" placeholder="Votre nom" />
                </div>
                <div>
                  <label htmlFor="email" className="kicker">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update("email")} className="field" placeholder="votre@email.com" />
                </div>
              </div>

              <div className="mt-8">
                <label htmlFor="message" className="kicker">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={update("message")}
                  className="field field-lined mt-1"
                  placeholder="Décrivez votre projet, votre opportunité ou votre question..."
                />
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
                <p className="font-hand text-2xl text-muted-foreground">— à très vite !</p>
                <button type="submit" className="btn btn-ink group">
                  Envoyer le message
                  <Send className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
