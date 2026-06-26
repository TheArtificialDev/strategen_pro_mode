import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pt-20 pb-16 px-6 border-b border-[color:var(--color-border)]">
      <div className="max-w-7xl mx-auto">
        {eyebrow && (
          <span className="inline-block py-1 px-3 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-6">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl text-dark">
          {title}
        </h1>
        {intro && (
          <p className="mt-8 text-xl text-slate-500 max-w-2xl leading-relaxed">{intro}</p>
        )}
        {children}
      </div>
    </section>
  );
}
