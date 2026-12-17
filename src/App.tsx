import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ItemDetailModal } from './components/ItemDetailModal';
import { MenuSection } from './components/MenuSection';
import { CAFE_CONFIG, getOpeningStatus } from './data/cafeConfig';
import { TRANSLATIONS } from './data/translations';
import type { CategoryId, Language, MenuItem, OpeningStatus } from './types/cafe';

const STORAGE_LANG_KEY = 'the-roastery-lang';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'am') return saved;
  } catch {
    // Ignore storage access restrictions.
  }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('coffee');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideUnavailable, setHideUnavailable] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [status, setStatus] = useState<OpeningStatus>(() => getOpeningStatus());

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage write errors.
    }
  }, [lang]);

  // Refresh live opening status once per minute.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getOpeningStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 920);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'am' : 'en'));
  }, []);

  const scrollToMenu = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleJumpToMenu = useCallback(() => {
    scrollToMenu();
  }, [scrollToMenu]);

  const handleJumpToSeasonal = useCallback(() => {
    setActiveCategory('seasonal');
    setSearchQuery('');
    scrollToMenu();
  }, [scrollToMenu]);

  return (
    <div className="min-h-screen flex flex-col bg-[#171512] text-[#F4EBDD]">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#F4EBDD] focus:text-[#171512] focus:rounded-md focus:font-semibold"
      >
        {t.hero.cta}
      </a>

      <Header
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        t={t}
        status={status}
        mobileMenuOpen={mobileMenuOpen}
        onSetMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="flex-1">
        <Hero lang={lang} t={t} status={status} onExploreMenu={scrollToMenu} />

        <MenuSection
          lang={lang}
          t={t}
          status={status}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          hideUnavailable={hideUnavailable}
          onToggleHideUnavailable={() => setHideUnavailable((prev) => !prev)}
          onSelectItem={setSelectedItem}
          onOpenGallery={setGalleryIndex}
        />

        <AboutSection t={t} />
      </main>

      <Footer
        lang={lang}
        t={t}
        showBackToTop={showBackToTop}
        onJumpToMenu={handleJumpToMenu}
        onJumpToSeasonal={handleJumpToSeasonal}
      />

      <ItemDetailModal
        item={selectedItem}
        lang={lang}
        t={t}
        onClose={() => setSelectedItem(null)}
      />

      <GalleryLightbox
        photos={CAFE_CONFIG.gallery}
        activeIndex={galleryIndex}
        lang={lang}
        t={t}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />
    </div>
  );
}

export default App;
