"use client";

import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function Footer() {
  const { locale, t, setLocale, isRTL } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(locale);

  const navLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#signatures", label: t.nav.signatures },
    { href: "#menu", label: t.nav.menu },
    { href: "#experience", label: t.nav.experience },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#location", label: t.nav.location },
  ];

  return (
    <footer className="border-t border-ivory/10 bg-olive-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-gold-light/50 text-gold-light">
                <span className="font-serif-editorial text-sm font-semibold">
                  {locale === "ar" ? "ز" : "S"}
                </span>
              </span>
              <span className="font-serif-editorial text-2xl text-ivory">
                {siteConfig.brand.name[locale]}
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              {t.footer.description}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-ivory/75 transition-colors hover:text-gold-light"
              >
                <Instagram className="h-4 w-4 text-gold-light" />
                <span dir="ltr">{siteConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold-light">{t.footer.exploreTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Hours */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold-light">{t.footer.hoursTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {siteConfig.hours.slice(0, 3).map((entry) => (
                <li key={entry.id}>
                  <p className="text-ivory">{entry.label[locale]}</p>
                  <p className="text-xs text-ivory/60">
                    {entry.days[locale]} · {entry.time[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold-light">{t.footer.visitTitle}</h3>
            <div className="mt-5 space-y-3 text-sm text-ivory/75">
              <p>{siteConfig.location.fullAddress[locale]}</p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="transition-colors hover:text-gold-light"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-gold-light/60 pb-1 text-xs font-medium tracking-wider text-gold-light uppercase transition-colors hover:border-ivory hover:text-ivory rtl:tracking-normal rtl:normal-case rtl:text-sm"
                >
                  <span>{t.contact.whatsappCta}</span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name[locale]}.{" "}
            {t.footer.rights}
          </p>

          <div className="flex items-center gap-5">
            <span>{t.footer.craftedNote}</span>
            <div className="flex items-center gap-2 border-s border-ivory/15 ps-5">
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`transition-colors cursor-pointer ${
                  locale === "en"
                    ? "text-gold-light font-medium"
                    : "hover:text-ivory"
                }`}
              >
                English
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLocale("ar")}
                className={`transition-colors cursor-pointer ${
                  locale === "ar"
                    ? "text-gold-light font-medium"
                    : "hover:text-ivory"
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
