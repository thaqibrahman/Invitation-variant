import React from 'react';
import { THEME_PRESETS, type ThemeId } from '../data/wedding';

interface SuiteControlsProps {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  showReplay: boolean;
  onReplay: () => void;
}

export const SuiteControls: React.FC<SuiteControlsProps> = ({
  theme,
  onThemeChange,
  showReplay,
  onReplay,
}) => {
  return (
    <nav className="suite-controls" aria-label="Invitation appearance controls">
      <div className="suite-controls__swatches" role="group" aria-label="Colorway theme">
        {THEME_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`theme-dot ${theme === preset.id ? 'is-active' : ''}`}
            onClick={() => onThemeChange(preset.id)}
            title={preset.label}
            aria-label={`Switch theme to ${preset.label}`}
            aria-pressed={theme === preset.id}
            style={{
              backgroundColor: preset.swatch,
              borderColor: preset.ring,
            }}
          />
        ))}
      </div>

      {showReplay && (
        <>
          <span className="suite-controls__sep" aria-hidden="true" />
          <button
            type="button"
            className="suite-controls__action"
            onClick={onReplay}
            aria-label="Close card and replay wax seal envelope"
          >
            Replay Seal
          </button>
          <button
            type="button"
            className="suite-controls__action"
            onClick={() => window.print()}
            aria-label="Print engagement invitation card"
          >
            Print
          </button>
        </>
      )}
    </nav>
  );
};
