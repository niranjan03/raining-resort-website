import { useEffect } from "react";
import { Icon } from "./Icons";

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery view: ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#031206]/92 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#C9A24D]/35 bg-[#052A0B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#C9A24D]/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#C9A24D]">
              {item.category}
            </span>
            <h3 className="font-serif-luxury text-lg sm:text-xl">{item.title}</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/60">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="rounded-full border border-white/15 p-2 text-white/80 transition hover:border-[#C9A24D] hover:text-white"
            >
              <Icon name="x" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-black/50">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[70vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#052A0B]/75 text-white backdrop-blur transition hover:border-[#C9A24D] hover:bg-[#052A0B]"
          >
            <Icon name="arrowLeft" className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#052A0B]/75 text-white backdrop-blur transition hover:border-[#C9A24D] hover:bg-[#052A0B]"
          >
            <Icon name="arrowRight" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between px-5 py-2.5 text-[11px] text-white/60">
          <span>Use ← / → arrow keys to navigate</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
