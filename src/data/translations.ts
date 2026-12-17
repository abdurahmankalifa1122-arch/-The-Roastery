import type { DietaryTag, Language, ServingTemp } from '../types/cafe';

export interface Translations {
  nav: {
    menu: string;
    ourCoffee: string;
    about: string;
    hours: string;
    visitUs: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
  };
  status: {
    openNow: string;
    closedNow: string;
    localTimeNote: string;
  };
  hero: {
    headline: string;
    description: string;
    cta: string;
  };
  menu: {
    todaysMenu: string;
    todaysSubtitle: string;
    introParagraph: string;
    pillars: {
      roasting: { title: string; subtitle: string };
      pastries: { title: string; subtitle: string };
      local: { title: string; subtitle: string };
      dietary: { title: string; subtitle: string };
    };
    dietaryLegendTitle: string;
    dietaryLegendNote: string;
    tableNote: string;
    allCategory: string;
    allCategoryShort: string;
    searchPlaceholder: string;
    clearSearch: string;
    hideUnavailable: string;
    showUnavailable: string;
    itemsCount: (count: number) => string;
    searchResultsFor: (query: string) => string;
    emptyTitle: string;
    emptySubtitle: string;
    popular: string;
    available: string;
    unavailable: string;
    currentlyUnavailable: string;
    popularSectionTitle: string;
    viewAll: string;
    currency: string;
    samplePricesNote: string;
    viewDetails: string;
  };
  features: {
    seasonalKicker: string;
    seasonalCta: string;
    coffeeOfWeekKicker: string;
    roastProfileTitle: string;
    roastLight: string;
    roastMedium: string;
    roastDark: string;
    acidityLabel: string;
    bodyLabel: string;
    brewLabel: string;
    tastingNotesLabel: string;
    openingHoursTitle: string;
    findUsTitle: string;
    viewOnMaps: string;
    sampleAddressNote: string;
  };
  gallery: {
    heading: string;
    viewAllPhotos: (count: number) => string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    photoOf: (current: number, total: number) => string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraphOne: string;
    paragraphTwo: string;
    facts: {
      originLabel: string;
      originValue: string;
      roastLabel: string;
      roastValue: string;
      serviceLabel: string;
      serviceValue: string;
    };
  };
  detail: {
    close: string;
    priceLabel: string;
    servingLabel: string;
    statusLabel: string;
    tastingLabel: string;
    dietaryLabel: string;
    orderInstruction: string;
    unavailableInstruction: string;
  };
  footer: {
    contactUs: string;
    ourLocation: string;
    openingHours: string;
    followUs: string;
    sampleLabel: string;
    copyright: string;
    backToTop: string;
    getDirections: string;
    mobileDock: {
      menu: string;
      seasonal: string;
      hours: string;
      map: string;
    };
  };
  dietary: Record<DietaryTag, string>;
  servingTemp: Record<ServingTemp, string>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      menu: 'Menu',
      ourCoffee: 'Our Coffee',
      about: 'About',
      hours: 'Opening Hours',
      visitUs: 'Visit Us',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language to Amharic',
    },
    status: {
      openNow: 'Open Now',
      closedNow: 'Closed',
      localTimeNote: 'Addis Ababa time (EAT) · Sample schedule',
    },
    hero: {
      headline: 'A Better Kind of Coffee Moment.',
      description:
        'Exceptional small-batch Ethiopian coffee, morning-baked pastries, and a calm space crafted for unhurried conversation.',
      cta: 'Explore Our Menu',
    },
    menu: {
      todaysMenu: 'Today’s Menu',
      todaysSubtitle: 'Freshly brewed, thoughtfully prepared.',
      introParagraph:
        'Browse our seasonal drinks, classic espresso bar, loose-leaf teas, and daily baked goods directly from your table.',
      pillars: {
        roasting: {
          title: 'Small-Batch Roasting',
          subtitle: 'Roasted weekly in-house from Ethiopian highlands.',
        },
        pastries: {
          title: 'Fresh Pastries',
          subtitle: 'Baked every morning with cultured butter and flour.',
        },
        local: {
          title: 'Local Ingredients',
          subtitle: 'Direct-sourced beans, highland honey, and whole spices.',
        },
        dietary: {
          title: 'Dietary Guidance',
          subtitle: 'Clear labels for plant-based, dairy, nut, and gluten items.',
        },
      },
      dietaryLegendTitle: 'Good to know',
      dietaryLegendNote:
        'Please inform your server of any food allergies. Oat or almond milk is available on request for marked drinks.',
      tableNote: 'Digital menu only — simply speak with your server whenever you are ready.',
      allCategory: 'All',
      allCategoryShort: 'All',
      searchPlaceholder: 'Search menu...',
      clearSearch: 'Clear search',
      hideUnavailable: 'Hide unavailable',
      showUnavailable: 'Show unavailable',
      itemsCount: (count) => (count === 1 ? '1 item' : `${count} items`),
      searchResultsFor: (query) => `Results for “${query}”`,
      emptyTitle: 'No matching items found',
      emptySubtitle:
        'Try a different drink, pastry, or ingredient — or return to the full category.',
      popular: 'Popular',
      available: 'Available',
      unavailable: 'Unavailable',
      currentlyUnavailable: 'Currently Unavailable',
      popularSectionTitle: 'House Favorites',
      viewAll: 'See all',
      currency: 'ETB',
      samplePricesNote: 'Sample prices in ETB · Editable',
      viewDetails: 'View details',
    },
    features: {
      seasonalKicker: 'Seasonal Special',
      seasonalCta: 'View Details',
      coffeeOfWeekKicker: 'Coffee of the Week',
      roastProfileTitle: 'Roast Profile',
      roastLight: 'Light',
      roastMedium: 'Medium',
      roastDark: 'Dark',
      acidityLabel: 'Acidity',
      bodyLabel: 'Body',
      brewLabel: 'Best for',
      tastingNotesLabel: 'Tasting notes',
      openingHoursTitle: 'Opening Hours',
      findUsTitle: 'Find Us',
      viewOnMaps: 'View on Google Maps',
      sampleAddressNote: 'Sample portfolio address',
    },
    gallery: {
      heading: 'Inside The Roastery',
      viewAllPhotos: (count) => `View all ${count} photos`,
      closeLightbox: 'Close photo viewer',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoOf: (current, total) => `${current} of ${total}`,
    },
    about: {
      kicker: 'Our Story & Craft',
      heading: 'Rooted in Ethiopian Coffee Craft.',
      paragraphOne:
        'The Roastery was conceived as a quiet neighborhood gathering place celebrating Ethiopia’s living coffee heritage. Every week we roast selected microlots from Yirgacheffe, Sidama, and Guji in measured batches so each cup arrives balanced, aromatic, and honest to its origin.',
      paragraphTwo:
        'Alongside our espresso and slow-brew bar, our kitchen turns out crisp laminated croissants, layered cakes, and warm sourdough breakfast plates each morning. Scan once at your table, browse without rush, and let our team take care of the rest.',
      facts: {
        originLabel: 'Sourcing',
        originValue: 'Ethiopian highland microlots',
        roastLabel: 'Roasting',
        roastValue: 'Small batches every week',
        serviceLabel: 'Hospitality',
        serviceValue: 'Table-side waiter service',
      },
    },
    detail: {
      close: 'Close item details',
      priceLabel: 'Price',
      servingLabel: 'Served',
      statusLabel: 'Availability',
      tastingLabel: 'Flavor notes',
      dietaryLabel: 'Dietary notes',
      orderInstruction: 'Ready to enjoy this? Simply let your server know at the table.',
      unavailableInstruction:
        'This item is currently unavailable today. Your server will gladly recommend an alternative.',
    },
    footer: {
      contactUs: 'Contact Us',
      ourLocation: 'Our Location',
      openingHours: 'Opening Hours',
      followUs: 'Follow Us',
      sampleLabel: 'Sample',
      copyright: '© 2026 The Roastery. Independent digital QR menu showcase.',
      backToTop: 'Back to top',
      getDirections: 'Get directions',
      mobileDock: {
        menu: 'Menu',
        seasonal: 'Seasonal',
        hours: 'Hours',
        map: 'Find Us',
      },
    },
    dietary: {
      vegan: 'Vegan',
      vegetarian: 'Vegetarian',
      'dairy-free': 'Dairy-free',
      'contains-dairy': 'Dairy',
      'contains-nuts': 'Contains nuts',
      'contains-gluten': 'Contains gluten',
      'plant-milk-option': 'Plant milk option',
    },
    servingTemp: {
      hot: 'Served hot',
      iced: 'Served iced',
      'hot-or-iced': 'Hot or iced',
      fresh: 'Freshly prepared',
    },
  },
  am: {
    nav: {
      menu: 'ሜኑ',
      ourCoffee: 'ቡናችን',
      about: 'ስለ እኛ',
      hours: 'የስራ ሰዓት',
      visitUs: 'አድራሻችን',
      openMenu: 'የአሰሳ ሜኑ ክፈት',
      closeMenu: 'የአሰሳ ሜኑ ዝጋ',
      switchLanguage: 'ቋንቋውን ወደ እንግሊዝኛ ቀይር',
    },
    status: {
      openNow: 'አሁን ክፍት ነው',
      closedNow: 'ዝግ ነው',
      localTimeNote: 'የአዲስ አበባ ሰዓት · ናሙና የስራ ሰዓት',
    },
    hero: {
      headline: 'የተለየና የላቀ የቡና ጊዜ።',
      description:
        'በትንሽ መጠን የተቆላ ድንቅ የኢትዮጵያ ልዩ ቡና፣ በየጠዋቱ የሚጋገሩ ጣፋጭ መጋገሪያዎች እና ለረጋ ጨዋታ የተዘጋጀ ምቹ ቦታ።',
      cta: 'ሜኑአችንን ይመልከቱ',
    },
    menu: {
      todaysMenu: 'የዛሬው ሜኑ',
      todaysSubtitle: 'በትኩስነት የተጠመቀ፣ በጥንቃቄ የተዘጋጀ።',
      introParagraph:
        'ወቅታዊ መጠጦቻችንን፣ የተለመዱ ኤስፕሬሶ ቡናዎችን፣ ሻዮችን እና የየቀኑን የዳቦ ቤት ምርቶች ከጠረጴዛዎ ሆነው ይመልከቱ።',
      pillars: {
        roasting: {
          title: 'በትንሽ መጠን መቆላት',
          subtitle: 'ከኢትዮጵያ ከፍተኛ ቦታዎች በየሳምንቱ በቤታችን የሚቆላ።',
        },
        pastries: {
          title: 'ትኩስ መጋገሪያዎች',
          subtitle: 'በየጠዋቱ በጥራት ቅቤ እና ዱቄት የሚጋገሩ።',
        },
        local: {
          title: 'የአገር ውስጥ ግብዓቶች',
          subtitle: 'በቀጥታ የሚቀርብ ቡና፣ የተራራ ማር እና ሙሉ ቅመማ ቅመም።',
        },
        dietary: {
          title: 'የምግብ መረጃ',
          subtitle: 'ለቪጋን፣ ወተት፣ ለውዝ እና ግሉተን ግልጽ ምልክቶች።',
        },
      },
      dietaryLegendTitle: 'ጠቃሚ ማስታወሻ',
      dietaryLegendNote:
        'ማንኛውም የምግብ አለርጂ ካለብዎት እባክዎ ለአስተናጋጅዎ ያሳውቁ። በተመለከቱ መጠጦች ላይ የአትክልት ወተት ይገኛል።',
      tableNote: 'ዲጂታል ሜኑ ብቻ — ለማዘዝ ሲዘጋጁ ለአስተናጋጅዎ ይንገሩ።',
      allCategory: 'ሁሉም',
      allCategoryShort: 'ሁሉም',
      searchPlaceholder: 'ሜኑ ይፈልጉ...',
      clearSearch: 'ፍለጋ አጽዳ',
      hideUnavailable: 'ያልተገኙትን ደብቅ',
      showUnavailable: 'ያልተገኙትን አሳይ',
      itemsCount: (count) => `${count} ዓይነቶች`,
      searchResultsFor: (query) => `ለ“${query}” የተገኙ ውጤቶች`,
      emptyTitle: 'የሚመሳሰል ንጥል አልተገኘም',
      emptySubtitle: 'ሌላ መጠጥ ወይም ምግብ ይሞክሩ — ወይም ወደ ሙሉው ዝርዝር ይመለሱ።',
      popular: 'ተወዳጅ',
      available: 'ይገኛል',
      unavailable: 'አይገኝም',
      currentlyUnavailable: 'በጊዜው አይገኝም',
      popularSectionTitle: 'የቤታችን ተወዳጆች',
      viewAll: 'ሁሉንም እይ',
      currency: 'ብር',
      samplePricesNote: 'ናሙና ዋጋዎች በብር · የሚስተካከሉ',
      viewDetails: 'ዝርዝር ይመልከቱ',
    },
    features: {
      seasonalKicker: 'ወቅታዊ ልዩ',
      seasonalCta: 'ዝርዝር ይመልከቱ',
      coffeeOfWeekKicker: 'የሳምንቱ ቡና',
      roastProfileTitle: 'የቆላ ደረጃ',
      roastLight: 'ቀላል',
      roastMedium: 'መካከለኛ',
      roastDark: 'ጠቆር ያለ',
      acidityLabel: 'ጣዕም ብሩህነት',
      bodyLabel: 'ውፍረት',
      brewLabel: 'ተስማሚ አጠማመቅ',
      tastingNotesLabel: 'የጣዕም ባህሪያት',
      openingHoursTitle: 'የስራ ሰዓት',
      findUsTitle: 'አድራሻችን',
      viewOnMaps: 'በGoogle Maps ይመልከቱ',
      sampleAddressNote: 'ናሙና አድራሻ',
    },
    gallery: {
      heading: 'በዘ ሮስተሪ ውስጥ',
      viewAllPhotos: (count) => `ሁሉንም ${count} ፎቶዎች ይመልከቱ`,
      closeLightbox: 'የፎቶ ማሳያ ዝጋ',
      previousPhoto: 'ቀዳሚ ፎቶ',
      nextPhoto: 'ቀጣይ ፎቶ',
      photoOf: (current, total) => `${current} ከ ${total}`,
    },
    about: {
      kicker: 'ታሪካችን እና ጥበባችን',
      heading: 'በኢትዮጵያ የቡና ጥበብ ላይ የተመሠረተ።',
      paragraphOne:
        'ዘ ሮስተሪ የኢትዮጵያን ሕያው የቡና ቅርስ ለማክበር የተፈጠረ ጸጥ ያለ የመሰብሰቢያ ቦታ ነው። በየሳምንቱ ከይርጋጨፌ፣ ሲዳማ እና ጉጂ የተመረጡ ቡናዎችን በተመጠነ መጠን በመቆላት እያንዳንዱ ሲኒ ሚዛናዊ እና መዓዛማ ሆኖ እንዲቀርብ እናደርጋለን።',
      paragraphTwo:
        'ከኤስፕሬሶ እና ፖር-ኦቨር ባራችን ጎን ለጎን ወጥ ቤታችን በየጠዋቱ ጥርት ያሉ ክሮሳንቶችን፣ ኬኮችን እና ትኩስ የቁርስ ሳህኖችን ያዘጋጃል። ከጠረጴዛዎ ላይ QR ኮዱን ይቃኙ፣ ሳይቸኩሉ ይምረጡ፣ የተቀረውን ለአስተናጋጆቻችን ይተዉት።',
      facts: {
        originLabel: 'ምንጭ',
        originValue: 'የኢትዮጵያ ከፍተኛ ቦታ ቡናዎች',
        roastLabel: 'መቆላት',
        roastValue: 'በየሳምንቱ በትንሽ መጠን',
        serviceLabel: 'አገልግሎት',
        serviceValue: 'በጠረጴዛ ላይ የአስተናጋጅ አገልግሎት',
      },
    },
    detail: {
      close: 'ዝርዝር ዝጋ',
      priceLabel: 'ዋጋ',
      servingLabel: 'አቀራረብ',
      statusLabel: 'ሁኔታ',
      tastingLabel: 'የጣዕም ባህሪያት',
      dietaryLabel: 'የምግብ ማስታወሻ',
      orderInstruction: 'ይህንን ማጣጣም ይፈልጋሉ? እባክዎ ከጠረጴዛዎ ለአስተናጋጅዎ ይንገሩ።',
      unavailableInstruction:
        'ይህ ዓይነት ዛሬ በጊዜው አይገኝም። አስተናጋጅዎ በደስታ ሌላ አማራጭ ይጠቁምዎታል።',
    },
    footer: {
      contactUs: 'ያግኙን',
      ourLocation: 'አድራሻችን',
      openingHours: 'የስራ ሰዓት',
      followUs: 'ይከተሉን',
      sampleLabel: 'ናሙና',
      copyright: '© 2026 ዘ ሮስተሪ። ገለልተኛ ዲጂታል QR ሜኑ ማሳያ።',
      backToTop: 'ወደ ላይ',
      getDirections: 'አቅጣጫ አግኝ',
      mobileDock: {
        menu: 'ሜኑ',
        seasonal: 'ወቅታዊ',
        hours: 'ሰዓት',
        map: 'አድራሻ',
      },
    },
    dietary: {
      vegan: 'ቪጋን',
      vegetarian: 'ቬጀቴሪያን',
      'dairy-free': 'ወተት የሌለው',
      'contains-dairy': 'ወተት አለው',
      'contains-nuts': 'ለውዝ አለው',
      'contains-gluten': 'ግሉተን አለው',
      'plant-milk-option': 'የአትክልት ወተት አማራጭ',
    },
    servingTemp: {
      hot: 'በሙቅ የሚቀርብ',
      iced: 'በቀዝቃዛ የሚቀርብ',
      'hot-or-iced': 'ሙቅ ወይም ቀዝቃዛ',
      fresh: 'በትኩስነት የተዘጋጀ',
    },
  },
};

export function formatPrice(priceEtb: number, lang: Language): string {
  const formatted = priceEtb.toLocaleString('en-US');
  return lang === 'am' ? `${formatted} ${TRANSLATIONS.am.menu.currency}` : `${formatted} ${TRANSLATIONS.en.menu.currency}`;
}
