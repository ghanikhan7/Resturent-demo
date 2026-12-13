"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { signatureDishes } from "@/data/menu";
import { Reveal } from "@/components/Reveal";

export function SignatureDishes() {
  const { locale, t, isRTL } = useLanguage();

  return (
    <section id="signatures" className="border-t border-stone bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="eyebrow text-gold">{t.signatures.eyebrow}</span>
            </div>
            <h2 className="font-serif-editorial text-3xl leading-tight font-normal text-olive sm:text-4xl lg:text-[2.95rem] rtl:leading-[1.3]">
              {t.signatures.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {t.signatures.subtitle}
            </p>
          </Reveal>

          <Reveal delayMs={100}>
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 border-b border-olive/40 pb-1.5 text-xs font-medium tracking-wider text-olive uppercase transition-colors hover:border-gold hover:text-gold rtl:tracking-normal rtl:normal-case rtl:text-sm"
            >
              <span>{t.signatures.viewFullMenu}</span>
              <ArrowRight
                className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 ${
                  isRTL ? "" : ""
                }`}
              />
            </a>
          </Reveal>
        </div>

        {/* 4-Column Editorial Dish Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, idx) => (
            <Reveal key={dish.id} delayMs={idx * 80}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-stone bg-ivory-soft">
                  <Image
                    src={dish.image}
                    alt={dish.name[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="eyebrow text-gold">
                      {dish.category[locale]}
                    </span>
                    <span className="font-serif-editorial text-lg font-medium text-olive whitespace-nowrap">
                      {dish.price} {t.signatures.currency}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial mt-2 text-2xl leading-snug text-olive">
                    {dish.name[locale]}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                    {dish.description[locale]}
                  </p>

                  <p className="mt-4 border-t border-stone pt-3 text-xs text-olive-muted">
                    {dish.originNote[locale]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
