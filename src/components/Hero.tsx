import { ArrowRight } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeConfig';
import type { Translations } from '../data/translations';
import type { Language, OpeningStatus } from '../types/cafe';
import { SafeImage } from './SafeImage';

interface HeroProps {
  lang: Language;
  t: Translations;
  status: OpeningStatus;
  onExploreMenu: () => void;
}

export function Hero({ lang, t, status, onExploreMenu }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#171512]"
      aria-label={t.hero.headline}
    >
      {/* Desktop editorial widescreen hero */}
      <div className="hidden lg:block relative max-w-[1440px] mx-auto">
        <div className="relative min-h-[450px] xl:min-h-[490px] flex items-center overflow-hidden">
          <SafeImage
            src="./images/hero-roastery.jpg"
            alt="A matte deep forest-green ceramic cup filled with steaming rosetta latte art beside freshly roasted Ethiopian coffee beans in a burlap sack on dark walnut wood"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[70%_58%]"
          />
          {/* Measured directional scrim ensuring WCAG AA readability on the left while leaving the steaming cup vivid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#171512]/94 via-[#171512]/68 to-[#171512]/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171512] via-[#171512]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#171512]/70 to-transparent"
          />

          <div className="relative z-10 w-full px-8 xl:px-12 py-12">
            <div className="max-w-[560px]">
              <p className="text-[13px] font-medium text-[#C9B199] tracking-[0.02em]">
                {CAFE_CONFIG.heroLocation[lang]}
              </p>
              <h1 className="mt-4 font-serif font-medium text-[#F4EBDD] text-[clamp(2.75rem,4.3vw,4.15rem)] leading-[1.07] tracking-[-0.015em] text-balance">
                {t.hero.headline}
              </h1>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#F4EBDD]/82 max-w-[46ch]">
                {t.hero.description}
              </p>
              <div className="mt-8 flex items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[46px] text-[14px] font-medium text-white bg-[#183D32] hover:bg-[#215143] border border-[#89927B]/35 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{t.hero.cta}</span>
                  <ArrowRight className="w-4 h-4 text-[#F4EBDD]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intentional mobile app-inspired hero */}
      <div className="lg:hidden relative">
        <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden">
          <SafeImage
            src="./images/hero-roastery.jpg"
            alt="Steaming matte green cup of rosetta latte art beside freshly roasted Ethiopian coffee beans"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-[72%_62%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#171512]/30 via-[#171512]/15 to-[#171512]"
          />
        </div>

        <div className="relative z-10 -mt-10 px-5 sm:px-8 pb-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#C9B199]">
            <span className={status.isOpen ? 'font-semibold text-[#A8C3A0]' : 'font-semibold text-[#D4A176]'}>
              {status.isOpen ? t.status.openNow : t.status.closedNow}
            </span>
            <span aria-hidden="true" className="text-[#A9876A]">
              ·
            </span>
            <span className="tabular-nums">{status.todayHours[lang]}</span>
            <span aria-hidden="true" className="text-[#A9876A]">
              ·
            </span>
            <span>{CAFE_CONFIG.location.shortCity[lang]}</span>
          </div>

          <h1 className="mt-3 font-serif font-medium text-[#F4EBDD] text-[clamp(2rem,8.5vw,2.75rem)] leading-[1.09] tracking-[-0.01em] text-balance max-w-[16ch]">
            {t.hero.headline}
          </h1>
          <p className="mt-3 text-[15px] leading-[1.55] text-[#F4EBDD]/80 max-w-[40ch]">
            {t.hero.description}
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[48px] text-[14.5px] font-medium text-white bg-[#183D32] hover:bg-[#215143] active:scale-[0.99] border border-[#89927B]/35 rounded-md transition-all duration-150 whitespace-nowrap"
            >
              <span>{t.hero.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
