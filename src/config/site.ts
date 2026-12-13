export type Locale = "en" | "ar";

export const siteConfig = {
  brand: {
    name: {
      en: "Saffron & Stone",
      ar: "زعفران وحجر",
    },
    tagline: {
      en: "Contemporary Levantine & Mediterranean Dining",
      ar: "مطبخ شامي ومتوسطي معاصر",
    },
    established: "2021",
  },
  contact: {
    phoneDisplay: "+971 4 388 4120",
    phoneHref: "tel:+97143884120",
    /** International digits only (no + or spaces) for wa.me links */
    whatsappNumber: "971503884120",
    email: "reservations@saffronandstone.com",
    eventsEmail: "private@saffronandstone.com",
    instagramHandle: "@saffronandstone.dubai",
    instagramUrl: "https://instagram.com",
  },
  location: {
    district: {
      en: "Al Wasl Courtyard, Jumeirah 1",
      ar: "ساحة الوصل، جميرا ١",
    },
    city: {
      en: "Dubai, United Arab Emirates",
      ar: "دبي، الإمارات العربية المتحدة",
    },
    fullAddress: {
      en: "Villa 14, Al Wasl Courtyard, Jumeirah 1, Dubai, UAE",
      ar: "فيلا ١٤، ساحة الوصل، جميرا ١، دبي، الإمارات العربية المتحدة",
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jumeirah+1+Al+Wasl+Dubai",
    coordinates: {
      lat: 25.2194,
      lng: 55.2634,
    },
  },
  hours: [
    {
      id: "lunch",
      days: {
        en: "Tuesday – Sunday",
        ar: "الثلاثاء – الأحد",
      },
      label: {
        en: "Lunch Service",
        ar: "خدمة الغداء",
      },
      time: {
        en: "12:30 PM – 3:30 PM",
        ar: "١٢:٣٠ ظهراً – ٣:٣٠ عصراً",
      },
    },
    {
      id: "dinner",
      days: {
        en: "Tuesday – Sunday",
        ar: "الثلاثاء – الأحد",
      },
      label: {
        en: "Dinner Service",
        ar: "خدمة العشاء",
      },
      time: {
        en: "6:30 PM – 11:30 PM",
        ar: "٦:٣٠ مساءً – ١١:٣٠ ليلاً",
      },
    },
    {
      id: "terrace",
      days: {
        en: "Friday – Saturday",
        ar: "الجمعة – السبت",
      },
      label: {
        en: "Courtyard Aperitif",
        ar: "جلسات الفناء المسائية",
      },
      time: {
        en: "5:00 PM – 12:00 AM",
        ar: "٥:٠٠ مساءً – ١٢:٠٠ منتصف الليل",
      },
    },
    {
      id: "closed",
      days: {
        en: "Monday",
        ar: "الاثنين",
      },
      label: {
        en: "Closed for Kitchen Prep",
        ar: "مغلق لتحضيرات المطبخ",
      },
      time: {
        en: "Private Buyouts Only",
        ar: "للحجوزات الخاصة فقط",
      },
    },
  ],
} as const;

export function buildWhatsAppUrl(locale: Locale, customMessage?: string): string {
  const defaultMessage =
    locale === "ar"
      ? "مرحباً فريق زعفران وحجر، أود الاستفسار عن حجز طاولة لديكم."
      : "Hello Saffron & Stone team, I would like to inquire about reserving a table.";

  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
