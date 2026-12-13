export type MenuCategoryId =
  | "all"
  | "mezze"
  | "hearth"
  | "mains"
  | "desserts"
  | "elixirs";

export type DietaryTag = "signature" | "vegetarian" | "glutenFree";

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, "all">;
  price: number;
  tags?: DietaryTag[];
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
}

export interface SignatureDish {
  id: string;
  image: string;
  price: number;
  category: {
    en: string;
    ar: string;
  };
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  originNote: {
    en: string;
    ar: string;
  };
}

export const signatureDishes: SignatureDish[] = [
  {
    id: "saffron-lamb",
    image: "/images/dish-saffron-lamb.jpg",
    price: 195,
    category: {
      en: "Slow-Braised Main",
      ar: "طبق رئيسي مطهو ببطء",
    },
    name: {
      en: "Saffron & Pomegranate Lamb Shank",
      ar: "موزة لحم الضأن بالزعفران والرمان",
    },
    description: {
      en: "Twelve-hour braised highland lamb glazed in Khorasan saffron jus and aged pomegranate molasses, finished with toasted pine nuts and charred shallots.",
      ar: "موزة ضأن مطهوة ببطء لاثنتي عشرة ساعة، مدهونة بمرق زعفران خراسان ودبس الرمان المعتق، مع صنوبر محمص وكراث مشوي.",
    },
    originNote: {
      en: "Served with smoked freekeh",
      ar: "تُقدم مع الفريكة المدخنة",
    },
  },
  {
    id: "charred-seabass",
    image: "/images/dish-charred-seabass.jpg",
    price: 175,
    category: {
      en: "Coastal Catch",
      ar: "صيد البحر المتوسط",
    },
    name: {
      en: "Crisp-Skin Mediterranean Sea Bass",
      ar: "قاروص البحر المتوسط المقرمش",
    },
    description: {
      en: "Line-caught sea bass seared over olive wood, resting in a silky saffron and charred fennel velouté with braised baby leeks and first-press herb oil.",
      ar: "سمك قاروص بري محمّر على حطب الزيتون، يُقدم مع صلصة الزعفران والشمر المشوي المخملية وزيت الأعشاب البكر.",
    },
    originNote: {
      en: "Daily coastal arrival",
      ar: "يصل طازجاً يومياً",
    },
  },
  {
    id: "artisanal-mezze",
    image: "/images/dish-mezze-spread.jpg",
    price: 98,
    category: {
      en: "Artisanal Mezze",
      ar: "مقبلات حرفية",
    },
    name: {
      en: "Smoked Labneh & Hearth Flatbread",
      ar: "لبنة مدخنة وخبز الحجر الساخن",
    },
    description: {
      en: "House-cultured goat labneh smoked over thyme embers, swirled with estate olive oil, wild mountain za'atar, and served alongside blistered sourdough flatbread.",
      ar: "لبنة ماعز محضّرة يومياً ومدخنة على جمر الزعتر، مع زيت زيتون بكر وزعتر جبلي بري، تُقدم مع خبز العجين المخمر المخبوز على الحجر.",
    },
    originNote: {
      en: "Baked to order on limestone",
      ar: "يُخبز عند الطلب على الحجر الجيري",
    },
  },
  {
    id: "pistachio-baklava",
    image: "/images/dish-pistachio-baklava.jpg",
    price: 68,
    category: {
      en: "Patisserie",
      ar: "حلويات شرقية معاصرة",
    },
    name: {
      en: "Saffron Pistachio Mille-Feuille",
      ar: "ميل فوي الفستق الحلبي والزعفران",
    },
    description: {
      en: "Caramelised filo layers filled with roasted Antep pistachio praline, wildflower honey saffron syrup, orange blossom mascarpone, and Damascus rose.",
      ar: "طبقات رقائق مقرمشة محشوة بكريمة الفستق المحمص، شراب عسل الزهور والزعفران، ماسكاربوني زهر البرتقال وورد دمشقي.",
    },
    originNote: {
      en: "Paired with cardamom tea",
      ar: "مثالية مع شاي الهيل",
    },
  },
];

