import { Clock3, Mail, Phone } from "lucide-react";

import { company } from "@/config/company";
import { siteContent } from "@/config/content";
import { LeadForm } from "@/components/common/LeadForm";

export function Contact() {
  const content = siteContent.contact;

  return (
    <section id="contact" className="bg-[#F5F5F7] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-20">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#0071E3] sm:text-xs">
            {content.eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.04em] text-[#1D1D1F] sm:text-5xl">
            {content.title}
          </h2>

          <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-base">
            {content.description}
          </p>

          <div className="mt-7 space-y-4 text-sm text-slate-700 sm:mt-8">
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-3 transition hover:text-[#0071E3]"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0071E3] shadow-sm">
                <Phone size={16} />
              </span>

              <span>{company.phone}</span>
            </a>

            <a
              href={`mailto:${company.email}`}
              className="flex min-w-0 items-center gap-3 transition hover:text-[#0071E3]"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0071E3] shadow-sm">
                <Mail size={16} />
              </span>

              <span className="min-w-0 break-all">{company.email}</span>
            </a>

            <p className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0071E3] shadow-sm">
                <Clock3 size={16} />
              </span>

              <span>{company.workingHours}</span>
            </p>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,.08)] sm:rounded-[1.75rem] sm:p-9">
          <LeadForm
            source={content.source}
            submitLabel={content.submitLabel}
          />
        </div>
      </div>
    </section>
  );
}