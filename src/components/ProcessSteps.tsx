const STEPS = [
  { n: "01", title: "Audit", body: "Review the current website, visibility and enquiry flow." },
  { n: "02", title: "Strategy", body: "Define pages, messaging, goals and conversion paths." },
  { n: "03", title: "Build", body: "Design and develop the core system with precision." },
  { n: "04", title: "Refine", body: "Apply revisions in a structured, single feedback loop." },
  { n: "05", title: "Launch", body: "Go live with tracking, training and post-launch support." },
];

export function ProcessSteps() {
  return (
    <section className="py-24 bg-dark text-white rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand/80">
            Process
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-tight">
            A clear process from first call to launch.
          </h2>
          <p className="mt-5 text-slate-400 max-w-xl">
            Every project follows a structured delivery process, so clients always know what is
            happening and what comes next.
          </p>
        </div>
        <div className="grid md:grid-cols-5 gap-10">
          {STEPS.map((s) => (
            <div key={s.n} className="space-y-3">
              <div className="text-brand font-display text-5xl font-extrabold opacity-60">
                {s.n}
              </div>
              <h4 className="font-bold text-lg">{s.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
