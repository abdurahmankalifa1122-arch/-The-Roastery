import { useEffect } from 'react';
import { Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeConfig';
import type { Translations } from '../data/translations';
import type { Language, OpeningStatus } from '../types/cafe';
import { RoasteryWordmark } from './BrandMark';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  t: Translations;
  status: OpeningStatus;
  mobileMenuOpen: boolean;
  onSetMobileMenuOpen: (open: boolean) => void;
}

export function Header({
  lang,
  onToggleLanguage,
  t,
  status,
  mobileMenuOpen,
  onSetMobileMenuOpen,
}: HeaderProps) {
  const navItems = [
    { href: '#menu', label: t.nav.menu },
    { href: '#our-coffee', label: t.nav.ourCoffee },
    { href: '#about', label: t.nav.about },
    { href: '#hours', label: t.nav.hours },
    { href: '#visit', label: t.nav.visitUs },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileMenuOpen, onSetMobileMenuOpen]);

  return (
    <>
      <header className="relative lg:sticky lg:top-0 z-40 bg-[#171512]/95 lg:backdrop-blur-md border-b border-[#68452F]/25">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-[68px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand mark & wordmark */}
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-sm"
            aria-label={CAFE_CONFIG.brandName.full}
          >
            <span className="lg:hidden">
              <RoasteryWordmark lang={lang} compact />
            </span>
            <span className="hidden lg:inline-flex">
              <RoasteryWordmark lang={lang} />
            </span>
          </a>

          {/* Zone 2: Desktop single-line navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-[13.5px] font-medium text-[#F4EBDD]/85 hover:text-[#F4EBDD] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B77A4D] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Desktop language switcher & restrained opening status */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href="#hours"
              className="hidden xl:inline-flex items-center gap-2 text-[12.5px] text-[#C9B199] hover:text-[#F4EBDD] transition-colors whitespace-nowrap shrink-0"
              title={t.status.localTimeNote}
            >
              <span
                className={
                  status.isOpen
                    ? 'font-semibold text-[#A8C3A0]'
                    : 'font-semibold text-[#D4A176]'
                }
              >
                {status.isOpen ? t.status.openNow : t.status.closedNow}
              </span>
              <span aria-hidden="true" className="text-[#A9876A]">
                ·
              </span>
              <span className="tabular-nums text-[#F4EBDD]/85">
                {status.todayHours[lang]}
              </span>
            </a>

            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={t.nav.switchLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-[12.5px] font-medium text-[#F4EBDD] bg-[#211A14] hover:bg-[#183D32] border border-[#68452F]/45 hover:border-[#89927B]/50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#B77A4D]" aria-hidden="true" />
              <span>{lang === 'en' ? 'EN · አማ' : 'አማ · EN'}</span>
            </button>
          </div>

          {/* Mobile compact controls */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={t.nav.switchLanguage}
              className="inline-flex items-center justify-center gap-1 px-2.5 min-h-[44px] min-w-[44px] text-xs font-medium text-[#F4EBDD] hover:text-[#B77A4D] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#B77A4D]" aria-hidden="true" />
              <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => onSetMobileMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-[#F4EBDD] hover:text-[#B77A4D] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            aria-label={t.nav.closeMenu}
            onClick={() => onSetMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />
          <div className="absolute right-0 top-0 bottom-0 w-[min(86vw,340px)] bg-[#171512] border-l border-[#68452F]/40 flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#68452F]/30">
                <RoasteryWordmark lang={lang} compact />
                <button
                  type="button"
                  onClick={() => onSetMobileMenuOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-[#C9B199] hover:text-[#F4EBDD]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-5 flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => onSetMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 text-lg font-serif text-[#F4EBDD] hover:text-[#B77A4D] border-b border-[#68452F]/20 transition-colors"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-sm font-sans text-[#B77A4D]">
                      →
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onToggleLanguage}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#F4EBDD] bg-[#183D32] hover:bg-[#215143] rounded-md transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#C9B199]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Switch to አማርኛ' : 'Switch to English'}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#68452F]/30 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#C9B199]">
                <span className={status.isOpen ? 'font-semibold text-[#A8C3A0]' : 'font-semibold text-[#D4A176]'}>
                  {status.isOpen ? t.status.openNow : t.status.closedNow}
                </span>
                <span className="tabular-nums text-[#F4EBDD]/85">
                  {status.todayHours[lang]}
                </span>
              </div>
              <a
                href={CAFE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 py-1 text-[#F4EBDD]/90 hover:text-[#B77A4D]"
              >
                <Phone className="w-4 h-4 text-[#B77A4D] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CAFE_CONFIG.contact.phoneDisplay}</span>
                <span className="text-xs text-[#C9B199]">({t.footer.sampleLabel})</span>
              </a>
              <a
                href={CAFE_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 py-1 text-[#F4EBDD]/90 hover:text-[#B77A4D]"
              >
                <MapPin className="w-4 h-4 text-[#B77A4D] shrink-0" aria-hidden="true" />
                <span>{t.features.viewOnMaps} →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
