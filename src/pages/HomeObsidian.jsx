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

export default function HomeObsidian({ onOpenInquiry }) {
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
    <div className="min-h-screen bg-[#121614] text-[#EDF0ED]">
      {/* ─── HEADER 04: Floating Detached Capsule Pill Navbar ─── */}
      <header className="fixed inset-x-0 top-4 z-30 px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-white/15 bg-[#121614]/80 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
          <a href="#hero" aria-label="Raining Resort Home" className="pl-1">
            <BrandLogo size="sm" theme="obsidian" />
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.08em] text-[#EDF0ED]/75 transition hover:text-[#D6BA7C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenInquiry("Obsidian Suite Reservation")}
              className="hidden rounded-full bg-[#D6BA7C] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#121614] transition hover:bg-[#E7D099] sm:inline-flex"
            >
              Book
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex rounded-full border border-white/15 p-2 text-[#EDF0ED] lg:hidden"
            >
              <Icon name={mobileOpen ? "x" : "menu"} className="h-4 w-4" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/15 bg-[#121614]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col space-y-2.5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm text-[#EDF0ED]/85 hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Obsidian Suite Reservation");
                }}
                className="mt-2 rounded-full bg-[#D6BA7C] py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#121614]"
              >
                Book Your Stay
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* ─── HERO 04: Architectural Full-Screen + Live Monsoon Bento Card ─── */}
        <section
          id="hero"
          className="relative flex min-h-[94vh] items-end overflow-hidden bg-[#121614] px-4 pb-10 pt-28 sm:px-6 lg:px-8"
        >
          <img
            src={heroImages.obsidian}
            alt="Contemporary luxury resort pool under atmospheric clouds"
            className="animate-gentle-zoom absolute inset-0 h-full w-full object-cover opacity-65"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#121614] via-[#121614]/45 to-[#121614]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-8 lg:grid-cols-12">
            <div className="animate-soft-fade-up space-y-6 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 text-[11px] text-[#D6BA7C] backdrop-blur-md">
                <Icon name="droplets" className="h-3.5 w-3.5" />
                <span>Igatpuri · Sahyadri Design Retreat</span>
              </div>
              <h1 className="font-serif-luxury text-5xl font-normal leading-[1.03] text-white sm:text-6xl lg:text-7xl">
                Stay Where the Rain Meets Luxury
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#EDF0ED]/80">
                Minimalist glass sanctuaries, heated dark-stone pools, and refined seasonal
                gastronomy framed by dramatic monsoon hills.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenInquiry("Obsidian Direct Booking")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D6BA7C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#121614] transition hover:bg-[#E7D099]"
                >
                  Book Your Stay
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>
                <a
                  href="#rooms"
                  className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Explore Rooms
                </a>
              </div>
            </div>

            {/* Atmospheric Climate & Estate Bento Card */}
            <div className="rounded-3xl border border-white/15 bg-[#121614]/75 p-6 backdrop-blur-xl lg:col-span-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C9A86]">
                    Estate Conditions
                  </p>
                  <p className="font-serif-luxury mt-0.5 text-2xl text-white">
                    Misty Ridge · 21°C
                  </p>
                </div>
                <Icon name="droplets" className="h-7 w-7 text-[#D6BA7C]" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[#9AA89F]">Drive from Mumbai</p>
                  <p className="mt-0.5 font-semibold text-white">~2.5 hrs · NH-3</p>
                </div>
                <div>
                  <p className="text-[#9AA89F]">Pool Status</p>
                  <p className="mt-0.5 font-semibold text-[#D6BA7C]">Heated · 31°C</p>
                </div>
                <div>
                  <p className="text-[#9AA89F]">Elevation</p>
                  <p className="mt-0.5 font-semibold text-white">600m Sahyadri</p>
                </div>
                <div>
                  <p className="text-[#9AA89F]">Estate Area</p>
                  <p className="mt-0.5 font-semibold text-white">18 Private Acres</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── ABOUT: High-Contrast MIST Light Band (#EBF0EC) ─── */}
        <section id="about" className="bg-[#EBF0EC] py-20 text-[#18211C] lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4C6655]">
                  Architectural Philosophy
                </p>
                <h2 className="font-serif-luxury mt-2 text-4xl font-normal leading-tight text-[#121614] sm:text-5xl">
                  Designed to disappear into the monsoon forest.
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                {resortStats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-[#CED9D1] bg-white p-4"
                  >
                    <p className="font-serif-luxury text-2xl font-semibold text-[#121614]">
                      {s.value}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#4C6655]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              {aboutStories.map((story, idx) => (
                <div
                  key={story.id}
                  className="grid overflow-hidden rounded-3xl border border-[#CED9D1] bg-white lg:grid-cols-2"
                >
                  <img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    className={`h-[300px] w-full object-cover lg:h-full lg:min-h-[380px] ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  />
                  <div className="flex flex-col justify-center space-y-4 p-8 sm:p-12">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7C9A86]">
                      {story.eyebrow}
                    </p>
                    <h3 className="font-serif-luxury text-3xl text-[#121614]">
                      {story.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#46544B]">
                      {story.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {story.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-[#EBF0EC] px-3 py-1 text-xs font-medium text-[#18211C]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── ROOMS: Dark Obsidian Sleek Architectural Grid ─── */}
        <section id="rooms" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7C9A86]">
                Suites &amp; Villas
              </p>
              <h2 className="font-serif-luxury mt-2 text-4xl font-normal text-white sm:text-5xl">
                Quiet Spaces in Glass &amp; Stone
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 rounded-full border border-[#2C3630] bg-[#1B211E] p-1">
              {roomCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRoomFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    roomFilter === cat
                      ? "bg-[#D6BA7C] text-[#121614] font-semibold"
                      : "text-[#9AA89F] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#2C3630] bg-[#1B211E] transition hover:border-[#D6BA7C]/60"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B211E] via-transparent to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#121614]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D6BA7C] backdrop-blur">
                    {room.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif-luxury text-2xl text-white">{room.name}</h3>
                  <p className="mt-1 text-xs text-[#7C9A86]">
                    {room.size} · {room.capacity} · {room.view}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9AA89F]">
                    {room.summary}
                  </p>
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-[#2C3630] pt-5">
                    <div>
                      <span className="font-serif-luxury text-2xl text-[#D6BA7C]">
                        {room.rate}
                      </span>
                      <span className="ml-1 text-xs text-[#7C9A86]">
                        {room.rateNote}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(room.name)}
                      className="rounded-full border border-[#D6BA7C]/50 px-5 py-2 text-xs font-semibold text-[#D6BA7C] transition hover:bg-[#D6BA7C] hover:text-[#121614]"
                    >
                      Book
                    </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─── EXPERIENCES: Bento Feature Grid ─── */}
        <section id="experiences" className="bg-[#EBF0EC] py-20 text-[#18211C] lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4C6655]">
                  Facilities &amp; Experiences
                </p>
                <h2 className="font-serif-luxury mt-2 text-4xl text-[#121614] sm:text-5xl">
                  Curated Resort Rituals
                </h2>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {facilitiesAndExperiences.map((item, idx) => (
                <article
                  key={item.id}
                  className={`group relative overflow-hidden rounded-3xl border border-[#CED9D1] bg-[#121614] text-white ${
                    idx === 0 ? "md:col-span-2 md:min-h-[340px]" : "min-h-[280px]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121614]/95 via-[#121614]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6BA7C]">
                      <span>{item.category}</span>
                      <span>·</span>
                      <span>{item.duration}</span>
                    </div>
                    <h3 className="font-serif-luxury mt-1 text-2xl text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-[#EDF0ED]/80">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(item.title)}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D6BA7C] hover:underline"
                    >
                      Book Experience
                      <Icon name="arrowRight" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── DINING ─── */}
        <section id="dining" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-10 rounded-3xl border border-[#2C3630] bg-[#1B211E] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6BA7C]">
                {diningData.eyebrow}
              </p>
              <h2 className="font-serif-luxury text-4xl text-white sm:text-5xl">
                {diningData.venueName}
              </h2>
              <p className="text-sm leading-relaxed text-[#9AA89F]">
                {diningData.description}
              </p>
              <div className="space-y-3 border-t border-[#2C3630] pt-5">
                {diningData.signatures.map((dish) => (
                  <div
                    key={dish.name}
                    className="flex items-start justify-between gap-4 border-b border-[#2C3630] pb-3 last:border-0"
                  >
                    <div>
                      <p className="font-serif-luxury text-lg text-white">{dish.name}</p>
                      <p className="text-xs text-[#7C9A86]">{dish.note}</p>
                    </div>
                    <span className="rounded-full border border-[#D6BA7C]/30 px-2.5 py-0.5 text-[10px] text-[#D6BA7C]">
                      {dish.course}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry("Canopy Room Reservation")}
                className="rounded-full bg-[#D6BA7C] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#121614] hover:bg-[#E7D099]"
              >
                Reserve Table
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl lg:col-span-6">
              <img
                src={diningData.primaryImage}
                alt="Fine dining interior at dusk"
                loading="lazy"
                className="h-[340px] w-full object-cover lg:h-[480px]"
              />
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="border-y border-[#2C3630] bg-[#0D100E] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7C9A86]">
                Guest Reviews
              </p>
              <h2 className="font-serif-luxury mt-1 text-4xl text-white">
                Verified Impressions
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col rounded-2xl border border-[#2C3630] bg-[#161B18] p-6"
                >
                  <div className="mb-3 flex gap-0.5 text-[#D6BA7C]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon key={i} name="star" className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-[#EDF0ED]/85">
                    “{t.quote}”
                  </p>
                  <footer className="mt-5 border-t border-[#2C3630] pt-4 text-xs">
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-[#7C9A86]">{t.origin} · {t.stay}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ─── GALLERY: Edge-to-Edge Tight Architectural Mosaic ─── */}
        <section id="gallery" className="py-20">
          <div className="mx-auto mb-8 flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7C9A86]">
                Visual Archive
              </p>
              <h2 className="font-serif-luxury mt-1 text-4xl text-white">Gallery</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs ${
                    galleryFilter === cat
                      ? "bg-[#D6BA7C] font-semibold text-[#121614]"
                      : "border border-[#2C3630] text-[#9AA89F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid auto-rows-[220px] gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredGallery.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative overflow-hidden bg-[#1B211E] ${
                  galleryFilter === "All" ? img.span : ""
                }`}
              >
                <img
                  src={img.image}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="absolute bottom-3 left-4 text-left opacity-0 transition group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-wider text-[#D6BA7C]">
                    {img.category}
                  </p>
                  <p className="font-serif-luxury text-lg text-white">{img.title}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── CONTACT & BOOKING ─── */}
        <section id="contact" className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6BA7C]">
                Direct Reservations
              </p>
              <h2 className="font-serif-luxury text-4xl text-white">
                Reach the Sanctuary
              </h2>
              <div className="space-y-3 rounded-2xl border border-[#2C3630] bg-[#1B211E] p-6 text-sm text-[#EDF0ED]/85">
                <p>{contactInfo.address}</p>
                <div className="space-y-1 border-t border-[#2C3630] pt-3">
                  {contactInfo.phones.map((p) => (
                    <a key={p.display} href={p.href} className="block text-[#D6BA7C] hover:underline">
                      {p.display}
                    </a>
                  ))}
                  <a href={`mailto:${contactInfo.email}`} className="block hover:text-[#D6BA7C]">
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#2C3630]">
                <iframe
                  title="Raining Resort Map"
                  src={contactInfo.mapEmbedUrl}
                  className="h-56 w-full border-0 invert-[90%] hue-rotate-180 contrast-[0.9]"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <BookingForm theme="obsidian" />
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER 04: Minimalist Architectural Hairline Grid Footer ─── */}
      <footer className="border-t border-[#2C3630] bg-[#0B0E0C] text-[#EDF0ED]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#2C3630] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col justify-between gap-6 p-8 sm:p-10 lg:col-span-5">
            <BrandLogo size="md" theme="obsidian" showTagline />
            <div>
              <h3 className="font-serif-luxury text-3xl text-white sm:text-4xl">
                Reserve Your Escape
              </h3>
              <button
                type="button"
                onClick={() => onOpenInquiry("Obsidian Footer Booking")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D6BA7C] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#121614] hover:bg-[#E7D099]"
              >
                Book Direct
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-2">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7C9A86]">
              Index
            </h4>
            <ul className="space-y-2 text-sm text-[#9AA89F]">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#D6BA7C]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-2">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7C9A86]">
              Concepts
            </h4>
            <ul className="space-y-2 text-sm text-[#9AA89F]">
              <li><Link to="/" className="hover:text-[#D6BA7C]">01 · Emerald</Link></li>
              <li><Link to="/home-2" className="hover:text-[#D6BA7C]">02 · Royal Crest</Link></li>
              <li><Link to="/home-3" className="hover:text-[#D6BA7C]">03 · Ivory</Link></li>
              <li><Link to="/home-4" className="text-[#D6BA7C] font-medium">04 · Obsidian</Link></li>
            </ul>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-3">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7C9A86]">
              Location
            </h4>
            <p className="text-xs leading-relaxed text-[#9AA89F]">
              {contactInfo.address}
            </p>
            <p className="mt-3 text-xs text-[#D6BA7C]">{contactInfo.phones[0].display}</p>
            <div className="mt-4 flex gap-3">
              {["instagram", "facebook", "youtube"].map((s) => (
                <a
                  key={s}
                  href="#contact"
                  aria-label={s}
                  className="text-[#9AA89F] hover:text-[#D6BA7C]"
                >
                  <Icon name={s} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#2C3630] px-6 py-4 text-center text-[11px] text-[#7C9A86]">
          © {CURRENT_YEAR} Raining Resort · Igatpuri. All rights reserved.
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
