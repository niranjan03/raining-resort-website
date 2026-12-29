import { banquetHalls } from "../data/resortData";
import { Icon } from "../components/Icons";

const banquetHighlights = [
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    description:
      "Celebrate in Igatpuri — an effortless highway drive along NH-3 for families from Mumbai and Nashik.",
  },
  {
    id: "ceremonies-receptions",
    title: "Ceremonies & Receptions",
    description:
      "Weatherproof acoustic glass halls let every ritual shine gracefully through rain or sunshine.",
  },
  {
    id: "guests-stay-together",
    title: "Guests Stay Together",
    description:
      "36 suites, cottages, and residences ensure loved ones share every celebration moment on-site.",
  },
  {
    id: "food-for-every-function",
    title: "Bespoke Culinary Menus",
    description:
      "Partner with our executive chef to craft multi-cuisine feasts and seasonal monsoon live stations.",
  },
];

export default function Banquet({ onOpenInquiry }) {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
          Igatpuri · Mumbai–Nashik Corridor
        </p>
        <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
          Banquets &amp; Celebrations
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#455C59] sm:text-base">
          Weatherproof glass pavilions and heritage halls crafted for intimate destination
          weddings, retreats, and candlelit galas.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {banquetHighlights.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#CFE0DC] bg-white p-6 shadow-sm"
          >
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#C4933A]" />
            <h2 className="font-serif-luxury mt-3 text-xl font-semibold text-[#052A0B]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#455C59]">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {banquetHalls.map((hall) => (
          <article
            key={hall.id}
            className="overflow-hidden rounded-3xl border border-[#CFE0DC] bg-white shadow-sm"
          >
            <img
              src={hall.image}
              alt={hall.name}
              loading="lazy"
              className="h-64 w-full object-cover"
            />
            <div className="space-y-3 p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4933A]">
                {hall.capacity} · {hall.setup}
              </p>
              <h3 className="font-serif-luxury text-3xl font-semibold text-[#052A0B]">
                {hall.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#455C59]">{hall.summary}</p>
              <button
                type="button"
                onClick={() => onOpenInquiry(hall.name)}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#052A0B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#0E3614]"
              >
                Request Event Proposal
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