export const menuItems: MenuItem[] = [
  // Mezze
  {
    id: "smoked-labneh",
    category: "mezze",
    price: 58,
    tags: ["signature", "vegetarian"],
    name: {
      en: "Thyme-Smoked Goat Labneh",
      ar: "لبنة الماعز المدخنة بالزعتر",
    },
    description: {
      en: "Cold-pressed Galilee olive oil, wild mountain za'atar, blistered hearth flatbread.",
      ar: "زيت زيتون معصور على البارد، زعتر جبلي بري، وخبز الحجر الساخن.",
    },
  },
  {
    id: "heirloom-carrots",
    category: "mezze",
    price: 62,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Ember-Roasted Heirloom Carrots",
      ar: "جزر موسمي مشوي على الجمر",
    },
    description: {
      en: "Whipped sesame tahini, toasted pistachio dukkah, sour cherry glaze, dill fronds.",
      ar: "طحينة سمسم مخفوقة، دقة الفستق المحمص، دبس الكرز الحامض وشبت طازج.",
    },
  },
  {
    id: "truffle-hummus",
    category: "mezze",
    price: 66,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Velvet Chickpea & Black Garlic Hummus",
      ar: "حمص مخملي بالثوم الأسود",
    },
    description: {
      en: "Stone-milled tahini, warm spiced chickpeas, preserved lemon oil, crispy sage.",
      ar: "طحينة مطحونة على الحجر، حمص متبل دافئ، زيت الليمون المحفوظ وميرمية مقرمشة.",
    },
  },
  {
    id: "burrata-figs",
    category: "mezze",
    price: 84,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Artisanal Burrata & Roasted Figs",
      ar: "بوراتا إيطالية مع التين المشوي",
    },
    description: {
      en: "Pomegranate arils, aged date balsamic, toasted hazelnuts, wild basil.",
      ar: "حبات الرمان، بلسميك التمر المعتق، بندق محمص وريحان بري.",
    },
  },

  // Hearth
  {
    id: "charred-octopus",
    category: "hearth",
    price: 118,
    tags: ["signature", "glutenFree"],
    name: {
      en: "Olive-Wood Charred Octopus",
      ar: "أخطبوط مشوي على حطب الزيتون",
    },
    description: {
      en: "Saffron potato mousseline, smoked paprika oil, crispy capers, charred lemon.",
      ar: "مهروس البطاطس بالزعفران، زيت البابريكا المدخن، كبر مقرمش وليمون مشوي.",
    },
  },
  {
    id: "wagyu-kibbeh",
    category: "hearth",
    price: 96,
    tags: ["signature"],
    name: {
      en: "Hearth-Baked Wagyu Kibbeh",
      ar: "كبة واغيو مخبوزة على الحجر",
    },
    description: {
      en: "Hand-minced wagyu beef, toasted pine nuts, pomegranate yogurt emulsion, sumac.",
      ar: "لحم واغيو مفروم يدوياً، صنوبر محمص، صلصة اللبن بالرمان وسماق بلدي.",
    },
  },
  {
    id: "halloumi-honey",
    category: "hearth",
    price: 74,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Wood-Fired Cypriot Halloumi",
      ar: "حلوم قبرصي مشوي على الحطب",
    },
    description: {
      en: "Saffron-infused Sidr honey, roasted sesame, crushed Urfa chili, fresh mint.",
      ar: "عسل السدر المنقوع بالزعفران، سمسم محمص، فلفل أورفا ونعناع طازج.",
    },
  },
  {
    id: "flatbread-lamb",
    category: "hearth",
    price: 88,
    name: {
      en: "Stone-Oven Spiced Lamb Flatbread",
      ar: "صفيحة لحم الضأن بفرن الحجر",
    },
    description: {
      en: "Aleppo pepper, charred tomato concassé, labneh crema, pickled shallots.",
      ar: "فلفل حلبي، طماطم مشوية، كريمة اللبنة وكراث مخلل.",
    },
  },

  // Mains
  {
    id: "lamb-shank-main",
    category: "mains",
    price: 195,
    tags: ["signature"],
    name: {
      en: "Saffron & Pomegranate Lamb Shank",
      ar: "موزة لحم الضأن بالزعفران والرمان",
    },
    description: {
      en: "Twelve-hour braised highland lamb, smoked green freekeh, saffron reduction, pine nuts.",
      ar: "موزة ضأن مطهوة لاثنتي عشرة ساعة، فريكة خضراء مدخنة، صلصة الزعفران وصنوبر.",
    },
  },
  {
    id: "sea-bass-main",
    category: "mains",
    price: 175,
    tags: ["signature", "glutenFree"],
    name: {
      en: "Crisp-Skin Mediterranean Sea Bass",
      ar: "قاروص البحر المتوسط المقرمش",
    },
    description: {
      en: "Charred fennel saffron velouté, braised baby leeks, preserved Meyer lemon.",
      ar: "صلصة الشمر المشوي والزعفران، كراث صغير مطهو ببطء وليمون ماير محفوظ.",
    },
  },
  {
    id: "black-lime-chicken",
    category: "mains",
    price: 145,
    tags: ["glutenFree"],
    name: {
      en: "Loomi & Sumac Baby Chicken",
      ar: "دجاج صغير باللومي والسماق",
    },
    description: {
      en: "Roasted under brick, garlic confit toum, blistered vine tomatoes, herb jus.",
      ar: "مشوي تحت الحجر، ثومية بالثوم المكرمل، طماطم كرزية مشوية ومرق الأعشاب.",
    },
  },
  {
    id: "saffron-risotto",
    category: "mains",
    price: 138,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Smoked Freekeh & Wild Mushroom Risotto",
      ar: "ريزوتو الفريكة المدخنة والفطر البري",
    },
    description: {
      en: "Aged sheep's cheese, roasted chanterelles, crispy shallots, black truffle drizzle.",
      ar: "جبن الغنم المعتق، فطر شانتيريل مشوي، كراث مقرمش وزيت الكمأة السوداء.",
    },
  },

  // Desserts
  {
    id: "pistachio-mille",
    category: "desserts",
    price: 68,
    tags: ["signature", "vegetarian"],
    name: {
      en: "Saffron Pistachio Mille-Feuille",
      ar: "ميل فوي الفستق الحلبي والزعفران",
    },
    description: {
      en: "Crisp filo, Antep pistachio praline, orange blossom mascarpone, Damascus rose.",
      ar: "رقائق هشة، برالين الفستق، ماسكاربوني زهر البرتقال وورد دمشقي.",
    },
  },
  {
    id: "cardamom-custard",
    category: "desserts",
    price: 56,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Roasted Cardamom & Honey Crème",
      ar: "كريمة الهيل المحمص والعسل",
    },
    description: {
      en: "Caramelised muscovado crust, poached apricot compote, toasted almond tuile.",
      ar: "قشرة سكر مكرمل، كومبوت المشمش ورقائق اللوز المحمص.",
    },
  },
  {
    id: "date-tart",
    category: "desserts",
    price: 62,
    tags: ["vegetarian"],
    name: {
      en: "Warm Medjool Date & Tahini Tart",
      ar: "تارت تمر المجدول الدافئ والطحينة",
    },
    description: {
      en: "Salted sesame caramel, fior di latte gelato, sea salt flakes.",
      ar: "كراميل السمسم المملح، جيلاتو الحليب الطازج ورقائق ملح البحر.",
    },
  },
  {
    id: "rose-sorbet",
    category: "desserts",
    price: 48,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Pomegranate & Damascus Rose Sorbet",
      ar: "سوربيه الرمان والورد الدمشقي",
    },
    description: {
      en: "Chilled hibiscus consommé, fresh pomegranate jewels, crushed pistachio.",
      ar: "خلاصة الكركديه الباردة، حبات الرمان الطازج وفستق مجروش.",
    },
  },

  // Botanical Elixirs
  {
    id: "saffron-citrus-spritz",
    category: "elixirs",
    price: 46,
    tags: ["signature", "vegetarian", "glutenFree"],
    name: {
      en: "Saffron & Bitter Orange Spritz",
      ar: "سبريتز الزعفران والنارنج",
    },
    description: {
      en: "Cold-steeped saffron threads, Seville orange distillation, sparkling botanical tonic.",
      ar: "خيوط زعفران منقوعة على البارد، تقطير النارنج وتونيك نباتي فوار.",
    },
  },
  {
    id: "smoked-pomegranate",
    category: "elixirs",
    price: 44,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Rosemary & Smoked Pomegranate",
      ar: "الرمان المدخن وإكليل الجبل",
    },
    description: {
      en: "Pressed ruby pomegranate, charred rosemary syrup, verjus, crushed ice.",
      ar: "عصير رمان طازج، شراب إكليل الجبل المشوي وفيرجوس منعش.",
    },
  },
  {
    id: "cardamom-cold-brew",
    category: "elixirs",
    price: 42,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Arabic Cardamom Tonic",
      ar: "تونيك القهوة العربية بالهيل",
    },
    description: {
      en: "Light-roast Ethiopian cold brew, green cardamom infusion, citrus peel.",
      ar: "قهوة باردة خفيفة التحميص، خلاصة الهيل الأخضر وقشر الحمضيات.",
    },
  },
  {
    id: "olive-leaf-tea",
    category: "elixirs",
    price: 38,
    tags: ["vegetarian", "glutenFree"],
    name: {
      en: "Wild Sage & Olive Leaf Infusion",
      ar: "منقوع الميرمية البرية وأوراق الزيتون",
    },
    description: {
      en: "Served hot in handmade stoneware with raw Sidr mountain honey.",
      ar: "يُقدم ساخناً في فخار يدوي الصنع مع عسل السدر الجبلي الخام.",
    },
  },
];
