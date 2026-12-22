/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Language, OperatorId } from './data/portalData';
import { HeroBanner } from './components/HeroBanner';
import { OperatorCards } from './components/OperatorCards';
import { EligibilityChecker } from './components/EligibilityChecker';
import { ShareBar } from './components/ShareBar';
import { CitizenForum } from './components/CitizenForum';
import { DrawerSection, InfoDrawer } from './components/InfoDrawer';
import { Footer, ThemeMode } from './components/Footer';
import { PortalScrollProgress } from './components/MotionPrimitives';
import { getAllVerifiedRecords } from './hooks/useNewYearCountdown';

const THEME_STORAGE_KEY = 'bd_ict_portal_theme_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });
  const [selectedOperator, setSelectedOperator] = useState<OperatorId>('gp');
  const [latestRefCode, setLatestRefCode] = useState<string | undefined>(() => {
    const sorted = Object.values(getAllVerifiedRecords()).sort(
      (a, b) => b.checkedAt - a.checkedAt
    );
    return sorted[0]?.refCode;
  });
  const [drawerSection, setDrawerSection] = useState<DrawerSection>(null);
  const [highlightNoticeId, setHighlightNoticeId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    if (
      sectionId === 'benefits' ||
      sectionId === 'guidelines' ||
      sectionId === 'notices'
    ) {
      setHighlightNoticeId(null);
      setDrawerSection(sectionId);
      return;
    }

    setDrawerSection(null);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectOperatorForCheck = useCallback(
    (opId: OperatorId) => {
      setSelectedOperator(opId);
      handleNavigate('checker');
    },
    [handleNavigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col relative bg-[#EEF5F1] dark:bg-[#071310] text-[#0F2A21] dark:text-[#E8F3EE] transition-colors">
        {/* Subtle Ambient Backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        >
          <img
            src="/assets/images/hero_bangladesh_backdrop_1797960263042.webp"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-[0.06] dark:opacity-[0.08] blur-[1.5px] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#EEF5F1]/60 to-[#EEF5F1]/90 dark:via-[#071310]/65 dark:to-[#071310]/92" />
        </div>

        <PortalScrollProgress />

        <main className="relative z-10 flex-1">
          <HeroBanner lang={lang} onStartCheck={() => handleNavigate('checker')} />

          <OperatorCards
            lang={lang}
            selectedOperator={selectedOperator}
            onSelectForCheck={handleSelectOperatorForCheck}
            externalModalOperator={null}
            onClearExternalModal={() => undefined}
          />

          <EligibilityChecker
            lang={lang}
            selectedOperator={selectedOperator}
            onSelectOperator={setSelectedOperator}
            onLatestRefCode={setLatestRefCode}
          />

          <ShareBar lang={lang} latestRefCode={latestRefCode} />

          <CitizenForum lang={lang} />
        </main>

        <Footer
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={handleNavigate}
        />

        <InfoDrawer
          lang={lang}
          activeSection={drawerSection}
          highlightNoticeId={highlightNoticeId}
          onClose={() => setDrawerSection(null)}
        />
      </div>
    </MotionConfig>
  );
}
