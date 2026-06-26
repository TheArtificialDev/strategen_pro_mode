import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — StrateGen" },
      {
        name: "description",
        content:
          "StrateGen is a digital systems studio for local service businesses in India — built on the idea that most businesses don't need more noise online, they need more clarity.",
      },
      { property: "og:title", content: "About — StrateGen" },
      {
        property: "og:description",
        content: "Founder-led studio combining technical precision with practical business outcomes.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-white text-dark font-sans antialiased">
      <SiteHeader />
      <PageHero
        eyebrow="About"
        title={<>StrateGen builds digital systems that make local businesses easier to trust and easier to choose.</>}
      />

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto space-y-8 text-lg text-slate-600 leading-relaxed">
          <p>
            StrateGen was built around a simple idea: most local businesses do not need more noise
            online, they need more clarity. The studio focuses on websites, local visibility and
            enquiry systems that help businesses present themselves better and convert attention
            into action.
          </p>
          <p>
            Founded by a technically strong operator with experience in development, systems
            thinking and local business execution, StrateGen combines technical precision with
            practical business outcomes. Every project is delivered by a small, accountable team —
            never outsourced into chaos.
          </p>
          <p>
            We work best with business owners who care about how their business looks, reads and
            feels — and who want a partner that treats their digital presence as seriously as they
            treat their physical one.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-[color:var(--color-border)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            ["Founder-led", "Direct communication, not account-manager telephone."],
            ["Outcome-led", "We sell business outcomes, not pages or hours."],
            ["Structured", "Every project follows the same clear delivery path."],
          ].map(([t, d]) => (
            <div
              key={t}
              className="p-8 rounded-3xl bg-white border border-[color:var(--color-border)]"
            >
              <h3 className="font-display text-xl font-bold text-dark">{t}</h3>
              <p className="mt-3 text-slate-500 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            Let's talk about your business.
          </h2>
          <Link
            to="/contact"
            className="inline-flex mt-8 bg-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-brand transition-colors"
          >
            Start a conversation
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
