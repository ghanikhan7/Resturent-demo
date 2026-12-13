import { Locale } from "@/config/site";
import { DietaryTag, MenuCategoryId } from "@/data/menu";

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    story: string;
    signatures: string;
    menu: string;
    experience: string;
    gallery: string;
    location: string;
    reserve: string;
    menuButtonOpen: string;
    menuButtonClose: string;
    languageSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    openTodayLabel: string;
    openTodayValue: string;
    locationLabel: string;
    scrollCue: string;
    imageAlt: string;
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    body1: string;
    body2: string;
    quote: string;
    quoteAuthor: string;
    imageAlt: string;
    pillars: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  signatures: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewFullMenu: string;
    currency: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currency: string;
    categories: Record<MenuCategoryId, string>;
    tags: Record<DietaryTag, string>;
    allergyNote: string;
    tastingMenuCta: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    highlights: Array<{
      title: string;
      description: string;
    }>;
    privateDiningLabel: string;
    privateDiningCta: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    closeLightbox: string;
    items: Array<{
      id: string;
      src: string;
      alt: string;
      caption: string;
      category: string;
    }>;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    valetLabel: string;
    valetValue: string;
    dressCodeLabel: string;
    dressCodeValue: string;
    directionsCta: string;
    callCta: string;
    mapBadge: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsappCta: string;
    directPhoneLabel: string;
    emailLabel: string;
    privateEventsLabel: string;
    formTitle: string;
    formSubtitle: string;
    guestLabel: string;
    dateLabel: string;
    timeLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitWhatsapp: string;
    guestOptions: string[];
    timeOptions: string[];
  };
  footer: {
    description: string;
    exploreTitle: string;
    visitTitle: string;
    hoursTitle: string;
    rights: string;
    craftedNote: string;
  };
}

