import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: "canopy-mist",
    eyebrow: "Monsoon Sanctuary",
    title: "Wake up to mist, canopy rain, and quiet hills.",
    subtitle: "Glass-roofed cabins, heated plunge decks, and acoustic shelter.",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1600&q=80",
    alt: "Rainforest canopy in morning mist",
    ctaLabel: "Explore Rooms",
    ctaTo: "/room",
  },
  {
    id: "glass-pavilion",
    eyebrow: "Weddings & Retreats",
    title: "Celebrate under rain-lit glass pavilions.",
    subtitle: "Weatherproof courtyards, custom menus, and dedicated planners.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80",
    alt: "Illuminated banquet hall for events",
    ctaLabel: "View Banquets",
    ctaTo: "/banquet",
  },
  {
    id: "ridge-rituals",
    eyebrow: "Wellness & Culinary",
    title: "Cedar steam baths, chai tastings, and ridge walks.",
    subtitle: "Curated rainy-day experiences designed for slow recovery.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
    alt: "Resort pool villa surrounded by greenery",
    ctaLabel: "See Experiences",
    ctaTo: "/experience",
  },
];

export default function HeroCarousel({ intervalMs = 6000, children }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, paused]);

  const current = slides[activeIndex];

  return (
    <section
      className="relative overflow-hidden bg-[#0b2624] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured resort highlights"
    >
      {/* Slide Images */}
      <div className="relative min-h-[540px] sm:min-h-[580px]">
        {slides.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-45" : "pointer-events-none opacity-0"
            }`}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09201e]/90 via-[#09201e]/55 to-[#09201e]/35"
          aria-hidden="true"
        />

        {/* Slide Content + Optional Booking Bar */}
        <div className="relative mx-auto flex min-h-[540px] max-w-6xl flex-col justify-between gap-8 px-4 py-14 sm:min-h-[580px] sm:py-16">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9ad4ce]">
                {current.eyebrow}
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                {current.title}
              </h1>
              <p className="text-[#dcebe8] sm:text-lg">{current.subtitle}</p>
              <div className="pt-2">
                <Link
                  to={current.ctaTo}
                  className="inline-flex items-center rounded-full bg-[#0f6b64] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c5650]"
                >
                  {current.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Prev / Next Controls */}
            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-black/55"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-black/55"
              >
                →
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {children}

            {/* Dots + Mobile Arrows */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => goTo(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex ? "w-8 bg-[#9ad4ce]" : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous slide"
                  className="rounded-full border border-white/30 bg-black/35 px-3 py-1 text-sm"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next slide"
                  className="rounded-full border border-white/30 bg-black/35 px-3 py-1 text-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}