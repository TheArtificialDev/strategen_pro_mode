import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PackageCard, PACKAGES } from "../components/PackageCard";
import { ProcessSteps } from "../components/ProcessSteps";
import { FaqAccordion } from "../components/FaqAccordion";
import systemVisual from "../assets/system-visual.jpg";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StrateGen — Premium websites & lead systems for local businesses in India" },
      {
        name: "description",
        content:
          "Turn searches into enquiries. StrateGen builds websites, local visibility and lead systems for clinics, salons, gyms, institutes and other local service businesses in India.",
      },
      { property: "og:title", content: "StrateGen — Turn searches into enquiries" },
      {
        property: "og:description",
        content:
          "Premium websites and lead systems for local service businesses in India.",
      },
    ],
  }),
  component: Home,
});

const SERVICES = [
  { t: "Websites that build trust", d: "Polished, mobile-first sites that make your business look established the moment a customer lands." },
  { t: "Landing pages that convert", d: "Dedicated pages for your highest-intent services, built around a single clear action." },
  { t: "Local visibility systems", d: "Google Business Profile, local SEO and review workflows that make you the obvious choice nearby." },
  { t: "Conversion flows", d: "Call, WhatsApp, form and booking paths designed so visitors actually contact you." },
  { t: "Automation & follow-up", d: "Lightweight workflows that capture leads and respond quickly, even when you are busy." },
];

const WHY = [
  "Clear and premium presentation",
  "Structured delivery, not chaos",
  "Built for leads, not just looks",
  "Practical for local Indian businesses",
  "Direct founder communication",
  "Technical depth with business thinking",
];

const FAQ = [
  { q: "What types of businesses do you work with?", a: "Local service businesses that depend on calls, walk-ins, appointments or WhatsApp enquiries — clinics, dentists, salons, gyms, coaching institutes, preschools and professional services." },
  { q: "Do you only build websites?", a: "No. The website is one part of a broader system: local visibility, conversion flows, lead capture and lightweight automation. We sell business outcomes, not pages." },
  { q: "How long does a project take?", a: "Foundation projects typically launch in 2–3 weeks, Growth in 3–5 weeks, and Authority in 5–8 weeks depending on scope and content readiness." },
  { q: "Do you write the content?", a: "Yes. Growth and Authority packages include conversion-focused copy for your core pages. Foundation includes light copy guidance." },
  { q: "Can you improve our Google Business Profile too?", a: "Yes. Local visibility is a core part of Growth and Authority. We optimize your profile, set up review workflows and align it with your site." },
  { q: "What happens after launch?", a: "Every package includes post-launch support. Monthly maintenance and optimization is available as an add-on if you want ongoing improvements." },
];

const SAMPLE_WORK = [
  { type: "Preschool", title: "Little Atelier Preschool", outcome: "Admission enquiries up, parents understand the philosophy in one scroll." },
  { type: "Dental clinic", title: "Northline Dental", outcome: "Appointment calls increased, ranked in local 3-pack for two key terms." },
  { type: "Salon", title: "House of Mira", outcome: "Premium positioning, WhatsApp bookings replaced phone chaos." },
];

