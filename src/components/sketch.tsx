import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Petits outils du « carnet » : apparition au défilement et traits
   dessinés à la main (soulignés, cercles, flèches, coches, scotch).
   ------------------------------------------------------------------ */

function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, inView] as const;
}

export function Reveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "is-visible", className)}
      style={{ ...style, ["--d" as string]: `${delay}s` }}
    >
      {children}
    </div>
  );
}

type DoodleProps = {
  className?: string;
  strokeWidth?: number;
  delay?: number;
};

function Doodle({
  className,
  viewBox,
  children,
  delay = 0.25,
  preserve = "none",
}: {
  className?: string;
  viewBox: string;
  children: ReactNode;
  delay?: number;
  preserve?: string;
}) {
  // On observe l'enveloppe : le SVG lui-même est masqué (clip-path) tant qu'il n'est pas tracé,
  // ce qui empêcherait l'IntersectionObserver de le voir.
  const [ref, inView] = useInView<HTMLSpanElement>();
  return (
    <span ref={ref} aria-hidden="true" className={cn("block pointer-events-none", className)}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio={preserve}
        fill="none"
        focusable="false"
        className={cn("draw block w-full h-full overflow-visible", inView && "on")}
        style={{ ["--draw-delay" as string]: `${delay}s` }}
      >
        {children}
      </svg>
    </span>
  );
}

const stroke = (w = 3) => ({
  stroke: "currentColor",
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
  pathLength: 1,
});

/** Souligné ondulé, tracé au stylo */
export const Underline = ({ className, strokeWidth = 3, delay }: DoodleProps) => (
  <Doodle className={className} viewBox="0 0 300 20" delay={delay}>
    <path d="M3 13 C 48 5, 92 17, 150 10 S 252 4, 297 11" {...stroke(strokeWidth)} />
  </Doodle>
);

/** Double trait rapide, pour les titres */
export const DoubleUnderline = ({ className, strokeWidth = 2.5, delay }: DoodleProps) => (
  <Doodle className={className} viewBox="0 0 300 24" delay={delay}>
    <path d="M4 8 C 80 4, 190 5, 296 7" {...stroke(strokeWidth)} />
    <path d="M18 18 C 100 13, 200 15, 284 16" {...stroke(strokeWidth)} />
  </Doodle>
);

/** Cercle griffonné autour d'un mot */
export const Circled = ({ className, strokeWidth = 2.5, delay }: DoodleProps) => (
  <Doodle className={className} viewBox="0 0 220 80" delay={delay}>
    <path
      d="M126 9 C 64 3, 12 17, 9 40 C 6 63, 68 76, 124 72 C 182 68, 214 53, 210 34 C 206 14, 158 3, 96 9 C 72 12, 52 18, 40 25"
      {...stroke(strokeWidth)}
    />
  </Doodle>
);

/** Flèche courbe */
export const Arrow = ({ className, strokeWidth = 2.5, delay }: DoodleProps) => (
  <Doodle className={className} viewBox="0 0 120 80" delay={delay} preserve="xMidYMid meet">
    <path d="M6 8 C 22 52, 62 70, 108 58" {...stroke(strokeWidth)} />
    <path d="M90 46 L 109 58 L 92 71" {...stroke(strokeWidth)} />
  </Doodle>
);

/** Petit éclat / étoile dessinée */
export const Sparkle = ({ className, strokeWidth = 2, delay }: DoodleProps) => (
  <Doodle className={className} viewBox="0 0 40 40" delay={delay} preserve="xMidYMid meet">
    <path d="M20 3 C 21 13, 24 18, 37 20 C 25 22, 21 26, 20 37 C 19 26, 15 22, 3 20 C 15 18, 19 13, 20 3 Z" {...stroke(strokeWidth)} />
  </Doodle>
);

/** Coche manuscrite */
export const Check = ({ className, strokeWidth = 2.4 }: DoodleProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("shrink-0", className)}>
    <path
      d="M3.5 13.2 C 5.5 14.6, 7.4 16.6, 9 19 C 12 12.5, 15.8 7.6, 21 4"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Morceau de scotch */
export const Tape = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <span aria-hidden="true" className={cn("tape", className)} style={style} />
);

/** Monogramme « eo » entouré à la main */
export const Monogram = ({ className }: { className?: string }) => (
  <span className={cn("relative inline-grid place-items-center w-11 h-11 shrink-0", className)}>
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:rotate-[24deg]">
      <path
        d="M25 3.5 C 11 3, 3.5 13, 4 25 C 4.6 38, 15 45, 26 44.5 C 38 44, 45 34, 44.3 22 C 43.6 10.5, 33.5 3.6, 20 5.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
    <span className="font-serif italic text-[19px] font-semibold leading-none -translate-y-px tracking-tight">eo</span>
  </span>
);

/** Titre de section façon carnet : numéro, rubrique, titre, annotation */
export function SectionHeader({
  index,
  kicker,
  title,
  note,
  className,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  note?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-14 md:mb-20", className)}>
      <div className="flex items-center gap-4 mb-6">
        <span className="font-mono text-xs font-semibold text-pen">{index}</span>
        <span className="h-px w-14 bg-foreground/30" />
        <span className="kicker">{kicker}</span>
      </div>
      <h2 className="font-serif font-medium text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {note && <p className="font-hand text-2xl md:text-[1.75rem] text-pen mt-4 -rotate-1 origin-left">{note}</p>}
    </Reveal>
  );
}
