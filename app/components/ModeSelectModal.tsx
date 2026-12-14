'use client';

import React, { useEffect } from 'react';
import { CalculationMode } from '../lib/calculations';
import { Language, translations } from '../lib/translations';

interface ModeSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMode: (mode: CalculationMode) => void;
  selectedMode: CalculationMode;
  majorName: string;
  periodLabel: string;
  lang: Language;
}

interface ModeOptionConfig {
  mode: CalculationMode;
  title: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
}

export default function ModeSelectModal({
  isOpen,
  onClose,
  onSelectMode,
  selectedMode,
  majorName,
  periodLabel,
  lang,
}: ModeSelectModalProps) {
  const t = translations[lang];

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modeOptions: ModeOptionConfig[] = [
    {
      mode: 'partiel',
      title: t.modePartielLabel,
      badge: t.modePartielBadge,
      description: t.modePartielDesc,
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      ),
    },
    {
      mode: 'final',
      title: t.modeFinalLabel,
      badge: t.modeFinalBadge,
      description: t.modeFinalDesc,
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      mode: 'both',
      title: t.modeBothLabel,
      badge: t.modeBothBadge,
      description: t.modeBothDesc,
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      mode: 'full',
      title: t.modeFullLabel,
      badge: t.modeFullBadge,
      description: t.modeFullDesc,
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className="modal-overlay active"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mode-select-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-content"
        style={{
          maxWidth: '500px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '24px 22px',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
          <div>
            <div className="badge-group" style={{ marginBottom: '6px' }}>
              <span className="badge subject">{majorName}</span>
              <span className="badge sem">{periodLabel}</span>
            </div>
            <h2
              id="mode-select-modal-title"
              style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}
            >
              {t.chooseModeTitle}
            </h2>
          </div>

          <button type="button" className="modal-close" onClick={onClose} aria-label={t.cancel}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '16px', lineHeight: 1.45 }}>
          {t.chooseModeSubtitle}
        </p>

        {/* Mode Option Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {modeOptions.map((option) => {
            const isSelected = option.mode === selectedMode;
            return (
              <button
                key={option.mode}
                type="button"
                onClick={() => onSelectMode(option.mode)}
                className={`mode-option-card ${isSelected ? 'active' : ''}`}
              >
                <div className="mode-option-icon">
                  {option.icon}
                </div>

                <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '3px' }}>
                    <span style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {option.title}
                    </span>
                    <span
                      className="badge subject"
                      style={{ fontSize: '0.7rem', padding: '2px 8px', fontVariantNumeric: 'tabular-nums' }}
                    >
                      {option.badge}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500, margin: 0, lineHeight: 1.4 }}>
                    {option.description}
                  </p>
                </div>

                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: 'var(--text-tertiary)', flexShrink: 0 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
