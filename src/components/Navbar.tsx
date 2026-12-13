"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function Navbar() {
  const { locale, t, setLocale, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#signatures", label: t.nav.signatures },
    { href: "#menu", label: t.nav.menu },
    { href: "#experience", label: t.nav.experience },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#location", label: t.nav.location },
  ];

  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/92 backdrop-blur-md border-b border-stone py-3.5"
            : "bg-ivory/80 backdrop-blur-sm border-b border-stone/60 py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-olive/30 text-olive transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
              <span className="font-serif-editorial text-sm font-semibold">
                {locale === "ar" ? "ز" : "S"}
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-serif-editorial text-xl font-medium tracking-wide text-olive lg:text-[1.4rem]">
                {siteConfig.brand.name[locale]}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.82rem] font-normal text-ink-muted transition-colors duration-300 hover:text-olive"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions: Language Switcher + Reserve */}
          <div className="hidden items-center gap-5 lg:flex">
            <div
              role="group"
              aria-label={t.nav.languageSwitchLabel}
              className="flex items-center border border-stone bg-ivory-soft/60 p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-2.5 py-1 transition-colors duration-200 cursor-pointer ${
                  locale === "en"
                    ? "bg-olive text-ivory font-medium"
                    : "text-ink-muted hover:text-olive"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("ar")}
                aria-pressed={locale === "ar"}
                className={`px-2.5 py-1 transition-colors duration-200 cursor-pointer ${
                  locale === "ar"
                    ? "bg-olive text-ivory font-medium"
                    : "text-ink-muted hover:text-olive"
                }`}
              >
                العربية
              </button>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-olive bg-olive px-5 py-2.5 text-xs font-medium tracking-wider text-ivory uppercase transition-all duration-300 hover:bg-olive-deep rtl:tracking-normal rtl:normal-case rtl:text-sm"
            >
              <span>{t.nav.reserve}</span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 text-gold-light ${
                  isRTL ? "-scale-x-100" : ""
                }`}
              />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              aria-label={t.nav.languageSwitchLabel}
              className="border border-stone bg-ivory-soft px-3 py-1.5 text-xs font-medium text-olive transition-colors hover:border-olive cursor-pointer"
            >
              {locale === "en" ? "العربية" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? t.nav.menuButtonClose : t.nav.menuButtonOpen
              }
              className="flex h-10 w-10 items-center justify-center border border-stone text-olive transition-colors hover:border-olive cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-ivory transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav className="flex flex-col divide-y divide-stone border-t border-b border-stone">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif-editorial py-4 text-2xl text-olive transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <div className="text-sm text-ink-muted">
              <p className="font-medium text-olive">
                {siteConfig.location.district[locale]}
              </p>
              <p className="mt-1">{t.hero.openTodayValue}</p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-olive px-6 py-4 text-sm font-medium text-ivory transition-colors hover:bg-olive-deep"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight
                className={`h-4 w-4 text-gold-light ${
                  isRTL ? "-scale-x-100" : ""
                }`}
              />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
