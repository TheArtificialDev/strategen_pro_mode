import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — StrateGen" },
      {
        name: "description",
        content:
          "Websites, landing pages, Google Business Profile support, local SEO, lead capture, review workflows and lightweight automation for local businesses in India.",
      },
      { property: "og:title", content: "Services — StrateGen" },
      {
        property: "og:description",
        content: "Digital systems designed to help local businesses get chosen faster.",
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    t: "Website design and development",
    d: "Polished, mobile-first websites built for clarity, speed and trust. Every page is structured around a clear action so visitors don't bounce.",
    bullets: ["Mobile-first layouts", "Fast loads", "Clear navigation", "On-page SEO basics"],
  },
  {
    t: "Landing page systems",
    d: "Dedicated pages for your highest-intent services, written and structured to convert paid or organic traffic into qualified enquiries.",
    bullets: ["Single-action focus", "Conversion-focused copy", "Form & WhatsApp paths"],
  },
  {
    t: "Google Business Profile support",
    d: "We optimize your profile so when locals search, they find a credible, complete listing that earns the click — not a thin one they scroll past.",
    bullets: ["Profile setup & cleanup", "Categories & services", "Photos & posts cadence"],
  },
  {
    t: "Local SEO foundations",
    d: "Practical local SEO that actually moves the map pack — schema, citations, on-page targeting for the searches that bring you customers.",
    bullets: ["Local schema", "Citation hygiene", "Service & area pages"],
  },
  {
    t: "Lead capture & conversion tracking",
    d: "Forms, call buttons, WhatsApp and booking flows wired into tracking so you know which channels actually produce enquiries.",
    bullets: ["Form & call tracking", "Event-based analytics", "Lead source clarity"],
  },
  {
    t: "Review generation workflows",
    d: "Simple, repeatable workflows that turn happy customers into Google reviews — the single biggest local trust signal.",
    bullets: ["Review request flow", "WhatsApp & SMS prompts", "Response templates"],
  },
  {
    t: "Lightweight automation & follow-up",
    d: "Quiet, reliable automations that capture leads, route them to the right person and follow up before they cool down.",
    bullets: ["Lead routing", "Auto-replies", "CRM-light setup"],
  },
];

function ServicesPage() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />
      <PageHero
        eyebrow="Services"
        title={<>Digital systems designed to help local businesses get chosen faster.</>}
        intro="StrateGen builds clean, conversion-focused websites and supporting lead systems for businesses that depend on trust, calls and enquiries. Every service is designed to improve how a business is seen, understood and contacted online."
      />

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.t}
              className="p-8 rounded-3xl border border-[color:var(--color-border)] hover:border-brand/40 transition-colors bg-white"
            >
              <div className="font-display text-3xl font-extrabold text-brand/30 mb-6">
                0{i + 1}
              </div>
              <h2 className="font-display text-2xl font-bold mb-3 text-dark">{s.t}</h2>
              <p className="text-slate-600 leading-relaxed mb-5">{s.d}</p>
              <ul className="flex flex-wrap gap-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            Not sure which service fits?
          </h2>
          <p className="mt-4 text-slate-500">
            Start with a short call. We'll listen, look at your current setup and recommend the
            smallest system that actually moves your enquiries.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-brand transition-colors"
          >
            Book a strategy call <ArrowUpRight className="size-5" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
