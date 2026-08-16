import { ArrowUpRight, BadgeCheck, ShieldCheck } from "lucide-react";

import { company } from "@/config/company";
import { siteContent } from "@/config/content";
import { Button } from "@/components/common/Button";

export function Verification() {
  const content = siteContent.verification;

  const hasRegistration = Boolean(
    company.mahaReraNumber && company.verificationQR
  );

  return (
    <section
      id="verification"
      className="bg-[#F5F5F7] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white sm:rounded-[1.75rem] lg:grid-cols-[1.25fr_.75fr]">
          <div className="p-6 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#0071E3] sm:text-xs">
              {content.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.04em] text-[#1D1D1F] sm:text-4xl">
              {content.title}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-base">
              {content.description}
            </p>

            {hasRegistration ? (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F5F5F7] p-3.5 sm:mt-8 sm:p-4">
                <BadgeCheck
                  className="shrink-0 text-[#0071E3]"
                  size={24}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-slate-500 sm:text-xs">
                    {content.certificateLabel}
                  </p>

                  <p className="mt-0.5 text-sm font-semibold text-[#1D1D1F] sm:mt-1 sm:text-base">
                    {company.mahaReraNumber}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3.5 sm:mt-8 sm:p-4">
                <ShieldCheck
                  className="shrink-0 text-[#0071E3]"
                  size={24}
                  aria-hidden="true"
                />

                <p className="text-sm leading-6 text-slate-600">
                  We encourage every buyer to independently review project
                  approvals and relevant documentation before booking.
                </p>
              </div>
            )}

            <Button
              href={company.certificate}
              variant="outline"
              className="mt-5 sm:mt-6"
            >
              {hasRegistration
                ? content.cta
                : "Visit MahaRERA portal"}
              <ArrowUpRight size={16} className="ml-2" />
            </Button>
          </div>

          <div className="flex flex-col items-center justify-center bg-[#EEF6FF] px-6 py-8 text-center sm:p-10">
            {hasRegistration ? (
              <>
                <div className="rounded-2xl bg-white p-3 shadow-sm">
                  <img
                    src={company.verificationQR}
                    alt="QR code for MahaRERA verification"
                    loading="lazy"
                    decoding="async"
                    width={128}
                    height={128}
                    className="h-24 w-24 object-contain sm:h-32 sm:w-32"
                  />
                </div>

                <p className="mt-5 text-sm font-semibold text-[#1D1D1F]">
                  Independent verification
                </p>

                <p className="mt-2 max-w-48 text-xs leading-5 text-slate-500">
                  Scan the code or use the registration number to check the
                  channel partner details.
                </p>
              </>
            ) : (
              <>
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-[#0071E3] shadow-sm">
                  <ShieldCheck size={29} aria-hidden="true" />
                </div>

                <p className="mt-5 text-lg font-semibold tracking-[-.02em] text-[#1D1D1F]">
                  Clarity before commitment
                </p>

                <p className="mt-2 max-w-52 text-sm leading-6 text-slate-600">
                  A considered home search begins with clear answers and the
                  right checks.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}