import { developers } from "@/config/developers";

export function DeveloperMarquee() {
  return (
    <section className="overflow-hidden border-y border-slate-100 bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0071E3] sm:text-xs">
          Explore leading names
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#1D1D1F] sm:text-3xl">
          Developer brands worth exploring
        </h2>
      </div>

      <div className="mt-7 overflow-hidden sm:mt-9">
        <div className="marquee">
          <div className="marquee-track">
            {[...developers, ...developers].map((developer, index) => (
              <div
                key={`${developer.name}-${index}`}
                className="flex h-20 w-36 shrink-0 items-center justify-center px-2 sm:h-24 sm:w-48 sm:px-3"
              >
                <div className="flex h-14 w-32 items-center justify-center rounded-2xl border border-slate-200 bg-[#FBFBFD] px-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-950/5 sm:h-16 sm:w-40">
                  <img
                    src={developer.logo}
                    alt={`${developer.name} logo`}
                    loading="lazy"
                    decoding="async"
                    width={160}
                    height={80}
                    className="max-h-10 max-w-full object-contain opacity-80 grayscale transition-all duration-300 hover:scale-105 hover:grayscale-0 sm:max-h-11"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}