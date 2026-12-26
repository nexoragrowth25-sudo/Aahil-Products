interface SectionLabelProps {
  index?: string;
  label: string;
  theme?: "light" | "dark";
}

export function SectionLabel({ label, theme = "light" }: SectionLabelProps) {
  return (
    <p
      className={`text-[12.5px] font-medium tracking-[0.01em] ${
        theme === "dark" ? "text-white/60" : "text-[#7A7E84]"
      }`}
    >
      {label}
    </p>
  );
}
