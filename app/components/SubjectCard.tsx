'use client';

import React from 'react';
import { Subject } from '../data';
import { CalculationMode, formatScore, isValidGrade } from '../lib/calculations';
import { Language, translations } from '../lib/translations';

interface SubjectCardProps {
  subject: Subject;
  mode: CalculationMode;
  fullGrade: number | undefined;
  partielGrade: number | undefined;
  finalGrade: number | undefined;
  onFullChange: (code: string, value: string) => void;
  onPartielChange: (code: string, value: string) => void;
  onFinalChange: (code: string, value: string) => void;
  lang: Language;
}

interface GradeNumberInputProps {
  value: number | undefined;
  max: number;
  passingThreshold: number;
  caption: string;
  ariaLabel: string;
  onChange: (value: string) => void;
  compact?: boolean;
}

function GradeNumberInput({
  value,
  max,
  passingThreshold,
  caption,
  ariaLabel,
  onChange,
  compact = false,
}: GradeNumberInputProps) {
  const hasValue = isValidGrade(value);
  const isPassing = hasValue && value >= passingThreshold;

  return (
    <div
      className={compact ? 'grade-input-group-compact' : ''}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexShrink: 0,
        minWidth: compact ? '76px' : '84px',
      }}
    >
      <input
        type="number"
        inputMode="decimal"
        min="0"
        max={max}
        step="0.25"
        placeholder="—"
        aria-label={ariaLabel}
        value={hasValue ? value : ''}
        onFocus={(e) => e.target.select()}
        onChange={(e) => onChange(e.target.value)}
        className={`grade-input-box ${compact ? 'grade-input-compact' : ''}`}
        style={{
          width: compact ? '78px' : '84px',
          height: '44px',
          textAlign: 'center',
          fontSize: compact ? '1.05rem' : '1.15rem',
          fontWeight: 800,
          fontVariantNumeric: 'tabular-nums',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-input)',
          borderColor: hasValue
            ? isPassing
              ? 'var(--success)'
              : 'var(--danger)'
            : 'var(--border-color)',
          color: 'var(--text-main)',
          outline: 'none',
          boxShadow: hasValue
            ? isPassing
              ? '0 0 0 3px rgba(22, 163, 74, 0.15)'
              : '0 0 0 3px rgba(239, 68, 68, 0.15)'
            : 'none',
        }}
      />

      <span
        style={{
          fontSize: '0.68rem',
          fontWeight: 800,
          color: 'var(--text-tertiary)',
          letterSpacing: '0.04em',
          marginTop: '3px',
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
        }}
      >
        {caption}
      </span>
    </div>
  );
}

