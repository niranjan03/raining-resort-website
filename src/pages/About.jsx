import { aboutStories, resortStats } from "../data/resortData";

export default function About() {
  return (
    <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
          Our Heritage
        </p>
        <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
          About Raining Resort
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#455C59] sm:text-base">
          Built around rainwater harvesting, low-impact timber framing, and acoustic shelter
          so guests immerse in peak monsoon serenity without sacrificing refined luxury.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 rounded-3xl border border-[#CFE0DC] bg-white p-8 shadow-sm md:grid-cols-4">
        {resortStats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-serif-luxury text-3xl font-semibold text-[#052A0B] sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#455C59]">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-16">
        {aboutStories.map((story, idx) => (
          <div
            key={story.id}
            className="grid items-center gap-10 lg:grid-cols-2"
          >
            <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
              <img
                src={story.image}
                alt={story.alt}
                className="h-80 w-full rounded-3xl border border-[#CFE0DC] object-cover shadow-md sm:h-96"
              />
            </div>
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C4933A]">
                {story.eyebrow}
              </p>
              <h2 className="font-serif-luxury text-3xl font-semibold text-[#052A0B] sm:text-4xl">
                {story.title}
              </h2>
              <p className="leading-relaxed text-[#455C59]">{story.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
