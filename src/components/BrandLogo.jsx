import logoImg from "../assets/images/logo/logo.png";

export default function BrandLogo({
  showText = true,
  showTagline = false,
  size = "md",
  theme = "dark-text",
  centered = false,
}) {
  const sizes = {
    xs: "h-7 w-7",
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-14 w-14",
    xl: "h-16 w-16",
  };

  const textColor =
    theme === "light-text"
      ? "text-[#F8F5EC]"
      : theme === "gold-text"
      ? "text-[#E7C673]"
      : theme === "ivory"
      ? "text-[#2C3E2D]"
      : theme === "obsidian"
      ? "text-[#EDF0ED]"
      : "text-[#052A0B]";

  const taglineColor =
    theme === "light-text" || theme === "gold-text"
      ? "text-[#C9A24D]"
      : theme === "ivory"
      ? "text-[#9E6B43]"
      : theme === "obsidian"
      ? "text-[#D6BA7C]"
      : "text-[#9B7228]";

  const ringColor =
    theme === "ivory"
      ? "ring-[#9E6B43]/50"
      : theme === "obsidian"
      ? "ring-[#D6BA7C]/50"
      : "ring-[#C9A24D]/70";

  return (
    <span
      className={`inline-flex items-center gap-3 ${
        centered ? "flex-col gap-2 text-center" : ""
      }`}
    >
      <img
        src={logoImg}
        alt="Raining Resort gold and forest green RR emblem"
        className={`${sizes[size] || sizes.md} shrink-0 rounded-full object-cover shadow-md ring-1 ${ringColor}`}
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-crest font-semibold tracking-[0.14em] uppercase ${
              size === "lg" || size === "xl"
                ? "text-base sm:text-lg"
                : size === "sm"
                ? "text-xs"
                : "text-sm sm:text-[15px]"
            } ${textColor}`}
          >
            Raining Resort
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[9px] font-medium tracking-[0.26em] uppercase ${taglineColor}`}
            >
              Igatpuri · Sanctuary
            </span>
          )}
        </span>
      )}
    </span>
  );
}
