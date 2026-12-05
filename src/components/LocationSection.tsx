import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { ChurchConfig } from '../data/churchData';

interface LocationSectionProps {
  config: ChurchConfig;
  onOpenNewcomer: () => void;
}

export function LocationSection({ config, onOpenNewcomer }: LocationSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(config.addressRoad);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(config.addressRoad)}`;
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(config.addressRoad)}`;

  return (
    <section id="location" className="border-b border-hairline bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-lg border border-hairline bg-alabaster p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-hairline">
                <span className="text-xs font-medium text-bronze">약도 및 주변 역 안내</span>
                <span className="text-xs text-ink-muted">인천 부평구 부개3동</span>
              </div>

              <div className="my-4 flex-1 flex items-center justify-center">
                <svg
                  viewBox="0 0 480 250"
                  role="img"
                  aria-label="부개제일교회 주변 위치 약도 (인천 부평구 수변로 193)"
                  className="w-full h-auto max-h-[230px]"
                >
                  <rect width="480" height="250" rx="6" fill="#F2EFE9" />
                  {/* Subtle neighborhood street grid */}
                  <line x1="0" y1="68" x2="480" y2="68" stroke="#E4DFD5" strokeWidth="6" />
                  <line x1="0" y1="185" x2="480" y2="185" stroke="#E4DFD5" strokeWidth="8" />
                  <line x1="120" y1="0" x2="120" y2="250" stroke="#E4DFD5" strokeWidth="6" />
                  <line x1="255" y1="0" x2="255" y2="250" stroke="#D6CEBE" strokeWidth="10" />
                  <line x1="385" y1="0" x2="385" y2="250" stroke="#E4DFD5" strokeWidth="6" />

                  {/* Water stream line (굴포천/수변) */}
                  <path
                    d="M 295 0 Q 305 125 292 250"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Street label */}
                  <rect x="210" y="20" width="90" height="22" rx="4" fill="#FAF8F4" stroke="#E4DFD5" />
                  <text
                    x="255"
                    y="35"
                    textAnchor="middle"
                    fontSize="11"
                    fill="#57534E"
                    fontFamily="IBM Plex Sans KR, sans-serif"
                  >
                    수변로 193
                  </text>

                  {/* Station: 굴포천역 */}
                  <rect x="34" y="54" width="84" height="26" rx="4" fill="#FFFFFF" stroke="#D6CEBE" />
                  <text
                    x="76"
                    y="71"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#1C1917"
                    fontFamily="IBM Plex Sans KR, sans-serif"
                  >
                    7 굴포천역
                  </text>

                  {/* Station: 부개역 */}
                  <rect x="355" y="172" width="84" height="26" rx="4" fill="#FFFFFF" stroke="#D6CEBE" />
                  <text
                    x="397"
                    y="189"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#1C1917"
                    fontFamily="IBM Plex Sans KR, sans-serif"
                  >
                    1 부개역
                  </text>

                  {/* Church Pin */}
                  <circle cx="255" cy="126" r="24" fill="#1E3A5F" fillOpacity="0.12" />
                  <circle cx="255" cy="126" r="8" fill="#1E3A5F" />
                  <rect x="196" y="142" width="118" height="28" rx="4" fill="#1E3A5F" />
                  <text
                    x="255"
                    y="160"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill="#FFFFFF"
                    fontFamily="Noto Serif KR, serif"
                  >
                    {config.churchName}
                  </text>
                </svg>
              </div>

              <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href={naverMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-ink bg-white border border-hairline hover:bg-stone-warm rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    네이버 지도
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={kakaoMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-ink bg-white border border-hairline hover:bg-stone-warm rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    카카오맵
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sacred hover:bg-stone-warm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '주소 복사됨' : '주소 복사'}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-bronze">오시는 길 및 연락처</p>
              <h2 className="mt-2 font-serif text-2xl lg:text-[32px] font-semibold text-ink text-balance">
                언제든 편하게 찾아오세요
              </h2>

              <dl className="mt-8 border-t border-hairline divide-y divide-hairline text-sm">
                <div className="py-4 grid grid-cols-12 gap-4">
                  <dt className="col-span-3 font-medium text-ink-muted">주소</dt>
                  <dd className="col-span-9 text-ink">
                    <p className="font-medium">{config.addressRoad}</p>
                    <p className="mt-1 text-xs text-ink-muted">지번: {config.addressJibun}</p>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-12 gap-4">
                  <dt className="col-span-3 font-medium text-ink-muted">대중교통</dt>
                  <dd className="col-span-9 text-ink space-y-1 text-[13px] leading-relaxed">
                    <p>{config.transitSubway}</p>
                    <p className="text-ink-muted">{config.transitBus}</p>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-12 gap-4">
                  <dt className="col-span-3 font-medium text-ink-muted">주차 안내</dt>
                  <dd className="col-span-9 text-ink text-[13px] leading-relaxed">
                    {config.parkingInfo}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-12 gap-4">
                  <dt className="col-span-3 font-medium text-ink-muted">전화 · 메일</dt>
                  <dd className="col-span-9 text-ink tabular-nums space-y-1">
                    <p>
                      <a href={`tel:${config.phone}`} className="font-semibold text-sacred hover:underline">
                        {config.phone}
                      </a>
                    </p>
                    <p className="text-xs text-ink-muted">{config.email}</p>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-ink-muted">
                처음 방문하시거나 기도 제목이 있으신가요?
              </p>
              <button
                type="button"
                onClick={onOpenNewcomer}
                className="px-5 py-2.5 text-sm font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                방문 · 기도 신청하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
