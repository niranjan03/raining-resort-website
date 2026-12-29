import { useState } from "react";
import { facilitiesAndExperiences } from "../data/resortData";
import { Icon } from "../components/Icons";

const filters = ["All", "Wellness", "Nature", "Culinary", "Leisure", "Mindfulness", "Heritage"];

export default function Experience({ onOpenInquiry }) {
  const [filter, setFilter] = useState("All");

  const items =
    filter === "All"
      ? facilitiesAndExperiences
      : facilitiesAndExperiences.filter((e) => e.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
            Resort Rituals
          </p>
          <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
            Facilities &amp; Experiences
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#455C59]">
            Curated wellness, culinary journeys, heated pools, and guided monsoon walks.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === tag
                  ? "bg-[#052A0B] text-white"
                  : "border border-[#CFE0DC] bg-white text-[#455C59] hover:border-[#0E3614]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {items.map((exp) => (
          <article
            key={exp.id}
            className="overflow-hidden rounded-3xl border border-[#CFE0DC] bg-white shadow-sm transition hover:border-[#C9A24D] hover:shadow-lg"
          >
            <img
              src={exp.image}
              alt={exp.title}
              loading="lazy"
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#C4933A]">
                <span>{exp.category}</span>
                <span className="text-[#455C59]">{exp.duration}</span>
              </div>
              <h2 className="font-serif-luxury mt-2 text-2xl font-semibold text-[#052A0B]">
                {exp.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#455C59]">
                {exp.description}
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry(exp.title)}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#052A0B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#0E3614]"
              >
                Reserve
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
