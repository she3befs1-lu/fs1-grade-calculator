'use client';

import React, { useState, useEffect } from 'react';
import { CalculationResult, formatScore } from '../lib/calculations';
import { Language, translations } from '../lib/translations';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: CalculationResult | null;
  periodLabel: string;
  majorName: string;
  lang: Language;
  onStartOver: () => void;
  onSaveSimulation: () => void;
  showToast: (msg: string) => void;
}

export default function ResultModal({
  isOpen,
  onClose,
  result,
  periodLabel,
  majorName,
  lang,
  onStartOver,
  onSaveSimulation,
  showToast,
}: ResultModalProps) {
  const t = translations[lang];
  const [copiedRecently, setCopiedRecently] = useState(false);

  // Body scroll lock & Escape key listener
  useEffect(() => {
    if (!isOpen) return;

    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !result) return null;

  const {
    mode,
    scoreOn20,
    scoreOn100,
    totalCredits,
    avgPartielOn30,
    avgFinalOn70,
    neededFinalOn70,
  } = result;

  const isPassing = scoreOn20 >= 10;
  const scorePercentage = Math.min(100, Math.max(0, (scoreOn20 / 20) * 100));

  // Circular gauge calculation
  const circleRadius = 58;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (scorePercentage / 100) * circleCircumference;

  // Colors
  const resultColor = isPassing ? 'var(--success)' : 'var(--danger)';
  const resultBg = isPassing ? 'rgba(22, 163, 74, 0.12)' : 'rgba(239, 68, 68, 0.12)';
  const resultBorder = isPassing ? 'rgba(22, 163, 74, 0.25)' : 'rgba(239, 68, 68, 0.25)';

  // Honors Mention
  let mention = t.mentionAjourne;
  if (scoreOn20 >= 16) mention = t.mentionTresBien;
  else if (scoreOn20 >= 14) mention = t.mentionBien;
  else if (scoreOn20 >= 12) mention = t.mentionAssezBien;
  else if (scoreOn20 >= 10) mention = t.mentionPassable;

  const modeBadgeLabel: Record<typeof mode, string> = {
    partiel: t.modePartielBadge,
    final: t.modeFinalBadge,
    both: t.modeBothBadge,
    full: t.modeFullBadge,
  };

  const modeDisplayLabel: Record<typeof mode, string> = {
    partiel: t.modePartielLabel,
    final: t.modeFinalLabel,
    both: t.modeBothLabel,
    full: t.modeFullLabel,
  };

  let modalTitle = periodLabel.includes('Annual') ? t.annualResultTitle : t.semesterResultTitle;
  if (mode === 'partiel') modalTitle = t.partielResultTitle;
  else if (mode === 'final') modalTitle = t.finalResultTitle;

  let feedbackMessage = isPassing ? t.congratsMessage : t.failMessage;
  if (mode === 'partiel') {
    feedbackMessage = isPassing ? t.partielPassMessage : t.partielFailMessage;
  } else if (mode === 'final') {
    feedbackMessage = isPassing ? t.finalPassMessage : t.finalFailMessage;
  }

  // Copy Summary text
  const handleCopySummary = () => {
    const extraLines: string[] = [];
    if (avgPartielOn30 !== null) {
      extraLines.push(`${t.partielAvgLabel}: ${avgPartielOn30.toFixed(2)} / 30`);
    }
    if (avgFinalOn70 !== null) {
      extraLines.push(`${t.finalAvgLabel}: ${avgFinalOn70.toFixed(2)} / 70`);
    }
    if (neededFinalOn70 !== null) {
      extraLines.push(`${t.neededFinalPassLabel}: ${formatScore(neededFinalOn70)} / 70`);
    }
    const extraBlock = extraLines.length > 0 ? `\n${extraLines.join('\n')}` : '';

    const summaryText =
      lang === 'FR'
        ? `🎓 Simulateur de Notes - Faculté des Sciences
Filière: ${majorName}
Période: ${periodLabel}
Mode: ${modeDisplayLabel[mode]}
Moyenne: ${scoreOn20.toFixed(2)} / 20 (${scoreOn100.toFixed(1)}%)${extraBlock}
Crédits: ${totalCredits}
Mention: ${mention}
Statut: ${isPassing ? 'ADMIS ✅' : 'AJOURNÉ ❌'}`
        : `🎓 Faculty Grade Simulator
Major: ${majorName}
Period: ${periodLabel}
Mode: ${modeDisplayLabel[mode]}
GPA: ${scoreOn20.toFixed(2)} / 20 (${scoreOn100.toFixed(1)}%)${extraBlock}
Credits: ${totalCredits}
Standing: ${mention}
Status: ${isPassing ? 'PASSED ✅' : 'FAILED ❌'}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summaryText);
      setCopiedRecently(true);
      showToast(t.copiedToast);
      setTimeout(() => setCopiedRecently(false), 2500);
    }
  };

  return (
    <div
      className="modal-overlay active"
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-content"
        style={{
          maxWidth: '450px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '24px 22px',
          textAlign: 'center',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ textAlign: 'left' }}>
            <div className="badge-group" style={{ marginBottom: '4px' }}>
              <span className="badge subject">{majorName}</span>
              <span className="badge sem">{modeBadgeLabel[mode]}</span>
            </div>
            <h2
              id="result-modal-title"
              style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}
            >
              {modalTitle}
            </h2>
          </div>

          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Circular Gauge - Circle Shape with Pulse Glow */}
        <div
          style={{
            position: 'relative',
            width: '150px',
            height: '150px',
            margin: '14px auto 18px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
          }}
          className={isPassing ? 'celebration-circle' : 'celebration-circle-fail'}
        >
          <svg
            style={{ transform: 'rotate(-90deg)', borderRadius: '50%' }}
            width="150"
            height="150"
            viewBox="0 0 150 150"
          >
            <circle
              cx="75"
              cy="75"
              r={circleRadius}
              stroke="var(--bg-toggle)"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="75"
              cy="75"
              r={circleRadius}
              stroke={resultColor}
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={circleCircumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
          </svg>

          {/* Centered Score */}
          <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '2.6rem',
                fontWeight: 900,
                color: resultColor,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {scoreOn20.toFixed(2)}
            </span>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                color: 'var(--text-tertiary)',
                letterSpacing: '0.08em',
                marginTop: '4px',
              }}
            >
              {t.outOf20}
            </span>
          </div>
        </div>

        {/* Status Pill Badge */}
        <div style={{ marginBottom: '18px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 16px',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 800,
              fontSize: '0.82rem',
              backgroundColor: resultBg,
              color: resultColor,
              border: `1px solid ${resultBorder}`,
              letterSpacing: '0.04em',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: resultColor,
                display: 'inline-block',
              }}
            />
            {isPassing ? t.passingResult : t.failingResult}
          </div>

          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginTop: '8px',
              fontWeight: 600,
              lineHeight: 1.45,
            }}
          >
            {feedbackMessage}
          </p>
        </div>

        {/* Detailed Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              background: 'var(--bg-toggle)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
              {t.totalCredits}
            </span>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
              {totalCredits}
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-toggle)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
              {t.averageGrade}
            </span>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
              {scoreOn100.toFixed(1)}%
            </div>
          </div>

          {/* Partiel Avg & Needed Final in Partiel Mode */}
          {mode === 'partiel' && avgPartielOn30 !== null && neededFinalOn70 !== null && (
            <>
              <div
                style={{
                  background: 'var(--bg-toggle)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                  {t.partielAvgLabel}
                </span>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                  {avgPartielOn30.toFixed(2)} / 30
                </div>
              </div>

              <div
                style={{
                  background: 'var(--accent-light)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                }}
              >
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase' }}>
                  {t.neededFinalPassLabel}
                </span>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--accent-primary)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                  {formatScore(neededFinalOn70)} / 70
                </div>
              </div>
            </>
          )}

          {/* Final Avg in Final Mode */}
          {mode === 'final' && avgFinalOn70 !== null && (
            <div
              style={{
                gridColumn: 'span 2',
                background: 'var(--accent-light)',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                {t.finalAvgLabel}:
              </span>
              <span style={{ fontSize: '1.05rem', fontWeight: 900, color: 'var(--accent-primary)', fontVariantNumeric: 'tabular-nums' }}>
                {avgFinalOn70.toFixed(2)} / 70
              </span>
            </div>
          )}

          {/* Partiel & Final Breakdown in Both Mode */}
          {mode === 'both' && avgPartielOn30 !== null && avgFinalOn70 !== null && (
            <>
              <div
                style={{
                  background: 'var(--bg-toggle)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                  {t.partielAvgLabel}
                </span>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                  {avgPartielOn30.toFixed(2)} / 30
                </div>
              </div>

              <div
                style={{
                  background: 'var(--bg-toggle)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                  {t.finalAvgLabel}
                </span>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' }}>
                  {avgFinalOn70.toFixed(2)} / 70
                </div>
              </div>
            </>
          )}

          <div
            style={{
              gridColumn: 'span 2',
              background: 'var(--bg-input)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {t.honorsMention}:
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
              {mention}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={handleCopySummary}
              className="btn-premium"
              style={{
                flex: 1,
                padding: '12px 16px',
                fontSize: '0.9rem',
                backgroundColor: copiedRecently ? 'var(--success)' : 'var(--accent-primary)',
              }}
            >
              {copiedRecently ? (
                <>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{t.copiedToast}</span>
                </>
              ) : (
                <>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  <span>{t.copySummary}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onSaveSimulation}
              className="btn-preview"
              style={{ padding: '12px 16px', fontSize: '0.9rem', width: 'auto', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              title={t.saveSimulation}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <span>{t.saveSimulation}</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary btn-premium"
              style={{ flex: 1, padding: '12px', fontSize: '0.88rem' }}
            >
              {t.adjustGrades}
            </button>

            <button
              type="button"
              onClick={onStartOver}
              className="btn-secondary btn-preview"
              style={{ flex: 1, padding: '12px', fontSize: '0.88rem', color: 'var(--danger)' }}
            >
              {t.startOver}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
