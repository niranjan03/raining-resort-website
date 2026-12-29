import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { homeConcepts } from "../data/resortData";
import { Icon } from "./Icons";

export default function ConceptSwitcher() {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);

  const active =
    homeConcepts.find((c) => c.path === pathname) || homeConcepts[0];

  return (
    <aside
      aria-label="Homepage Design Concept Switcher"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5"
    >
      {expanded && (
        <div className="animate-modal-in w-[290px] rounded-2xl border border-[#C9A24D]/40 bg-[#052A0B]/95 p-3.5 text-white shadow-2xl backdrop-blur-xl sm:w-[320px]">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
                Client Design Preview
              </p>
              <p className="font-serif-luxury text-base text-white">
                4 Home Page Concepts
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close concept switcher"
              className="rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <Icon name="x" className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            {homeConcepts.map((concept) => {
              const isActive = pathname === concept.path;
              return (
                <Link
                  key={concept.id}
                  to={concept.path}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setExpanded(false);
                  }}
                  className={`flex items-start justify-between gap-2.5 rounded-xl border px-3 py-2.5 transition ${
                    isActive
                      ? "border-[#C9A24D] bg-[#0E3614] text-white"
                      : "border-white/10 bg-white/5 text-white/80 hover:border-[#C9A24D]/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-wider text-[#C9A24D]">
                        {concept.number}
                      </span>
                      <span className="truncate text-xs font-semibold">
                        {concept.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-white/60">
                      {concept.mood}
                    </p>
                  </div>
                  <div className="mt-1 flex shrink-0 items-center -space-x-1">
                    {concept.swatches.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="h-3.5 w-3.5 rounded-full border border-white/40 shadow-sm"
                        title={hex}
                      />
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt-2.5 text-center text-[10px] text-white/50">
            See <code className="text-[#C9A24D]">README.md</code> for full comparison details
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24D]/60 bg-[#052A0B]/95 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-md transition hover:scale-[1.02] hover:bg-[#0E3614]"
      >
        <Icon name="palette" className="h-4 w-4 text-[#C9A24D]" />
        <span className="tracking-wide">
          <span className="font-bold text-[#C9A24D]">{active.number}</span>
          <span className="mx-1.5 text-white/30">·</span>
          <span className="hidden sm:inline">{active.name}</span>
          <span className="sm:hidden">Switch Home</span>
        </span>
        <span className="flex items-center -space-x-1">
          {active.swatches.map((hex) => (
            <span
              key={hex}
              style={{ backgroundColor: hex }}
              className="h-2.5 w-2.5 rounded-full border border-white/50"
            />
          ))}
        </span>
      </button>
    </aside>
  );
}
