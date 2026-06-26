import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — StrateGen" },
      {
        name: "description",
        content:
          "Selected case studies of digital systems built for local service businesses in India. Detailed write-ups coming soon.",
      },
      { property: "og:title", content: "Work — StrateGen" },
      { property: "og:description", content: "Recent projects and case studies from StrateGen." },
    ],
  }),
  component: WorkPage,
});

const SAMPLES = [
  { type: "Preschool", title: "Little Atelier Preschool", outcome: "Clearer admission journey, more parent enquiries within the first month." },
  { type: "Dental clinic", title: "Northline Dental", outcome: "Ranked in local 3-pack for two key terms, appointment calls up." },
  { type: "Salon", title: "House of Mira", outcome: "Premium positioning, WhatsApp bookings replaced phone chaos." },
  { type: "Gym", title: "Format Strength Co.", outcome: "New trial signups doubled after landing page rebuild." },
  { type: "Coaching", title: "Vector Academy", outcome: "Cleaner course pages, parents understand the program in one scroll." },
  { type: "Professional services", title: "Singh & Co. CA", outcome: "Trust-first redesign, qualified enquiries replaced cold spam." },
];

function WorkPage() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />
      <PageHero
        eyebrow="Selected work"
        title={<>Proof, not promises.</>}
        intro="A snapshot of the kinds of businesses StrateGen builds systems for. Detailed case studies are being written — reach out if you want a private walk-through."
      />

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand bg-brand/10 px-3 py-1 rounded-full">
            <span className="size-1.5 rounded-full bg-brand" />
            Full case studies coming soon
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SAMPLES.map((w) => (
              <div
                key={w.title}
                className="p-8 rounded-3xl border border-[color:var(--color-border)] bg-white hover:border-brand/40 transition-colors"
              >
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 mb-6 grid place-items-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
                    Sample · {w.type}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-dark">{w.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mt-2">{w.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            Want to be the next case study?
          </h2>
          <Link
            to="/contact"
            className="inline-flex mt-8 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-brand transition-colors"
          >
            Start your project
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
