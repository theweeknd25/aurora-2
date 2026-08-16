import { ArrowRight } from "lucide-react";

import { siteContent } from "@/config/content";
import { SectionTitle } from "@/components/common/SectionTitle";

export function Process() {
  const content = siteContent.process;

  return (
    <section id="process" className="bg-[#F5F5F7] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description="A clear, more personal path from your first conversation to your new home."
        />

        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, index) => (
            <article
              key={item.number}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-3xl sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-[#0071E3]">
                  {item.number}
                </span>

                {index < content.items.length - 1 && (
                  <ArrowRight
                    size={17}
                    className="hidden text-slate-300 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-6 tracking-[-.02em] text-[#1D1D1F] sm:text-xl">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}