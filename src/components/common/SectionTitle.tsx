interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  tone?: "light" | "dark";
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  center = true,
  tone = "dark",
}: SectionTitleProps) {
  const titleColor = tone === "light" ? "text-white" : "text-[#1D1D1F]";
  const descriptionColor =
    tone === "light" ? "text-slate-300" : "text-slate-600";

  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <p
          className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] sm:text-xs ${
            tone === "light" ? "text-blue-200" : "text-[#0071E3]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-[15px] leading-7 sm:mt-5 sm:text-base sm:leading-8 ${descriptionColor} ${
            center ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
