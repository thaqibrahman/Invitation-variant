import React, { useEffect, useRef, useState } from 'react';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { InvitationCard } from './components/InvitationCard';
import { PetalBurst } from './components/PetalBurst';
import { SuiteControls } from './components/SuiteControls';
import { WEDDING_DATA, type ThemeId } from './data/wedding';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeId>('ivory');
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const colors: Record<ThemeId, string> = {
        ivory: '#ece3d3',
        midnight: '#11161b',
        terracotta: '#e8d8ca',
      };
      metaTheme.setAttribute('content', colors[theme]);
    }

    const faviconPalette: Record<ThemeId, { bg: string; ring: string; mark: string }> = {
      ivory: { bg: '#3d4f3f', ring: '#a58752', mark: '#faf5ec' },
      midnight: { bg: '#161d24', ring: '#cfb074', mark: '#f2eadc' },
      terracotta: { bg: '#9a5740', ring: '#b08556', mark: '#faf2ea' },
    };
    const { bg, ring, mark } = faviconPalette[theme];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${bg}"/><circle cx="32" cy="32" r="24" fill="none" stroke="${ring}" stroke-width="2.2"/><path d="M32 18L46 32L32 46L18 32Z" fill="none" stroke="${mark}" stroke-width="2.4"/><circle cx="32" cy="32" r="3.6" fill="${ring}"/></svg>`;
    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconLink) {
      iconLink.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }
  }, [theme]);

  useEffect(() => {
    document.title = 'Invitation';
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('opened');
      return;
    }

    setStage('opening');
    openTimerRef.current = window.setTimeout(() => {
      setStage('opened');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1150);
  };

  const handleReplay = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setStage('sealed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-canvas">
      <div className="sunlight-overlay" aria-hidden="true" />
      <div className="paper-grain-overlay" aria-hidden="true" />

      {stage !== 'opened' ? (
        <EnvelopeReveal
          data={WEDDING_DATA}
          isOpening={stage === 'opening'}
          onOpen={handleOpenEnvelope}
        />
      ) : (
        <>
          <PetalBurst />
          <InvitationCard data={WEDDING_DATA} />
        </>
      )}

      <SuiteControls
        theme={theme}
        onThemeChange={setTheme}
        showReplay={stage === 'opened'}
        onReplay={handleReplay}
      />
    </div>
  );
};

export default App;
