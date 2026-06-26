import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageHero } from "../components/PageHero";
import { toast } from "sonner";
import { Toaster } from "../components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — StrateGen" },
      {
        name: "description",
        content:
          "Start with a clear conversation. Tell us about your business, current gaps and the best package fit.",
      },
      { property: "og:title", content: "Contact — StrateGen" },
      {
        property: "og:description",
        content: "Book a consultation with StrateGen to design your digital system.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Thanks — we'll be in touch within one business day.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 600);
  };

  return (
    <div className="bg-white text-dark font-sans antialiased">
      <Toaster />
      <SiteHeader />
      <PageHero
        eyebrow="Contact"
        title={<>Start with a clear conversation.</>}
        intro="If your business needs a better website, clearer positioning or a stronger enquiry system, use the form below or message directly. The first conversation is used to understand the business, current gaps and the best package fit."
      />

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <form
            onSubmit={onSubmit}
            className="p-8 md:p-10 rounded-3xl border border-[color:var(--color-border)] bg-white space-y-5"
          >
            <Field label="Name" name="name" required />
            <Field label="Business name" name="business" required />
            <Field label="Website or social link" name="link" placeholder="https://" />
            <Field label="What services are needed" name="services" placeholder="e.g. new website, lead system, Google profile" />
            <TextArea label="Biggest current problem" name="problem" />
            <div className="grid sm:grid-cols-2 gap-5">
              <Select label="Budget range" name="budget" options={["Under ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000+"]} />
              <Field label="Contact number" name="phone" type="tel" required />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-dark text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand transition-colors disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Book my consultation"}
            </button>
          </form>

          <aside className="space-y-6">
            <div className="p-8 rounded-3xl bg-dark text-white">
              <h3 className="font-display text-xl font-bold mb-4">Prefer to message?</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="mailto:hello@strategen.in" className="hover:text-brand">hello@strategen.in</a>
                </li>
                <li>
                  <a href="https://wa.me/919999999999" className="hover:text-brand">WhatsApp →</a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand">LinkedIn →</a>
                </li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl border border-[color:var(--color-border)] bg-white">
              <h3 className="font-display text-xl font-bold mb-3">What happens next</h3>
              <ol className="space-y-3 text-sm text-slate-600 list-decimal list-inside">
                <li>We reply within one business day.</li>
                <li>30-minute call to understand the business.</li>
                <li>You get a clear package recommendation.</li>
                <li>If it fits, we schedule and start.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-dark">{label}{required && <span className="text-brand"> *</span>}</span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full px-4 py-3 rounded-xl border border-[color:var(--color-border)] focus:outline-none focus:border-brand transition-colors"
      />
    </label>
  );
}

function TextArea({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-dark">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="mt-2 w-full px-4 py-3 rounded-xl border border-[color:var(--color-border)] focus:outline-none focus:border-brand transition-colors resize-none"
      />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-dark">{label}</span>
      <select
        name={name}
        className="mt-2 w-full px-4 py-3 rounded-xl border border-[color:var(--color-border)] focus:outline-none focus:border-brand bg-white"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
