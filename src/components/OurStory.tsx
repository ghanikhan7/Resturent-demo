"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/Reveal";

export function OurStory() {
  const { t } = useLanguage();

  return (
    <section
      id="story"
      className="border-t border-stone bg-ivory-soft/55 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Interior Photograph */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-stone bg-ivory">
                <Image
                  src="/images/story-interior.jpg"
                  alt={t.story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          {/* Story Narrative */}
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal delayMs={100}>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="eyebrow text-gold">{t.story.eyebrow}</span>
              </div>

              <h2 className="font-serif-editorial text-3xl leading-[1.15] font-normal text-olive sm:text-4xl lg:text-[2.95rem] rtl:leading-[1.3]">
                {t.story.title}
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-olive/90">
                {t.story.lead}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 text-sm leading-7 text-ink-muted sm:grid-cols-2 sm:text-[0.95rem]">
                <p>{t.story.body1}</p>
                <p>{t.story.body2}</p>
              </div>

              {/* Editorial Pull Quote */}
              <blockquote className="mt-10 border-s-2 border-gold ps-6 py-1">
                <p className="font-serif-editorial text-xl italic leading-relaxed text-olive sm:text-2xl rtl:not-italic">
                  “{t.story.quote}”
                </p>
                <footer className="mt-3 text-xs font-medium tracking-wider text-ink-muted uppercase rtl:tracking-normal rtl:normal-case">
                  {t.story.quoteAuthor}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Three Craft Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-stone pt-12 md:grid-cols-3 md:gap-10">
          {t.story.pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delayMs={idx * 90}>
              <div className="flex flex-col">
                <span className="font-serif-editorial text-2xl text-gold">
                  {pillar.number}
                </span>
                <h3 className="font-serif-editorial mt-3 text-2xl text-olive">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
