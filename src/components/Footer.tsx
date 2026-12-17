import { ArrowUp, Clock, Coffee, Flower2, Mail, MapPin, Phone } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeConfig';
import type { Translations } from '../data/translations';
import type { Language } from '../types/cafe';
import { RoasteryWordmark, SocialIcon } from './BrandMark';

interface FooterProps {
  lang: Language;
  t: Translations;
  showBackToTop: boolean;
  onJumpToMenu: () => void;
  onJumpToSeasonal: () => void;
}

export function Footer({
  lang,
  t,
  showBackToTop,
  onJumpToMenu,
  onJumpToSeasonal,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#110F0C] border-t border-[#68452F]/35 text-[#F4EBDD] pb-20 lg:pb-0">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Brand */}
            <div className="lg:col-span-3">
              <a href="#top" aria-label={CAFE_CONFIG.brandName.full} className="inline-flex">
                <RoasteryWordmark lang={lang} />
              </a>
              <p className="mt-3.5 font-serif italic text-[17px] text-[#C9B199]">
                {CAFE_CONFIG.tagline[lang]}
              </p>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3 space-y-2.5 text-[13px]">
              <h2 className="font-semibold text-[#F4EBDD]">{t.footer.contactUs}</h2>
              <a
                href={CAFE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2 text-[#C9B199] hover:text-[#F4EBDD] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#B77A4D] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CAFE_CONFIG.contact.phoneDisplay}</span>
                {CAFE_CONFIG.contact.isSamplePhone && (
                  <span className="text-[11px] text-[#A9876A]">({t.footer.sampleLabel})</span>
                )}
              </a>
              <a
                href={CAFE_CONFIG.contact.emailHref}
                className="flex items-center gap-2 text-[#C9B199] hover:text-[#F4EBDD] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#B77A4D] shrink-0" aria-hidden="true" />
                <span>{CAFE_CONFIG.contact.emailDisplay}</span>
              </a>
            </div>

            {/* Location & Hours */}
            <div className="lg:col-span-3 space-y-2.5 text-[13px]">
              <h2 className="font-semibold text-[#F4EBDD]">{t.footer.ourLocation}</h2>
              <div className="flex items-start gap-2 text-[#C9B199]">
                <MapPin className="w-3.5 h-3.5 text-[#B77A4D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>{CAFE_CONFIG.location.street[lang]}</p>
                  <p>{CAFE_CONFIG.location.city[lang]}</p>
                  <a
                    href={CAFE_CONFIG.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-[12px] font-medium text-[#F4EBDD]/90 hover:text-[#B77A4D] underline underline-offset-3 decoration-[#68452F]/50"
                  >
                    {t.footer.getDirections} →
                  </a>
                </div>
              </div>
              <div className="pt-1 text-[12.5px] text-[#C9B199] space-y-0.5 tabular-nums">
                {CAFE_CONFIG.openingHours.map((row) => (
                  <p key={row.id}>
                    {row.dayLabel[lang]} · {row.displayHours[lang]}
                  </p>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="lg:col-span-3 lg:flex lg:flex-col lg:items-end">
              <h2 className="text-[13px] font-semibold text-[#F4EBDD]">{t.footer.followUs}</h2>
              <div className="mt-3 flex items-center gap-2.5">
                {CAFE_CONFIG.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ${social.handle}`}
                    title={`${social.label}: ${social.handle}`}
                    className="w-9 h-9 rounded-full bg-[#211A14] hover:bg-[#183D32] border border-[#68452F]/40 hover:border-[#B77A4D]/60 text-[#F4EBDD] flex items-center justify-center transition-colors duration-150"
                  >
                    <SocialIcon id={social.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <p className="mt-2.5 text-[11.5px] text-[#A9876A]">
                @theroastery.demo · {t.footer.sampleLabel}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#68452F]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#C9B199]/90">
            <p>{t.footer.copyright}</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#F4EBDD]/85 hover:text-[#B77A4D] transition-colors whitespace-nowrap"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {/* Desktop floating back-to-top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.footer.backToTop}
          className="hidden lg:inline-flex fixed right-6 bottom-6 z-30 w-11 h-11 rounded-full bg-[#183D32] hover:bg-[#215143] text-[#F4EBDD] border border-[#89927B]/40 items-center justify-center shadow-lg transition-transform duration-150 hover:-translate-y-0.5"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Compact mobile thumb-zone quick navigation dock (56px, well under 15% sticky cap) */}
      <nav
        aria-label="Quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#14110E]/96 backdrop-blur-md border-t border-[#68452F]/35 pb-safe"
      >
        <div className="grid grid-cols-4 h-14">
          <button
            type="button"
            onClick={onJumpToMenu}
            className="flex flex-col items-center justify-center gap-0.5 text-[#F4EBDD] hover:text-[#B77A4D] transition-colors"
          >
            <Coffee className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="text-[10.5px] font-medium leading-none">
              {t.footer.mobileDock.menu}
            </span>
          </button>
          <button
            type="button"
            onClick={onJumpToSeasonal}
            className="flex flex-col items-center justify-center gap-0.5 text-[#C9B199] hover:text-[#F4EBDD] transition-colors"
          >
            <Flower2 className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="text-[10.5px] font-medium leading-none">
              {t.footer.mobileDock.seasonal}
            </span>
          </button>
          <a
            href="#hours"
            className="flex flex-col items-center justify-center gap-0.5 text-[#C9B199] hover:text-[#F4EBDD] transition-colors"
          >
            <Clock className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="text-[10.5px] font-medium leading-none">
              {t.footer.mobileDock.hours}
            </span>
          </a>
          <a
            href="#visit"
            className="flex flex-col items-center justify-center gap-0.5 text-[#C9B199] hover:text-[#F4EBDD] transition-colors"
          >
            <MapPin className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="text-[10.5px] font-medium leading-none">
              {t.footer.mobileDock.map}
            </span>
          </a>
        </div>
      </nav>
    </>
  );
}
