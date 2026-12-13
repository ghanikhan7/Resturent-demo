"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/Reveal";

export function Gallery() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };
    if (selectedIndex !== null) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const items = t.gallery.items;
  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="border-t border-stone bg-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal className="max-w-2xl pb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="eyebrow text-gold">{t.gallery.eyebrow}</span>
          </div>
          <h2 className="font-serif-editorial text-3xl leading-tight font-normal text-olive sm:text-4xl lg:text-[2.95rem] rtl:leading-[1.3]">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {t.gallery.subtitle}
          </p>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const spanClasses =
              idx === 0
                ? "lg:col-span-7 aspect-[16/11]"
                : idx === 1
                ? "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full"
                : idx === 2
                ? "lg:col-span-4 aspect-[3/4]"
                : idx === 3
                ? "lg:col-span-4 aspect-[3/4]"
                : idx === 4
                ? "lg:col-span-4 aspect-[3/4]"
                : "sm:col-span-2 lg:col-span-12 aspect-[16/9] lg:aspect-[24/9]";

            return (
              <Reveal
                key={item.id}
                delayMs={(idx % 3) * 80}
                className={spanClasses}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block h-full w-full overflow-hidden border border-stone bg-ivory-soft text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-ivory opacity-0 transition-all duration-500 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                    <div>
                      <span className="eyebrow text-gold-light">
                        {item.category}
                      </span>
                      <p className="font-serif-editorial mt-1 text-lg">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-olive-deep/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-ivory/15 bg-olive-deep"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={t.gallery.closeLightbox}
              className="absolute top-4 end-4 z-10 flex h-10 w-10 items-center justify-center border border-ivory/25 bg-olive-deep/80 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-olive-deep">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between border-t border-ivory/15 px-6 py-4 text-ivory">
              <p className="font-serif-editorial text-lg">
                {activeItem.caption}
              </p>
              <span className="eyebrow text-gold-light">
                {activeItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
