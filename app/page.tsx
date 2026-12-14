'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { curriculum, Subject } from './data';
import { translations, Language } from './lib/translations';
import Header from './components/Header';
import CustomSelect from './components/CustomSelect';
import SubjectCard from './components/SubjectCard';
import ModeSelectModal from './components/ModeSelectModal';
import ResultModal from './components/ResultModal';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import {
  CalculationMode,
  CalculationResult,
  computeFinalResult,
  computeLiveStats,
  formatScore,
  parseClampedGrade,
} from './lib/calculations';

interface SavedSimulation {
  id: string;
  date: string;
  majorKey: string;
  majorName: string;
  year: string;
  semester: string;
  mode?: CalculationMode;
  gpa: number;
  totalCredits: number;
  isPassing: boolean;
  grades: Record<string, number>;
  partielGrades?: Record<string, number>;
  finalGrades?: Record<string, number>;
}

export default function Home() {
  // --- UI & Language State ---
  const [lang, setLang] = useState<Language>('EN');
  const [pageStep, setPageStep] = useState<'select' | 'input'>('select');

  // --- Curriculum Selection State ---
  const [selectedMajor, setSelectedMajor] = useState<string>('biology');
  const [selectedYear, setSelectedYear] = useState<string>('L1');
  const [selectedSemester, setSelectedSemester] = useState<string>('S1');

  // --- Search & Input State ---
  const [calcMode, setCalcMode] = useState<CalculationMode>('both');
  const [showModeModal, setShowModeModal] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [fullGrades, setFullGrades] = useState<Record<string, number>>({});
  const [partielGrades, setPartielGrades] = useState<Record<string, number>>({});
  const [finalGrades, setFinalGrades] = useState<Record<string, number>>({});
  const [showResultModal, setShowResultModal] = useState<boolean>(false);
  const [calcResult, setCalcResult] = useState<CalculationResult | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- Saved Simulations ---
  const [savedSimulations, setSavedSimulations] = useState<SavedSimulation[]>([]);

  // Load language and saved simulations from localStorage
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('Lu_grade_lang') as Language;
      if (savedLang === 'EN' || savedLang === 'FR') {
        setLang(savedLang);
      }
      const savedSims = localStorage.getItem('Lu_saved_simulations');
      if (savedSims) {
        setSavedSimulations(JSON.parse(savedSims));
      }
    } catch (e) {
      console.error('Error loading localStorage data', e);
    }
  }, []);

  const handleLangChange = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('Lu_grade_lang', newLang);
    } catch (e) {
      console.error(e);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Auto-dismiss toast timer
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const t = translations[lang];

  // --- Curriculum Helpers ---
  const currentMajor = curriculum[selectedMajor] || curriculum['biology'] || Object.values(curriculum)[0];
  const yearsList = Object.keys(currentMajor?.years || {});
  const showYearSelector = yearsList.length > 1;
  const safeYear = currentMajor?.years[selectedYear] ? selectedYear : yearsList[0];

  const rawSemesters = useMemo(
    () => Object.keys(currentMajor?.years[safeYear] || {}),
    [currentMajor, safeYear]
  );
  const semestersList = useMemo(
    () => (rawSemesters.length > 1 ? [...rawSemesters, 'Annual (S1 + S2)'] : rawSemesters),
    [rawSemesters]
  );

  const safeSemester = (semestersList.includes(selectedSemester) || selectedSemester === 'Annual (S1 + S2)')
    ? selectedSemester
    : rawSemesters[0];

  // Derive subjects list
  const subjects: Subject[] = useMemo(() => {
    if (!currentMajor || !currentMajor.years[safeYear]) return [];
    if (safeSemester === 'Annual (S1 + S2)') {
      let combined: Subject[] = [];
      rawSemesters.forEach((sem) => {
        const semSubs = currentMajor.years[safeYear]?.[sem] || [];
        combined = [...combined, ...semSubs];
      });
      return combined;
    }
    return currentMajor.years[safeYear]?.[safeSemester] || [];
  }, [currentMajor, safeYear, safeSemester, rawSemesters]);

  // Filtered subjects based on search term
  const filteredSubjects = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return subjects;
    return subjects.filter(
      (sub) =>
        sub.name.toLowerCase().includes(query) ||
        sub.code.toLowerCase().includes(query)
    );
  }, [subjects, searchTerm]);

  // Total credits
  const totalCredits = useMemo(() => {
    return subjects.reduce((sum, sub) => sum + (sub.credits || 0), 0);
  }, [subjects]);

  const gradeMaps = useMemo(
    () => ({ fullGrades, partielGrades, finalGrades }),
    [fullGrades, partielGrades, finalGrades]
  );

  // Live calculation stats across active mode
  const liveStats = useMemo(
    () => computeLiveStats(subjects, calcMode, gradeMaps),
    [subjects, calcMode, gradeMaps]
  );

  // Handle Major Change
  const handleMajorChange = (majorKey: string) => {
    setSelectedMajor(majorKey);
    const newMajor = curriculum[majorKey];
    if (newMajor) {
      const newYears = Object.keys(newMajor.years);
      const firstYear = newYears[0];
      const firstSem = Object.keys(newMajor.years[firstYear])[0];
      setSelectedYear(firstYear);
      setSelectedSemester(firstSem);
      setFullGrades({});
      setPartielGrades({});
      setFinalGrades({});
      setCalcResult(null);
    }
  };

  // Unified grade input handler
  const updateGradeMap = (
    setter: React.Dispatch<React.SetStateAction<Record<string, number>>>,
    code: string,
    value: string,
    max: number
  ) => {
    const parsed = parseClampedGrade(value, max);
    setter((prev) => {
      if (parsed === undefined) {
        const copy = { ...prev };
        delete copy[code];
        return copy;
      }
      return { ...prev, [code]: parsed };
    });
  };

  const handleFullChange = (code: string, value: string) =>
    updateGradeMap(setFullGrades, code, value, 100);

  const handlePartielChange = (code: string, value: string) =>
    updateGradeMap(setPartielGrades, code, value, 30);

  const handleFinalChange = (code: string, value: string) =>
    updateGradeMap(setFinalGrades, code, value, 70);

  const handleSelectMode = (mode: CalculationMode) => {
    setCalcMode(mode);
    setShowModeModal(false);
    setPageStep('input');
  };

  // Calculate Result
  const calculateResult = () => {
    const result = computeFinalResult(subjects, calcMode, gradeMaps);
    if (result.totalCredits > 0) {
      setCalcResult(result);
      setShowResultModal(true);
    }
  };

  // Reset entire simulator
  const handleResetCalculator = () => {
    setShowResultModal(false);
    setFullGrades({});
    setPartielGrades({});
    setFinalGrades({});
    setCalcResult(null);
    setPageStep('select');
    setSearchTerm('');
  };

  // Save Simulation to LocalStorage
  const handleSaveSimulation = () => {
    if (!calcResult) return;

    const newSim: SavedSimulation = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(lang === 'FR' ? 'fr-FR' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      majorKey: selectedMajor,
      majorName: currentMajor.name,
      year: safeYear,
      semester: safeSemester,
      mode: calcResult.mode,
      gpa: calcResult.scoreOn20,
      totalCredits: calcResult.totalCredits,
      isPassing: calcResult.scoreOn20 >= 10,
      grades: { ...fullGrades },
      partielGrades: { ...partielGrades },
      finalGrades: { ...finalGrades },
    };

    const updated = [newSim, ...savedSimulations];
    setSavedSimulations(updated);
    try {
      localStorage.setItem('Lu_saved_simulations', JSON.stringify(updated));
      showToast(t.savedSuccessToast);
    } catch (e) {
      console.error(e);
    }
  };

  // Major Options for CustomSelect
  const majorOptions = useMemo(() => {
    return Object.keys(curriculum).map((key) => ({
      value: key,
      label: curriculum[key].name,
    }));
  }, []);

  // Year Options for CustomSelect
  const yearOptions = useMemo(() => {
    return yearsList.map((y) => ({
      value: y,
      label: y,
    }));
  }, [yearsList]);

  // Semester Options for CustomSelect
  const semesterOptions = useMemo(() => {
    return semestersList.map((s) => ({
      value: s,
      label: s,
    }));
  }, [semestersList]);

  const modeSwitcherTabs: { mode: CalculationMode; label: string; sub: string }[] = [
    { mode: 'partiel', label: t.modePartielShort, sub: '30% (/30)' },
    { mode: 'final', label: t.modeFinalShort, sub: '70% (/70)' },
    { mode: 'both', label: t.modeBothShort, sub: '30% + 70%' },
    { mode: 'full', label: t.modeFullShort, sub: '/100' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
      {/* Single-Page Header without nav tabs */}
      <Header
        lang={lang}
        setLang={handleLangChange}
      />

      <main className="container" style={{ flexGrow: 1, paddingBottom: pageStep === 'input' ? '140px' : '40px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          {/* Step 1: Selection & Configuration Card */}
          {pageStep === 'select' && (
            <div className="card card-animate" style={{ padding: '24px 22px' }}>
              <div style={{ marginBottom: '20px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'var(--accent-light)',
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(37, 99, 235, 0.15)',
                  }}
                >
                  <span
                    style={{
                      color: 'var(--accent-primary)',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      flexShrink: 0,
                    }}
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {t.tipTitle}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>
                    {t.tipText}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Major Select */}
                <CustomSelect
                  label={t.selectMajor}
                  options={majorOptions}
                  value={selectedMajor}
                  onChange={handleMajorChange}
                  searchable={true}
                  placeholder={t.selectPlaceholder}
                  searchPlaceholder={t.searchSelectPlaceholder}
                  noResultsText={t.noSelectMatches}
                />

                {/* Year Select (if applicable) */}
                {showYearSelector && (
                  <CustomSelect
                    label={t.selectYear}
                    options={yearOptions}
                    value={safeYear}
                    onChange={setSelectedYear}
                    placeholder={t.selectPlaceholder}
                    searchPlaceholder={t.searchSelectPlaceholder}
                    noResultsText={t.noSelectMatches}
                  />
                )}

                {/* Period / Semester Select */}
                <CustomSelect
                  label={t.selectPeriod}
                  options={semesterOptions}
                  value={safeSemester}
                  onChange={setSelectedSemester}
                  placeholder={t.selectPlaceholder}
                  searchPlaceholder={t.searchSelectPlaceholder}
                  noResultsText={t.noSelectMatches}
                />

                {/* Curriculum Overview Preview Strip */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    backgroundColor: 'var(--bg-toggle)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    marginTop: '2px',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    {subjects.length} {t.courses}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)' }}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {totalCredits} {t.credits}
                  </span>
                </div>

                {/* Start Button */}
                <button
                  className="btn-premium"
                  style={{
                    marginTop: '8px',
                    height: '48px',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    fontSize: '0.96rem',
                    fontWeight: 800,
                  }}
                  onClick={() => setShowModeModal(true)}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>{t.startCalculation}</span>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Subject Rows & Interactive Calculation */}
          {pageStep === 'input' && (
            <div className="card-animate">
              {/* Active Selection Summary Card with Progress & Live GPA */}
              <div
                className="card"
                style={{
                  padding: '18px 20px',
                  marginBottom: '18px',
                  backgroundColor: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                    <div className="badge-group" style={{ marginBottom: '6px' }}>
                      <span className="badge subject">{safeYear}</span>
                      <span className="badge sem">{safeSemester}</span>
                      <span className="badge code">{totalCredits} {t.credits}</span>
                      {liveStats.enteredCredits > 0 && (
                        <span className="live-gpa-badge" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {t.projectedGpa}: {liveStats.liveGpaOn20.toFixed(2)} / 20
                        </span>
                      )}
                      {calcMode === 'partiel' && liveStats.liveAvgPartielOn30 !== null && (
                        <span className="badge sem" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {t.partielInputLabel}: {formatScore(liveStats.liveAvgPartielOn30)} / 30
                        </span>
                      )}
                      {calcMode === 'final' && liveStats.liveAvgFinalOn70 !== null && (
                        <span className="badge sem" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {t.finalInputLabel}: {formatScore(liveStats.liveAvgFinalOn70)} / 70
                        </span>
                      )}
                    </div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
                      {currentMajor.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPageStep('select')}
                    className="btn-preview"
                    style={{ height: '38px', fontSize: '0.85rem', padding: '0 14px', flexShrink: 0 }}
                  >
                    <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    {t.back}
                  </button>
                </div>

                {/* Quick Mode Switcher */}
                <div className="segmented-control mode-segmented-control" role="tablist" aria-label={t.calculationModeLabel}>
                  {modeSwitcherTabs.map((tab) => (
                    <button
                      key={tab.mode}
                      type="button"
                      role="tab"
                      aria-selected={calcMode === tab.mode}
                      onClick={() => setCalcMode(tab.mode)}
                      className={calcMode === tab.mode ? 'active' : ''}
                    >
                      <span>{tab.label}</span>
                      <span className="mode-segmented-sub">{tab.sub}</span>
                    </button>
                  ))}
                </div>

                {/* Progress Bar & Counter */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                    <span>{liveStats.enteredFieldsCount} / {liveStats.totalFieldsCount} {t.gradesEntered}</span>
                    <span>{liveStats.progressPercentage}%</span>
                  </div>
                  <div className="calc-progress-container">
                    <div className="calc-progress-fill" style={{ width: `${liveStats.progressPercentage}%` }} />
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="search-wrapper" style={{ marginBottom: '18px' }}>
                <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  className="search-input"
                  placeholder={t.searchSubject}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    style={{
                      position: 'absolute',
                      right: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-tertiary)',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                    }}
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Subject Cards List with generous spacing */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {filteredSubjects.map((sub) => (
                  <SubjectCard
                    key={sub.code}
                    subject={sub}
                    mode={calcMode}
                    fullGrade={fullGrades[sub.code]}
                    partielGrade={partielGrades[sub.code]}
                    finalGrade={finalGrades[sub.code]}
                    onFullChange={handleFullChange}
                    onPartielChange={handlePartielChange}
                    onFinalChange={handleFinalChange}
                    lang={lang}
                  />
                ))}

                {filteredSubjects.length === 0 && (
                  <div
                    className="card"
                    style={{
                      textAlign: 'center',
                      padding: '40px 20px',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <svg
                      width="36"
                      height="36"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem', margin: 0 }}>{t.noSubjectsFound}</p>
                    <button
                      onClick={() => setSearchTerm('')}
                      className="btn-secondary btn-preview"
                      style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                    >
                      {t.clearSearch}
                    </button>
                  </div>
                )}
              </div>

              {/* Generous bottom spacer so the last subject card is 100% visible and accessible */}
              <div style={{ height: '100px', width: '100%', pointerEvents: 'none' }} aria-hidden="true" />

              {/* Floating Bottom Calculation Bar */}
              <div
                style={{
                  position: 'fixed',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  zIndex: 40,
                  background: 'var(--bg-surface-glass)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderTop: '1px solid var(--border-color)',
                  padding: '14px 20px',
                  paddingBottom: 'max(14px, env(safe-area-inset-bottom))',
                  boxShadow: '0 -6px 25px rgba(0, 0, 0, 0.08)',
                }}
              >
                <div
                  style={{
                    maxWidth: '640px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <button
                    onClick={() => setPageStep('select')}
                    className="btn-secondary btn-premium"
                    style={{ flex: 1, padding: '12px', height: '48px' }}
                  >
                    {t.back}
                  </button>

                  <button
                    onClick={calculateResult}
                    className="btn-premium"
                    style={{ flex: 2, padding: '12px', height: '48px', fontSize: '1rem' }}
                  >
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {t.showResults}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mode Selection Modal after Start Calculation */}
      <ModeSelectModal
        isOpen={showModeModal}
        onClose={() => setShowModeModal(false)}
        onSelectMode={handleSelectMode}
        selectedMode={calcMode}
        majorName={currentMajor.name}
        periodLabel={`${safeYear} • ${safeSemester}`}
        lang={lang}
      />

      {/* Result Simulation Modal */}
      <ResultModal
        isOpen={showResultModal}
        onClose={() => setShowResultModal(false)}
        result={calcResult}
        periodLabel={`${safeYear} • ${safeSemester}`}
        majorName={currentMajor.name}
        lang={lang}
        onStartOver={handleResetCalculator}
        onSaveSimulation={handleSaveSimulation}
        showToast={showToast}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Floating Scroll to Top */}
      <ScrollToTop />

      {/* Footer matching studyflowlib */}
      <Footer lang={lang} />
    </div>
  );
}