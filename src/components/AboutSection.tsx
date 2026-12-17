import type { Translations } from '../data/translations';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  const facts = [
    { label: t.about.facts.originLabel, value: t.about.facts.originValue },
    { label: t.about.facts.roastLabel, value: t.about.facts.roastValue },
    { label: t.about.facts.serviceLabel, value: t.about.facts.serviceValue },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#68452F]/28 bg-[#14110E]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Balanced visual editorial pairing */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4 min-h-[260px] sm:min-h-[340px]">
            <div className="col-span-7 rounded-xl overflow-hidden bg-[#211A14] border border-[#68452F]/30">
              <SafeImage
                src="./images/gallery-interior.jpg"
                alt="Warm interior of The Roastery café with walnut tables and amber pendant lights"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-3 sm:gap-4">
              <div className="rounded-xl overflow-hidden bg-[#211A14] border border-[#68452F]/30">
                <SafeImage
                  src="./images/gallery-beans.jpg"
                  alt="Freshly roasted Ethiopian coffee beans in a copper cooling tray"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden bg-[#211A14] border border-[#68452F]/30">
                <SafeImage
                  src="./images/gallery-table.jpg"
                  alt="Hand-poured coffee carafe beside a warm honey cinnamon latte"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#C9A27B]">{t.about.kicker}</p>
            <h2
              id="about-heading"
              className="mt-2.5 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] font-medium text-[#F4EBDD] text-balance"
            >
              {t.about.heading}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#F4EBDD]/80 max-w-[60ch]">
              {t.about.paragraphOne}
            </p>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#C9B199] max-w-[60ch]">
              {t.about.paragraphTwo}
            </p>

            <dl className="mt-8 pt-6 border-t border-[#68452F]/30 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[12px] text-[#C9B199]">{fact.label}</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-[#F4EBDD] leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
