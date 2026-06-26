import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — StrateGen" },
      {
        name: "description",
        content:
          "A structured five-step process from first call to launch: Discover, Structure, Build, Refine, Launch.",
      },
      { property: "og:title", content: "Process — StrateGen" },
      {
        property: "og:description",
        content: "A clear delivery process that feels organized and premium from day one.",
      },
    ],
  }),
  component: ProcessPage,
});

const STEPS = [
  {
    n: "01",
    t: "Discover",
    d: "We start with a real conversation. We learn the business, the audience and the current digital gaps. No questionnaire spam — a focused call and a short written brief.",
    deliv: ["Strategy call", "Current state audit", "Written intake brief"],
  },
  {
    n: "02",
    t: "Structure",
    d: "Before any design, we define the sitemap, the page plan and the messaging direction. This is where most projects fail — we make sure yours doesn't.",
    deliv: ["Sitemap", "Page plan", "Messaging direction"],
  },
  {
    n: "03",
    t: "Build",
    d: "We design and develop the website and supporting conversion assets in one structured sprint. You see progress on a shared link, not in random screenshots.",
    deliv: ["Design system", "Page-by-page build", "Mobile-first development"],
  },
  {
    n: "04",
    t: "Refine",
    d: "Feedback happens in one structured round (or two, depending on package). We consolidate everything and apply changes in a single clear pass.",
    deliv: ["Consolidated feedback", "Single revision pass", "Final QA"],
  },
  {
    n: "05",
    t: "Launch",
    d: "We deploy, test, hook up tracking and hand over a system you actually understand. Post-launch support is built in, not an upsell.",
    deliv: ["Deployment", "Tracking & analytics", "Handover & support window"],
  },
];

function ProcessPage() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />
      <PageHero
        eyebrow="Process"
        title={<>A delivery process built to feel clear from day one.</>}
        intro="Every project follows the same structured path. You always know what is happening, what comes next and what is expected from you."
      />

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="p-8 md:p-10 rounded-3xl border border-[color:var(--color-border)] bg-white grid md:grid-cols-[120px_1fr] gap-8"
            >
              <div className="font-display text-5xl font-extrabold text-brand">{s.n}</div>
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-dark">{s.t}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{s.d}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.deliv.map((d) => (
                    <li
                      key={d}
                      className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            Ready to start with a clear plan?
          </h2>
          <Link
            to="/contact"
            className="inline-flex mt-8 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-brand transition-colors"
          >
            Book a strategy call
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
