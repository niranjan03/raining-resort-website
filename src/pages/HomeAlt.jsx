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

const leftLinks = [
  { href: "#hero", label: "Home" },
  { href: "#rooms", label: "Rooms" },
  { href: "#dining", label: "Dining" },
];
const rightLinks = [
  { href: "#experiences", label: "Experiences" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];
const allLinks = [...leftLinks, ...rightLinks];

export default function HomeAlt({ onOpenInquiry }) {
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
    <div className="min-h-screen bg-[#041E08] text-[#E8E2D2]">
      {/* ─── HEADER 02: Two-Tier Heritage Centered-Crest Header ─── */}
      <header className="sticky top-0 z-30 border-b border-[#D4A843]/35 bg-[#041E08]/95 backdrop-blur-md">
        {/* Top Concierge Bar */}
        <div className="hidden border-b border-[#D4A843]/20 bg-[#021405] px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase text-[#C9A24D] sm:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
            <span>Igatpuri · Mumbai–Nashik Highway (NH-3)</span>
            <div className="flex items-center gap-5">
              <a href={contactInfo.phones[0].href} className="hover:text-[#F0C764]">
                {contactInfo.phones[0].display}
              </a>
              <span className="text-[#D4A843]/40">✦</span>
              <span>{contactInfo.coordinates}</span>
            </div>
          </div>
        </div>

        {/* Main Split-Nav Bar with Centered Prominent Crest */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <nav className="hidden flex-1 items-center justify-end gap-8 lg:flex">
            {leftLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-crest text-[11px] font-medium uppercase tracking-[0.22em] text-[#E8E2D2]/85 transition hover:text-[#F0C764]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#hero" className="shrink-0 lg:px-10" aria-label="Raining Resort Home">
            <span className="hidden lg:inline-flex">
              <BrandLogo size="lg" centered showTagline theme="gold-text" />
            </span>
            <span className="inline-flex lg:hidden">
              <BrandLogo size="md" showTagline theme="gold-text" />
            </span>
          </a>

          <div className="hidden flex-1 items-center justify-between gap-6 lg:flex">
            <nav className="flex items-center gap-8">
              {rightLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-crest text-[11px] font-medium uppercase tracking-[0.22em] text-[#E8E2D2]/85 transition hover:text-[#F0C764]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => onOpenInquiry("Royal Crest Suite Inquiry")}
              className="border border-[#D4A843] bg-transparent px-5 py-2 font-crest text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0C764] transition hover:bg-[#D4A843] hover:text-[#041E08]"
            >
              Reserve
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex border border-[#D4A843]/50 p-2 text-[#F0C764] lg:hidden"
          >
            <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>

        {mobileOpen && (
          <nav className="border-t border-[#D4A843]/30 bg-[#07260D] px-6 py-5 lg:hidden">
            <div className="flex flex-col space-y-3">
              {allLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#D4A843]/15 py-2 font-crest text-xs uppercase tracking-[0.2em] text-[#E8E2D2]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Royal Crest Suite Inquiry");
                }}
                className="mt-2 bg-gradient-to-r from-[#E4BD5A] via-[#D4A843] to-[#B8862B] py-3 font-crest text-xs font-bold uppercase tracking-[0.2em] text-[#041E08]"
              >
                Book Your Stay
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* ─── HERO 02: Centered Regal Double-Framed Poster Hero ─── */}
        <section
          id="hero"
          className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#041E08] px-4 py-20 sm:px-8"
        >
          <img
            src={heroImages.royal}
            alt="Raining Resort illuminated heritage estate at twilight"
            className="animate-gentle-zoom absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#041E08]/75 via-[#041E08]/55 to-[#041E08]"
            aria-hidden="true"
          />

          {/* Decorative Double Gold Frame */}
          <div
            className="pointer-events-none absolute inset-4 border border-[#D4A843]/35 sm:inset-8"
            aria-hidden="true"
          >
            <div className="absolute inset-2 border border-[#D4A843]/20" />
          </div>

          <div className="animate-soft-fade-up relative z-10 mx-auto max-w-3xl text-center">
            <p className="font-crest text-[11px] font-medium uppercase tracking-[0.38em] text-[#F0C764]">
              ✦ Est. Igatpuri · Sahyadri Highlands ✦
            </p>
            <h1 className="font-serif-luxury mt-6 text-5xl font-medium leading-[1.08] text-[#F8F3E6] sm:text-6xl lg:text-7xl">
              Stay Where the Rain Meets Luxury
            </h1>
            <div className="mx-auto my-6 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A843]" />
              <span className="h-2 w-2 rotate-45 border border-[#F0C764]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A843]" />
            </div>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[#E8E2D2]/85 sm:text-lg">
              A private sanctuary steeped in heritage warmth, gilded stillness, heated
              monsoon pools, and ceremonial Indian hospitality.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry("Royal Crest Reservation")}
                className="bg-gradient-to-r from-[#E4BD5A] via-[#D4A843] to-[#B8862B] px-8 py-3.5 font-crest text-xs font-bold uppercase tracking-[0.2em] text-[#041E08] shadow-xl transition hover:brightness-110"
              >
                Book Your Stay
              </button>
              <a
                href="#rooms"
                className="border border-[#D4A843]/70 bg-[#041E08]/50 px-8 py-3.5 font-crest text-xs font-medium uppercase tracking-[0.2em] text-[#F0C764] backdrop-blur-sm transition hover:bg-[#D4A843]/15"
              >
                Explore Rooms
              </a>
            </div>
          </div>
        </section>

        {/* Gold Stats Ribbon */}
        <section className="border-y border-[#D4A843]/35 bg-[#0C2E12]">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#D4A843]/20 md:grid-cols-4 md:divide-x md:divide-y-0">
            {resortStats.map((stat) => (
              <div key={stat.label} className="px-6 py-7 text-center">
                <p className="font-serif-luxury text-3xl font-semibold text-[#F0C764] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-crest text-[10px] uppercase tracking-[0.2em] text-[#B7C4B9]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── ABOUT: Symmetrical Framed Estate Stories ─── */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mb-16 text-center">
            <p className="font-crest text-[11px] uppercase tracking-[0.32em] text-[#D4A843]">
              The Estate
            </p>
            <h2 className="font-serif-luxury mt-3 text-4xl font-medium text-[#F8F3E6] sm:text-5xl">
              An Ode to Monsoon Grandeur
            </h2>
          </div>

          <div className="space-y-16">
            {aboutStories.map((story, idx) => (
              <div
                key={story.id}
                className="grid border border-[#D4A843]/35 bg-[#0C2E12] shadow-2xl lg:grid-cols-2"
              >
                <div
                  className={`relative overflow-hidden border-b border-[#D4A843]/30 lg:border-b-0 ${
                    idx % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                  }`}
                >
                  <img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    className="h-[320px] w-full object-cover transition duration-700 hover:scale-105 lg:h-full lg:min-h-[420px]"
                  />
                </div>
                <div className="flex flex-col justify-center space-y-5 p-8 sm:p-12">
                  <p className="font-crest text-[11px] uppercase tracking-[0.28em] text-[#F0C764]">
                    0{idx + 1} · {story.eyebrow}
                  </p>
                  <h3 className="font-serif-luxury text-3xl font-medium leading-snug text-[#F8F3E6] sm:text-4xl">
                    {story.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#E8E2D2]/80 sm:text-base">
                    {story.description}
                  </p>
                  <div className="grid gap-2.5 border-t border-[#D4A843]/25 pt-5 sm:grid-cols-3">
                    {story.highlights.map((h) => (
                      <div key={h} className="text-xs font-medium text-[#F0C764]">
                        ✦ {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── ROOMS: Regal Featured Hero Suite + Framed Grid ─── */}
        <section id="rooms" className="border-y border-[#D4A843]/30 bg-[#07240C] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
              <div>
                <p className="font-crest text-[11px] uppercase tracking-[0.3em] text-[#D4A843]">
                  Suites &amp; Residences
                </p>
                <h2 className="font-serif-luxury mt-2 text-4xl font-medium text-[#F8F3E6] sm:text-5xl">
                  Gilded Sanctuaries
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {roomCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setRoomFilter(cat)}
                    className={`border px-4 py-2 font-crest text-[10px] uppercase tracking-[0.18em] transition ${
                      roomFilter === cat
                        ? "border-[#F0C764] bg-[#D4A843] text-[#041E08] font-bold"
                        : "border-[#D4A843]/35 text-[#E8E2D2]/80 hover:border-[#F0C764]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredRooms.map((room) => (
                <article
                  key={room.id}
                  className="group flex flex-col border border-[#D4A843]/35 bg-[#0C2E12] transition hover:border-[#F0C764]"
                >
                  <div className="relative overflow-hidden border-b border-[#D4A843]/25">
                    <img
                      src={room.image}
                      alt={room.name}
                      loading="lazy"
                      className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 border border-[#D4A843]/60 bg-[#041E08]/90 px-3 py-1 font-crest text-[9px] uppercase tracking-[0.2em] text-[#F0C764]">
                      {room.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif-luxury text-2xl font-medium text-[#F8F3E6]">
                        {room.name}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-wider text-[#B7C4B9]">
                      {room.size} · {room.capacity} · {room.bed}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#E8E2D2]/80">
                      {room.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {room.amenities.slice(0, 3).map((a) => (
                        <span
                          key={a}
                          className="border border-[#D4A843]/25 bg-[#041E08] px-2.5 py-1 text-[10px] text-[#E8E2D2]/80"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between border-t border-[#D4A843]/25 pt-5">
                      <div>
                        <span className="font-serif-luxury text-2xl font-semibold text-[#F0C764]">
                          {room.rate}
                        </span>
                        <span className="ml-1 text-[11px] text-[#B7C4B9]">
                          {room.rateNote}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(room.name)}
                        className="border border-[#D4A843] px-4 py-2 font-crest text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F0C764] transition hover:bg-[#D4A843] hover:text-[#041E08]"
                      >
                        Book Now
                      </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── EXPERIENCES: Numbered Ceremonial Itinerary List ─── */}
        <section
          id="experiences"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mb-14 text-center">
            <p className="font-crest text-[11px] uppercase tracking-[0.32em] text-[#D4A843]">
              Signature Rituals
            </p>
            <h2 className="font-serif-luxury mt-2 text-4xl font-medium text-[#F8F3E6] sm:text-5xl">
              Facilities &amp; Curated Experiences
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {facilitiesAndExperiences.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 border border-[#D4A843]/30 bg-[#0C2E12] p-6 transition hover:border-[#F0C764] sm:flex-row sm:items-center"
              >
                <div className="relative h-28 w-full shrink-0 overflow-hidden border border-[#D4A843]/35 sm:h-28 sm:w-32">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-crest text-[10px] uppercase tracking-[0.22em] text-[#F0C764]">
                      0{idx + 1} · {item.category}
                    </span>
                    <span className="text-[11px] text-[#B7C4B9]">{item.duration}</span>
                  </div>
                  <h3 className="font-serif-luxury mt-1 text-2xl font-medium text-[#F8F3E6]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8E2D2]/80">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(item.title)}
                    className="mt-3 inline-flex items-center gap-1.5 font-crest text-[10px] uppercase tracking-[0.2em] text-[#F0C764] hover:underline"
                  >
                    Reserve
                    <Icon name="arrowRight" className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── DINING: Double-Bordered Candlelit Menu Table ─── */}
        <section id="dining" className="border-y border-[#D4A843]/35 bg-[#021405] py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border border-[#D4A843]/40 p-2 sm:p-3">
              <div className="grid border border-[#D4A843]/25 bg-[#0C2E12] lg:grid-cols-12">
                <div className="relative lg:col-span-5">
                  <img
                    src={diningData.primaryImage}
                    alt="Fine dining ambiance at The Canopy Room"
                    loading="lazy"
                    className="h-72 w-full object-cover lg:h-full"
                  />
                </div>
                <div className="space-y-6 p-8 sm:p-12 lg:col-span-7">
                  <p className="font-crest text-[11px] uppercase tracking-[0.3em] text-[#F0C764]">
                    {diningData.eyebrow}
                  </p>
                  <h2 className="font-serif-luxury text-4xl font-medium text-[#F8F3E6]">
                    {diningData.venueName}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#E8E2D2]/80">
                    {diningData.description}
                  </p>
                  <div className="space-y-3 border-t border-[#D4A843]/25 pt-5">
                    {diningData.signatures.map((dish) => (
                      <div
                        key={dish.name}
                        className="flex items-baseline justify-between gap-4 border-b border-[#D4A843]/15 pb-3"
                      >
                        <div>
                          <p className="font-serif-luxury text-lg text-[#F8F3E6]">
                            {dish.name}
                          </p>
                          <p className="text-xs text-[#B7C4B9]">{dish.note}</p>
                        </div>
                        <span className="shrink-0 font-crest text-[9px] uppercase tracking-[0.2em] text-[#F0C764]">
                          {dish.course}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry("Royal Table Reservation")}
                    className="bg-gradient-to-r from-[#E4BD5A] via-[#D4A843] to-[#B8862B] px-8 py-3 font-crest text-xs font-bold uppercase tracking-[0.2em] text-[#041E08] transition hover:brightness-110"
                  >
                    Reserve Your Table
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="font-crest text-[11px] uppercase tracking-[0.32em] text-[#D4A843]">
              Patron Chronicles
            </p>
            <h2 className="font-serif-luxury mt-2 text-4xl font-medium text-[#F8F3E6]">
              Words From Our Guests
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col border border-[#D4A843]/30 bg-[#0C2E12] p-6"
              >
                <Icon name="quote" className="h-7 w-7 text-[#D4A843]/50" />
                <div className="my-3 flex gap-1 text-[#F0C764]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Icon key={i} name="star" className="h-3.5 w-3.5" />
                  ))}
                </div>
                <p className="flex-1 font-serif-luxury text-lg italic leading-relaxed text-[#F8F3E6]/90">
                  “{t.quote}”
                </p>
                <footer className="mt-5 border-t border-[#D4A843]/25 pt-4">
                  <p className="font-crest text-xs font-semibold uppercase tracking-[0.14em] text-[#F0C764]">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B7C4B9]">
                    {t.origin} · {t.stay}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* ─── GALLERY ─── */}
        <section id="gallery" className="border-t border-[#D4A843]/30 bg-[#07240C] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
              <div>
                <p className="font-crest text-[11px] uppercase tracking-[0.3em] text-[#D4A843]">
                  Estate Archive
                </p>
                <h2 className="font-serif-luxury mt-1 text-4xl font-medium text-[#F8F3E6]">
                  Gallery
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`border px-3.5 py-1.5 font-crest text-[10px] uppercase tracking-[0.16em] transition ${
                      galleryFilter === cat
                        ? "border-[#F0C764] bg-[#D4A843] text-[#041E08] font-bold"
                        : "border-[#D4A843]/30 text-[#E8E2D2]/80 hover:border-[#F0C764]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid auto-rows-[200px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filteredGallery.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden border border-[#D4A843]/35 bg-[#041E08] text-left ${
                    galleryFilter === "All" ? img.span : ""
                  }`}
                >
                  <img
                    src={img.image}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041E08]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="font-crest text-[9px] uppercase tracking-[0.22em] text-[#F0C764]">
                      {img.category}
                    </p>
                    <p className="font-serif-luxury text-lg text-[#F8F3E6]">{img.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CONTACT & BOOKING ─── */}
        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="font-crest text-[11px] uppercase tracking-[0.3em] text-[#D4A843]">
                Concierge Desk
              </p>
              <h2 className="font-serif-luxury text-4xl font-medium text-[#F8F3E6]">
                Reservations &amp; Arrival
              </h2>
              <div className="space-y-4 border border-[#D4A843]/35 bg-[#0C2E12] p-6 text-sm text-[#E8E2D2]">
                <p className="leading-relaxed">{contactInfo.address}</p>
                <div className="space-y-1 border-t border-[#D4A843]/20 pt-4">
                  {contactInfo.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="block font-medium text-[#F0C764] hover:underline"
                    >
                      {p.display} — {p.label}
                    </a>
                  ))}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block pt-1 text-[#E8E2D2]/85 hover:text-[#F0C764]"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <div className="overflow-hidden border border-[#D4A843]/35">
                <iframe
                  title="Raining Resort Location"
                  src={contactInfo.mapEmbedUrl}
                  className="h-56 w-full border-0 grayscale-[35%] contrast-[1.05]"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <BookingForm theme="royal" />
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER 02: Centered Monolithic Crest Footer ─── */}
      <footer className="border-t border-[#D4A843]/40 bg-[#021305] px-4 py-16 text-center text-[#E8E2D2]">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="flex items-center justify-center gap-6">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#D4A843]/60 sm:block" />
            <BrandLogo size="xl" centered showTagline theme="gold-text" />
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#D4A843]/60 sm:block" />
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {allLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-crest text-[11px] uppercase tracking-[0.22em] text-[#E8E2D2]/80 transition hover:text-[#F0C764]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap justify-center gap-3 text-xs">
            <span className="border border-[#D4A843]/30 px-4 py-2 text-[#B7C4B9]">
              {contactInfo.phones[0].display}
            </span>
            <span className="border border-[#D4A843]/30 px-4 py-2 text-[#B7C4B9]">
              {contactInfo.email}
            </span>
            <button
              type="button"
              onClick={() => onOpenInquiry("Royal Footer Booking")}
              className="border border-[#D4A843] bg-[#D4A843]/10 px-5 py-2 font-crest text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F0C764] hover:bg-[#D4A843] hover:text-[#041E08]"
            >
              Book Direct
            </button>
          </div>

          <div className="flex justify-center gap-4">
            <Link to="/" className="text-[11px] text-[#B7C4B9] hover:text-[#F0C764]">
              01 · Emerald
            </Link>
            <Link to="/home-2" className="text-[11px] text-[#F0C764]">
              02 · Royal Crest
            </Link>
            <Link to="/home-3" className="text-[11px] text-[#B7C4B9] hover:text-[#F0C764]">
              03 · Ivory
            </Link>
            <Link to="/home-4" className="text-[11px] text-[#B7C4B9] hover:text-[#F0C764]">
              04 · Obsidian
            </Link>
          </div>

          <div className="border-t border-[#D4A843]/20 pt-6 text-[11px] tracking-wider text-[#B7C4B9]/70">
            © {CURRENT_YEAR} Raining Resort · Gut No. 89, NH-3, Igatpuri 422402.
            All rights reserved.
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
