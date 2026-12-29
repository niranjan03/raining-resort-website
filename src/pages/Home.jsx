import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import BookingForm from "../components/BookingForm";
import GalleryLightbox from "../components/GalleryLightbox";
import { Icon } from "../components/Icons";
import {
  CURRENT_YEAR,
  contactInfo,
  heroImages,
  rooms,
  roomCategories,
  aboutStories,
  facilitiesAndExperiences,
  diningData,
  mealPlans,
  resortStats,
  testimonials,
  galleryCategories,
  galleryItems,
} from "../data/resortData";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#rooms", label: "Rooms" },
  { href: "#dining", label: "Dining" },
  { href: "#experiences", label: "Experiences" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Home({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roomFilter, setRoomFilter] = useState("All");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredRooms =
    roomFilter === "All"
      ? rooms
      : rooms.filter((r) => r.category === roomFilter);

  const filteredGallery =
    galleryFilter === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === galleryFilter);

  return (
    <div className="min-h-screen bg-[#F3F7F6] text-[#122624]">
      {/* ─── HEADER 01: Frosted Glass-to-Mist Luxury Single-Row Bar ─── */}
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#CFE0DC] bg-[#F3F7F6]/95 shadow-sm backdrop-blur-md"
            : "bg-gradient-to-b from-[#052A0B]/75 via-[#052A0B]/35 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#hero" aria-label="Raining Resort Home">
            <BrandLogo
              size="md"
              showTagline
              theme={scrolled ? "dark-text" : "light-text"}
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold uppercase tracking-[0.16em] transition ${
                  scrolled
                    ? "text-[#122624]/80 hover:text-[#C4933A]"
                    : "text-white/90 hover:text-[#E0BD6D]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenInquiry("Luxury Stay Inquiry")}
              className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] shadow-sm transition sm:inline-flex ${
                scrolled
                  ? "bg-[#052A0B] text-white ring-1 ring-[#C9A24D]/50 hover:bg-[#0E3614]"
                  : "bg-gold-gradient text-[#052A0B] hover:brightness-105"
              }`}
            >
              Book Stay
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex rounded-full p-2 transition lg:hidden ${
                scrolled
                  ? "border border-[#CFE0DC] bg-white text-[#052A0B]"
                  : "border border-white/30 bg-[#052A0B]/50 text-white backdrop-blur"
              }`}
            >
              <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-b border-[#CFE0DC] bg-white px-6 py-5 shadow-xl lg:hidden">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#F3F7F6] py-2 text-sm font-medium text-[#122624] transition hover:text-[#C4933A]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Luxury Stay Inquiry");
                }}
                className="mt-2 rounded-full bg-[#052A0B] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Book Your Stay
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ─── HERO 01: Full-Bleed Sanctuary + Floating Quick-Search Bar ─── */}
        <section
          id="hero"
          className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden bg-[#052A0B] pt-28"
        >
          <img
            src={heroImages.emerald}
            alt="Raining Resort infinity pool surrounded by lush misty rainforest hills"
            className="animate-gentle-zoom absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#052A0B]/92 via-[#052A0B]/48 to-[#052A0B]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#052A0B]/70 via-transparent to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
            <div className="animate-soft-fade-up max-w-3xl space-y-6 pb-10">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-10 bg-[#C9A24D]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E0BD6D]">
                  Igatpuri · 18-Acre Monsoon Sanctuary
                </span>
              </div>
              <h1 className="font-serif-luxury text-5xl font-medium leading-[1.06] text-white sm:text-6xl lg:text-7xl">
                Stay Where the <span className="italic text-[#E0BD6D]">Rain</span> Meets Luxury
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#E4EEEC] sm:text-lg">
                An intimate forest retreat of glass-walled suites, heated horizon pools,
                holistic wellness rituals, and seasonal Sahyadri dining — just two hours
                from Mumbai.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry("Luxury Stay Reservation")}
                  className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#052A0B] shadow-lg transition hover:scale-[1.02] hover:brightness-105"
                >
                  Book Your Stay
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-[#C9A24D] hover:bg-white/20"
                >
                  Explore Rooms
                </a>
              </div>
            </div>

            {/* Bottom Floating Glass Reservation Ribbon */}
            <div className="grid gap-3 rounded-2xl border border-[#C9A24D]/35 bg-[#052A0B]/75 p-4 text-white shadow-2xl backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5 lg:items-center">
              <div className="flex items-center gap-3 px-2">
                <Icon name="calendar" className="h-4 w-4 shrink-0 text-[#C9A24D]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Check-In
                  </p>
                  <p className="text-sm font-medium">{contactInfo.checkIn}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-white/15 px-2 lg:border-l lg:pl-4">
                <Icon name="clock" className="h-4 w-4 shrink-0 text-[#C9A24D]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Check-Out
                  </p>
                  <p className="text-sm font-medium">{contactInfo.checkOut}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-white/15 px-2 lg:border-l lg:pl-4">
                <Icon name="mapPin" className="h-4 w-4 shrink-0 text-[#C9A24D]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Location
                  </p>
                  <p className="text-sm font-medium">NH-3, Igatpuri</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-white/15 px-2 lg:border-l lg:pl-4">
                <Icon name="star" className="h-4 w-4 shrink-0 text-[#C9A24D]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Guest Rating
                  </p>
                  <p className="text-sm font-medium">4.9 / 5 · Luxury</p>
                </div>
              </div>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#052A0B] transition hover:bg-[#E0BD6D]"
              >
                Check Dates
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── ABOUT: Alternating Image & Content Story Layouts ─── */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
              About Raining Resort
            </p>
            <h2 className="font-serif-luxury mt-3 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
              Nature, Wellness &amp; Quiet Grandeur
            </h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#C9A24D]/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C4933A]" />
              <span className="h-px w-12 bg-[#C9A24D]/70" />
            </div>
          </div>

          <div className="space-y-20">
            {aboutStories.map((story, idx) => (
              <div
                key={story.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={`relative ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="overflow-hidden rounded-3xl border border-[#CFE0DC] bg-white p-2 shadow-lg">
                    <img
                      src={story.image}
                      alt={story.alt}
                      loading="lazy"
                      className="h-[340px] w-full rounded-2xl object-cover transition duration-700 hover:scale-[1.03] sm:h-[420px]"
                    />
                  </div>
                  <div
                    className={`hidden sm:block absolute -bottom-5 rounded-2xl border border-[#C9A24D]/50 bg-[#052A0B] px-6 py-4 text-white shadow-xl ${
                      idx % 2 === 1 ? "-left-5" : "-right-5"
                    }`}
                  >
                    <p className="font-serif-luxury text-2xl font-semibold text-[#E0BD6D]">
                      {idx === 0 ? "18 Acres" : "36 Suites"}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">
                      {idx === 0 ? "Protected Cloud-Forest" : "Bespoke Hospitality"}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C4933A]">
                    {story.eyebrow}
                  </p>
                  <h3 className="font-serif-luxury text-3xl font-semibold leading-snug text-[#052A0B] sm:text-4xl">
                    {story.title}
                  </h3>
                  <p className="leading-relaxed text-[#455C59]">{story.description}</p>
                  <ul className="grid gap-3 pt-2 sm:grid-cols-1">
                    {story.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-3 rounded-xl border border-[#CFE0DC] bg-white px-4 py-3 text-sm font-medium text-[#122624]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#052A0B] text-[#E0BD6D]">
                          <Icon name="check" className="h-3.5 w-3.5" />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={idx === 0 ? "/about" : "/banquet"}
                      className="inline-flex items-center gap-2 border-b border-[#C4933A] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#052A0B] transition hover:text-[#C4933A]"
                    >
                      {idx === 0 ? "Discover Our Heritage" : "Explore Weddings & Banquets"}
                      <Icon name="arrowRight" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── ROOMS & SUITES ─── */}
        <section id="rooms" className="border-y border-[#CFE0DC] bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
                  Accommodations
                </p>
                <h2 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
                  Rooms, Villas &amp; Suites
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter rooms by category"
              >
                {roomCategories.map((cat) => {
                  const active = roomFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setRoomFilter(cat)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                        active
                          ? "bg-[#052A0B] text-white shadow-sm ring-1 ring-[#C9A24D]/50"
                          : "border border-[#CFE0DC] bg-[#F3F7F6] text-[#455C59] hover:border-[#0E3614] hover:text-[#052A0B]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredRooms.map((room) => (
                <article
                  key={room.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#CFE0DC] bg-[#F3F7F6]/60 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C9A24D] hover:bg-white hover:shadow-xl"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      loading="lazy"
                      className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-[#C9A24D]/60 bg-[#052A0B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E0BD6D] backdrop-blur-sm">
                      {room.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
                          {room.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#455C59]">
                          {room.size} · {room.capacity} · {room.view}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#455C59]">
                      {room.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {room.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-full border border-[#CFE0DC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#122624]"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between border-t border-[#CFE0DC] pt-5">
                      <div>
                        <span className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
                          {room.rate}
                        </span>
                        <span className="ml-1 text-xs text-[#455C59]">
                          {room.rateNote}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(room.name)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#052A0B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#0E3614]"
                      >
                        Book
                        <Icon name="arrowRight" className="h-3.5 w-3.5" />
                      </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FACILITIES & EXPERIENCES ─── */}
        <section
          id="experiences"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
              Facilities &amp; Experiences
            </p>
            <h2 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
              Curated Rituals for Every Season
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#455C59] sm:text-base">
              Restore equilibrium through spa sanctuary therapies, heated waters, mindful
              terraces, and guided Sahyadri explorations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilitiesAndExperiences.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-[#CFE0DC] bg-white shadow-sm transition duration-300 hover:border-[#C9A24D] hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052A0B]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A24D]/60 bg-[#052A0B]/85 text-[#E0BD6D] backdrop-blur-sm">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </div>
                  <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#052A0B]">
                    {item.duration}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C4933A]">
                    {item.category}
                  </p>
                  <h3 className="font-serif-luxury mt-1 text-2xl font-semibold text-[#052A0B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#455C59]">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(item.title)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#052A0B] transition hover:text-[#C4933A]"
                  >
                    Reserve Experience
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─── DINING SPOTLIGHT: Rich Forest Green Full-Width Band ─── */}
        <section id="dining" className="relative overflow-hidden bg-[#052A0B] py-20 text-white lg:py-28">
          <div
            className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#C4933A]/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A24D]">
                  {diningData.eyebrow}
                </p>
                <h2 className="font-serif-luxury text-4xl font-semibold leading-tight text-white sm:text-5xl">
                  {diningData.venueName}
                </h2>
                <p className="font-serif-luxury text-xl italic text-[#E0BD6D]">
                  {diningData.headline}
                </p>
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  {diningData.description}
                </p>

                <div className="divide-y divide-white/10 rounded-2xl border border-[#C9A24D]/30 bg-[#0E3614]/65 p-5">
                  {diningData.signatures.map((dish) => (
                    <div
                      key={dish.name}
                      className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <div>
                        <h4 className="font-serif-luxury text-lg font-semibold text-white">
                          {dish.name}
                        </h4>
                        <p className="text-xs text-white/65">{dish.note}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#C9A24D]/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E0BD6D]">
                        {dish.course}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry("Table Reservation — The Canopy Room")}
                    className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#052A0B] transition hover:brightness-105"
                  >
                    Reserve a Table
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-white/65">{diningData.hours}</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#C9A24D]/35 sm:col-span-2">
                  <img
                    src={diningData.primaryImage}
                    alt="Warm candlelit interior of The Canopy Room restaurant"
                    loading="lazy"
                    className="h-72 w-full object-cover sm:h-80"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#C9A24D]/25">
                  <img
                    src={diningData.secondaryImage}
                    alt="Seasonal gourmet dish plated with local herbs"
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-[#C9A24D]/35 bg-[#0E3614] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
                    Flexible Meal Plans
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-white/80">
                    {mealPlans.map((mp) => (
                      <div key={mp.id} className="flex items-center justify-between">
                        <span>{mp.name}</span>
                        <span className="text-[#E0BD6D]">{mp.badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STATISTICS & TESTIMONIALS ─── */}
        <section className="border-b border-[#CFE0DC] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Resort Statistics Bar */}
            <div className="mb-16 grid grid-cols-2 gap-6 rounded-3xl border border-[#CFE0DC] bg-[#F3F7F6] p-8 md:grid-cols-4">
              {resortStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif-luxury text-3xl font-semibold text-[#052A0B] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#455C59]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mb-12 max-w-xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
                Guest Reflections
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B]">
                Stories Left in the Rain
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col rounded-2xl border border-[#CFE0DC] bg-[#F8FBFA] p-6 shadow-sm transition hover:border-[#C9A24D] hover:shadow-md"
                >
                  <div className="mb-4 flex items-center gap-0.5 text-[#C4933A]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon key={i} name="star" className="h-4 w-4" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm italic leading-relaxed text-[#122624]">
                    “{t.quote}”
                  </p>
                  <footer className="mt-5 border-t border-[#CFE0DC] pt-4">
                    <p className="font-serif-luxury text-lg font-semibold text-[#052A0B]">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-[#455C59]">
                      {t.origin} · {t.stay}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ─── GALLERY: Responsive Masonry Grid with Lightbox ─── */}
        <section
          id="gallery"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
                Visual Journal
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
                Moments at Raining Resort
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    galleryFilter === cat
                      ? "bg-[#052A0B] text-white"
                      : "border border-[#CFE0DC] bg-white text-[#455C59] hover:border-[#0E3614]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid auto-rows-[210px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredGallery.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-[#CFE0DC] bg-[#052A0B] text-left focus-visible:ring-2 focus-visible:ring-[#C9A24D] ${
                  galleryFilter === "All" ? img.span : ""
                }`}
              >
                <img
                  src={img.image}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052A0B]/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E0BD6D]">
                      {img.category}
                    </p>
                    <p className="font-serif-luxury text-lg leading-tight">
                      {img.title}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Icon name="maximize" className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── CONTACT & BOOKING ─── */}
        <section id="contact" className="border-t border-[#CFE0DC] bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
                  Contact &amp; Directions
                </p>
                <h2 className="font-serif-luxury text-4xl font-semibold text-[#052A0B]">
                  Find Us Above the Clouds
                </h2>
                <p className="text-sm leading-relaxed text-[#455C59]">
                  Conveniently situated on the Mumbai–Nashik Highway (NH-3), 500 metres before
                  Ghoti toll naka. Our concierge gladly arranges private car transfers and
                  curated arrival rituals.
                </p>

                <div className="space-y-4 rounded-2xl border border-[#CFE0DC] bg-[#F3F7F6] p-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-[#C4933A]" />
                    <address className="not-italic leading-relaxed text-[#122624]">
                      {contactInfo.address}
                    </address>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-[#C4933A]" />
                    <div className="flex flex-col gap-1">
                      {contactInfo.phones.map((p) => (
                        <a
                          key={p.display}
                          href={p.href}
                          className="font-medium text-[#052A0B] hover:text-[#C4933A]"
                        >
                          {p.display}{" "}
                          <span className="text-xs font-normal text-[#455C59]">
                            ({p.label})
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="mail" className="h-5 w-5 shrink-0 text-[#C4933A]" />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-medium text-[#052A0B] hover:text-[#C4933A]"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                {/* Location Map */}
                <div className="overflow-hidden rounded-2xl border border-[#CFE0DC] shadow-sm">
                  <iframe
                    title="Raining Resort Igatpuri Location Map"
                    src={contactInfo.mapEmbedUrl}
                    className="h-56 w-full border-0"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between bg-[#F3F7F6] px-4 py-2.5 text-xs">
                    <span className="text-[#455C59]">{contactInfo.coordinates}</span>
                    <a
                      href={contactInfo.mapLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#052A0B] hover:text-[#C4933A]"
                    >
                      Open in Maps →
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <BookingForm theme="emerald" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER 01: Deep Forest Green Luxury Multi-Column + Gold CTA Strip ─── */}
      <footer className="bg-[#052A0B] text-white">
        <div className="border-b border-[#C9A24D]/25 bg-[#0E3614]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E0BD6D]">
                Begin Your Retreat
              </p>
              <h3 className="font-serif-luxury mt-1 text-2xl font-medium sm:text-3xl">
                Ready to wake up inside the Sahyadri mist?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry("Direct Booking CTA")}
              className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#052A0B] transition hover:brightness-105"
            >
              Book Your Stay
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <BrandLogo size="lg" showTagline theme="light-text" />
            <p className="text-sm leading-relaxed text-white/70">
              A sanctuary of forest stillness, heated waters, holistic wellness, and
              rain-lit dining in the heart of Igatpuri.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {["instagram", "facebook", "youtube"].map((s) => (
                <a
                  key={s}
                  href="#contact"
                  aria-label={`Follow on ${s}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/40 text-[#E0BD6D] transition hover:bg-[#C9A24D] hover:text-[#052A0B]"
                >
                  <Icon name={s} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-[#E0BD6D]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
              Preview Concepts
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="text-[#E0BD6D] font-medium">
                  01 · Emerald Sanctuary
                </Link>
              </li>
              <li>
                <Link to="/home-2" className="hover:text-[#E0BD6D]">
                  02 · Royal Crest
                </Link>
              </li>
              <li>
                <Link to="/home-3" className="hover:text-[#E0BD6D]">
                  03 · Ivory Conservatory
                </Link>
              </li>
              <li>
                <Link to="/home-4" className="hover:text-[#E0BD6D]">
                  04 · Monsoon Obsidian
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
              Contact Desk
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {contactInfo.phones.map((p) => (
                <li key={p.display}>
                  <a href={p.href} className="hover:text-[#E0BD6D]">
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#E0BD6D]">
                  {contactInfo.email}
                </a>
              </li>
              <li className="text-xs leading-relaxed text-white/55">
                {contactInfo.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55">
          © {CURRENT_YEAR} Raining Resort · Igatpuri, Maharashtra. Crafted for
          refined monsoon hospitality.
        </div>
      </footer>

      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
