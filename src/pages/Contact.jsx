import BookingForm from "../components/BookingForm";
import { contactInfo } from "../data/resortData";
import { Icon } from "../components/Icons";

export default function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C4933A]">
              Igatpuri · NH-3
            </p>
            <h1 className="font-serif-luxury mt-2 text-4xl font-semibold text-[#052A0B] sm:text-5xl">
              Contact &amp; Directions
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#455C59]">
              Reach our concierge for private transfers, wedding site visits, or group room
              reservations.
            </p>
          </div>

          <div className="space-y-5 rounded-3xl border border-[#CFE0DC] bg-white p-6 text-sm shadow-sm">
            <div className="flex items-start gap-3">
              <Icon name="phone" className="mt-0.5 h-5 w-5 text-[#C4933A]" />
              <ul className="space-y-1 font-medium text-[#052A0B]">
                {contactInfo.phones.map((item) => (
                  <li key={item.display}>
                    <a href={item.href} className="hover:text-[#C4933A]">
                      {item.display} — {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3">
              <Icon name="mail" className="h-5 w-5 text-[#C4933A]" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="font-medium text-[#052A0B] hover:text-[#C4933A]"
              >
                {contactInfo.email}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-[#C4933A]" />
              <address className="not-italic leading-relaxed text-[#455C59]">
                {contactInfo.address}
              </address>
            </div>

            <div className="border-t border-[#CFE0DC] pt-4 text-xs text-[#455C59]">
              <strong className="text-[#052A0B]">Desk Hours:</strong>{" "}
              {contactInfo.deskHours}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#CFE0DC] shadow-sm">
            <iframe
              title="Raining Resort Igatpuri Location"
              src={contactInfo.mapEmbedUrl}
              className="h-64 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingForm theme="emerald" />
        </div>
      </div>
    </section>
  );
}
