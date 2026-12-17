import type { Language } from '../types/cafe';
import { CAFE_CONFIG } from '../data/cafeConfig';

interface EmblemProps {
  className?: string;
}

/** Custom coffee-bean and twin botanical leaf emblem matching The Roastery identity. */
export function RoasteryEmblem({ className = 'w-9 h-9' }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left botanical coffee leaf */}
      <path
        d="M21 39C12.2 38 7.5 31.8 7 22.8C14.2 22.4 19.6 26.8 21.8 34.4"
        stroke="#B77A4D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#B77A4D"
        fillOpacity="0.16"
      />
      <path
        d="M11 26.6C15.2 29.8 18.2 33.4 20.4 37.8"
        stroke="#F4EBDD"
        strokeOpacity="0.7"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Right botanical coffee leaf */}
      <path
        d="M27 39C35.8 38 40.5 31.8 41 22.8C33.8 22.4 28.4 26.8 26.2 34.4"
        stroke="#B77A4D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#B77A4D"
        fillOpacity="0.16"
      />
      <path
        d="M37 26.6C32.8 29.8 29.8 33.4 27.6 37.8"
        stroke="#F4EBDD"
        strokeOpacity="0.7"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Central roasted coffee bean */}
      <ellipse
        cx="24"
        cy="19.5"
        rx="7.2"
        ry="10.2"
        transform="rotate(14 24 19.5)"
        fill="#B77A4D"
        fillOpacity="0.28"
        stroke="#D4A176"
        strokeWidth="1.65"
      />
      <path
        d="M26.2 10.2C23.4 14.5 26 19.6 21.8 28.6"
        stroke="#F4EBDD"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface WordmarkProps {
  lang?: Language;
  compact?: boolean;
}

export function RoasteryWordmark({ lang = 'en', compact = false }: WordmarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <RoasteryEmblem className={compact ? 'w-8 h-8 shrink-0' : 'w-9 h-9 shrink-0'} />
      {lang === 'am' ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif font-semibold tracking-normal text-[#F4EBDD] ${
              compact ? 'text-[17px]' : 'text-[19px]'
            }`}
          >
            {CAFE_CONFIG.brandName.am}
          </span>
        </span>
      ) : (
        <span className="flex flex-col leading-[0.95] text-left">
          <span className="font-serif text-[10px] tracking-[0.26em] text-[#C9B199]">
            {CAFE_CONFIG.brandName.top}
          </span>
          <span
            className={`font-serif font-semibold tracking-[0.12em] text-[#F4EBDD] ${
              compact ? 'text-[14px]' : 'text-[15px]'
            }`}
          >
            {CAFE_CONFIG.brandName.main}
          </span>
        </span>
      )}
    </span>
  );
}

/** Delicate botanical coffee branch illustration for the editorial left column. */
export function BotanicalBranchIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 148C56 128 96 98 134 52C154 28 176 16 206 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M54 125C44 96 52 72 78 58C88 84 82 110 54 125Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M54 125C64 102 70 82 78 58" stroke="currentColor" strokeWidth="0.85" />
      <path
        d="M84 104C114 96 138 104 152 128C124 136 98 128 84 104Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M84 104C108 112 128 118 152 128" stroke="currentColor" strokeWidth="0.85" />
      <path
        d="M114 74C108 48 118 28 142 18C148 42 138 62 114 74Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M114 74C124 54 132 36 142 18" stroke="currentColor" strokeWidth="0.85" />
      <path
        d="M146 46C174 42 196 50 208 72C182 76 160 68 146 46Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M146 46C168 54 186 62 208 72" stroke="currentColor" strokeWidth="0.85" />
      {/* Subtle coffee cherries */}
      <circle cx="96" cy="86" r="4.2" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="104" cy="92" r="3.4" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="164" cy="30" r="3.6" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

/** Stylized minimal architectural street map preview linking to Google Maps. */
export function StylizedMapCard({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="140" height="120" rx="6" fill="#E8DEC9" />
      {/* Subtle green park blocks */}
      <path d="M0 0H42L34 42H0V0Z" fill="#CED5C2" />
      <path d="M92 68H140V120H102L92 68Z" fill="#CED5C2" />
      <path d="M54 8H96L104 38H48L54 8Z" fill="#F2EAD9" />
      <path d="M12 56H52L46 102H8L12 56Z" fill="#EFE6D3" />
      <path d="M62 52H118L110 86H58L62 52Z" fill="#F2EAD9" />
      {/* Secondary streets */}
      <path d="M44 0L32 120" stroke="#FAF5EC" strokeWidth="4.5" />
      <path d="M98 0L116 120" stroke="#FAF5EC" strokeWidth="3.5" />
      <path d="M0 46L140 34" stroke="#FAF5EC" strokeWidth="4.5" />
      <path d="M0 94L140 78" stroke="#FAF5EC" strokeWidth="3.5" />
      {/* Primary avenue */}
      <path d="M16 120C38 82 64 62 140 48" stroke="#D2B99B" strokeWidth="6" />
      <path d="M16 120C38 82 64 62 140 48" stroke="#FAF5EC" strokeWidth="2.5" />
      {/* Subtle pin shadow */}
      <ellipse cx="88" cy="64" rx="7" ry="2.8" fill="#171512" fillOpacity="0.2" />
      {/* Location pin */}
      <path
        d="M88 30C80.82 30 75 35.82 75 43C75 52.75 88 63.5 88 63.5C88 63.5 101 52.75 101 43C101 35.82 95.18 30 88 30Z"
        fill="#183D32"
        stroke="#FAF5EC"
        strokeWidth="2"
      />
      <circle cx="88" cy="43" r="4.5" fill="#B77A4D" />
    </svg>
  );
}

export function SocialIcon({
  id,
  className = 'w-4 h-4',
}: {
  id: 'instagram' | 'facebook' | 'youtube' | 'telegram';
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
          <path d="M10 9.2L15.2 12 10 14.8V9.2Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 4L3 11.2l6.4 2.1L17.8 7l-6.2 7.8.2 4.7 3.3-3.1 3.7 2.6L21 4Z" />
        </svg>
      );
  }
}
