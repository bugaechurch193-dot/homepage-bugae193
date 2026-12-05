import { ArrowRight, Church } from 'lucide-react';
import { useState } from 'react';
import type { ChurchConfig } from '../data/churchData';

interface HeroSectionProps {
  config: ChurchConfig;
  onOpenGuide: () => void;
}

export function HeroSection({ config, onOpenGuide }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const sundayTimes = config.services
    .filter((s) => s.category === 'sunday' && (s.name.includes('1부') || s.name.includes('2부')))
    .map((s) => s.time)
    .join(' / ');

  return (
    <section id="top" className="border-b border-hairline bg-alabaster">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-bronze">
                <span>{config.denomination}</span>
                <span aria-hidden="true" className="mx-2 text-hairline">·</span>
                <span>{config.addressRoad}</span>
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.28] tracking-tight text-ink text-balance whitespace-pre-line">
                {config.motto}
              </h1>

              <p className="mt-5 text-[15px] leading-[1.7] text-ink-muted max-w-md">
                {config.heroDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#worship"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                예배 시간 보기
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#location"
                className="inline-flex items-center py-2.5 text-sm font-medium text-ink hover:text-sacred underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                오시는 길 안내
              </a>

              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center py-2.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                초간결 구성 안내
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[410px] overflow-hidden rounded-lg border border-hairline bg-stone-warm">
              {!imgError && config.heroImageUrl ? (
                <img
                  src={config.heroImageUrl}
                  alt={`${config.churchName} 본당 예배실 전경`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-stone-warm text-ink-muted">
                  <Church className="w-10 h-10 mb-3 text-bronze" />
                  <p className="font-serif text-lg font-medium text-ink">{config.churchName}</p>
                  <p className="mt-1 text-xs text-ink-muted">{config.addressRoad}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
              />
              <p className="absolute bottom-3.5 left-4 text-xs font-medium text-white/95">
                {config.churchName} 예배실
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-ink-muted">주일예배</p>
            <p className="mt-1 text-sm font-semibold text-ink tabular-nums">
              {sundayTimes || '09:30 / 11:00'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">{config.pastorRole}</p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {config.pastorName.replace(/\s*(담임)?목사$/, '')} 목사
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">교회 위치</p>
            <p className="mt-1 text-sm font-semibold text-ink truncate" title={config.addressRoad}>
              {config.addressRoad}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">교회 문의</p>
            <a
              href={`tel:${config.phone}`}
              className="mt-1 inline-block text-sm font-semibold text-sacred hover:underline tabular-nums"
            >
              {config.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
