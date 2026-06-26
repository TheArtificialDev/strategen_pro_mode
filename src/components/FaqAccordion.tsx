import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export type Faq = { q: string; a: string };

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={it.q}
            className="bg-white border border-[color:var(--color-border)] rounded-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full px-6 py-5 flex items-center justify-between gap-6 text-left"
            >
              <span className="font-semibold text-dark">{it.q}</span>
              {isOpen ? (
                <Minus className="size-4 text-brand shrink-0" />
              ) : (
                <Plus className="size-4 text-brand shrink-0" />
              )}
            </button>
            {isOpen && (
              <div className="px-6 pb-6 -mt-1 text-slate-600 leading-relaxed text-[15px]">
                {it.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
