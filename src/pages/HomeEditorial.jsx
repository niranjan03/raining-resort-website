import { useState } from "react";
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

export default function HomeEditorial({ onOpenInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roomFilter, setRoomFilter] = useState("All");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredRooms =
    roomFilter === "All"
      ? rooms
      : rooms.filter((r) => r.category === roomFilter);

  const filteredGallery =
    galleryFilter === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === galleryFilter);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E241E]">
      {/* ─── HEADER 03: Minimalist Editorial Boutique Header ─── */}
      <header className="sticky top-0 z-30 border-b border-[#DED7C9] bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-10">
            <a href="#hero" aria-label="Raining Resort Home">
              <BrandLogo size="sm" theme="ivory" />
            </a>
            <nav className="hidden items-center gap-6 lg:flex">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C635A] transition hover:text-[#2C3E2D]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={contactInfo.phones[0].href}
              className="hidden text-xs text-[#5C635A] transition hover:text-[#9E6B43] xl:inline"
            >
              {contactInfo.phones[0].display}
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry("Ivory Conservatory Stay")}
              className="hidden border-b border-[#2C3E2D] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C3E2D] transition hover:border-[#9E6B43] hover:text-[#9E6B43] sm:inline-block"
            >
              Book a Stay
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex border border-[#DED7C9] p-2 text-[#2C3E2D] lg:hidden"
            >
              <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-[#DED7C9] bg-[#FAF7F2] px-6 py-5 lg:hidden">
            <div className="flex flex-col space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#DED7C9]/70 py-2 text-xs uppercase tracking-[0.2em] text-[#2C3E2D]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Ivory Conservatory Stay");
                }}
                className="mt-2 bg-[#2C3E2D] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2]"
              >
                Book Your Stay
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* ─── HERO 03: Asymmetric 60/40 Editorial Split with Arched Visual ─── */}
        <section
          id="hero"
          className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-14"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-soft-fade-up space-y-7 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#9E6B43]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9E6B43]">
                  A Slow Sanctuary · Igatpuri
                </span>
              </div>

              <h1 className="font-serif-luxury text-5xl font-normal leading-[1.04] tracking-tight text-[#2C3E2D] sm:text-6xl lg:text-[74px]">
                Stay Where the <span className="italic text-[#9E6B43]">Rain</span> Meets Luxury
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-[#5C635A] sm:text-lg">
                An unhurried botanical hideaway sculpted from natural stone, warm teak,
                and rain-washed glass overlooking eighteen quiet acres of Sahyadri hills.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry("Editorial Retreat Inquiry")}
                  className="bg-[#2C3E2D] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF7F2] transition hover:bg-[#1E2C1F]"
                >
                  Book Your Stay
                </button>
                <a
                  href="#rooms"
                  className="border border-[#2C3E2D]/30 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2C3E2D] transition hover:border-[#2C3E2D]"
                >
                  Explore Rooms
                </a>
              </div>

              {/* Quiet Editorial Micro-Highlights */}
              <div className="grid max-w-lg grid-cols-3 gap-6 border-t border-[#DED7C9] pt-8">
                {resortStats.slice(0, 3).map((st) => (
                  <div key={st.label}>
                    <p className="font-serif-luxury text-2xl text-[#2C3E2D] sm:text-3xl">
                      {st.value}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#5C635A]">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="overflow-hidden rounded-t-[200px] border border-[#DED7C9] bg-white p-2.5 shadow-sm">
                <img
                  src={heroImages.ivory}
                  alt="Misty rainforest canopy leaves framing Raining Resort"
                  className="animate-gentle-zoom h-[420px] w-full rounded-t-[190px] object-cover sm:h-[540px]"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 hidden max-w-[210px] border border-[#DED7C9] bg-white p-4 shadow-md sm:block">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9E6B43]">
                  Monsoon Note
                </p>
                <p className="font-serif-luxury mt-1 text-base italic leading-snug text-[#2C3E2D]">
                  “Heated cedar decks &amp; rain-sheltered courtyards year-round.”
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── ABOUT: Offset Editorial Magazine Spreads ─── */}
        <section id="about" className="bg-[#F0EBE1] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="space-y-24">
              {aboutStories.map((story, idx) => (
                <div
                  key={story.id}
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <div className="overflow-hidden bg-white p-2 shadow-sm">
                      <img
                        src={story.image}
                        alt={story.alt}
                        loading="lazy"
                        className="h-[340px] w-full object-cover transition duration-700 hover:scale-[1.03] sm:h-[460px]"
                      />
                    </div>
                  </div>
                  <div className="space-y-5 lg:col-span-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                      Chapter 0{idx + 1} — {story.eyebrow}
                    </p>
                    <h2 className="font-serif-luxury text-3xl font-normal leading-snug text-[#2C3E2D] sm:text-4xl">
                      {story.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#5C635A] sm:text-base">
                      {story.description}
                    </p>
                    <ul className="space-y-2 border-t border-[#DED7C9] pt-5">
                      {story.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-3 text-sm text-[#2C3E2D]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#9E6B43]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── ROOMS: Clean Minimal Portrait Grid ─── */}
        <section id="rooms" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#DED7C9] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                The Collection
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-normal text-[#2C3E2D] sm:text-5xl">
                Rooms &amp; Private Suites
              </h2>
            </div>
            <div className="flex flex-wrap gap-5">
              {roomCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRoomFilter(cat)}
                  className={`pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                    roomFilter === cat
                      ? "border-b-2 border-[#9E6B43] text-[#2C3E2D]"
                      : "text-[#5C635A] hover:text-[#2C3E2D]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <article key={room.id} className="group flex flex-col">
                <div className="overflow-hidden bg-[#EFECE4]">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E6B43]">
                    <span>{room.category}</span>
                    <span>{room.size}</span>
                  </div>
                  <h3 className="font-serif-luxury mt-2 text-2xl font-medium text-[#2C3E2D]">
                    {room.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C635A]">
                    {room.summary}
                  </p>
                  <p className="mt-3 text-xs text-[#5C635A]">
                    {room.amenities.join(" · ")}
                  </p>
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between border-t border-[#DED7C9] pt-4">
                    <span className="font-serif-luxury text-xl text-[#2C3E2D]">
                      {room.rate} <span className="text-xs text-[#5C635A]">{room.rateNote}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(room.name)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C3E2D] transition hover:text-[#9E6B43]"
                    >
                      Reserve
                      <Icon name="arrowRight" className="h-3.5 w-3.5" />
                    </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─── EXPERIENCES: Calm Airy Editorial Rows ─── */}
        <section id="experiences" className="border-y border-[#DED7C9] bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-14 max-w-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                Experiences &amp; Wellness
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-normal text-[#2C3E2D] sm:text-5xl">
                Quiet Hours &amp; Wild Trails
              </h2>
            </div>

            <div className="grid gap-10 md:grid-cols-2">
              {facilitiesAndExperiences.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 border-b border-[#DED7C9] pb-8 sm:flex-row sm:items-start"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-32 w-full shrink-0 object-cover sm:h-28 sm:w-36"
                  />
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#9E6B43]">
                      <span>{item.category}</span>
                      <span>{item.duration}</span>
                    </div>
                    <h3 className="font-serif-luxury text-2xl text-[#2C3E2D]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5C635A]">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(item.title)}
                      className="pt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C3E2D] underline underline-offset-4 hover:text-[#9E6B43]"
                    >
                      Arrange With Concierge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── DINING: Sunlit Olive & Alabaster Table Story ─── */}
        <section id="dining" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                {diningData.eyebrow}
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#2C3E2D] sm:text-5xl">
                {diningData.venueName}
              </h2>
              <p className="text-sm leading-relaxed text-[#5C635A]">
                {diningData.description}
              </p>
              <div className="space-y-3 border-t border-[#DED7C9] pt-5">
                {diningData.signatures.map((d) => (
                  <div key={d.name} className="flex justify-between gap-4 text-sm">
                    <span className="font-serif-luxury text-lg text-[#2C3E2D]">
                      {d.name}
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-[#9E6B43]">
                      {d.course}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry("Dining Table Reservation")}
                className="bg-[#2C3E2D] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] transition hover:bg-[#9E6B43]"
              >
                Reserve a Table
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <img
                src={diningData.primaryImage}
                alt="Restaurant dining setting"
                loading="lazy"
                className="h-72 w-full object-cover sm:col-span-2 sm:h-96"
              />
              <img
                src={diningData.secondaryImage}
                alt="Seasonal plated dish"
                loading="lazy"
                className="h-52 w-full object-cover"
              />
              <div className="flex flex-col justify-center bg-[#2C3E2D] p-7 text-[#FAF7F2]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DED7C9]">
                  Daily Service
                </p>
                <p className="font-serif-luxury mt-2 text-2xl italic">
                  From orchard breakfast to hearth-side supper.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#DED7C9]/80">
                  {diningData.hours}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS: Serene Pull-Quote Editorial Grid ─── */}
        <section className="bg-[#F0EBE1] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                Guest Journal
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-normal text-[#2C3E2D]">
                Impressions of Stillness
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <blockquote key={t.id} className="flex flex-col bg-white p-7 shadow-sm">
                  <div className="mb-4 flex gap-0.5 text-[#9E6B43]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon key={i} name="star" className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <p className="flex-1 font-serif-luxury text-lg italic leading-relaxed text-[#2C3E2D]">
                    “{t.quote}”
                  </p>
                  <footer className="mt-5 border-t border-[#DED7C9] pt-4 text-xs">
                    <p className="font-semibold text-[#2C3E2D]">{t.name}</p>
                    <p className="text-[#5C635A]">{t.origin}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ─── GALLERY: Calm White-Bordered Editorial Grid ─── */}
        <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                Photography
              </p>
              <h2 className="font-serif-luxury mt-1 text-4xl font-normal text-[#2C3E2D]">
                Gallery
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`text-[11px] font-medium uppercase tracking-[0.16em] ${
                    galleryFilter === cat
                      ? "border-b border-[#9E6B43] text-[#2C3E2D]"
                      : "text-[#5C635A]"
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
                className={`group relative overflow-hidden bg-white p-1.5 shadow-sm ${
                  galleryFilter === "All" ? img.span : ""
                }`}
              >
                <img
                  src={img.image}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-1.5 bottom-1.5 bg-[#FAF7F2]/90 px-3 py-2 text-left opacity-0 transition group-hover:opacity-100">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#9E6B43]">
                    {img.category}
                  </p>
                  <p className="font-serif-luxury text-base text-[#2C3E2D]">{img.title}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── CONTACT & BOOKING ─── */}
        <section id="contact" className="bg-[#EFECE4] py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E6B43]">
                Write or Visit
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#2C3E2D]">
                Begin Your Stay
              </h2>
              <p className="text-sm leading-relaxed text-[#5C635A]">
                {contactInfo.address}
              </p>
              <div className="space-y-1 text-sm text-[#2C3E2D]">
                {contactInfo.phones.map((p) => (
                  <a key={p.display} href={p.href} className="block hover:text-[#9E6B43]">
                    {p.display}
                  </a>
                ))}
                <a href={`mailto:${contactInfo.email}`} className="block hover:text-[#9E6B43]">
                  {contactInfo.email}
                </a>
              </div>
              <div className="overflow-hidden border border-[#DED7C9] bg-white p-1.5">
                <iframe
                  title="Raining Resort Igatpuri Map"
                  src={contactInfo.mapEmbedUrl}
                  className="h-56 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <BookingForm theme="ivory" />
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER 03: Warm Editorial Oversized Wordmark Footer ─── */}
      <footer className="border-t border-[#DED7C9] bg-[#F0EBE1] px-5 pt-16 pb-10 text-[#2C3E2D] sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 pb-14 md:grid-cols-4">
            <div className="space-y-3 md:col-span-2">
              <BrandLogo size="md" theme="ivory" />
              <p className="max-w-sm text-sm leading-relaxed text-[#5C635A]">
                A botanical monsoon retreat along NH-3 in Igatpuri, composed around nature,
                craft dining, and restorative quietude.
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry("Editorial Footer Reservation")}
                className="mt-2 bg-[#2C3E2D] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[#9E6B43]"
              >
                Book Your Stay
              </button>
            </div>

            <div>
              <h4 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E6B43]">
                Directory
              </h4>
              <ul className="space-y-2 text-sm text-[#5C635A]">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="hover:text-[#2C3E2D]">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E6B43]">
                4 Concepts
              </h4>
              <ul className="space-y-2 text-sm text-[#5C635A]">
                <li><Link to="/" className="hover:text-[#2C3E2D]">01 · Emerald Sanctuary</Link></li>
                <li><Link to="/home-2" className="hover:text-[#2C3E2D]">02 · Royal Crest</Link></li>
                <li><Link to="/home-3" className="font-semibold text-[#9E6B43]">03 · Ivory Conservatory</Link></li>
                <li><Link to="/home-4" className="hover:text-[#2C3E2D]">04 · Monsoon Obsidian</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#DED7C9] py-6 text-center">
            <p className="font-serif-luxury select-none text-5xl tracking-[0.06em] text-[#2C3E2D]/12 sm:text-7xl lg:text-8xl">
              Raining Resort
            </p>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-2 text-[11px] text-[#5C635A] sm:flex-row">
            <span>© {CURRENT_YEAR} Raining Resort, Igatpuri</span>
            <span>{contactInfo.email} · {contactInfo.phones[0].display}</span>
          </div>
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
