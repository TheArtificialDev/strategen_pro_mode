import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

export type Package = {
  name: string;
  bestFor: string;
  price: string;
  outcome: string;
  includes: string[];
  notFor?: string;
  popular?: boolean;
  ctaLabel?: string;
};

export function PackageCard({ pkg }: { pkg: Package }) {
  const { popular } = pkg;
  return (
    <div
      className={
        "relative p-8 rounded-3xl bg-white flex flex-col h-full transition-colors " +
        (popular
          ? "border-2 border-brand shadow-xl shadow-brand/10"
          : "border border-[color:var(--color-border)] hover:border-brand/40")
      }
    >
      {popular && (
        <div className="absolute top-0 right-0 bg-brand text-white text-[10px] font-bold px-4 py-1 uppercase tracking-widest rounded-bl-2xl">
          Most popular
        </div>
      )}
      <h3 className="font-display text-xl font-bold mb-1 text-dark">{pkg.name}</h3>
      <p className="text-slate-500 text-sm mb-6">{pkg.bestFor}</p>
      <div className="mb-2">
        <span className="text-4xl font-extrabold text-dark">{pkg.price}</span>
        <span className="text-slate-400 text-sm ml-1">/ project</span>
      </div>
      <p className="text-sm text-brand font-medium mb-8">{pkg.outcome}</p>

      <ul className="space-y-3 mb-8 text-sm flex-grow">
        {pkg.includes.map((line) => (
          <li key={line} className="flex items-start gap-3 text-slate-700">
            <Check className="size-4 text-brand mt-0.5 shrink-0" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {pkg.notFor && (
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          <span className="font-semibold text-slate-500">Not for: </span>
          {pkg.notFor}
        </p>
      )}

      <Link
        to="/contact"
        className={
          "w-full py-4 rounded-xl font-bold text-center transition-all " +
          (popular
            ? "bg-brand text-white hover:opacity-90"
            : "border border-dark text-dark hover:bg-dark hover:text-white")
        }
      >
        {pkg.ctaLabel ?? `Get ${pkg.name}`}
      </Link>
    </div>
  );
}

export const PACKAGES: Package[] = [
  {
    name: "Foundation",
    bestFor: "Businesses that need a credible online presence and easy contact.",
    price: "₹24,999",
    outcome: "Build a credible digital presence.",
    includes: [
      "Strategy call & requirement intake",
      "Mobile-first 5-page website",
      "Contact form, WhatsApp & call buttons",
      "Google Maps embed",
      "Basic on-page SEO & analytics",
      "One revision round & launch support",
    ],
    notFor: "Businesses needing multiple service funnels or heavy lead automation.",
    ctaLabel: "Start with Foundation",
  },
  {
    name: "Growth",
    bestFor: "Businesses that want more calls, enquiries and local visibility.",
    price: "₹49,999",
    outcome: "Turn your website into a lead asset.",
    includes: [
      "Everything in Foundation, up to 10 pages",
      "Dedicated high-intent landing page",
      "Conversion-focused copy for core pages",
      "Google Business Profile optimization",
      "Local SEO & review request workflow",
      "Call & form conversion tracking",
      "15 days of post-launch support",
    ],
    notFor: "Businesses needing custom internal tools or complex integrations.",
    popular: true,
    ctaLabel: "Choose Growth",
  },
  {
    name: "Authority",
    bestFor: "Businesses investing seriously in a premium digital operating system.",
    price: "₹89,999",
    outcome: "Create a premium business system.",
    includes: [
      "Everything in Growth, up to 15 pages",
      "Premium UI direction & messaging refinement",
      "Landing pages for multiple services",
      "Lead routing & lightweight automation",
      "Dashboard or reporting layer",
      "Priority turnaround & 30 days support",
    ],
    notFor: "Businesses still validating their core service offer.",
    ctaLabel: "Go with Authority",
  },
];