export const translations: Record<Locale, TranslationContent> = {
  en: {
    meta: {
      title: "Saffron & Stone — Contemporary Levantine & Mediterranean Dining",
      description:
        "An intimate celebration of wood-fired Levantine craft, rare saffron harvests, and serene architectural hospitality in Jumeirah, Dubai.",
    },
    nav: {
      story: "Our Story",
      signatures: "Signatures",
      menu: "Menu",
      experience: "Experience",
      gallery: "Gallery",
      location: "Visit",
      reserve: "Reserve",
      menuButtonOpen: "Open navigation menu",
      menuButtonClose: "Close navigation menu",
      languageSwitchLabel: "Switch language to Arabic",
    },
    hero: {
      eyebrow: "Jumeirah 1 · Dubai",
      headlineLine1: "Where ancient stone",
      headlineLine2: "meets golden fire.",
      description:
        "Saffron & Stone is a quiet culinary sanctuary celebrating seasonal Levantine ingredients, olive-wood hearth cooking, and unhurried Mediterranean hospitality.",
      primaryCta: "Reserve via WhatsApp",
      secondaryCta: "Explore the Menu",
      openTodayLabel: "Hours",
      openTodayValue: "Tue – Sun · 12:30 PM – 11:30 PM",
      locationLabel: "Location",
      scrollCue: "Scroll to discover",
      imageAlt:
        "Saffron & Stone sunlit fine dining table set with handmade ceramics, linen napkins, and Levantine dishes",
    },
    story: {
      eyebrow: "Our Philosophy",
      title: "Crafted slowly, shaped by stone, spice, and sunlight.",
      lead: "Born from a reverence for ancestral Levantine kitchens and the serene restraint of Mediterranean architecture.",
      body1:
        "Every service begins hours before the first guest arrives: limestone hearths are brought to ember glow with aged olive wood, Khorasan saffron threads are steeped in warm mountain water, and sourdough flatbreads rest patiently until blistered to order.",
      body2:
        "Our dining room mirrors our kitchen—honed travertine, limewashed walls, and deep olive linens create a calm retreat where conversation flows as effortlessly as the courses.",
      quote:
        "True luxury at the table is never loud. It lives in the warmth of stone, the fragrance of freshly crushed spice, and time generously given.",
      quoteAuthor: "Chef Tariq Al-Mansoor · Culinary Director",
      imageAlt:
        "Serene architectural interior of Saffron & Stone with travertine arches, ivory plaster walls, and olive velvet seating",
      pillars: [
        {
          number: "01",
          title: "Wood & Limestone",
          description:
            "Every hearth dish is kissed by olive-wood embers and baked on thick hand-cut limestone slabs.",
        },
        {
          number: "02",
          title: "Single-Origin Saffron",
          description:
            "Harvested directly from small family estates and infused gently to preserve its floral honeyed depth.",
        },
        {
          number: "03",
          title: "Seasonal Provenance",
          description:
            "Coastal catch, heirloom produce, and artisanal goat dairy sourced daily from regional growers.",
        },
      ],
    },
    signatures: {
      eyebrow: "Signature Plates",
      title: "Four expressions of our hearth.",
      subtitle:
        "A curated introduction to the dishes that define Saffron & Stone—balanced between smoke, bright citrus, and delicate spice.",
      viewFullMenu: "View Full Menu",
      currency: "AED",
    },
    menu: {
      eyebrow: "The Culinary Menu",
      title: "Composed for sharing and savouring.",
      subtitle:
        "Our menu evolves with the harvest. Begin with cold-pressed mezze, linger over wood-fired plates, and conclude with fragrant regional patisserie.",
      currency: "AED",
      categories: {
        all: "All Courses",
        mezze: "Mezze",
        hearth: "From the Hearth",
        mains: "Mains",
        desserts: "Desserts",
        elixirs: "Botanical Elixirs",
      },
      tags: {
        signature: "House Signature",
        vegetarian: "Vegetarian",
        glutenFree: "Gluten-Free",
      },
      allergyNote:
        "All prices are in UAE Dirhams and inclusive of 5% VAT. Please inform our hosts of any dietary requirements or allergies.",
      tastingMenuCta: "Inquire about our 6-course Chef's Tasting Menu",
    },
    experience: {
      eyebrow: "The Experience",
      title: "An atmosphere designed for unhurried evenings.",
      subtitle:
        "Whether seated beside the glowing open hearth, beneath olive trees in the courtyard, or within our private dining salon, every detail is choreographed with calm precision.",
      imageAlt:
        "Executive chef plating a signature dish at the travertine stone counter beside the wood-fired hearth",
      highlights: [
        {
          title: "The Open Hearth Counter",
          description:
            "Eight intimate seats overlooking our limestone oven and wood grill, featuring spontaneous tastes from the chef.",
        },
        {
          title: "The Olive Courtyard",
          description:
            "Lantern-lit limestone terrace framed by century-old olive trees—ideal for golden-hour aperitifs and late dinners.",
        },
        {
          title: "The Private Salon",
          description:
            "A secluded architectural room for up to sixteen guests, offering bespoke tasting menus and dedicated sommelier service.",
        },
      ],
      privateDiningLabel: "Private Dining & Celebrations",
      privateDiningCta: "Plan a Private Gathering",
    },
    gallery: {
      eyebrow: "Visual Journal",
      title: "Light, texture, and the poetry of the table.",
      subtitle:
        "Moments captured across our dining room, courtyard terrace, and kitchen pass.",
      closeLightbox: "Close image preview",
      items: [
        {
          id: "g-hero",
          src: "/images/hero-dining.jpg",
          alt: "Sunlit table with Levantine dishes and handmade stoneware",
          caption: "Afternoon light across the main dining table",
          category: "The Table",
        },
        {
          id: "g-terrace",
          src: "/images/gallery-terrace.jpg",
          alt: "Courtyard terrace at golden hour with olive trees and brass lamps",
          caption: "Dusk over the Al Wasl olive courtyard",
          category: "Courtyard",
        },
        {
          id: "g-lamb",
          src: "/images/dish-saffron-lamb.jpg",
          alt: "Saffron and pomegranate glazed lamb shank",
          caption: "Twelve-hour saffron & pomegranate lamb shank",
          category: "Cuisine",
        },
        {
          id: "g-interior",
          src: "/images/story-interior.jpg",
          alt: "Dining room interior with travertine arches and olive velvet banquettes",
          caption: "Travertine arches & limewash dining salon",
          category: "Architecture",
        },
        {
          id: "g-mezze",
          src: "/images/dish-mezze-spread.jpg",
          alt: "Smoked labneh, roasted heirloom carrots, and hearth flatbread",
          caption: "First-press olive oil, smoked labneh & sourdough",
          category: "Mezze",
        },
        {
          id: "g-dessert",
          src: "/images/dish-pistachio-baklava.jpg",
          alt: "Saffron pistachio mille-feuille with orange blossom cream",
          caption: "Antep pistachio, saffron honey & Damascus rose",
          category: "Patisserie",
        },
      ],
    },
    location: {
      eyebrow: "Location & Hours",
      title: "Find us in the quiet heart of Jumeirah.",
      subtitle:
        "Tucked within Al Wasl Courtyard, Saffron & Stone welcomes guests for midday lunches, sunset courtyard gatherings, and candlelit dinners.",
      addressLabel: "Address",
      hoursLabel: "Opening Hours",
      valetLabel: "Valet & Arrival",
      valetValue: "Complimentary valet parking available at the main courtyard gate.",
      dressCodeLabel: "Dress Code",
      dressCodeValue: "Smart elegant. Traditional attire warmly welcomed.",
      directionsCta: "Open in Google Maps",
      callCta: "Call Reception",
      mapBadge: "Al Wasl Courtyard · Jumeirah 1",
    },
    contact: {
      eyebrow: "Reservations & Inquiries",
      title: "Reserve your table with ease.",
      subtitle:
        "Our hospitality desk responds personally via WhatsApp for immediate table confirmations, courtyard requests, and private dining arrangements.",
      whatsappCta: "Chat on WhatsApp",
      directPhoneLabel: "Telephone",
      emailLabel: "Reservations Email",
      privateEventsLabel: "Private Dining",
      formTitle: "Quick Reservation Request",
      formSubtitle:
        "Select your preferred details to open a pre-filled WhatsApp message with our host team.",
      guestLabel: "Party Size",
      dateLabel: "Preferred Date",
      timeLabel: "Preferred Seating",
      notesLabel: "Special Requests (Optional)",
      notesPlaceholder: "Courtyard seating, anniversary, dietary notes...",
      submitWhatsapp: "Confirm Request on WhatsApp",
      guestOptions: ["2 Guests", "3 Guests", "4 Guests", "6 Guests", "8+ Private Salon"],
      timeOptions: [
        "12:30 PM (Lunch)",
        "2:00 PM (Lunch)",
        "6:30 PM (Early Dinner)",
        "8:00 PM (Prime Dinner)",
        "9:30 PM (Late Dinner)",
      ],
    },
    footer: {
      description:
        "Contemporary Levantine & Mediterranean dining shaped by limestone hearths, single-origin saffron, and calm architectural hospitality.",
      exploreTitle: "Explore",
      visitTitle: "Visit & Contact",
      hoursTitle: "Service Hours",
      rights: "All rights reserved.",
      craftedNote: "Jumeirah 1, Dubai",
    },
  },
  ar: {
    meta: {
      title: "زعفران وحجر — مطبخ شامي ومتوسطي معاصر",
      description:
        "تجربة طعام راقية تحتفي بحرفية الطهي على حطب الزيتون والزعفران الفاخر وضيافة معمارية هادئة في جميرا، دبي.",
    },
    nav: {
      story: "قصتنا",
      signatures: "أطباقنا المميزة",
      menu: "القائمة",
      experience: "التجربة",
      gallery: "المعرض",
      location: "الموقع",
      reserve: "احجز طاولة",
      menuButtonOpen: "فتح قائمة التنقل",
      menuButtonClose: "إغلاق قائمة التنقل",
      languageSwitchLabel: "التبديل إلى اللغة الإنجليزية",
    },
    hero: {
      eyebrow: "جميرا ١ · دبي",
      headlineLine1: "حيث يلتقي الحجر العريق",
      headlineLine2: "بدفء النار والزعفران.",
      description:
        "زعفران وحجر ملاذ طهي هادئ يحتفي بالمكونات الشامية الموسمية، والطهي البطيء على حطب الزيتون، وضيافة متوسطية دافئة بلا تكلّف.",
      primaryCta: "احجز عبر واتساب",
      secondaryCta: "استكشف القائمة",
      openTodayLabel: "أوقات العمل",
      openTodayValue: "الثلاثاء – الأحد · ١٢:٣٠ ظهراً – ١١:٣٠ ليلاً",
      locationLabel: "الموقع",
      scrollCue: "مرر للاكتشاف",
      imageAlt:
        "مائدة طعام فاخرة في مطعم زعفران وحجر مضاءة بنور الشمس الطبيعي مع أطباق خزفية يدوية",
    },
    story: {
      eyebrow: "فلسفتنا",
      title: "صُنعت بتأنٍّ، وصقلها الحجر والتوابل وضوء الشمس.",
      lead: "وُلد المطعم من تقدير عميق لإرث المطابخ الشامية الأصيلة والصفاء المعماري للبحر المتوسط.",
      body1:
        "تبدأ كل خدمة قبل ساعات من وصول أول ضيف: تُسخّن أفران الحجر الجيري على جمر حطب الزيتون المعتق، وتُنقع خيوط زعفران خراسان في ماء دافئ، بينما يرتاح عجين الخبز المخمّر حتى يُخبز طازجاً عند الطلب.",
      body2:
        "تعكس قاعة الطعام روح مطبخنا — حجر الترافرتين المصقول، الجدران الجيرية الدافئة، ومنسوجات الزيتون العميقة تخلق مساحة هادئة تنساب فيها الأحاديث بسلاسة الأطباق.",
      quote:
        "الفخامة الحقيقية على المائدة لا تكون صاخبة أبداً؛ إنها تسكن دفء الحجر، وعبق التوابل المطحونة للتو، والوقت الممنوح بكرم.",
      quoteAuthor: "الشيف طارق المنصور · المدير الإبداعي للمطبخ",
      imageAlt:
        "التصميم الداخلي الهادئ لمطعم زعفران وحجر بأقواس الترافرتين والجدران الجيرية العاجية",
      pillars: [
        {
          number: "٠١",
          title: "الحطب والحجر الجيري",
          description:
            "تُطهى أطباق الموقد على جمر حطب الزيتون وتُخبز فوق ألواح حجر جيري طبيعي.",
        },
        {
          number: "٠٢",
          title: "زعفران أحادي المصدر",
          description:
            "يُجنى مباشرة من مزارع عائلية مختارة ويُنقع بلطف للحفاظ على عبقه الزهري الغني.",
        },
        {
          number: "٠٣",
          title: "مكونات موسمية يومية",
          description:
            "صيد ساحلي طازج، خضروات موسمية، وألبان ماعز حرفية تصلنا يومياً من مزارع محلية.",
        },
      ],
    },
    signatures: {
      eyebrow: "أطباقنا المميزة",
      title: "أربع تجليات من موقدنا.",
      subtitle:
        "مختارات تعرّفكم على هوية زعفران وحجر — توازن دقيق بين نفحات الدخان والحمضيات المنعشة والتوابل الراقية.",
      viewFullMenu: "عرض القائمة الكاملة",
      currency: "د.إ",
    },
    menu: {
      eyebrow: "قائمة الطعام",
      title: "مُعدّة للمشاركة والتذوق المتأني.",
      subtitle:
        "تتجدد قائمتنا مع المواسم. ابدأوا بالمقبلات الحرفية، وتذوقوا أطباق فرن الحجر، واختتموا بحلويات شرقية بلمسة معاصرة.",
      currency: "د.إ",
      categories: {
        all: "جميع الأطباق",
        mezze: "المقبلات",
        hearth: "من فرن الحجر",
        mains: "الأطباق الرئيسية",
        desserts: "الحلويات",
        elixirs: "مشروبات نباتية",
      },
      tags: {
        signature: "اختيار الشيف",
        vegetarian: "نباتي",
        glutenFree: "خالٍ من الغلوتين",
      },
      allergyNote:
        "جميع الأسعار بالدرهم الإماراتي وتشمل ٥٪ ضريبة القيمة المضافة. يرجى إبلاغ فريقنا بأي حساسية غذائية.",
      tastingMenuCta: "استفسر عن قائمة التذوق المكونة من ٦ أطباق",
    },
    experience: {
      eyebrow: "تجربة الضيافة",
      title: "أجواء صُممت لأمسيات هادئة لا تُنسى.",
      subtitle:
        "سواء اخترتم الجلوس بجوار الموقد المفتوح، أو تحت أشجار الزيتون في الفناء الخارجي، أو في صالة الطعام الخاصة، كل تفصيلة مُعدّة بعناية فائقة.",
      imageAlt:
        "الشيف التنفيذي يضع اللمسات الأخيرة على طبق فاخر عند طاولة الترافرتين بجانب الموقد",
      highlights: [
        {
          title: "طاولة الموقد المفتوح",
          description:
            "ثمانية مقاعد حميمية تطل مباشرة على فرن الحجر الجيري ومشواة الحطب مع تذوقات خاصة من الشيف.",
        },
        {
          title: "فناء أشجار الزيتون",
          description:
            "شرفة حجرية مضاءة بالفوانيس تحيط بها أشجار زيتون معمرة، مثالية لأوقات الغروب وعشاء الأمسيات.",
        },
        {
          title: "الصالة الخاصة",
          description:
            "غرفة معمارية معزولة تتسع لستة عشر ضيفاً، مع قوائم تذوق مصممة خصيصاً وخدمة ضيافة مخصصة.",
        },
      ],
      privateDiningLabel: "الولائم والمناسبات الخاصة",
      privateDiningCta: "نسّق مناسبتك الخاصة",
    },
    gallery: {
      eyebrow: "يوميات بصرية",
      title: "الضوء، الملمس، وشاعرية المائدة.",
      subtitle:
        "لقطات مختارة من قاعة الطعام، فناء الزيتون، ولحظات التحضير في المطبخ.",
      closeLightbox: "إغلاق معاينة الصورة",
      items: [
        {
          id: "g-hero",
          src: "/images/hero-dining.jpg",
          alt: "مائدة طعام مضاءة بأشعة الشمس مع أطباق خزفية يدوية",
          caption: "ضوء الظهيرة الدافئ فوق مائدة الطعام الرئيسية",
          category: "المائدة",
        },
        {
          id: "g-terrace",
          src: "/images/gallery-terrace.jpg",
          alt: "فناء المطعم عند الغروب مع أشجار الزيتون ومصابيح النحاس",
          caption: "غسق هادئ في فناء أشجار الزيتون بالوصل",
          category: "الفناء",
        },
        {
          id: "g-lamb",
          src: "/images/dish-saffron-lamb.jpg",
          alt: "موزة لحم الضأن بالزعفران ودبس الرمان",
          caption: "موزة الضأن المطهوة ببطء بالزعفران والرمان",
          category: "المطبخ",
        },
        {
          id: "g-interior",
          src: "/images/story-interior.jpg",
          alt: "التصميم الداخلي للقاعة بأقواس الترافرتين ومقاعد الزيتون",
          caption: "أقواس الترافرتين وجدران الجير الدافئة",
          category: "العمارة",
        },
        {
          id: "g-mezze",
          src: "/images/dish-mezze-spread.jpg",
          alt: "لبنة مدخنة وجزر مشوي وخبز الحجر الطازج",
          caption: "زيت زيتون بكر ولبنة مدخنة وخبز العجين المخمّر",
          category: "المقبلات",
        },
        {
          id: "g-dessert",
          src: "/images/dish-pistachio-baklava.jpg",
          alt: "ميل فوي الفستق الحلبي مع كريمة زهر البرتقال",
          caption: "فستق عنتابي، عسل الزعفران وورد دمشقي",
          category: "الحلويات",
        },
      ],
    },
    location: {
      eyebrow: "الموقع وأوقات العمل",
      title: "زورونا في قلب جميرا الهادئ.",
      subtitle:
        "في أحضان ساحة الوصل، يرحب بكم مطعم زعفران وحجر لتجارب الغداء الهادئة، وجلسات الغروب في الفناء، وعشاء الأمسيات على ضوء الشموع.",
      addressLabel: "العنوان",
      hoursLabel: "ساعات العمل",
      valetLabel: "خدمة صف السيارات",
      valetValue: "خدمة صف السيارات مجانية متوفرة عند البوابة الرئيسية للساحة.",
      dressCodeLabel: "قواعد اللباس",
      dressCodeValue: "أنيق مريح. نرحب بالزي التقليدي بكل اعتزاز.",
      directionsCta: "افتح في خرائط جوجل",
      callCta: "اتصل بالاستقبال",
      mapBadge: "ساحة الوصل · جميرا ١",
    },
    contact: {
      eyebrow: "الحجوزات والاستفسارات",
      title: "احجز طاولتك بكل يسر.",
      subtitle:
        "يرد فريق الضيافة لدينا شخصياً عبر واتساب لتأكيد الحجوزات الفورية، وتلبية طلبات الفناء، وتنسيق الولائم الخاصة.",
      whatsappCta: "تواصل عبر واتساب",
      directPhoneLabel: "الهاتف",
      emailLabel: "بريد الحجوزات",
      privateEventsLabel: "المناسبات الخاصة",
      formTitle: "طلب حجز سريع",
      formSubtitle:
        "اختر التفاصيل المفضلة لديك لفتح رسالة واتساب جاهزة ومباشرة مع فريق الاستقبال.",
      guestLabel: "عدد الضيوف",
      dateLabel: "التاريخ المفضل",
      timeLabel: "وقت الجلسة",
      notesLabel: "ملاحظات إضافية (اختياري)",
      notesPlaceholder: "جلسة في الفناء، مناسبة خاصة، ملاحظات غذائية...",
      submitWhatsapp: "تأكيد الطلب عبر واتساب",
      guestOptions: ["ضيفان", "٣ ضيوف", "٤ ضيوف", "٦ ضيوف", "٨+ الصالة الخاصة"],
      timeOptions: [
        "١٢:٣٠ ظهراً (غداء)",
        "٢:٠٠ ظهراً (غداء)",
        "٦:٣٠ مساءً (عشاء مبكر)",
        "٨:٠٠ مساءً (عشاء رئيسي)",
        "٩:٣٠ مساءً (عشاء متأخر)",
      ],
    },
    footer: {
      description:
        "مطبخ شامي ومتوسطي معاصر تصنعه أفران الحجر الجيري، والزعفران أحادي المصدر، وضيافة معمارية هادئة.",
      exploreTitle: "استكشف",
      visitTitle: "الزيارة والتواصل",
      hoursTitle: "أوقات الخدمة",
      rights: "جميع الحقوق محفوظة.",
      craftedNote: "جميرا ١، دبي",
    },
  },
};
