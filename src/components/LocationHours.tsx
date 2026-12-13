"use client";

import React from "react";
import { ArrowUpRight, Car, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function LocationHours() {
  const { locale, t, isRTL } = useLanguage();

  return (
    <section
      id="location"
      className="border-t border-stone bg-ivory-soft/55 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Address, Hours, Practical Notes */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="eyebrow text-gold">{t.location.eyebrow}</span>
              </div>
              <h2 className="font-serif-editorial text-3xl leading-tight font-normal text-olive sm:text-4xl lg:text-[2.9rem] rtl:leading-[1.3]">
                {t.location.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {t.location.subtitle}
              </p>
            </Reveal>

            {/* Hours Table */}
            <Reveal delayMs={100}>
              <div className="mt-10 border-t border-stone pt-8">
                <div className="mb-5 flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-gold" />
                  <h3 className="eyebrow text-olive">
                    {t.location.hoursLabel}
                  </h3>
                </div>

                <div className="divide-y divide-stone border-y border-stone">
                  {siteConfig.hours.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-serif-editorial text-lg text-olive">
                          {entry.label[locale]}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {entry.days[locale]}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-olive">
                        {entry.time[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Valet & Dress Code */}
            <Reveal delayMs={160}>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="border border-stone bg-ivory p-5">
                  <div className="flex items-center gap-2 text-gold">
                    <Car className="h-4 w-4" />
                    <span className="eyebrow text-olive">
                      {t.location.valetLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {t.location.valetValue}
                  </p>
                </div>

                <div className="border border-stone bg-ivory p-5">
                  <div className="flex items-center gap-2 text-gold">
                    <Sparkles className="h-4 w-4" />
                    <span className="eyebrow text-olive">
                      {t.location.dressCodeLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {t.location.dressCodeValue}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Architectural Map Card & Direct Actions */}
          <div className="lg:col-span-6">
            <Reveal delayMs={120} className="flex h-full flex-col">
              <div className="relative flex-1 min-h-[340px] overflow-hidden border border-stone bg-ivory">
                <iframe
                  title={siteConfig.brand.name[locale]}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=55.2520%2C25.2120%2C55.2750%2C25.2270&layer=mapnik&marker=25.2194%2C55.2634"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full grayscale-[45%] sepia-[15%] contrast-[0.95]"
                />
                <div className="pointer-events-none absolute top-4 start-4 border border-stone bg-ivory/95 px-4 py-2 backdrop-blur-sm">
                  <p className="eyebrow text-olive">{t.location.mapBadge}</p>
                </div>
              </div>

              <div className="border-x border-b border-stone bg-ivory p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="eyebrow text-ink-muted">
                      {t.location.addressLabel}
                    </p>
                    <p className="font-serif-editorial mt-1 text-xl text-olive">
                      {siteConfig.location.fullAddress[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-olive px-5 py-3 text-xs font-medium tracking-wider text-ivory uppercase transition-colors hover:bg-olive-deep rtl:tracking-normal rtl:normal-case rtl:text-sm"
                  >
                    <span>{t.location.directionsCta}</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 text-gold-light ${
                        isRTL ? "-scale-x-100" : ""
                      }`}
                    />
                  </a>

                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 border border-olive/30 px-5 py-3 text-xs font-medium tracking-wider text-olive uppercase transition-colors hover:border-olive hover:bg-ivory-soft rtl:tracking-normal rtl:normal-case rtl:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    <span>{t.location.callCta}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
