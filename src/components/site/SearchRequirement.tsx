import { leadConfig } from "@/config/leads";
import { LeadForm } from "@/components/common/LeadForm";

export function SearchRequirement() {
  const copy = leadConfig.propertyEnquiry;

  return (
    <section id="search" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,.08)] lg:grid-cols-[.8fr_1.2fr]">
          {/* LEFT — INFORMATION */}
          <div className="relative overflow-hidden bg-[#EEF6FF] p-6 sm:p-10">
            <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-200/50 blur-2xl" />

            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#0071E3] sm:text-xs">
                {copy.eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.04em] text-[#1D1D1F] sm:text-4xl">
                {copy.title}
              </h2>

              <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-base">
                {copy.description}
              </p>

              <div className="mt-7 border-t border-blue-200/70 pt-4 sm:mt-10 sm:pt-5">
                <p className="text-sm font-medium text-[#1D1D1F]">
                  A more considered property search.
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Your details stay private and help us suggest more relevant
                  options.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="bg-white p-5 sm:p-8 lg:p-10">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}