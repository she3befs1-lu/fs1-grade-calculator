'use client';

import React, { useState, useEffect } from 'react';
import { Language, translations } from '../lib/translations';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  finalScoreOn20: number;
  totalCredits: number;
  totalWeightedScore: number;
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
  finalScoreOn20,
  totalCredits,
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

    // Lock body scrolling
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

  if (!isOpen) return null;

  const isPassing = finalScoreOn20 >= 10;
  const scoreOutOf100 = finalScoreOn20 * 5;
  const scorePercentage = Math.min(100, Math.max(0, (finalScoreOn20 / 20) * 100));

  // Circular gauge calculation
  const circleRadius = 58;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (scorePercentage / 100) * circleCircumference;

  // Colors & Gradients
  const resultColor = isPassing ? 'var(--success)' : 'var(--danger)';
  const resultBg = isPassing ? 'rgba(22, 163, 74, 0.12)' : 'rgba(239, 68, 68, 0.12)';
  const resultBorder = isPassing ? 'rgba(22, 163, 74, 0.25)' : 'rgba(239, 68, 68, 0.25)';

  // Honors Mention
  let mention = t.mentionAjourne;
  if (finalScoreOn20 >= 16) mention = t.mentionTresBien;
  else if (finalScoreOn20 >= 14) mention = t.mentionBien;
  else if (finalScoreOn20 >= 12) mention = t.mentionAssezBien;
  else if (finalScoreOn20 >= 10) mention = t.mentionPassable;

  // Copy Summary text
  const handleCopySummary = () => {
    const summaryText =
      lang === 'FR'
        ? `🎓 Simulateur de Notes - Faculté des Sciences
Filière: ${majorName}
Période: ${periodLabel}
Moyenne: ${finalScoreOn20.toFixed(2)} / 20 (${scoreOutOf100.toFixed(1)}%)
Crédits: ${totalCredits}
Mention: ${mention}
Statut: ${isPassing ? 'ADMIS ✅' : 'AJOURNÉ ❌'}`
        : `🎓 Faculty Grade Simulator
Major: ${majorName}
Period: ${periodLabel}
GPA: ${finalScoreOn20.toFixed(2)} / 20 (${scoreOutOf100.toFixed(1)}%)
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-content"
        style={{
          maxWidth: '440px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '24px 22px',
          textAlign: 'center',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ textAlign: 'left' }}>
            <span className="badge subject" style={{ marginBottom: '4px' }}>
              {majorName}
            </span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
              {periodLabel.includes('Annual') ? t.annualResultTitle : t.semesterResultTitle}
            </h2>
          </div>

          <button className="modal-close" onClick={onClose} aria-label="Close">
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
            {/* Gray Background Track */}
            <circle
              cx="75"
              cy="75"
              r={circleRadius}
              stroke="var(--bg-toggle)"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Animated Fill Track */}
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
              }}
            >
              {finalScoreOn20.toFixed(2)}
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
            {isPassing ? t.congratsMessage : t.failMessage}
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
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px' }}>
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
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-main)', marginTop: '2px' }}>
              {scoreOutOf100.toFixed(1)}%
            </div>
          </div>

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

            {/* Save Simulation */}
            <button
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
              onClick={onClose}
              className="btn-secondary btn-premium"
              style={{ flex: 1, padding: '12px', fontSize: '0.88rem' }}
            >
              {t.adjustGrades}
            </button>

            <button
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
