import { Check } from "lucide-react";

import { siteContent } from "@/config/content";
import { stats } from "@/config/stats";

export function About() {
  const content = siteContent.about;

  return (
    <section id="about" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:items-center lg:gap-20">
        {/* LEFT — ABOUT CONTENT */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.24em] text-[#0071E3] sm:text-xs">
            {content.eyebrow}
          </p>

          <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-[-.04em] text-[#1D1D1F] sm:text-5xl">
            {content.title}
          </h2>

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8">
            {content.description}
          </p>

          <ul className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
            {content.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-medium leading-6 text-slate-700"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-50 text-[#0071E3]">
                  <Check size={13} />
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — TRUST CARD */}
        <aside className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-[#F5F5F7] p-6 sm:rounded-[1.75rem] sm:p-9">
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-200/50 blur-3xl" />

          <div className="relative">
            <p className="inline-flex rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.18em] text-[#0071E3]">
              {content.eyebrow}
            </p>

            <p className="mt-5 text-lg font-semibold leading-7 tracking-[-.02em] text-[#1D1D1F] sm:mt-6 sm:text-xl sm:leading-8">
              {content.trustLabel}
            </p>

            <div className="mt-6 grid grid-cols-3 divide-x divide-slate-200 sm:mt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 px-2 first:pl-0 last:pr-0 sm:px-3"
                >
                  <p className="text-lg font-semibold tracking-[-.03em] text-[#1D1D1F] sm:text-xl">
                    {stat.number}
                  </p>

                  <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}