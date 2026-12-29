import { useState } from "react";
import {
  rooms,
  mealPlans,
  DEFAULT_CHECK_IN,
  DEFAULT_CHECK_OUT,
} from "../data/resortData";
import { Icon } from "./Icons";

const themeStyles = {
  emerald: {
    card: "rounded-2xl border border-[#CFE0DC] bg-white shadow-sm",
    label: "text-[#122624]",
    input:
      "border-[#CFE0DC] bg-[#F8FBFA] text-[#122624] placeholder:text-[#455C59]/60 focus:border-[#0E3614] focus:ring-1 focus:ring-[#C9A24D]",
    button:
      "rounded-full bg-[#052A0B] text-white hover:bg-[#0E3614] border border-[#C9A24D]/40",
    successBg: "border-[#CFE0DC] bg-[#F3F7F6] text-[#052A0B]",
    accentText: "text-[#C4933A]",
    mutedText: "text-[#455C59]",
  },
  royal: {
    card: "rounded-none border border-[#D4A843]/45 bg-[#0C2E12] shadow-2xl",
    label: "text-[#E8E2D2]",
    input:
      "rounded-none border-[#D4A843]/35 bg-[#041E08] text-[#F5EFE0] placeholder:text-[#B7C4B9]/55 focus:border-[#F0C764] focus:ring-1 focus:ring-[#D4A843]",
    button:
      "rounded-none bg-gradient-to-r from-[#E4BD5A] via-[#D4A843] to-[#B8862B] text-[#041E08] hover:brightness-110",
    successBg: "border-[#D4A843]/50 bg-[#041E08] text-[#E8E2D2]",
    accentText: "text-[#F0C764]",
    mutedText: "text-[#B7C4B9]",
  },
  ivory: {
    card: "rounded-sm border border-[#DED7C9] bg-white shadow-sm",
    label: "text-[#2C3E2D]",
    input:
      "rounded-sm border-[#DED7C9] bg-[#FAF7F2] text-[#1E241E] placeholder:text-[#5C635A]/60 focus:border-[#2C3E2D] focus:ring-1 focus:ring-[#9E6B43]",
    button:
      "rounded-sm bg-[#2C3E2D] text-[#FAF7F2] hover:bg-[#1E2C1F]",
    successBg: "border-[#DED7C9] bg-[#FAF7F2] text-[#2C3E2D]",
    accentText: "text-[#9E6B43]",
    mutedText: "text-[#5C635A]",
  },
  obsidian: {
    card: "rounded-2xl border border-[#2C3630] bg-[#1B211E] shadow-2xl",
    label: "text-[#EDF0ED]",
    input:
      "rounded-xl border-[#2C3630] bg-[#121614] text-[#EDF0ED] placeholder:text-[#7C9A86]/65 focus:border-[#D6BA7C] focus:ring-1 focus:ring-[#D6BA7C]",
    button:
      "rounded-full bg-[#D6BA7C] text-[#121614] hover:bg-[#E5CE97]",
    successBg: "border-[#7C9A86]/40 bg-[#121614] text-[#EDF0ED]",
    accentText: "text-[#D6BA7C]",
    mutedText: "text-[#9AA89F]",
  },
};

export default function BookingForm({ theme = "emerald", compact = false }) {
  const styles = themeStyles[theme] || themeStyles.emerald;

  const today = DEFAULT_CHECK_IN;
  const tomorrow = DEFAULT_CHECK_OUT;

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState("2 Guests");
  const [roomChoice, setRoomChoice] = useState(rooms[0].name);
  const [planChoice, setPlanChoice] = useState(mealPlans[1].name);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 650);
  };

  if (confirmed) {
    return (
      <div className={`${styles.card} p-6 sm:p-8`}>
        <div className={`border p-6 text-center ${styles.successBg} rounded-xl`}>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-current/25">
            <Icon name="check" className={`h-6 w-6 ${styles.accentText}`} />
          </div>
          <h3 className="font-serif-luxury text-2xl font-semibold">
            Reservation Request Received
          </h3>
          <p className={`mt-2 text-sm leading-relaxed ${styles.mutedText}`}>
            Thank you, <strong>{fullName || "valued guest"}</strong>. Our concierge team
            will confirm availability for <strong>{roomChoice}</strong> ({planChoice}) from{" "}
            <strong>{checkIn}</strong> to <strong>{checkOut}</strong> for{" "}
            <strong>{guests}</strong> within 2 hours.
          </p>
          <button
            type="button"
            onClick={() => setConfirmed(false)}
            className={`mt-6 inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${styles.button}`}
          >
            Make Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${styles.card} space-y-4 p-6 sm:p-8`}>
      {!compact && (
        <div className="mb-2">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${styles.accentText}`}
          >
            Direct Reservations
          </p>
          <h3 className="font-serif-luxury mt-1 text-2xl font-semibold sm:text-3xl">
            Plan Your Monsoon Escape
          </h3>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`checkin-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Check-In Date
          </label>
          <input
            id={`checkin-${theme}`}
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            required
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          />
        </div>
        <div>
          <label
            htmlFor={`checkout-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Check-Out Date
          </label>
          <input
            id={`checkout-${theme}`}
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`guests-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Guests
          </label>
          <select
            id={`guests-${theme}`}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          >
            {["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5–6 Guests (Family)", "Event / Group Block"].map(
              (opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor={`room-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Room Preference
          </label>
          <select
            id={`room-${theme}`}
            value={roomChoice}
            onChange={(e) => setRoomChoice(e.target.value)}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.name}>
                {room.name} ({room.rate})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`plan-${theme}`}
          className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
        >
          Preferred Meal Plan
        </label>
        <select
          id={`plan-${theme}`}
          value={planChoice}
          onChange={(e) => setPlanChoice(e.target.value)}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
        >
          {mealPlans.map((plan) => (
            <option key={plan.id} value={plan.name}>
              {plan.name} — {plan.badge}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Full Name
          </label>
          <input
            id={`name-${theme}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          />
        </div>
        <div>
          <label
            htmlFor={`phone-${theme}`}
            className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
          >
            Phone or Email
          </label>
          <input
            id={`phone-${theme}`}
            type="text"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`notes-${theme}`}
          className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.label}`}
        >
          Special Requests (Optional)
        </label>
        <textarea
          id={`notes-${theme}`}
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anniversary setup, dietary preferences, spa bookings..."
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${styles.input}`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`flex w-full items-center justify-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition disabled:opacity-70 ${styles.button}`}
      >
        {submitting ? (
          <>
            <Icon name="spinner" className="h-4 w-4" />
            Checking Availability...
          </>
        ) : (
          <>
            Request Reservation
            <Icon name="arrowRight" className="h-4 w-4" />
          </>
        )}
      </button>

      <p className={`text-center text-[11px] ${styles.mutedText}`}>
        Best direct rate guaranteed · Flexible cancellation · Response within 2 hours
      </p>
    </form>
  );
}
