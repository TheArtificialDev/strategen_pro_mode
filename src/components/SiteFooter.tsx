import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="font-display text-2xl font-extrabold tracking-tight text-dark">
            Strate<span className="text-brand">Gen</span>
          </span>
          <p className="mt-4 text-slate-500 max-w-sm text-sm leading-relaxed">
            Premium websites and lead systems for local service businesses in India. We build
            digital infrastructure that turns attention into enquiries.
          </p>
        </div>
        <div className="md:col-span-3">
          <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4">
            Studio
          </h5>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link to="/services" className="hover:text-brand">Services</Link></li>
            <li><Link to="/pricing" className="hover:text-brand">Pricing</Link></li>
            <li><Link to="/process" className="hover:text-brand">Process</Link></li>
            <li><Link to="/work" className="hover:text-brand">Work</Link></li>
            <li><Link to="/about" className="hover:text-brand">About</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4">
            Contact
          </h5>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><a href="mailto:hello@strategen.in" className="hover:text-brand">hello@strategen.in</a></li>
            <li><a href="https://wa.me/919999999999" className="hover:text-brand">WhatsApp</a></li>
            <li><a href="#" className="hover:text-brand">LinkedIn</a></li>
            <li><a href="#" className="hover:text-brand">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} StrateGen. All rights reserved.</p>
          <p className="font-medium tracking-wide uppercase">Systems over promises</p>
        </div>
      </div>
    </footer>
  );
}
