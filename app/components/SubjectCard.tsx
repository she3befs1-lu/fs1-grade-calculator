'use client';

import React from 'react';
import { Subject } from '../data';
import { Language, translations } from '../lib/translations';

interface SubjectCardProps {
  subject: Subject;
  grade: number | undefined;
  onChange: (code: string, value: string) => void;
  lang: Language;
}

export default function SubjectCard({
  subject,
  grade,
  onChange,
  lang,
}: SubjectCardProps) {
  const t = translations[lang];
  const hasGrade = grade !== undefined && grade !== null && !isNaN(grade);
  const isPassed = hasGrade && grade >= 50;

  return (
    <div
      className={`subject-card card-animate ${hasGrade ? (isPassed ? 'passed' : 'failed') : ''}`}
      style={{
        padding: '16px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--bg-surface)',
        border: `1px solid ${
          hasGrade
            ? isPassed
              ? 'rgba(22, 163, 74, 0.45)'
              : 'rgba(239, 68, 68, 0.45)'
            : 'var(--border-color)'
        }`,
        boxShadow: hasGrade
          ? isPassed
            ? '0 2px 10px rgba(22, 163, 74, 0.1)'
            : '0 2px 10px rgba(239, 68, 68, 0.1)'
          : 'var(--shadow-sm)',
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

          {hasGrade && (
            <span
              className={`badge ${isPassed ? 'success' : 'danger'}`}
              style={{
                padding: '3px 8px',
                fontSize: '0.7rem',
                fontWeight: 800,
                borderRadius: 'var(--radius-pill)',
                backgroundColor: isPassed ? 'rgba(22, 163, 74, 0.14)' : 'rgba(239, 68, 68, 0.14)',
                color: isPassed ? 'var(--success)' : 'var(--danger)',
              }}
            >
              {isPassed ? t.passBadge : t.failBadge}
            </span>
          )}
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

      {/* Right Column: Grade Input Box with mobile touch ergonomics */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          minWidth: '84px',
        }}
      >
        <input
          type="number"
          inputMode="decimal"
          pattern="[0-9]*"
          min="0"
          max="100"
          step="0.25"
          placeholder="—"
          value={grade === undefined || grade === null ? '' : grade}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(subject.code, e.target.value)}
          className="grade-input-box"
          style={{
            width: '84px',
            height: '44px',
            textAlign: 'center',
            fontSize: '1.15rem',
            fontWeight: 800,
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-input)',
            borderColor: hasGrade
              ? isPassed
                ? 'var(--success)'
                : 'var(--danger)'
              : 'var(--border-color)',
            color: 'var(--text-main)',
            outline: 'none',
            boxShadow: hasGrade
              ? isPassed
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
            letterSpacing: '0.05em',
            marginTop: '3px',
          }}
        >
          / 100
        </span>
      </div>
    </div>
  );
}
