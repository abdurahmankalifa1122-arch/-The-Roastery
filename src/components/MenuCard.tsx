import { Leaf } from 'lucide-react';
import { formatPrice, type Translations } from '../data/translations';
import type { Language, MenuItem } from '../types/cafe';
import { SafeImage } from './SafeImage';

interface MenuCardProps {
  item: MenuItem;
  lang: Language;
  t: Translations;
  variant?: 'grid' | 'row' | 'spotlight';
  onSelect: (item: MenuItem) => void;
}

export function MenuCard({
  item,
  lang,
  t,
  variant = 'grid',
  onSelect,
}: MenuCardProps) {
  const isAvailable = item.available;
  const priceText = formatPrice(item.priceEtb, lang);
  const dietaryText = item.cardNote ? t.dietary[item.cardNote] : null;
  const showLeaf = item.cardNote === 'vegan' || item.cardNote === 'vegetarian';

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={() => onSelect(item)}
        className={`group w-full text-left flex items-stretch gap-3.5 p-2.5 rounded-lg bg-[#FAF5EC] border border-[#68452F]/14 hover:border-[#68452F]/35 active:scale-[0.995] transition-all duration-150 ${
          !isAvailable ? 'opacity-78' : ''
        }`}
      >
        <div className="relative w-24 h-24 sm:w-28 sm:h-24 shrink-0 rounded-md overflow-hidden bg-[#211A14]">
          <SafeImage
            src={item.image}
            alt={item.name[lang]}
            fallbackLabel={item.name[lang]}
            loading="eager"
            className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
              !isAvailable ? 'grayscale-[45%] brightness-75' : ''
            }`}
          />
          {!isAvailable && (
            <div className="absolute inset-x-0 bottom-0 bg-[#171512]/88 px-1.5 py-1 text-center">
              <span className="block text-[10px] font-medium leading-tight text-[#F4EBDD]">
                {t.menu.unavailable}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[15.5px] font-semibold text-[#171512] leading-snug">
                {item.name[lang]}
              </h3>
              {item.popular && isAvailable && (
                <span className="text-[11px] font-semibold text-[#8B5228] whitespace-nowrap shrink-0 pt-0.5">
                  {t.menu.popular}
                </span>
              )}
            </div>
            <p className="mt-1 text-[13px] leading-snug text-[#5A3B28] line-clamp-2">
              {item.shortDescription[lang]}
            </p>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-[14.5px] font-semibold text-[#171512] tabular-nums whitespace-nowrap">
              {priceText}
            </span>
            {!isAvailable ? (
              <span className="text-[11.5px] font-medium text-[#7A3E26] whitespace-nowrap">
                {t.menu.currentlyUnavailable}
              </span>
            ) : (
              dietaryText && (
                <span className="inline-flex items-center gap-1 text-[11.5px] text-[#4E5A42] whitespace-nowrap">
                  {showLeaf && <Leaf className="w-3 h-3 shrink-0" aria-hidden="true" />}
                  <span>{dietaryText}</span>
                </span>
              )
            )}
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group flex flex-col text-left rounded-lg bg-[#FAF5EC] border border-[#68452F]/14 hover:border-[#68452F]/35 hover:shadow-[0_10px_24px_-16px_rgba(23,21,18,0.45)] hover:-translate-y-0.5 transition-all duration-180 overflow-hidden ${
        variant === 'spotlight' ? 'w-[208px] shrink-0 snap-start self-stretch' : 'w-full h-full'
      } ${!isAvailable ? 'opacity-80' : ''}`}
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#211A14]">
        <SafeImage
          src={item.image}
          alt={item.name[lang]}
          fallbackLabel={item.name[lang]}
          loading="eager"
          className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
            !isAvailable ? 'grayscale-[45%] brightness-75' : ''
          }`}
        />
        {!isAvailable && (
          <div className="absolute inset-x-0 bottom-0 bg-[#171512]/88 px-2.5 py-1.5">
            <span className="block text-[11px] font-medium text-[#F4EBDD]">
              {t.menu.currentlyUnavailable}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-3.5 w-full">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold text-[#171512] leading-snug">
            {item.name[lang]}
          </h3>
          {item.popular && isAvailable && (
            <span className="text-[11px] font-semibold text-[#8B5228] whitespace-nowrap shrink-0 pt-0.5">
              {t.menu.popular}
            </span>
          )}
        </div>

        <p className="mt-1 text-[12.5px] leading-[1.45] text-[#5A3B28] line-clamp-2 min-h-[2.9em]">
          {item.shortDescription[lang]}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[#68452F]/14">
          <span className="text-[14px] font-semibold text-[#171512] tabular-nums whitespace-nowrap">
            {priceText}
          </span>
          {!isAvailable ? (
            <span className="text-[11px] font-medium text-[#7A3E26] truncate">
              {t.menu.unavailable}
            </span>
          ) : (
            dietaryText && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#4E5A42] truncate">
                {showLeaf && <Leaf className="w-3 h-3 shrink-0" aria-hidden="true" />}
                <span className="truncate">{dietaryText}</span>
              </span>
            )
          )}
        </div>
      </div>
    </button>
  );
}
