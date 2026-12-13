"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function ContactCTA() {
  const { locale, t, isRTL } = useLanguage();
  const [guests, setGuests] = useState(0);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(3);
  const [notes, setNotes] = useState("");

  const directWhatsappUrl = buildWhatsAppUrl(locale);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedGuests = t.contact.guestOptions[guests] ?? t.contact.guestOptions[0];
    const selectedTime = t.contact.timeOptions[timeSlot] ?? t.contact.timeOptions[0];
    const formattedDate =
      date || (locale === "ar" ? "هذا الأسبوع" : "this week");

    const message =
      locale === "ar"
        ? `مرحباً فريق زعفران وحجر، أود حجز طاولة:\n• عدد الضيوف: ${selectedGuests}\n• التاريخ: ${formattedDate}\n• الوقت: ${selectedTime}${
            notes.trim() ? `\n• ملاحظات: ${notes.trim()}` : ""
          }`
        : `Hello Saffron & Stone team, I would like to request a reservation:\n• Party: ${selectedGuests}\n• Date: ${formattedDate}\n• Seating: ${selectedTime}${
            notes.trim() ? `\n• Notes: ${notes.trim()}` : ""
          }`;

    window.open(buildWhatsAppUrl(locale, message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="border-t border-stone bg-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Concierge & WhatsApp CTA */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="eyebrow text-gold">{t.contact.eyebrow}</span>
              </div>
              <h2 className="font-serif-editorial text-3xl leading-tight font-normal text-olive sm:text-4xl lg:text-[2.95rem] rtl:leading-[1.3]">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {t.contact.subtitle}
              </p>

              <div className="mt-8">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-olive px-7 py-4 text-xs font-medium tracking-wider text-ivory uppercase transition-all duration-300 hover:bg-olive-deep rtl:tracking-normal rtl:normal-case rtl:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  <span>{t.contact.whatsappCta}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 text-gold-light ${
                      isRTL ? "-scale-x-100" : ""
                    }`}
                  />
                </a>
              </div>

              {/* Central Config Contact Details */}
              <div className="mt-12 space-y-5 border-t border-stone pt-8">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="eyebrow text-ink-muted">
                      {t.contact.directPhoneLabel}
                    </p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      dir="ltr"
                      className="mt-1 inline-block text-base text-olive transition-colors hover:text-gold"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="eyebrow text-ink-muted">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1 inline-block text-base text-olive transition-colors hover:text-gold"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="eyebrow text-ink-muted">
                      {t.contact.privateEventsLabel}
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.eventsEmail}`}
                      className="mt-1 inline-block text-base text-olive transition-colors hover:text-gold"
                    >
                      {siteConfig.contact.eventsEmail}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Structured WhatsApp Reservation Request Card */}
          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <form
                onSubmit={handleSubmit}
                className="border border-stone bg-ivory-soft/65 p-7 sm:p-10"
              >
                <h3 className="font-serif-editorial text-2xl text-olive sm:text-3xl">
                  {t.contact.formTitle}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {t.contact.formSubtitle}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="eyebrow block text-olive"
                    >
                      {t.contact.guestLabel}
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full border border-stone bg-ivory px-4 py-3 text-sm text-olive focus:border-olive focus:outline-none"
                    >
                      {t.contact.guestOptions.map((opt, idx) => (
                        <option key={opt} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="eyebrow block text-olive"
                    >
                      {t.contact.dateLabel}
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full border border-stone bg-ivory px-4 py-3 text-sm text-olive focus:border-olive focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-time"
                      className="eyebrow block text-olive"
                    >
                      {t.contact.timeLabel}
                    </label>
                    <select
                      id="res-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(Number(e.target.value))}
                      className="mt-2 w-full border border-stone bg-ivory px-4 py-3 text-sm text-olive focus:border-olive focus:outline-none"
                    >
                      {t.contact.timeOptions.map((opt, idx) => (
                        <option key={opt} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-notes"
                      className="eyebrow block text-olive"
                    >
                      {t.contact.notesLabel}
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.contact.notesPlaceholder}
                      className="mt-2 w-full resize-none border border-stone bg-ivory px-4 py-3 text-sm text-olive placeholder:text-ink-muted/60 focus:border-olive focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 flex w-full items-center justify-center gap-2.5 bg-olive px-6 py-4 text-xs font-medium tracking-wider text-ivory uppercase transition-colors duration-300 hover:bg-olive-deep cursor-pointer rtl:tracking-normal rtl:normal-case rtl:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  <span>{t.contact.submitWhatsapp}</span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
