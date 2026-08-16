import {
  CalendarCheck,
  FileCheck2,
  Search,
  ShieldCheck,
} from "lucide-react";

import { siteContent } from "@/config/content";
import { SectionTitle } from "@/components/common/SectionTitle";

const icons = {
  Search,
  ShieldCheck,
  CalendarCheck,
  FileCheck2,
};

export function Services() {
  const content = siteContent.services;

  return (
    <section id="services" className="bg-[#F5F5F7] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-4">
          {content.items.map((item) => {
            const Icon = icons[item.icon];

            return (
              <article
                key={item.title}
                className="group h-full rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_35px_rgba(15,23,42,.09)] sm:rounded-3xl sm:p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-[#0071E3] transition-all duration-300 group-hover:bg-[#0071E3] group-hover:text-white sm:h-11 sm:w-11">
                  <Icon size={20} />
                </span>

                <h3 className="mt-4 text-base font-semibold leading-6 tracking-[-.02em] text-[#1D1D1F] sm:mt-6 sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}