import { ArrowRight, ShieldCheck } from "lucide-react";

import { trackEvent } from "@/lib/track";
import { hero } from "@/config/hero";
import { stats } from "@/config/stats";
import { Button } from "@/components/common/Button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F5F5F7] pt-[76px] text-[#1D1D1F]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_24%,rgba(0,113,227,.13),transparent_25%),linear-gradient(180deg,#ffffff_0%,#F5F5F7_100%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:grid lg:min-h-[760px] lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-14 lg:py-20">
        {/* LEFT */}
        <div className="min-w-0">
          <p className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#0071E3]">
            {hero.badge}
          </p>

          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-.06em] sm:text-6xl lg:text-7xl">
            {hero.lines[0]}
            <br />
            {hero.lines[1]}
            <br />
            <span className="text-[#0071E3]">{hero.lines[2]}</span>
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-8 text-slate-600 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Button
              href={hero.primaryButton.href}
              onClick={() =>
                trackEvent("hero_primary_cta", {
                  button: hero.primaryButton.text,
                  location: "Hero",
                })
              }
            >
              {hero.primaryButton.text}
              <ArrowRight size={17} className="ml-2 shrink-0" />
            </Button>

            <Button
              href={hero.secondaryButton.href}
              variant="secondary"
              onClick={() =>
                trackEvent("hero_secondary_cta", {
                  button: hero.secondaryButton.text,
                  location: "Hero",
                })
              }
            >
              {hero.secondaryButton.text}
              <ArrowRight size={17} className="ml-2 shrink-0" />
            </Button>
          </div>

          <div className="mt-6 flex items-start gap-2 text-sm text-slate-500">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#0071E3]"
            />
            <span>
              Curated options • Clear advice • Personal property support
            </span>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-slate-200 sm:mt-14">
            {stats.map((item) => (
              <div key={item.label} className="min-w-0 pl-3 first:pl-0">
                <p className="text-xl font-semibold tracking-[-.03em] text-[#1D1D1F] sm:text-2xl">
                  {item.number}
                </p>
                <p className="mt-1 pr-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto mt-12 w-full max-w-md lg:mt-0 lg:max-w-none">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-200/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,.12)]">
            <img
              src={hero.image}
              alt="Modern residential property in Pune"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={800}
              height={600}
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover object-center"
            />
          </div>

          <div className="absolute -bottom-5 left-4 max-w-[calc(100%-2rem)] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl sm:left-6 sm:p-5">
            <p className="text-sm font-semibold text-[#1D1D1F]">
              A simpler way to find home
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              Personal guidance from shortlist to site visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}