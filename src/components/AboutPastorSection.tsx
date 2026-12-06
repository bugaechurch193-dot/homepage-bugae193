import { BookOpen } from 'lucide-react';
import { useState } from 'react';
import type { ChurchConfig } from '../data/churchData';

interface AboutPastorSectionProps {
  config: ChurchConfig;
}

const CORE_VALUES = [
  {
    index: '01.',
    title: '말씀 중심의 예배',
    desc: '매주 강단에서 선포되는 성경 말씀과 기도를 통해 하나님과의 깊은 만남을 사모합니다.',
  },
  {
    index: '02.',
    title: '다음 세대를 세우는 교육',
    desc: '어린이부터 청년까지 복음 안에서 건강하게 자라도록 온 교회가 함께 동역합니다.',
  },
  {
    index: '03.',
    title: '지역과 이웃을 향한 섬김',
    desc: '부개동 지역 이웃들의 아픔과 기쁨을 나누며 삶의 자리에서 그리스도의 사랑을 실천합니다.',
  },
];

export function AboutPastorSection({ config }: AboutPastorSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="border-b border-hairline bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <figure>
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-hairline bg-stone-warm">
                {!imgError && config.pastorImageUrl ? (
                  <img
                    src={config.pastorImageUrl}
                    alt={`${config.churchName} 강단 십자가와 성찬`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-stone-warm text-ink-muted">
                    <BookOpen className="w-9 h-9 mb-2 text-bronze" />
                    <p className="font-serif text-base text-ink">{config.scriptureRef}</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-ink-muted">
                {config.denomination} {config.churchName}
              </figcaption>
            </figure>

            <blockquote className="mt-8 py-6 border-t border-b border-hairline">
              <p className="font-serif text-lg lg:text-xl leading-relaxed text-ink">
                “{config.scriptureVerse}”
              </p>
              <footer className="mt-2.5 text-xs font-medium text-bronze">
                {config.scriptureRef}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-bronze">교회 소개 및 인사말</p>
            <h2 className="mt-2 font-serif text-2xl lg:text-[32px] font-semibold leading-snug text-ink text-balance">
              평안한 안식과 소망이 있는 {config.churchName}에 오신 것을 환영합니다
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-muted max-w-2xl">
              {config.pastorGreeting.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-5 font-serif text-sm font-semibold text-ink">
              {config.churchName} {config.pastorRole} {config.pastorName.replace(/\s*(담임)?목사$/, '')}
            </p>

            <div className="mt-10 pt-8 border-t border-hairline grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_VALUES.map((item) => (
                <div key={item.index}>
                  <h3 className="text-sm font-semibold text-ink">
                    <span className="font-serif text-bronze mr-1.5">{item.index}</span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
