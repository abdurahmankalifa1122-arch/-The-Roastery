import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Translations } from '../data/translations';
import type { GalleryPhoto, Language } from '../types/cafe';
import { SafeImage } from './SafeImage';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  lang,
  t,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onChangeIndex, onClose, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.heading}
    >
      <button
        type="button"
        aria-label={t.gallery.closeLightbox}
        onClick={onClose}
        className="absolute inset-0 bg-[#0D0B09]/92 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-[920px] flex flex-col">
        <div className="flex items-center justify-between gap-4 pb-3 text-[13px] text-[#C9B199]">
          <span className="tabular-nums">
            {t.gallery.photoOf(activeIndex + 1, photos.length)}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.gallery.closeLightbox}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-[#F4EBDD] hover:text-[#B77A4D] transition-colors"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] max-h-[70vh] w-full rounded-xl overflow-hidden bg-[#171512] border border-[#68452F]/40">
          <SafeImage
            src={photo.src}
            alt={photo.alt[lang]}
            loading="eager"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
            }
            aria-label={t.gallery.previousPhoto}
            className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#171512]/80 hover:bg-[#183D32] text-[#F4EBDD] flex items-center justify-center border border-[#F4EBDD]/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
            aria-label={t.gallery.nextPhoto}
            className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#171512]/80 hover:bg-[#183D32] text-[#F4EBDD] flex items-center justify-center border border-[#F4EBDD]/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3.5 text-center text-[14px] text-[#F4EBDD]/90 max-w-[60ch] mx-auto">
          {photo.caption[lang]}
        </p>
      </div>
    </div>
  );
}
