import { useEffect, useState } from 'react';
import { AboutPastorSection } from './components/AboutPastorSection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import {
  BlueprintGuideModal,
  NewcomerModal,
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
        return { ...DEFAULT_CHURCH_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors and use default configuration
    }
    return DEFAULT_CHURCH_CONFIG;
  });

  const [newcomerOpen, setNewcomerOpen] = useState(false);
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
      <Navbar
        churchName={config.churchName}
        onOpenNewcomer={() => setNewcomerOpen(true)}
      />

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
        <LocationSection
          config={config}
          onOpenNewcomer={() => setNewcomerOpen(true)}
        />
      </main>

      <footer className="bg-alabaster border-t border-hairline">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-xs text-ink-muted">
          <div className="space-y-1.5">
            <p className="font-serif text-sm font-semibold text-ink">
              {config.denomination} {config.churchName}
            </p>
            <p className="tabular-nums">
              <span>{config.addressRoad}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>담임목사 {config.pastorName}</span>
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

      <NewcomerModal
        open={newcomerOpen}
        churchName={config.churchName}
        churchEmail={config.email}
        onClose={() => setNewcomerOpen(false)}
      />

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
    </div>
  );
}
