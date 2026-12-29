import { useState, useEffect } from "react";
import {
  mealPlans,
  DEFAULT_CHECK_IN,
  DEFAULT_CHECK_OUT,
} from "../data/resortData";
import BrandLogo from "./BrandLogo";
import { Icon } from "./Icons";

export default function InquiryModal({ open, defaultTopic, onClose }) {
  if (!open) return null;

  return (
    <InquiryModalDialog
      key={defaultTopic || "default"}
      defaultTopic={defaultTopic}
      onClose={onClose}
    />
  );
}

function InquiryModalDialog({ defaultTopic, onClose }) {
  const today = DEFAULT_CHECK_IN;
  const tomorrow = DEFAULT_CHECK_OUT;

  const [topic, setTopic] = useState(defaultTopic || "Canopy Glass Suite");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState("2 Guests");
  const [plan, setPlan] = useState(mealPlans[1].name);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Booking & Concierge Inquiry"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#031406]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-lg overflow-hidden rounded-2xl border border-[#C9A24D]/45 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#052A0B] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" showText={false} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
                Private Reservations
              </p>
              <h3 className="font-serif-luxury text-xl font-semibold">
                Reserve Your Sanctuary
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="rounded-full border border-white/15 p-2 text-white/75 transition hover:border-[#C9A24D] hover:text-white"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F7F6] text-[#0E3614] ring-1 ring-[#C9A24D]/50">
                <Icon name="check" className="h-6 w-6 text-[#C4933A]" />
              </div>
              <h4 className="font-serif-luxury text-2xl font-semibold text-[#052A0B]">
                Thank you, {name || "Guest"}
              </h4>
              <p className="rounded-xl border border-[#CFE0DC] bg-[#F3F7F6] p-4 text-sm leading-relaxed text-[#122624]">
                Your inquiry for <strong>{topic}</strong> ({plan}, {guests}) from{" "}
                <strong>{checkIn}</strong> to <strong>{checkOut}</strong> has been logged.
                Our reservations desk will contact <strong>{contact}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-[#052A0B] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#0E3614]"
              >
                Return to Resort
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="modal-topic"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                >
                  Selected Suite, Table, or Experience
                </label>
                <input
                  id="modal-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3.5 py-2.5 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none focus:ring-1 focus:ring-[#C9A24D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-in"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Check-In
                  </label>
                  <input
                    id="modal-in"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3 py-2 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-out"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Check-Out
                  </label>
                  <input
                    id="modal-out"
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3 py-2 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-guests"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Guests
                  </label>
                  <select
                    id="modal-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3 py-2 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  >
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>Family (5–6)</option>
                    <option>Event / Group</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="modal-plan"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Meal Plan
                  </label>
                  <select
                    id="modal-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3 py-2 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  >
                    {mealPlans.map((mp) => (
                      <option key={mp.id} value={mp.name}>
                        {mp.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Your Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3.5 py-2.5 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-contact"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455C59]"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="modal-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full rounded-xl border border-[#CFE0DC] bg-[#F8FBFA] px-3.5 py-2.5 text-sm text-[#122624] focus:border-[#0E3614] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#CFE0DC] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#455C59] transition hover:bg-[#F3F7F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gold-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#052A0B] shadow transition hover:brightness-105 disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Icon name="spinner" className="h-3.5 w-3.5" />
                      Sending...
                    </>
                  ) : (
                    "Confirm Inquiry"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
