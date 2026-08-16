import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "inline-flex min-h-11 items-center justify-center rounded-full bg-[#0071E3] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0077ED] hover:shadow-lg hover:shadow-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
      : variant === "outline"
        ? "inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#1D1D1F] transition-all duration-300 hover:border-[#0071E3] hover:bg-blue-50 hover:text-[#0071E3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
        : "inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#1D1D1F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0071E3] hover:bg-blue-50 hover:text-[#0071E3]";

  const disabledClasses = disabled
    ? "pointer-events-none cursor-not-allowed opacity-60"
    : "";

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        onClick={onClick}
        aria-disabled={disabled}
        className={`${classes} ${disabledClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${classes} ${disabledClasses} ${className}`}
    >
      {children}
    </button>
  );
}