export default function SubjectCard({
  subject,
  mode,
  fullGrade,
  partielGrade,
  finalGrade,
  onFullChange,
  onPartielChange,
  onFinalChange,
  lang,
}: SubjectCardProps) {
  const t = translations[lang];

  const hasFull = isValidGrade(fullGrade);
  const hasPartiel = isValidGrade(partielGrade);
  const hasFinal = isValidGrade(finalGrade);
  const hasBoth = hasPartiel && hasFinal;

  const combinedTotal = (hasPartiel ? partielGrade : 0) + (hasFinal ? finalGrade : 0);

  let cardStatus: 'passed' | 'failed' | 'neutral' = 'neutral';
  if (mode === 'full' && hasFull) {
    cardStatus = fullGrade >= 50 ? 'passed' : 'failed';
  } else if (mode === 'partiel' && hasPartiel) {
    cardStatus = partielGrade >= 15 ? 'passed' : 'failed';
  } else if (mode === 'final' && hasFinal) {
    cardStatus = finalGrade >= 35 ? 'passed' : 'failed';
  } else if (mode === 'both') {
    if (hasBoth) {
      cardStatus = combinedTotal >= 50 ? 'passed' : 'failed';
    } else if (hasFinal && finalGrade >= 50) {
      cardStatus = 'passed';
    }
  }

  const statusClass = cardStatus === 'neutral' ? '' : cardStatus;
  const borderColor =
    cardStatus === 'passed'
      ? 'rgba(22, 163, 74, 0.45)'
      : cardStatus === 'failed'
      ? 'rgba(239, 68, 68, 0.45)'
      : 'var(--border-color)';

  const boxShadow =
    cardStatus === 'passed'
      ? '0 2px 10px rgba(22, 163, 74, 0.1)'
      : cardStatus === 'failed'
      ? '0 2px 10px rgba(239, 68, 68, 0.1)'
      : 'var(--shadow-sm)';

  const renderStatusBadges = () => {
    if (mode === 'full' && hasFull) {
      const passed = fullGrade >= 50;
      return (
        <span
          className={`badge ${passed ? 'success' : 'danger'}`}
          style={{ fontSize: '0.7rem', padding: '3px 8px' }}
        >
          {passed ? t.passBadge : t.failBadge}
        </span>
      );
    }

    if (mode === 'partiel' && hasPartiel) {
      const passed = partielGrade >= 15;
      const pct = (partielGrade / 30) * 100;
      const neededFinal = Math.max(0, 50 - partielGrade);
      return (
        <>
          <span
            className={`badge ${passed ? 'success' : 'danger'}`}
            style={{ fontSize: '0.7rem', padding: '3px 8px' }}
          >
            {passed ? t.passBadge : t.failBadge} • {formatScore(pct, 1)}%
          </span>
          <span
            className="badge sem"
            style={{ fontSize: '0.7rem', padding: '3px 8px', fontVariantNumeric: 'tabular-nums' }}
          >
            {t.needFinalToPass.replace('{score}', formatScore(neededFinal))}
          </span>
        </>
      );
    }

    if (mode === 'final' && hasFinal) {
      const passed = finalGrade >= 35;
      const pct = (finalGrade / 70) * 100;
      return (
        <span
          className={`badge ${passed ? 'success' : 'danger'}`}
          style={{ fontSize: '0.7rem', padding: '3px 8px' }}
        >
          {passed ? t.passBadge : t.failBadge} • {formatScore(pct, 1)}%
        </span>
      );
    }

    if (mode === 'both') {
      if (hasBoth) {
        const passed = combinedTotal >= 50;
        return (
          <>
            <span
              className={`badge ${passed ? 'success' : 'danger'}`}
              style={{ fontSize: '0.7rem', padding: '3px 8px' }}
            >
              {passed ? t.passBadge : t.failBadge}
            </span>
            <span
              className="badge subject"
              style={{ fontSize: '0.7rem', padding: '3px 8px', fontVariantNumeric: 'tabular-nums' }}
            >
              {t.subjectTotalLabel}: {formatScore(combinedTotal)} / 100
            </span>
          </>
        );
      }

      if (hasPartiel) {
        const neededFinal = Math.max(0, 50 - partielGrade);
        return (
          <>
            <span
              className="badge code"
              style={{ fontSize: '0.7rem', padding: '3px 8px', fontVariantNumeric: 'tabular-nums' }}
            >
              {t.subjectTotalLabel}: {formatScore(partielGrade)} + — / 100
            </span>
            <span
              className="badge sem"
              style={{ fontSize: '0.7rem', padding: '3px 8px', fontVariantNumeric: 'tabular-nums' }}
            >
              {t.needFinalToPass.replace('{score}', formatScore(neededFinal))}
            </span>
          </>
        );
      }

      if (hasFinal) {
        return (
          <>
            {finalGrade >= 50 && (
              <span className="badge success" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>
                {t.passBadge}
              </span>
            )}
            <span
              className="badge code"
              style={{ fontSize: '0.7rem', padding: '3px 8px', fontVariantNumeric: 'tabular-nums' }}
            >
              {t.subjectTotalLabel}: — + {formatScore(finalGrade)} / 100
            </span>
          </>
        );
      }
    }

    return null;
  };

  return (
    <div
      className={`subject-card card-animate ${mode === 'both' ? 'subject-card-both' : ''} ${statusClass}`}
      style={{
        padding: '16px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--bg-surface)',
        border: `1px solid ${borderColor}`,
        boxShadow,
        transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Left Column: Code & Credit Badges + Subject Name */}
      <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div className="badge-group" style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span
            className="badge code"
            style={{
              padding: '3px 8px',
              fontSize: '0.72rem',
              fontWeight: 800,
              backgroundColor: 'var(--bg-toggle)',
              color: 'var(--text-secondary)',
              borderRadius: 'var(--radius-pill)',
              letterSpacing: '0.04em',
            }}
          >
            {subject.code}
          </span>

          <span
            className="badge subject"
            style={{
              padding: '3px 8px',
              fontSize: '0.72rem',
              fontWeight: 800,
              backgroundColor: 'var(--accent-light)',
              color: 'var(--accent-primary)',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            {subject.credits} {t.credits}
          </span>

          {renderStatusBadges()}
        </div>

        <h3
          style={{
            fontSize: 'clamp(0.94rem, 3.2vw, 1.05rem)',
            fontWeight: 800,
            color: 'var(--text-main)',
            lineHeight: 1.35,
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          {subject.name}
        </h3>
      </div>

      {/* Right Column: Mode-Specific Grade Input(s) */}
      {mode === 'full' && (
        <GradeNumberInput
          value={fullGrade}
          max={100}
          passingThreshold={50}
          caption="/ 100"
          ariaLabel={`${subject.name} ${t.gradeOutOf100}`}
          onChange={(val) => onFullChange(subject.code, val)}
        />
      )}

      {mode === 'partiel' && (
        <GradeNumberInput
          value={partielGrade}
          max={30}
          passingThreshold={15}
          caption={`${t.partielInputLabel} / 30`}
          ariaLabel={`${subject.name} ${t.partielInputLabel} / 30`}
          onChange={(val) => onPartielChange(subject.code, val)}
        />
      )}

      {mode === 'final' && (
        <GradeNumberInput
          value={finalGrade}
          max={70}
          passingThreshold={35}
          caption={`${t.finalInputLabel} / 70`}
          ariaLabel={`${subject.name} ${t.finalInputLabel} / 70`}
          onChange={(val) => onFinalChange(subject.code, val)}
        />
      )}

      {mode === 'both' && (
        <div className="both-inputs-row">
          <GradeNumberInput
            value={partielGrade}
            max={30}
            passingThreshold={15}
            caption={`${t.partielInputLabel} / 30`}
            ariaLabel={`${subject.name} ${t.partielInputLabel} / 30`}
            onChange={(val) => onPartielChange(subject.code, val)}
            compact
          />
          <GradeNumberInput
            value={finalGrade}
            max={70}
            passingThreshold={35}
            caption={`${t.finalInputLabel} / 70`}
            ariaLabel={`${subject.name} ${t.finalInputLabel} / 70`}
            onChange={(val) => onFinalChange(subject.code, val)}
            compact
          />
        </div>
      )}
    </div>
  );
}
