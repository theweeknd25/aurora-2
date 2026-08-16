import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { company } from "@/config/company";
import { navigation } from "@/config/navigation";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B1F3A]/95 shadow-[0_2px_20px_rgba(15,23,42,.16)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${company.name} home`}
        >
          <img
            src={company.logo}
            alt={company.name}
            width={56}
            height={56}
            className="h-12 w-12 shrink-0 object-contain lg:h-14 lg:w-14"
          />

          <div className="min-w-0">
            <p className="truncate text-lg font-semibold tracking-[-0.015em] text-white lg:text-xl">
              {company.name}
            </p>

            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-200">
              Pune Property Advisory
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0071E3] hover:text-white lg:inline-flex"
        >
          Book a Site Visit
          <ArrowRight size={16} />
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="grid h-11 w-11 place-items-center rounded-xl text-white transition hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0B1F3A] px-5 pb-5 lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="border-b border-white/10 py-4 text-sm font-medium text-slate-200 transition hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#0071E3] hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              Book a Site Visit
              <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}