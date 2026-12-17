import { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Coffee,
  Croissant,
  Flame,
  Flower2,
  Leaf,
  MapPin,
  Search,
  Snowflake,
  Sprout,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeConfig';
import { FEATURED_SEASONAL_ITEM, MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { formatPrice, type Translations } from '../data/translations';
import type { CategoryId, Language, MenuCategoryId, MenuItem, OpeningStatus } from '../types/cafe';
import { BotanicalBranchIllustration, StylizedMapCard } from './BrandMark';
import { MenuCard } from './MenuCard';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  lang: Language;
  t: Translations;
  status: OpeningStatus;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  hideUnavailable: boolean;
  onToggleHideUnavailable: () => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenGallery: (index: number) => void;
}

function getCategoryIcon(id: CategoryId) {
  switch (id) {
    case 'all':
      return UtensilsCrossed;
    case 'coffee':
      return Coffee;
    case 'cold-drinks':
      return Snowflake;
    case 'tea':
      return Leaf;
    case 'food-bakery':
      return Croissant;
    case 'seasonal':
      return Flower2;
  }
}

export function MenuSection({
  lang,
  t,
  status,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  hideUnavailable,
  onToggleHideUnavailable,
  onSelectItem,
  onOpenGallery,
}: MenuSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (hideUnavailable && !item.available) return false;
      if (!isSearching && activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (!isSearching) return true;

      const haystack = [
        item.name.en,
        item.name.am,
        item.shortDescription.en,
        item.shortDescription.am,
        item.description.en,
        item.description.am,
        ...item.tastingNotes.flatMap((n) => [n.en, n.am]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, hideUnavailable, isSearching, normalizedQuery]);

  const groupedByCategory = useMemo(() => {
    const groups: { categoryId: MenuCategoryId; items: MenuItem[] }[] = [];
    for (const cat of MENU_CATEGORIES) {
      const catItems = filteredItems.filter((i) => i.category === cat.id);
      if (catItems.length > 0) {
        groups.push({ categoryId: cat.id, items: catItems });
      }
    }
    return groups;
  }, [filteredItems]);

  const popularItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.popular && item.available).slice(0, 5),
    [],
  );

  const unavailableCount = useMemo(
    () => MENU_ITEMS.filter((item) => !item.available).length,
    [],
  );

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);
  const stripPhotos = CAFE_CONFIG.gallery.filter((photo) => photo.featuredInStrip);
  const coffee = CAFE_CONFIG.coffeeOfTheWeek;
  const seasonal = FEATURED_SEASONAL_ITEM;

  const categoryTabs: { id: CategoryId; label: string; tabLabel: string; shortLabel: string }[] = [
    ...MENU_CATEGORIES.map((c) => ({
      id: c.id as CategoryId,
      label: c.label[lang],
      tabLabel: c.id === 'seasonal' ? c.shortLabel[lang] : c.label[lang],
      shortLabel: c.shortLabel[lang],
    })),
    {
      id: 'all',
      label: t.menu.allCategory,
      tabLabel: t.menu.allCategory,
      shortLabel: t.menu.allCategoryShort,
    },
  ];

  const pillars = [
    {
      key: 'roasting',
      icon: Flame,
      title: t.menu.pillars.roasting.title,
      subtitle: t.menu.pillars.roasting.subtitle,
    },
    {
      key: 'pastries',
      icon: Croissant,
      title: t.menu.pillars.pastries.title,
      subtitle: t.menu.pillars.pastries.subtitle,
    },
    {
      key: 'local',
      icon: Sprout,
      title: t.menu.pillars.local.title,
      subtitle: t.menu.pillars.local.subtitle,
    },
    {
      key: 'dietary',
      icon: Leaf,
      title: t.menu.pillars.dietary.title,
      subtitle: t.menu.pillars.dietary.subtitle,
    },
  ];

  return (
    <section
      id="menu"
      aria-label={t.menu.todaysMenu}
      className="relative max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-8 pt-1 lg:pt-2 pb-12 lg:pb-20"
    >
      {/* Mobile-only horizontal circular icon category bar inspired by native café apps */}
      <div className="lg:hidden px-4 sm:px-0 pb-5">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-start gap-2.5 overflow-x-auto no-scrollbar pb-1"
        >
          {categoryTabs.map((tab) => {
            const Icon = getCategoryIcon(tab.id);
            const isActive = !isSearching && activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  onSelectCategory(tab.id);
                  if (isSearching) onSearchChange('');
                }}
                className="flex flex-col items-center gap-1.5 min-w-[62px] shrink-0 group"
              >
                <span
                  className={`w-13 h-13 rounded-full flex items-center justify-center border transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#183D32] border-[#B77A4D] text-[#F4EBDD]'
                      : 'bg-[#211A14] border-[#68452F]/40 text-[#C9B199] group-hover:border-[#B77A4D]/60'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.65} aria-hidden="true" />
                </span>
                <span
                  className={`text-[11.5px] leading-tight whitespace-nowrap ${
                    isActive ? 'font-semibold text-[#F4EBDD]' : 'text-[#C9B199]'
                  }`}
                >
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Editorial 3-Column Grid (Desktop) / Single-Column App Flow (Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-[236px_minmax(0,1fr)_264px] xl:grid-cols-[252px_minmax(0,1fr)_282px] gap-6 lg:gap-5 xl:gap-6 items-start">
        {/* ── LEFT COLUMN: Editorial Introduction, Craft Pillars & Dietary Notes ── */}
        <aside className="order-3 lg:order-1 lg:self-stretch mx-4 sm:mx-0 relative overflow-hidden rounded-xl bg-gradient-to-b from-[#1E1A15] via-[#1B1914] to-[#14221C] border border-[#68452F]/30 p-6 flex flex-col justify-between">
          <div>
          <h2 className="font-serif text-[28px] xl:text-[31px] leading-[1.12] font-medium text-[#F4EBDD]">
            {t.menu.todaysMenu}
          </h2>
          <p className="mt-1.5 text-[13.5px] text-[#C9B199]">{t.menu.todaysSubtitle}</p>
          <p className="mt-3.5 text-[13px] leading-[1.6] text-[#F4EBDD]/75">
            {t.menu.introParagraph}
          </p>

          <ul className="mt-6 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.key}
                  className="flex items-start gap-3 pt-4 first:pt-0 border-t first:border-t-0 border-[#68452F]/25"
                >
                  <span className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-[#183D32]/55 border border-[#89927B]/30 text-[#C9A27B]">
                    <Icon className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-semibold text-[#F4EBDD] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[12px] leading-[1.45] text-[#C9B199]/90">
                      {pillar.subtitle}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 pt-5 border-t border-[#68452F]/25 relative z-10">
            <h3 className="text-[12.5px] font-semibold text-[#F4EBDD]">
              {t.menu.dietaryLegendTitle}
            </h3>
            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#C9B199]">
              {t.menu.dietaryLegendNote}
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-[#A8C3A0]">
              {t.menu.tableNote}
            </p>
          </div>
          </div>

          <div className="mt-8 -mx-6 -mb-6 pointer-events-none select-none flex flex-col items-start gap-2">
            <BotanicalBranchIllustration className="w-56 h-38 text-[#89927B]/30" />
          </div>
        </aside>

        {/* ── CENTER COLUMN: Warm Cream Menu Panel + Curated Café Gallery Strip ── */}
        <div className="order-1 lg:order-2 min-w-0 flex flex-col gap-5">
          <div className="bg-[#F4EBDD] text-[#171512] rounded-t-2xl rounded-b-xl sm:rounded-xl px-4 py-5 sm:p-6 xl:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
            {/* Desktop category tabs & integrated search */}
            <div className="pb-4 border-b border-[#68452F]/16">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Menu categories"
                  className="hidden lg:flex items-center gap-0.5 overflow-x-auto no-scrollbar"
                >
                  {categoryTabs.map((tab) => {
                    const isActive = !isSearching && activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => {
                          onSelectCategory(tab.id);
                          if (isSearching) onSearchChange('');
                        }}
                        className={`px-3 py-2 min-h-[38px] text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#183D32] text-white'
                            : 'text-[#3F2A1D] hover:bg-[#E8DAC4] hover:text-[#171512]'
                        }`}
                      >
                        {tab.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full xl:w-[196px] shrink-0">
                  <Search
                    className="w-4 h-4 text-[#68452F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.menu.searchPlaceholder}
                    aria-label={t.menu.searchPlaceholder}
                    className="w-full min-h-[42px] xl:min-h-[38px] pl-9 pr-9 py-2 text-[14px] xl:text-[13px] bg-[#FAF5EC] text-[#171512] placeholder:text-[#7A5B47] border border-[#68452F]/22 rounded-md focus:outline-none focus:border-[#183D32] transition-colors [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label={t.menu.clearSearch}
                      className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] flex items-center justify-center text-[#68452F] hover:text-[#171512]"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile horizontal "House Favorites" quick peek on default Coffee view */}
            {!isSearching && activeCategory === 'coffee' && (
              <div className="lg:hidden mt-4 pb-5 border-b border-[#68452F]/14">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="font-serif text-[20px] font-medium text-[#171512]">
                    {t.menu.popularSectionTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#183D32] hover:text-[#8B5228] min-h-[36px] whitespace-nowrap"
                  >
                    <span>{t.menu.viewAll}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
                  {popularItems.map((item) => (
                    <MenuCard
                      key={`pop-${item.id}`}
                      item={item}
                      lang={lang}
                      t={t}
                      variant="spotlight"
                      onSelect={onSelectItem}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Active section heading + item count + availability filter */}
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <div>
                <h2 className="font-serif text-[22px] sm:text-[25px] font-medium text-[#171512] leading-tight">
                  {isSearching
                    ? t.menu.searchResultsFor(searchQuery.trim())
                    : activeCategory === 'all'
                      ? t.menu.todaysMenu
                      : activeCategoryMeta?.label[lang]}
                </h2>
                {!isSearching && activeCategoryMeta && (
                  <p className="mt-1 text-[13px] text-[#5A3B28]">
                    {activeCategoryMeta.subtitle[lang]}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 text-[12.5px] text-[#5A3B28]">
                <span className="tabular-nums">{t.menu.itemsCount(filteredItems.length)}</span>
                {unavailableCount > 0 && (
                  <>
                    <span aria-hidden="true" className="text-[#A9876A]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={onToggleHideUnavailable}
                      aria-pressed={hideUnavailable}
                      className="font-medium text-[#183D32] hover:text-[#8B5228] underline underline-offset-3 decoration-[#68452F]/35 whitespace-nowrap"
                    >
                      {hideUnavailable ? t.menu.showUnavailable : t.menu.hideUnavailable}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Menu items list / grid */}
            <div className="mt-5">
              {filteredItems.length === 0 ? (
                <div className="py-12 px-4 text-center rounded-lg bg-[#FAF5EC] border border-[#68452F]/14">
                  <p className="font-serif text-[20px] text-[#171512]">{t.menu.emptyTitle}</p>
                  <p className="mt-1.5 text-[13.5px] text-[#5A3B28] max-w-[38ch] mx-auto">
                    {t.menu.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      if (hideUnavailable) onToggleHideUnavailable();
                    }}
                    className="mt-4 inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-[13px] font-medium text-white bg-[#183D32] hover:bg-[#215143] rounded-md transition-colors"
                  >
                    {t.menu.clearSearch}
                  </button>
                </div>
              ) : activeCategory === 'all' && !isSearching ? (
                <div className="space-y-7">
                  {groupedByCategory.map((group) => {
                    const meta = MENU_CATEGORIES.find((c) => c.id === group.categoryId);
                    return (
                      <div key={group.categoryId}>
                        <div className="flex items-baseline justify-between gap-2 pb-2 mb-3.5 border-b border-[#68452F]/15">
                          <h3 className="font-serif text-[19px] font-medium text-[#171512]">
                            {meta?.label[lang]}
                          </h3>
                          <span className="text-[12px] text-[#68452F] tabular-nums">
                            {t.menu.itemsCount(group.items.length)}
                          </span>
                        </div>
                        <div className="flex flex-col gap-3 sm:hidden">
                          {group.items.map((item) => (
                            <MenuCard
                              key={item.id}
                              item={item}
                              lang={lang}
                              t={t}
                              variant="row"
                              onSelect={onSelectItem}
                            />
                          ))}
                        </div>
                        <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                          {group.items.map((item) => (
                            <MenuCard
                              key={item.id}
                              item={item}
                              lang={lang}
                              t={t}
                              variant="grid"
                              onSelect={onSelectItem}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  {/* One-handed mobile row layout */}
                  <div className="flex flex-col gap-3 sm:hidden">
                    {filteredItems.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        lang={lang}
                        t={t}
                        variant="row"
                        onSelect={onSelectItem}
                      />
                    ))}
                  </div>
                  {/* Tablet & desktop crisp editorial grid */}
                  <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredItems.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        lang={lang}
                        t={t}
                        variant="grid"
                        onSelect={onSelectItem}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <p className="mt-6 pt-3.5 border-t border-[#68452F]/12 text-[12px] text-[#68452F] flex flex-wrap items-center justify-between gap-2">
              <span>{t.menu.samplePricesNote}</span>
              <span className="hidden sm:inline">{t.menu.tableNote}</span>
            </p>
          </div>

          {/* Curated Café Gallery Strip sitting cleanly beneath the cream menu panel */}
          <div id="gallery" className="px-4 sm:px-0">
            <div className="flex items-baseline justify-between gap-3 mb-2.5">
              <h3 className="font-serif text-[18px] text-[#F4EBDD] font-medium">
                {t.gallery.heading}
              </h3>
              <button
                type="button"
                onClick={() => onOpenGallery(0)}
                className="text-[12.5px] font-medium text-[#C9B199] hover:text-[#F4EBDD] transition-colors whitespace-nowrap"
              >
                {t.gallery.viewAllPhotos(CAFE_CONFIG.gallery.length)} →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stripPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenGallery(idx)}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-[#211A14] border border-[#68452F]/30 focus-visible:ring-2 focus-visible:ring-[#B77A4D]"
                  aria-label={photo.alt[lang]}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt[lang]}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#171512]/0 group-hover:bg-[#171512]/20 transition-colors duration-200"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: Seasonal Special, Coffee of the Week, Hours & Location ── */}
        <aside className="order-2 lg:order-3 px-4 sm:px-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 xl:gap-5">
          {/* 1. Seasonal Featured Drink */}
          <div className="sm:col-span-2 lg:col-span-1 relative overflow-hidden rounded-xl bg-[#183D32] text-[#F4EBDD] border border-[#89927B]/25">
            <div className="grid grid-cols-[1.15fr_0.85fr] lg:grid-cols-1 items-stretch">
              <div className="relative h-full min-h-[200px] lg:h-[215px] order-2 lg:order-1 overflow-hidden">
                <SafeImage
                  src="./images/pistachio-latte-vertical.jpg"
                  alt={seasonal.name[lang]}
                  loading="eager"
                  className="w-full h-full object-cover object-[50%_58%]"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#183D32] via-[#183D32]/45 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#183D32] to-transparent"
                />
              </div>

              <div className="p-5 order-1 lg:order-2 lg:pt-2 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-medium text-[#D4A176]">
                    {t.features.seasonalKicker}
                  </p>
                  <h3 className="mt-1 font-serif text-[22px] leading-[1.15] font-medium text-[#F4EBDD]">
                    {seasonal.name[lang]}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-[#F4EBDD]/80">
                    {seasonal.shortDescription[lang]}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[#F4EBDD] tabular-nums">
                    {formatPrice(seasonal.priceEtb, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectItem(seasonal)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-[12.5px] font-semibold text-[#171512] bg-[#F4EBDD] hover:bg-white rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>{t.features.seasonalCta}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Coffee of the Week & Roast Profile */}
          <div
            id="our-coffee"
            className="sm:col-span-2 lg:col-span-1 rounded-xl bg-[#211A14] border border-[#68452F]/35 p-5 text-[#F4EBDD]"
          >
            <p className="text-[12px] font-medium text-[#C9A27B]">
              {t.features.coffeeOfWeekKicker}
            </p>
            <h3 className="mt-1 font-serif text-[21px] leading-snug font-medium text-[#F4EBDD]">
              {coffee.name[lang]}
            </h3>
            <p className="mt-1 text-[12px] text-[#C9B199]">
              {coffee.process[lang]} · {coffee.elevation[lang]} · {coffee.origin[lang]}
            </p>
            <p className="mt-3 text-[12.5px] leading-[1.55] text-[#F4EBDD]/78">
              {coffee.description[lang]}
            </p>

            {/* Tasting notes as clean typographic list */}
            <div className="mt-4 pt-3.5 border-t border-[#68452F]/30">
              <p className="text-[11.5px] text-[#C9B199]">{t.features.tastingNotesLabel}</p>
              <p className="mt-1 text-[13px] font-medium text-[#F4EBDD]">
                {coffee.notes.map((n) => n[lang]).join(' · ')}
              </p>
            </div>

            {/* Roast Profile visual spectrum */}
            <div className="mt-4 pt-3.5 border-t border-[#68452F]/30">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#C9B199]">{t.features.roastProfileTitle}</span>
                <span className="font-medium text-[#F4EBDD]">{coffee.roastLevel[lang]}</span>
              </div>
              <svg
                viewBox="0 0 200 16"
                className="mt-2 w-full h-4 overflow-visible"
                role="img"
                aria-label={`${t.features.roastProfileTitle}: ${coffee.roastLevel[lang]}`}
              >
                <defs>
                  <linearGradient id="roast-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C99A6B" />
                    <stop offset="50%" stopColor="#7C4C2C" />
                    <stop offset="100%" stopColor="#2B1B12" />
                  </linearGradient>
                </defs>
                <rect x="0" y="5" width="200" height="6" rx="3" fill="url(#roast-spectrum)" />
                <circle
                  cx={Math.max(8, Math.min(192, coffee.roastPosition * 2))}
                  cy="8"
                  r="6"
                  fill="#F4EBDD"
                  stroke="#183D32"
                  strokeWidth="2.2"
                />
              </svg>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#C9B199]/85">
                <span>{t.features.roastLight}</span>
                <span>{t.features.roastMedium}</span>
                <span>{t.features.roastDark}</span>
              </div>
            </div>

            <dl className="mt-4 pt-3.5 border-t border-[#68452F]/30 grid grid-cols-2 gap-x-3 gap-y-2 text-[12px]">
              <div>
                <dt className="text-[#C9B199]">{t.features.acidityLabel}</dt>
                <dd className="text-[#F4EBDD] font-medium mt-0.5">{coffee.acidity[lang]}</dd>
              </div>
              <div>
                <dt className="text-[#C9B199]">{t.features.bodyLabel}</dt>
                <dd className="text-[#F4EBDD] font-medium mt-0.5">{coffee.body[lang]}</dd>
              </div>
            </dl>
          </div>

          {/* 3. Opening Hours */}
          <div
            id="hours"
            className="rounded-xl bg-[#F4EBDD] text-[#171512] p-5 border border-[#68452F]/18"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#8B5228] shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-[20px] font-medium text-[#171512]">
                {t.features.openingHoursTitle}
              </h3>
            </div>

            <dl className="mt-3.5 space-y-2 text-[13px]">
              {CAFE_CONFIG.openingHours.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-2 pb-2 last:pb-0 border-b last:border-b-0 border-[#68452F]/12"
                >
                  <dt className="font-medium text-[#3F2A1D] whitespace-nowrap">
                    {row.dayLabel[lang]}
                  </dt>
                  <dd className="text-[#171512] font-semibold tabular-nums whitespace-nowrap">
                    {row.displayHours[lang]}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-3 pt-2.5 border-t border-[#68452F]/14 text-[12px] flex items-center justify-between gap-2">
              <span
                className={
                  status.isOpen
                    ? 'font-semibold text-[#183D32]'
                    : 'font-semibold text-[#7A3E26]'
                }
              >
                {status.isOpen ? t.status.openNow : t.status.closedNow}
              </span>
              <span className="text-[#5A3B28] tabular-nums">
                {status.nextChangeLabel[lang]}
              </span>
            </p>
          </div>

          {/* 4. Find Us & Directions */}
          <div
            id="visit"
            className="rounded-xl bg-[#F4EBDD] text-[#171512] p-5 border border-[#68452F]/18"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#8B5228] shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-[20px] font-medium text-[#171512]">
                    {t.features.findUsTitle}
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.45] text-[#3F2A1D]">
                  {CAFE_CONFIG.location.street[lang]}
                  <br />
                  {CAFE_CONFIG.location.city[lang]}
                </p>
                <p className="mt-1 text-[11px] text-[#68452F]">
                  {t.features.sampleAddressNote}
                </p>
              </div>
              <a
                href={CAFE_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.features.viewOnMaps}
                className="w-[82px] h-[72px] shrink-0 rounded-md overflow-hidden border border-[#68452F]/20 hover:opacity-90 transition-opacity"
              >
                <StylizedMapCard className="w-full h-full" />
              </a>
            </div>

            <a
              href={CAFE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 pt-2.5 border-t border-[#68452F]/14 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#183D32] hover:text-[#8B5228] transition-colors"
            >
              <span>{t.features.viewOnMaps}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
