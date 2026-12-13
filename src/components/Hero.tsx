"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  const { locale, t, isRTL } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ivory pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Asymmetric Header */}
        <div className="grid grid-cols-1 items-end gap-10 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="eyebrow text-gold">{t.hero.eyebrow}</span>
              </div>
              <h1 className="font-serif-editorial text-5xl leading-[1.06] font-normal text-olive sm:text-6xl lg:text-[4.5rem] rtl:leading-[1.2]">
                {t.hero.headlineLine1}
                <br />
                <span className="italic text-olive-muted rtl:not-italic">
                  {t.hero.headlineLine2}
                </span>
              </h1>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={120}>
              <p className="max-w-md text-base leading-relaxed text-ink-muted lg:text-[1.05rem]">
                {t.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-olive px-7 py-3.5 text-xs font-medium tracking-wider text-ivory uppercase transition-all duration-300 hover:bg-olive-deep rtl:tracking-normal rtl:normal-case rtl:text-sm"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 text-gold-light ${
                      isRTL ? "-scale-x-100" : ""
                    }`}
                  />
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 border border-olive/30 px-7 py-3.5 text-xs font-medium tracking-wider text-olive uppercase transition-all duration-300 hover:border-olive hover:bg-ivory-soft rtl:tracking-normal rtl:normal-case rtl:text-sm"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Full-Width Editorial Hero Photograph */}
        <Reveal delayMs={200}>
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-stone bg-ivory-soft sm:aspect-[16/9] lg:aspect-[21/10]">
            <Image
              src="/images/hero-dining.jpg"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px"
              className="object-cover object-center transition-transform duration-[1600ms] ease-out hover:scale-[1.02]"
            />
          </div>
        </Reveal>

        {/* Architectural Info Strip */}
        <Reveal delayMs={280}>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-stone pt-6 sm:grid-cols-3 sm:items-center">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="eyebrow text-ink-muted">{t.hero.openTodayLabel}</p>
                <p className="mt-1 text-sm text-olive">{t.hero.openTodayValue}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="eyebrow text-ink-muted">{t.hero.locationLabel}</p>
                <p className="mt-1 text-sm text-olive">
                  {siteConfig.location.district[locale]}
                </p>
              </div>
            </div>

            <div className="hidden justify-end sm:flex">
              <a
                href="#story"
                className="group inline-flex items-center gap-2 text-xs text-ink-muted transition-colors hover:text-olive"
              >
                <span className="eyebrow">{t.hero.scrollCue}</span>
                <ArrowDown className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