function Home() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-24 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-6">
            For local businesses in India
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight max-w-5xl">
            We build the <span className="text-brand">engine</span>, you drive the growth.
          </h1>
          <p className="mt-8 text-xl text-slate-500 leading-relaxed max-w-2xl">
            StrateGen designs websites, local visibility systems and conversion flows that help
            local service businesses get more calls, enquiries and trust from the right customers.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-dark text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand transition-colors"
            >
              Book a strategy call
              <ArrowUpRight className="size-5" />
            </Link>
            <Link to="/pricing" className="text-sm font-semibold text-slate-600 hover:text-brand">
              See packages →
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-[color:var(--color-border)] grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-slate-500">
            {["Conversion-focused builds", "Built for local businesses", "Fast & mobile-first", "Clear pricing, structured delivery"].map((t) => (
              <div key={t} className="flex items-start gap-2">
                <span className="text-brand mt-0.5">◆</span>
                <span className="font-medium text-slate-600">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-24 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 outline-1 -outline-offset-1 outline-black/5">
            <img
              src={systemVisual}
              alt="An organized architect's binder grid representing structured digital systems"
              width={1280}
              height={960}
              loading="lazy"
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">The real problem</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 mb-6 leading-[1.05]">
              Most businesses don't have a website problem. They have a trust and conversion problem.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Many local businesses already have a website, a Google listing and an Instagram page.
              The issue is that none of it works together clearly. Customers visit, hesitate and
              leave. StrateGen fixes that by building a digital system that makes the business easy
              to trust, easy to understand and easy to contact.
            </p>
            <ul className="space-y-4">
              {[
                ["Invisible online", "Competitors get the calls while you sit on page two."],
                ["Dead-end websites", "Polished pages that capture zero enquiries."],
                ["Slow follow-up", "Leads cool down because there is no system behind the form."],
              ].map(([h, b]) => (
                <li key={h} className="flex gap-4">
                  <div className="shrink-0 size-6 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-xs">!</div>
                  <p className="text-slate-600"><strong className="text-dark">{h}:</strong> {b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">What StrateGen builds</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              A digital system, not a one-off website.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <div
                key={s.t}
                className="p-8 rounded-3xl border border-[color:var(--color-border)] hover:border-brand/40 transition-colors bg-white"
              >
                <div className="font-display text-3xl font-extrabold text-brand/30 mb-6">
                  0{i + 1}
                </div>
                <h3 className="font-display text-xl font-bold mb-3 text-dark">{s.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
            <Link
              to="/services"
              className="p-8 rounded-3xl bg-dark text-white flex flex-col justify-between hover:bg-brand transition-colors"
            >
              <span className="text-xs font-bold uppercase tracking-widest opacity-70">Explore</span>
              <div className="flex items-end justify-between mt-12">
                <span className="font-display text-2xl font-bold leading-tight">All services →</span>
                <ArrowUpRight className="size-6" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Packages</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              Choose the level of system your business needs.
            </h2>
            <p className="mt-4 text-slate-500">
              Simple packages. Clear outcomes. No vague quoting.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PACKAGES.map((p) => (
              <PackageCard key={p.name} pkg={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/pricing" className="text-sm font-semibold text-slate-600 hover:text-brand">
              Compare packages in detail →
            </Link>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Proof */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand">Proof, not promises</span>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
                Built for businesses like yours.
              </h2>
            </div>
            <Link to="/work" className="text-sm font-semibold text-slate-600 hover:text-brand">
              See all work →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SAMPLE_WORK.map((w) => (
              <div
                key={w.title}
                className="p-8 rounded-3xl border border-[color:var(--color-border)] bg-white"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Sample · {w.type}
                </span>
                <h3 className="font-display text-2xl font-bold mt-4 mb-3 text-dark">{w.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{w.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-24 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Why StrateGen</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              A studio, not a freelancer marketplace.
            </h2>
            <p className="mt-6 text-slate-500 leading-relaxed">
              StrateGen exists for business owners who want their digital presence to actually feel
              like the business they are running. Every project follows the same standard.
            </p>
          </div>
          <ul className="space-y-4">
            {WHY.map((w, i) => (
              <li
                key={w}
                className="flex gap-5 items-start py-3 border-b border-[color:var(--color-border)]"
              >
                <span className="font-display font-extrabold text-brand text-sm w-6">
                  0{i + 1}
                </span>
                <span className="font-semibold text-dark">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">FAQ</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              Common questions.
            </h2>
          </div>
          <FaqAccordion items={FAQ} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand text-white rounded-[2.5rem] p-12 md:p-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight">
            Ready to make your business the obvious choice?
          </h2>
          <p className="mt-6 text-white/80 max-w-xl mx-auto">
            Choose a package, book a call and get a digital system built to help your business look
            serious and convert better.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-brand px-10 py-4 rounded-full font-bold text-lg shadow-xl"
            >
              Book a call
            </Link>
            <Link
              to="/pricing"
              className="px-10 py-4 rounded-full font-bold text-lg border border-white/40 hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
