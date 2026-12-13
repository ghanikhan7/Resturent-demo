"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MenuCategoryId, menuItems } from "@/data/menu";
import { buildWhatsAppUrl } from "@/config/site";
import { Reveal } from "@/components/Reveal";

const CATEGORY_ORDER: MenuCategoryId[] = [
  "all",
  "mezze",
  "hearth",
  "mains",
  "desserts",
  "elixirs",
];

export function FullMenu() {
  const { locale, t, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const tastingWhatsappUrl = buildWhatsAppUrl(
    locale,
    locale === "ar"
      ? "مرحباً فريق زعفران وحجر، أود الاستفسار عن قائمة التذوق المكونة من ٦ أطباق."
      : "Hello Saffron & Stone team, I would like to inquire about the 6-course Chef's Tasting Menu."
  );

  return (
    <section
      id="menu"
      className="border-t border-stone bg-ivory-soft/55 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="eyebrow text-gold">{t.menu.eyebrow}</span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="font-serif-editorial text-3xl leading-tight font-normal text-olive sm:text-4xl lg:text-[2.95rem] rtl:leading-[1.3]">
            {t.menu.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {t.menu.subtitle}
          </p>
        </Reveal>

        {/* Category Filter Bar */}
        <Reveal delayMs={80}>
          <div
            role="tablist"
            aria-label={t.menu.eyebrow}
            className="mt-12 flex flex-wrap items-center justify-center gap-2 border-y border-stone py-4"
          >
            {CATEGORY_ORDER.map((catId) => {
              const isActive = activeCategory === catId;
              return (
                <button
                  key={catId}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(catId)}
                  className={`px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer rtl:tracking-normal rtl:normal-case rtl:text-sm ${
                    isActive
                      ? "bg-olive text-ivory"
                      : "text-ink-muted hover:bg-ivory hover:text-olive"
                  }`}
                >
                  {t.menu.categories[catId]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Menu Items Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group border-b border-stone pb-6 transition-colors duration-300 hover:border-gold/60"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif-editorial text-xl font-medium text-olive sm:text-[1.4rem]">
                  {item.name[locale]}
                </h3>
                <span className="h-px flex-1 border-b border-dotted border-stone-dark/80" />
                <span className="font-serif-editorial text-lg font-medium text-olive whitespace-nowrap">
                  {item.price} {t.menu.currency}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.description[locale]}
              </p>

              {item.tags && item.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`border px-2 py-0.5 text-[0.68rem] tracking-wide uppercase rtl:tracking-normal rtl:normal-case rtl:text-xs ${
                        tag === "signature"
                          ? "border-gold/60 bg-gold/10 text-olive"
                          : "border-stone text-ink-muted"
                      }`}
                    >
                      {t.menu.tags[tag]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Note & Tasting Menu CTA */}
        <Reveal delayMs={120}>
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border border-stone bg-ivory p-6 sm:p-8 lg:flex-row">
            <p className="max-w-xl text-center text-xs leading-relaxed text-ink-muted lg:text-start">
              {t.menu.allergyNote}
            </p>
            <a
              href={tastingWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 border border-olive px-5 py-3 text-xs font-medium tracking-wider text-olive uppercase transition-all duration-300 hover:bg-olive hover:text-ivory rtl:tracking-normal rtl:normal-case rtl:text-sm"
            >
              <span>{t.menu.tastingMenuCta}</span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
