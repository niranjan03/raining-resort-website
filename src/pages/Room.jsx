import { useState } from "react";
import { rooms, roomCategories, mealPlans } from "../data/resortData";
import { Icon } from "../components/Icons";

export default function Room({ onOpenInquiry }) {
  const [category, setCategory] = useState("All");
  const [selectedPlan, setSelectedPlan] = useState(mealPlans[1].name);

  const filtered =
    category === "All" ? rooms : rooms.filter((r) => r.category === category);

  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
            Accommodations
          </p>
          <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
            Rooms, Villas &amp; Suites
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#455C59]">
            Rain-sheltered cedar decks, soaking tubs, and quiet views of the Sahyadri canopy.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {roomCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                category === cat
                  ? "bg-[#052A0B] text-white ring-1 ring-[#C9A24D]/50"
                  : "border border-[#CFE0DC] bg-white text-[#455C59] hover:border-[#0E3614]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Meal Plans */}
      <div className="rounded-3xl border border-[#CFE0DC] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
          Select Your Dining Plan
        </h2>
        <p className="mt-1 text-sm text-[#455C59]">
          Pair your preferred suite with flexible meal options.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mealPlans.map((plan) => {
            const active = selectedPlan === plan.name;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.name)}
                aria-pressed={active}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#0E3614] bg-[#F3F7F6] ring-1 ring-[#C9A24D]"
                    : "border-[#CFE0DC] bg-white hover:border-[#C4933A]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#052A0B]">{plan.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      active
                        ? "bg-[#052A0B] text-[#E0BD6D]"
                        : "bg-[#F3F7F6] text-[#455C59]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#455C59]">
                  {plan.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((room) => (
          <article
            key={room.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#CFE0DC] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#C9A24D] hover:shadow-xl"
          >
            <div className="relative overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                loading="lazy"
                className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#052A0B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E0BD6D]">
                {room.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
                {room.name}
              </h3>
              <p className="mt-1 text-xs text-[#455C59]">
                {room.capacity} · {room.size} · {room.view}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#455C59]">
                {room.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {room.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-[#F3F7F6] px-2.5 py-1 text-[11px] font-medium text-[#122624]"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-[#CFE0DC] pt-5">
                <div>
                  <span className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
                    {room.rate}
                  </span>
                  <span className="ml-1 text-xs text-[#455C59]">{room.rateNote}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(`${room.name} (${selectedPlan})`)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#052A0B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#0E3614]"
                >
                  Select
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
