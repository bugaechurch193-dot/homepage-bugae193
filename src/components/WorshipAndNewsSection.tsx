import { ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import type { ChurchConfig, ChurchNotice, ServiceCategory } from '../data/churchData';

interface WorshipAndNewsSectionProps {
  config: ChurchConfig;
  onSelectNotice: (notice: ChurchNotice) => void;
}

type FilterOption = 'all' | ServiceCategory;

const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'sunday', label: '주일예배' },
  { key: 'weekday', label: '주중·기도회' },
  { key: 'nextgen', label: '다음세대' },
];

export function WorshipAndNewsSection({ config, onSelectNotice }: WorshipAndNewsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [sermonImgError, setSermonImgError] = useState(false);

  const filteredServices =
    activeFilter === 'all'
      ? config.services
      : config.services.filter((service) => service.category === activeFilter);

  return (
    <section id="worship" className="border-b border-hairline bg-alabaster">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-bronze">예배 및 모임 안내</p>
                <h2 className="mt-2 font-serif text-2xl lg:text-[32px] font-semibold text-ink text-balance">
                  정기 예배 시간표
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="예배 구분 필터"
                className="inline-flex items-center gap-1 p-1 bg-stone-warm rounded-lg border border-hairline self-start"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-ink shadow-xs'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-hairline">
              {filteredServices.length === 0 ? (
                <p className="py-8 text-sm text-ink-muted">해당 구분의 예배 일정이 없습니다.</p>
              ) : (
                <div className="divide-y divide-hairline">
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      className="py-4 grid grid-cols-12 gap-3 items-center text-sm"
                    >
                      <div className="col-span-5 sm:col-span-5 font-medium text-ink">
                        {service.name}
                      </div>
                      <div className="col-span-4 sm:col-span-4 text-ink tabular-nums">
                        <span className="text-ink-muted mr-2">{service.day}</span>
                        <span className="font-semibold text-sacred">{service.time}</span>
                      </div>
                      <div className="col-span-3 sm:col-span-3 text-right text-xs text-ink-muted">
                        {service.place}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-4 text-xs text-ink-muted">
              절기 및 교회 행사에 따라 일부 예배 시간이 조정될 수 있습니다. 방문 전 전화({config.phone})로도 안내받으실 수 있습니다.
            </p>
          </div>

          <div id="sermon" className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-lg border border-hairline overflow-hidden">
              <div className="relative aspect-video w-full bg-stone-warm border-b border-hairline overflow-hidden">
                {!sermonImgError && config.sermonImageUrl ? (
                  <img
                    src={config.sermonImageUrl}
                    alt="빛이 비추는 언덕 위의 십자가"
                    referrerPolicy="no-referrer"
                    onError={() => setSermonImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-warm text-xs text-ink-muted">
                    {config.churchName} 말씀 영상
                  </div>
                )}
              </div>

              <div className="p-6 lg:p-7">
                <p className="text-xs font-medium text-bronze">말씀 영상 안내</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                  {config.latestSermonTitle}
                </h3>
                <p className="mt-1.5 text-xs text-ink-muted">
                  <span>{config.latestSermonDate}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{config.latestSermonScripture}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{config.pastorName.replace(/\s*(담임)?목사$/, '')} 목사</span>
                </p>

                <div className="mt-6 pt-5 border-t border-hairline flex items-center justify-between gap-4">
                  <span className="text-xs text-ink-muted">공식 유튜브 예배 채널</span>
                  <a
                    href={config.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    유튜브 말씀 보기
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-hairline">
                <h3 className="font-serif text-lg font-semibold text-ink">교회 소식</h3>
                <a
                  href={config.daumCafeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="부개제일교회 다음카페 바로가기 (새 창에서 열림)"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  다음카페
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="divide-y divide-hairline">
                {config.notices.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="w-full py-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-medium text-ink group-hover:text-sacred transition-colors">
                        {notice.title}
                      </p>
                      <span className="text-xs text-ink-muted whitespace-nowrap shrink-0">
                        {notice.date}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted line-clamp-2">
                      {notice.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
