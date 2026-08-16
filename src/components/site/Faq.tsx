import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { siteContent } from "@/config/content";
import { SectionTitle } from "@/components/common/SectionTitle";

export function Faq() {
  const [open, setOpen] = useState(0);
  const content = siteContent.faq;

  return (
    <section id="faq" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionTitle eyebrow={content.eyebrow} title={content.title} />

        <div className="mt-8 space-y-3 sm:mt-10">
          {content.items.map((item, index) => {
            const expanded = open === index;

            return (
              <article
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  expanded
                    ? "border-blue-200 bg-blue-50/50"
                    : "border-slate-200 bg-white hover:border-blue-100"
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 p-4 text-left text-[15px] font-semibold leading-6 text-[#1D1D1F] sm:gap-5 sm:p-5 sm:text-base"
                  onClick={() => setOpen(expanded ? -1 : index)}
                  aria-expanded={expanded}
                >
                  <span>{item.question}</span>

                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${
                      expanded
                        ? "bg-[#0071E3] text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        expanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {expanded && (
                  <p className="px-4 pb-4 text-sm leading-6 text-slate-600 sm:px-5 sm:pb-5 sm:leading-7">
                    {item.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}