import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { projects } from "@/config/projects";

export function FeaturedProjects() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector<HTMLElement>(
      "[data-project-card]"
    );

    if (!card) return;

    const amount = card.offsetWidth + 20;

    sliderRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#F5F5F7] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0071E3] sm:text-xs">
            Featured homes
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-[#1D1D1F] sm:text-4xl lg:text-5xl">
            Homes to consider in Pune
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">
            Browse selected residences and find the option that fits your
            lifestyle, location and budget.
          </p>
        </div>

        <div className="mt-7 flex justify-end gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => slide("left")}
            aria-label="Previous project"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-[#1D1D1F] shadow-sm transition hover:border-[#0071E3] hover:text-[#0071E3]"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={() => slide("right")}
            aria-label="Next project"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-[#1D1D1F] shadow-sm transition hover:border-[#0071E3] hover:text-[#0071E3]"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <div
          ref={sliderRef}
          className="mt-5 flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
        >
          {projects.map((project) => (
            <article
              key={project.name}
              data-project-card
              className="group min-w-[calc(100%-12px)] snap-center overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,.07)] transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(15,23,42,.12)] lg:min-w-0"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={450}
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1D1D1F] shadow-sm backdrop-blur">
                  {project.price}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-semibold tracking-[-.03em] text-[#1D1D1F] sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                  {project.location}
                </p>

                <div className="mt-5 flex items-end justify-between gap-4 border-t border-slate-100 pt-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Developer
                    </p>

                    <p className="mt-1 truncate text-sm font-medium text-[#1D1D1F]">
                      {project.builder}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    aria-label={`Request details for ${project.name}`}
                    className="shrink-0 rounded-full bg-[#0071E3] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0077ED] hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 lg:hidden">
          Swipe to explore homes
        </p>
      </div>
    </section>
  );
}