import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { contactInfo, CURRENT_YEAR } from "../data/resortData";
import { Icon } from "./Icons";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/room", label: "Rooms" },
  { to: "/banquet", label: "Banquets" },
  { to: "/experience", label: "Experiences" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Layout({ children, onOpenInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F7F6] text-[#122624]">
      <header className="sticky top-0 z-30 border-b border-[#CFE0DC] bg-[#F3F7F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Raining Resort Home">
            <BrandLogo size="md" showTagline theme="dark-text" />
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.16em] lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-[#C4933A] pb-1 text-[#052A0B]"
                    : "text-[#455C59] transition hover:text-[#052A0B]"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenInquiry("Luxury Stay Inquiry")}
              className="hidden rounded-full bg-[#052A0B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm ring-1 ring-[#C9A24D]/40 transition hover:bg-[#0E3614] sm:inline-flex"
            >
              Book Stay
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex rounded-full border border-[#CFE0DC] bg-white p-2 text-[#052A0B] lg:hidden"
            >
              <Icon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-[#CFE0DC] bg-white px-6 py-4 lg:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 text-[#122624] hover:text-[#C4933A]"
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Luxury Stay Inquiry");
                }}
                className="mt-2 rounded-full bg-[#052A0B] py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
              >
                Book Your Stay
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#052A0B] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="space-y-4 md:col-span-2">
            <BrandLogo size="lg" showTagline theme="light-text" />
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              {contactInfo.tagline}. An intimate Sahyadri rainforest retreat set across 18 acres
              along NH-3 in Igatpuri, blending serene architecture with warm Indian hospitality.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition hover:text-[#E0BD6D]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
              Contact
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
        <div className="border-t border-[#C9A24D]/25 px-4 py-5 text-center text-xs text-white/55">
          © {CURRENT_YEAR} Raining Resort, Igatpuri. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
