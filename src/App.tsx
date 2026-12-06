import { ArrowUpRight, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutPastorSection } from './components/AboutPastorSection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import {
  BlueprintGuideModal,
  NoticeDetailModal,
  QuickEditModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { WorshipAndNewsSection } from './components/WorshipAndNewsSection';
import {
  DEFAULT_CHURCH_CONFIG,
  type ChurchConfig,
  type ChurchNotice,
} from './data/churchData';

const STORAGE_KEY = 'bugae_church_config_v2';

export default function App() {
  const [config, setConfig] = useState<ChurchConfig>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CHURCH_CONFIG,
          ...parsed,
          heroImageUrl:
            !parsed.heroImageUrl ||
            parsed.heroImageUrl === '/src/assets/images/church_sanctuary_hero_1796449950685.jpg' ||
            parsed.heroImageUrl === '/assets/aistudio/KakaoTalk_20261205_221704905_586cc440.jpg'
              ? DEFAULT_CHURCH_CONFIG.heroImageUrl
              : parsed.heroImageUrl,
          pastorImageUrl:
            !parsed.pastorImageUrl ||
            parsed.pastorImageUrl === '/src/assets/images/church_word_lectern_1796449951634.jpg'
              ? DEFAULT_CHURCH_CONFIG.pastorImageUrl
              : parsed.pastorImageUrl,
          sermonImageUrl: parsed.sermonImageUrl || DEFAULT_CHURCH_CONFIG.sermonImageUrl,
          formUrl: parsed.formUrl || DEFAULT_CHURCH_CONFIG.formUrl,
          formLabel:
            !parsed.formLabel || parsed.formLabel === '온라인 신청 · 등록'
              ? DEFAULT_CHURCH_CONFIG.formLabel
              : parsed.formLabel,
          daumCafeUrl: parsed.daumCafeUrl || DEFAULT_CHURCH_CONFIG.daumCafeUrl,
        };
      }
    } catch {
      // Ignore storage errors and use default configuration
    }
    return DEFAULT_CHURCH_CONFIG;
  });

  const [guideOpen, setGuideOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<ChurchNotice | null>(null);

  useEffect(() => {
    document.title = `${config.churchName} | ${config.denomination}`;
  }, [config.churchName, config.denomination]);

  const handleSaveConfig = (next: ChurchConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors on large local image uploads
    }
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CHURCH_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Navbar churchName={config.churchName} />

      <main className="flex-1">
        <HeroSection
          config={config}
          onOpenGuide={() => setGuideOpen(true)}
        />
        <AboutPastorSection config={config} />
        <WorshipAndNewsSection
          config={config}
          onSelectNotice={(notice) => setSelectedNotice(notice)}
        />
        <LocationSection config={config} />
      </main>

      <footer className="bg-alabaster border-t border-hairline">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-24 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-xs text-ink-muted">
          <div className="space-y-1.5">
            <p className="font-serif text-sm font-semibold text-ink">
              {config.denomination} {config.churchName}
            </p>
            <p className="tabular-nums">
              <span>{config.addressRoad}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>담임목사 {config.pastorName.replace(/\s*(담임)?목사$/, '')}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Tel. {config.phone}</span>
            </p>
            <p>© {new Date().getFullYear()} {config.churchName}. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="text-ink-muted hover:text-ink underline underline-offset-4 transition-colors cursor-pointer"
            >
              구성 안내
            </button>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="px-3.5 py-2 font-medium text-ink bg-white border border-hairline hover:bg-stone-warm rounded-md transition-colors cursor-pointer"
            >
              기본 정보 수정
            </button>
          </div>
        </div>
      </footer>

      <NoticeDetailModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />

      <BlueprintGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <QuickEditModal
        key={editorOpen ? 'editor-open' : 'editor-closed'}
        open={editorOpen}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
        onClose={() => setEditorOpen(false)}
      />

      {config.formUrl && (
        <a
          href={config.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${config.formLabel} (새 창에서 열림)`}
          className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-30 inline-flex items-center gap-3 px-4 py-3 sm:px-6 sm:py-4 rounded-lg bg-sacred hover:bg-sacred-hover text-white border border-white/20 shadow-lg shadow-ink/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-white/90 shrink-0" />
          <span className="text-sm sm:text-[15px] font-semibold tracking-tight">
            {config.formLabel}
          </span>
          <ArrowUpRight className="w-4 h-4 text-white/80 shrink-0" />
        </a>
      )}
    </div>
  );
}
