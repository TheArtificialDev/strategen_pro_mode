import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PackageCard, PACKAGES } from "../components/PackageCard";
import { ProcessSteps } from "../components/ProcessSteps";
import { FaqAccordion } from "../components/FaqAccordion";
import systemVisual from "../assets/system-visual.jpg";
import { ArrowUpRight } from "lucide-react";
import { AnimatedText } from "../components/ui/AnimatedText";
import { AuroraBackground } from "../components/ui/AuroraBackground";
import { ShimmerButton } from "../components/ui/ShimmerButton";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/ui/FadeIn";
import { BentoGrid, BentoGridItem } from "../components/ui/BentoGrid";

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
      <AuroraBackground className="pt-24 pb-24 px-6 md:pt-32">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <FadeIn delay={0.2} direction="down">
            <span className="inline-block py-1 px-3 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-6">
              For local businesses in India
            </span>
          </FadeIn>
          <AnimatedText
            text="We build the engine, you drive the growth."
            className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight max-w-5xl justify-center"
          />
          <FadeIn delay={0.6}>
            <p className="mt-8 text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              StrateGen designs websites, local visibility systems and conversion flows that help
              local service businesses get more calls, enquiries and trust from the right customers.
            </p>
          </FadeIn>
          <FadeIn delay={0.8}>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-6 justify-center">
              <Link to="/contact">
                <ShimmerButton className="text-lg font-bold">
                  Book a strategy call
                  <ArrowUpRight className="size-5 ml-2" />
                </ShimmerButton>
              </Link>
              <Link to="/pricing" className="text-sm font-semibold text-slate-600 hover:text-brand transition-colors">
                See packages →
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={1.0}>
            <div className="mt-16 pt-8 border-t border-[color:var(--color-border)] flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-slate-500 w-full max-w-4xl">
              {["Conversion-focused builds", "Built for local businesses", "Fast & mobile-first", "Clear pricing, structured delivery"].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <span className="text-brand">◆</span>
                  <span className="font-medium text-slate-600">{t}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </AuroraBackground>

      {/* Problem */}
      <section className="py-24 bg-slate-50 border-y border-[color:var(--color-border)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right" className="rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 outline-1 -outline-offset-1 outline-black/5 hover:-translate-y-2 transition-transform duration-500">
            <img
              src={systemVisual}
              alt="An organized architect's binder grid representing structured digital systems"
              width={1280}
              height={960}
              loading="lazy"
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </FadeIn>
          <FadeIn direction="left">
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
            <FadeInStagger className="space-y-4" staggerDelay={0.15}>
              {[
                ["Invisible online", "Competitors get the calls while you sit on page two."],
                ["Dead-end websites", "Polished pages that capture zero enquiries."],
                ["Slow follow-up", "Leads cool down because there is no system behind the form."],
              ].map(([h, b]) => (
                <FadeInStaggerItem key={h} className="flex gap-4">
                  <div className="shrink-0 size-6 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-xs">!</div>
                  <p className="text-slate-600"><strong className="text-dark">{h}:</strong> {b}</p>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="max-w-3xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">What StrateGen builds</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              A digital system, not a one-off website.
            </h2>
          </FadeIn>
          
          <FadeInStagger staggerDelay={0.1}>
            <BentoGrid className="max-w-7xl mx-auto">
              {SERVICES.map((s, i) => (
                <FadeInStaggerItem key={s.t} className={i === 0 || i === 3 ? "md:col-span-2" : "md:col-span-1"}>
                  <BentoGridItem
                    title={s.t}
                    description={s.d}
                    header={
                      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200"></div>
                    }
                    icon={<div className="font-display text-3xl font-extrabold text-brand/30">0{i + 1}</div>}
                  />
                </FadeInStaggerItem>
              ))}
              <FadeInStaggerItem className="md:col-span-1">
                <Link
                  to="/services"
                  className="h-full w-full p-8 rounded-3xl bg-dark text-white flex flex-col justify-between hover:bg-brand transition-colors group/link"
                >
                  <span className="text-xs font-bold uppercase tracking-widest opacity-70">Explore</span>
                  <div className="flex items-end justify-between mt-12 group-hover/link:translate-x-2 transition-transform">
                    <span className="font-display text-2xl font-bold leading-tight">All services →</span>
                    <ArrowUpRight className="size-6" />
                  </div>
                </Link>
              </FadeInStaggerItem>
            </BentoGrid>
          </FadeInStagger>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Packages</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              Choose the level of system your business needs.
            </h2>
            <p className="mt-4 text-slate-500">
              Simple packages. Clear outcomes. No vague quoting.
            </p>
          </FadeIn>
          <FadeInStagger className="grid md:grid-cols-3 gap-8" staggerDelay={0.2}>
            {PACKAGES.map((p) => (
              <FadeInStaggerItem key={p.name}>
                <PackageCard pkg={p} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
          <FadeIn delay={0.4} className="text-center mt-10">
            <Link to="/pricing" className="text-sm font-semibold text-slate-600 hover:text-brand">
              Compare packages in detail →
            </Link>
          </FadeIn>
        </div>
      </section>

      <ProcessSteps />

      {/* Proof */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand">Proof, not promises</span>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
                Built for businesses like yours.
              </h2>
            </div>
            <Link to="/work" className="text-sm font-semibold text-slate-600 hover:text-brand">
              See all work →
            </Link>
          </FadeIn>
          <FadeInStagger className="grid md:grid-cols-3 gap-6" staggerDelay={0.15}>
            {SAMPLE_WORK.map((w) => (
              <FadeInStaggerItem key={w.title}>
                <div className="p-8 rounded-3xl border border-[color:var(--color-border)] bg-white hover:-translate-y-1 hover:shadow-xl hover:border-brand/30 transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Sample · {w.type}
                    </span>
                    <h3 className="font-display text-2xl font-bold mt-4 mb-3 text-dark">{w.title}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{w.outcome}</p>
                </div>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* Why */}
      <section className="py-24 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <FadeIn direction="right">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Why StrateGen</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              A studio, not a freelancer marketplace.
            </h2>
            <p className="mt-6 text-slate-500 leading-relaxed">
              StrateGen exists for business owners who want their digital presence to actually feel
              like the business they are running. Every project follows the same standard.
            </p>
          </FadeIn>
          <FadeInStagger className="space-y-4" staggerDelay={0.1}>
            {WHY.map((w, i) => (
              <FadeInStaggerItem
                key={w}
                className="flex gap-5 items-start py-3 border-b border-[color:var(--color-border)] group"
              >
                <span className="font-display font-extrabold text-brand text-sm w-6 group-hover:scale-110 transition-transform">
                  0{i + 1}
                </span>
                <span className="font-semibold text-dark group-hover:text-brand transition-colors">{w}</span>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <FadeIn className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">FAQ</span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 leading-[1.05]">
              Common questions.
            </h2>
          </div>
          <FaqAccordion items={FAQ} />
        </FadeIn>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 overflow-hidden">
        <FadeIn className="max-w-5xl mx-auto bg-brand text-white rounded-[2.5rem] p-12 md:p-20 text-center relative shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none mix-blend-overlay"></div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight relative z-10">
            Ready to make your business the obvious choice?
          </h2>
          <p className="mt-6 text-white/80 max-w-xl mx-auto relative z-10">
            Choose a package, book a call and get a digital system built to help your business look
            serious and convert better.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/contact">
              <ShimmerButton background="#ffffff" shimmerColor="rgba(0,0,0,0.1)" className="text-brand shadow-xl">
                Book a call
              </ShimmerButton>
            </Link>
            <Link
              to="/pricing"
              className="px-10 py-4 rounded-full font-bold text-lg border border-white/40 hover:bg-white/10 transition-colors"
            >
              View pricing
            </Link>
          </div>
        </FadeIn>
      </section>

      <SiteFooter />
    </div>
  );
}
