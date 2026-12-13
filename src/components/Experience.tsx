"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  const { locale, t, isRTL } = useLanguage();

  const privateDiningUrl = buildWhatsAppUrl(
    locale,
    locale === "ar"
      ? "مرحباً فريق زعفران وحجر، أود الاستفسار عن حجز الصالة الخاصة أو تنظيم مناسبة خاصة."
      : "Hello Saffron & Stone team, I would like to inquire about booking the Private Salon for a gathering."
  );

  return (
    <section
      id="experience"
      className="bg-olive py-24 text-ivory lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 items-end gap-8 pb-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold-light" aria-hidden="true" />
              <span className="eyebrow text-gold-light">
                {t.experience.eyebrow}
              </span>
            </div>
            <h2 className="font-serif-editorial text-3xl leading-[1.15] font-normal text-ivory sm:text-4xl lg:text-[3rem] rtl:leading-[1.3]">
              {t.experience.title}
            </h2>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ivory/75">
              {t.experience.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Wide Atmospheric Feature Photograph */}
        <Reveal delayMs={140}>
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-ivory/15 bg-olive-deep lg:aspect-[21/9]">
            <Image
              src="/images/experience-chef.jpg"
              alt={t.experience.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover object-center"
            />
          </div>
        </Reveal>

        {/* Three Dining Spaces */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-ivory/15 pt-12 md:grid-cols-3 md:gap-10">
          {t.experience.highlights.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 90}>
              <div className="flex flex-col">
                <span className="eyebrow text-gold-light">
                  {locale === "ar"
                    ? `٠${idx + 1}`
                    : `0${idx + 1}`}
                </span>
                <h3 className="font-serif-editorial mt-3 text-2xl text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/72">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Private Dining Strip */}
        <Reveal delayMs={200}>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-ivory/15 bg-olive-deep/60 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="eyebrow text-gold-light">
                {t.experience.privateDiningLabel}
              </p>
              <p className="font-serif-editorial mt-2 text-2xl text-ivory">
                {locale === "ar"
                  ? "صالة خاصة تتسع حتى ١٦ ضيفاً بقوائم تذوق مخصصة"
                  : "Intimate gatherings up to 16 guests with bespoke tasting menus"}
              </p>
            </div>
            <a
              href={privateDiningUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2.5 border border-gold-light/60 bg-gold/15 px-6 py-3.5 text-xs font-medium tracking-wider text-ivory uppercase transition-all duration-300 hover:bg-gold hover:text-olive-deep rtl:tracking-normal rtl:normal-case rtl:text-sm"
            >
              <span>{t.experience.privateDiningCta}</span>
              <ArrowUpRight
                className={`h-4 w-4 ${isRTL ? "-scale-x-100" : ""}`}
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
