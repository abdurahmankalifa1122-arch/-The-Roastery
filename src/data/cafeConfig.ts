import type {
  CoffeeOfTheWeek,
  GalleryPhoto,
  LocalizedText,
  OpeningHourSchedule,
  OpeningStatus,
} from '../types/cafe';

/**
 * Editable café configuration file.
 * Replace the sample placeholder details below with your café's real information.
 */
export const CAFE_CONFIG = {
  brandName: {
    top: 'THE',
    main: 'ROASTERY',
    full: 'The Roastery',
    am: 'ዘ ሮስተሪ',
  },
  /** IANA timezone used to compute the live Open / Closed indicator. */
  timezone: 'Africa/Addis_Ababa',
  tagline: {
    en: 'Good Coffee. Good Mood.',
    am: 'ጥሩ ቡና። መልካም ስሜት።',
  } as LocalizedText,
  heroLocation: {
    en: 'Bole District · Addis Ababa · Small-Batch Specialty',
    am: 'ቦሌ ክፍለ ከተማ · አዲስ አበባ · በትንሽ መጠን የተቆላ ልዩ ቡና',
  } as LocalizedText,
  contact: {
    /** Clearly marked sample placeholder telephone number. */
    phoneDisplay: '+251 9XX XXX XXX',
    phoneHref: 'tel:+251900000000',
    isSamplePhone: true,
    /** Clearly marked sample placeholder email address. */
    emailDisplay: 'hello@theroastery.example',
    emailHref: 'mailto:hello@theroastery.example',
    isSampleEmail: true,
  },
  location: {
    /** Sample placeholder address — replace before publishing for a live venue. */
    street: {
      en: 'Sample Roastery Avenue, Block 04',
      am: 'ናሙና የሮስተሪ ጎዳና፣ ብሎክ 04',
    } as LocalizedText,
    city: {
      en: 'Bole, Addis Ababa, Ethiopia',
      am: 'ቦሌ፣ አዲስ አበባ፣ ኢትዮጵያ',
    } as LocalizedText,
    shortCity: {
      en: 'Addis Ababa, Ethiopia',
      am: 'አዲስ አበባ፣ ኢትዮጵያ',
    } as LocalizedText,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bole+Addis+Ababa+Ethiopia',
  },
  socials: [
    {
      id: 'instagram',
      label: 'Instagram (Sample)',
      handle: '@theroastery.demo',
      href: 'https://instagram.com',
    },
    {
      id: 'facebook',
      label: 'Facebook (Sample)',
      handle: 'The Roastery Demo',
      href: 'https://facebook.com',
    },
    {
      id: 'youtube',
      label: 'YouTube (Sample)',
      handle: 'The Roastery Demo',
      href: 'https://youtube.com',
    },
    {
      id: 'telegram',
      label: 'Telegram (Sample)',
      handle: '@theroastery_demo',
      href: 'https://t.me',
    },
  ] as const,
  /** Editable weekly opening hours. */
  openingHours: [
    {
      id: 'weekdays',
      days: [1, 2, 3, 4, 5],
      dayLabel: { en: 'Mon – Fri', am: 'ሰኞ – ዓርብ' },
      openTime: '07:00',
      closeTime: '22:00',
      displayHours: { en: '7:00 AM – 10:00 PM', am: '07:00 – 22:00' },
    },
    {
      id: 'weekend',
      days: [0, 6],
      dayLabel: { en: 'Sat – Sun', am: 'ቅዳሜ – እሑድ' },
      openTime: '08:00',
      closeTime: '23:00',
      displayHours: { en: '8:00 AM – 11:00 PM', am: '08:00 – 23:00' },
    },
  ] as OpeningHourSchedule[],
  /** Concise readable clock ranges for status pills and compact headers. */
  openingHoursShort: {
    weekdays: { en: '7:00 AM – 10:00 PM', am: '07:00 – 22:00' },
    weekend: { en: '8:00 AM – 11:00 PM', am: '08:00 – 23:00' },
  },
  coffeeOfTheWeek: {
    name: {
      en: 'Yirgacheffe Kochere',
      am: 'ይርጋጨፌ ኮቸሬ',
    },
    origin: {
      en: 'Gedeb, Ethiopia',
      am: 'ገደብ፣ ኢትዮጵያ',
    },
    process: {
      en: 'Washed',
      am: 'የታጠበ',
    },
    elevation: {
      en: '1,950 – 2,100 m',
      am: '1,950 – 2,100 ሜ',
    },
    notes: [
      { en: 'Bergamot', am: 'በርጋሞት' },
      { en: 'Jasmine', am: 'ጃስሚን' },
      { en: 'Wild Honey', am: 'የጫካ ማር' },
    ],
    description: {
      en: 'A clean, aromatic highland lot roasted gently in small batches to preserve crisp floral clarity and a lingering honeyed finish.',
      am: 'ንጹሕ የአበባ መዓዛ እና ረዘም ያለ የማር ጣዕም እንዲጠበቅ በትንሽ መጠን በጥንቃቄ የተቆላ ከፍተኛ ቦታ ቡና።',
    },
    roastPosition: 34,
    roastLevel: { en: 'Light–Medium', am: 'ቀላል–መካከለኛ' },
    acidity: { en: 'Bright citrus', am: 'ንጹሕ ሎሚ መሰል' },
    body: { en: 'Silky, tea-like', am: 'ለስላሳ' },
    brewMethods: {
      en: 'Pour-over · Espresso',
      am: 'ፖር-ኦቨር · ኤስፕሬሶ',
    },
  } as CoffeeOfTheWeek,
  gallery: [
    {
      id: 'interior',
      src: './images/gallery-interior.jpg',
      alt: {
        en: 'Warm walnut tables, leather seating, and amber pendant lights inside The Roastery café',
        am: 'በዘ ሮስተሪ ካፌ ውስጥ ያሉ የእንጨት ጠረጴዛዎች፣ የቆዳ ወንበሮች እና ሞቅ ያለ መብራት',
      },
      caption: {
        en: 'The Dining Room — quiet walnut seating beneath warm amber lighting.',
        am: 'የመቀመጫ አዳራሽ — ሞቅ ያለ መብራት እና ሰላማዊ የእንጨት ጠረጴዛዎች።',
      },
      featuredInStrip: true,
    },
    {
      id: 'beans',
      src: './images/gallery-beans.jpg',
      alt: {
        en: 'Freshly roasted Ethiopian coffee beans resting inside a brushed copper cooling tray',
        am: 'በመዳብ ማቀዝቀዣ ውስጥ የተቆሉ ትኩስ የኢትዮጵያ ቡና ፍሬዎች',
      },
      caption: {
        en: 'Small-Batch Roast — freshly cooled Ethiopian arabica beans in our copper tray.',
        am: 'በትንሽ መጠን መቆላት — በመዳብ ትሪ ውስጥ የተቀዘቀዙ ትኩስ የኢትዮጵያ ቡና ፍሬዎች።',
      },
      featuredInStrip: true,
    },
    {
      id: 'pour',
      src: './images/flat-white.jpg',
      alt: {
        en: 'Steaming matte forest-green cup filled with silky rosetta latte art',
        am: 'በጥቁር አረንጓዴ ኩባያ ውስጥ የቀረበ ሞቅ ያለ ላቴ አርት',
      },
      caption: {
        en: 'Morning Bar — velvet microfoam poured over our house espresso blend.',
        am: 'የጠዋት ባር — በቤታችን ኤስፕሬሶ ላይ በጥንቃቄ የተፈሰሰ ለስላሳ አረፋ።',
      },
      featuredInStrip: true,
    },
    {
      id: 'cake',
      src: './images/chocolate-cake.jpg',
      alt: {
        en: 'Layered dark chocolate ganache cake garnished with fresh berries on a stoneware plate',
        am: 'በትኩስ ፍራፍሬዎች ያጌጠ ባለ ብዙ ንብርብር የቸኮሌት ኬክ',
      },
      caption: {
        en: 'Pastry Counter — layered dark chocolate cake prepared fresh each morning.',
        am: 'የዳቦ ቤት ክፍል — በየጠዋቱ ትኩስ የሚዘጋጅ የቸኮሌት ኬክ።',
      },
      featuredInStrip: true,
    },
    {
      id: 'table',
      src: './images/gallery-table.jpg',
      alt: {
        en: 'Hand-poured glass coffee carafe paired with a spiced honey cinnamon latte on a walnut table',
        am: 'የብርጭቆ ፖር-ኦቨር ቡና እና የማር ቀረፋ ላቴ በእንጨት ጠረጴዛ ላይ',
      },
      caption: {
        en: 'Slow Brews — single-origin pour-over service and warm seasonal signatures.',
        am: 'ዝግ ያለ ጠመቃ — ነጠላ-መነሻ ፖር-ኦቨር እና ወቅታዊ ልዩ መጠጦች።',
      },
    },
    {
      id: 'croissants',
      src: './images/croissant.jpg',
      alt: {
        en: 'Two golden flaky butter croissants served on a matte stoneware plate',
        am: 'በሴራሚክ ሳህን ላይ የቀረቡ ሁለት ወርቃማ የቅቤ ክሮሳንቶች',
      },
      caption: {
        en: 'From the Oven — laminated butter croissants baked every morning.',
        am: 'ከምድጃው — በየጠዋቱ የሚጋገሩ ጥርት ያሉ የቅቤ ክሮሳንቶች።',
      },
    },
  ] as GalleryPhoto[],
};

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function format12Hour(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Computes whether the café is currently open using the configured timezone
 * (defaults to Africa/Addis_Ababa).
 */
export function getOpeningStatus(now: Date = new Date()): OpeningStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CAFE_CONFIG.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourNum = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
  const minuteNum = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const dayIndex = weekdayMap[weekdayStr] ?? 1;
  const currentMinutes = hourNum * 60 + minuteNum;

  const schedule =
    CAFE_CONFIG.openingHours.find((row) => row.days.includes(dayIndex)) ??
    CAFE_CONFIG.openingHours[0];

  const openMinutes = parseMinutes(schedule.openTime);
  const closeMinutes = parseMinutes(schedule.closeTime);
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const isWeekend = dayIndex === 0 || dayIndex === 6;
  const todayHours = isWeekend
    ? CAFE_CONFIG.openingHoursShort.weekend
    : CAFE_CONFIG.openingHoursShort.weekdays;

  const nextDayIndex = (dayIndex + 1) % 7;
  const nextSchedule =
    CAFE_CONFIG.openingHours.find((row) => row.days.includes(nextDayIndex)) ??
    CAFE_CONFIG.openingHours[0];

  const nextOpenTime =
    currentMinutes < openMinutes ? schedule.openTime : nextSchedule.openTime;

  return {
    isOpen,
    todayHours,
    nextChangeLabel: isOpen
      ? {
          en: `Until ${format12Hour(schedule.closeTime)}`,
          am: `እስከ ${schedule.closeTime}`,
        }
      : {
          en: `Opens ${format12Hour(nextOpenTime)}`,
          am: `በ${nextOpenTime} ይከፈታል`,
        },
  };
}
