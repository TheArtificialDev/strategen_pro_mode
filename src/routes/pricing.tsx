import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";
import { PackageCard, PACKAGES } from "../components/PackageCard";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — StrateGen" },
      {
        name: "description",
        content:
          "Foundation ₹24,999, Growth ₹49,999, Authority ₹89,999. Simple packages with clear outcomes — no vague quoting.",
      },
      { property: "og:title", content: "Pricing — StrateGen" },
      {
        property: "og:description",
        content: "Three packages, clearly priced, built around outcomes for local businesses in India.",
      },
    ],
  }),
  component: PricingPage,
});

const ADD_ONS = [
  "Extra landing page",
  "Additional revision round",
  "Monthly maintenance",
  "Google Business Profile monthly optimization",
  "Blog / content upload setup",
  "Review generation system",
  "Basic CRM integration",
  "WhatsApp automation flow",
  "Paid ad landing page build",
  "Extra copywriting",
];

function PricingPage() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />
      <PageHero
        eyebrow="Pricing"
        title={<>Simple packages. Clear outcomes. No vague quoting.</>}
        intro="Each package is built for a different stage of business growth. Choose the level of digital presence and lead support your business needs, then add extras only if they are useful."
      />

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {PACKAGES.map((p) => (
            <PackageCard key={p.name} pkg={p} />
          ))}
        </div>
        <p className="text-center text-sm text-slate-400 mt-10 max-w-2xl mx-auto">
          Timelines are confirmed after scope review. Custom requirements can be quoted separately.
          Monthly support is available as an add-on.
        </p>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Add-ons</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mt-3 leading-tight">
              Optional extras, only if they help.
            </h2>
            <p className="mt-4 text-slate-500">
              Add-ons are kept separate from packages so the core offer stays easy to understand.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {ADD_ONS.map((a) => (
              <div
                key={a}
                className="bg-white border border-[color:var(--color-border)] rounded-xl px-5 py-4 text-sm font-medium text-slate-700"
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            Need help choosing?
          </h2>
          <p className="mt-4 text-slate-500">
            The first conversation is used to understand the business, current gaps and the best
            package fit. No pressure.
          </p>
          <Link
            to="/contact"
            className="inline-flex mt-8 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-brand transition-colors"
          >
            Talk through your goals
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
