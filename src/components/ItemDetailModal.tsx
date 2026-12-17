import { useEffect, useRef } from 'react';
import { Leaf, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menu';
import { formatPrice, type Translations } from '../data/translations';
import type { Language, MenuItem } from '../types/cafe';
import { SafeImage } from './SafeImage';

interface ItemDetailModalProps {
  item: MenuItem | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}

export function ItemDetailModal({ item, lang, t, onClose }: ItemDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const category = MENU_CATEGORIES.find((c) => c.id === item.category);
  const priceText = formatPrice(item.priceEtb, lang);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
    >
      <button
        type="button"
        aria-label={t.detail.close}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full sm:max-w-[560px] max-h-[90vh] bg-[#F4EBDD] text-[#171512] rounded-t-2xl sm:rounded-xl overflow-hidden flex flex-col shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] border border-[#68452F]/25">
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-2.5 pb-1.5 flex justify-center bg-[#F4EBDD]">
          <span className="w-10 h-1 rounded-full bg-[#68452F]/30" aria-hidden="true" />
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1">
          <div className="relative aspect-[16/10] sm:aspect-[16/10] w-full bg-[#211A14]">
            <SafeImage
              src={item.image}
              alt={item.name[lang]}
              fallbackLabel={item.name[lang]}
              loading="eager"
              className={`w-full h-full object-cover object-[50%_38%] ${
                !item.available ? 'grayscale-[40%] brightness-80' : ''
              }`}
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.detail.close}
              className="absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-full bg-[#171512]/80 hover:bg-[#171512] text-[#F4EBDD] flex items-center justify-center border border-[#F4EBDD]/20 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            {!item.available && (
              <div className="absolute inset-x-0 bottom-0 bg-[#171512]/88 px-5 py-2">
                <span className="text-[12.5px] font-medium text-[#F4EBDD]">
                  {t.menu.currentlyUnavailable}
                </span>
              </div>
            )}
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[12.5px] text-[#68452F]">
              {category && <span>{category.label[lang]}</span>}
              <span aria-hidden="true">·</span>
              <span
                className={
                  item.available
                    ? 'font-semibold text-[#183D32]'
                    : 'font-semibold text-[#7A3E26]'
                }
              >
                {item.available ? t.menu.available : t.menu.unavailable}
              </span>
              {item.popular && item.available && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#8B5228]">{t.menu.popular}</span>
                </>
              )}
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2
                id="item-detail-title"
                className="font-serif text-[26px] sm:text-[30px] leading-[1.14] font-medium text-[#171512]"
              >
                {item.name[lang]}
              </h2>
              <span className="text-[20px] sm:text-[22px] font-semibold text-[#171512] tabular-nums whitespace-nowrap shrink-0">
                {priceText}
              </span>
            </div>

            <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#3F2A1D]">
              {item.description[lang]}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#68452F]/16 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div>
                <dt className="text-[#68452F]">{t.detail.servingLabel}</dt>
                <dd className="mt-1 font-medium text-[#171512]">
                  {t.servingTemp[item.servingTemp]} · {item.servingSize[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-[#68452F]">{t.detail.tastingLabel}</dt>
                <dd className="mt-1 font-medium text-[#171512]">
                  {item.tastingNotes.map((n) => n[lang]).join(' · ')}
                </dd>
              </div>
              {item.dietary.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-[#68452F]">{t.detail.dietaryLabel}</dt>
                  <dd className="mt-1 inline-flex items-center flex-wrap gap-x-2 gap-y-1 font-medium text-[#3F4B34]">
                    <Leaf className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.dietary.map((tag) => t.dietary[tag]).join(' · ')}</span>
                  </dd>
                </div>
              )}
            </dl>

            {/* Quiet table-side hospitality note (strictly no ordering or cart CTA) */}
            <div className="mt-6 pt-4 border-t border-[#68452F]/16">
              <p className="text-[13px] leading-[1.55] text-[#183D32] font-medium">
                {item.available
                  ? t.detail.orderInstruction
                  : t.detail.unavailableInstruction}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
