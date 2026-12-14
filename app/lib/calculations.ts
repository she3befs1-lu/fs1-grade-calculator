import { Subject } from '../data';

export type CalculationMode = 'partiel' | 'final' | 'both' | 'full';

export interface GradeMaps {
  fullGrades: Record<string, number>;
  partielGrades: Record<string, number>;
  finalGrades: Record<string, number>;
}

export interface LiveStats {
  enteredFieldsCount: number;
  totalFieldsCount: number;
  progressPercentage: number;
  completedSubjectsCount: number;
  enteredCredits: number;
  liveGpaOn20: number;
  liveAvgPartielOn30: number | null;
  liveAvgFinalOn70: number | null;
}

export interface CalculationResult {
  mode: CalculationMode;
  scoreOn20: number;
  scoreOn100: number;
  totalCredits: number;
  totalWeightedOn100: number;
  avgPartielOn30: number | null;
  avgFinalOn70: number | null;
  neededFinalOn70: number | null;
}

export function isValidGrade(value: number | undefined | null): value is number {
  return value !== undefined && value !== null && Number.isFinite(value);
}

/**
 * Parses a numeric input string and clamps it within [0, max].
 * Returns undefined for empty or non-numeric strings.
 */
export function parseClampedGrade(value: string, max: number): number | undefined {
  if (value.trim() === '') return undefined;
  const parsed = parseFloat(value);
  if (!Number.isFinite(parsed)) return undefined;
  return Math.min(max, Math.max(0, parsed));
}

/**
 * Formats a numeric score cleanly without unnecessary trailing zeros.
 */
export function formatScore(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return Number(value.toFixed(maxDecimals)).toString();
}

function getWeightedAverage(
  subjects: Subject[],
  getValue: (code: string) => number | undefined
): number | null {
  let weighted = 0;
  let credits = 0;

  for (const subject of subjects) {
    const val = getValue(subject.code);
    if (isValidGrade(val)) {
      weighted += val * subject.credits;
      credits += subject.credits;
    }
  }

  return credits > 0 ? weighted / credits : null;
}

/**
 * Computes real-time progress and live projected GPA for the active calculation mode.
 */
export function computeLiveStats(
  subjects: Subject[],
  mode: CalculationMode,
  maps: GradeMaps
): LiveStats {
  const totalFieldsCount = mode === 'both' ? subjects.length * 2 : subjects.length;
  let enteredFieldsCount = 0;
  let completedSubjectsCount = 0;
  let enteredCredits = 0;
  let weightedOn100 = 0;

  for (const subject of subjects) {
    const p = maps.partielGrades[subject.code];
    const f = maps.finalGrades[subject.code];
    const full = maps.fullGrades[subject.code];
    const hasP = isValidGrade(p);
    const hasF = isValidGrade(f);
    const hasFull = isValidGrade(full);

    if (mode === 'both') {
      if (hasP) enteredFieldsCount += 1;
      if (hasF) enteredFieldsCount += 1;
      if (hasP && hasF) {
        completedSubjectsCount += 1;
        enteredCredits += subject.credits;
        weightedOn100 += (p + f) * subject.credits;
      }
    } else if (mode === 'partiel' && hasP) {
      enteredFieldsCount += 1;
      completedSubjectsCount += 1;
      enteredCredits += subject.credits;
      weightedOn100 += ((p / 30) * 100) * subject.credits;
    } else if (mode === 'final' && hasF) {
      enteredFieldsCount += 1;
      completedSubjectsCount += 1;
      enteredCredits += subject.credits;
      weightedOn100 += ((f / 70) * 100) * subject.credits;
    } else if (mode === 'full' && hasFull) {
      enteredFieldsCount += 1;
      completedSubjectsCount += 1;
      enteredCredits += subject.credits;
      weightedOn100 += full * subject.credits;
    }
  }

  const progressPercentage =
    totalFieldsCount > 0 ? Math.round((enteredFieldsCount / totalFieldsCount) * 100) : 0;
  const liveGpaOn20 = enteredCredits > 0 ? (weightedOn100 / enteredCredits) / 5 : 0;

  const liveAvgPartielOn30 =
    mode === 'partiel' || mode === 'both'
      ? getWeightedAverage(subjects, (code) => maps.partielGrades[code])
      : null;

  const liveAvgFinalOn70 =
    mode === 'final' || mode === 'both'
      ? getWeightedAverage(subjects, (code) => maps.finalGrades[code])
      : null;

  return {
    enteredFieldsCount,
    totalFieldsCount,
    progressPercentage,
    completedSubjectsCount,
    enteredCredits,
    liveGpaOn20,
    liveAvgPartielOn30,
    liveAvgFinalOn70,
  };
}

/**
 * Computes final official simulation results for all subjects (missing grades count as 0).
 */
export function computeFinalResult(
  subjects: Subject[],
  mode: CalculationMode,
  maps: GradeMaps
): CalculationResult {
  const totalCredits = subjects.reduce((sum, s) => sum + (s.credits || 0), 0);

  if (totalCredits <= 0) {
    return {
      mode,
      scoreOn20: 0,
      scoreOn100: 0,
      totalCredits: 0,
      totalWeightedOn100: 0,
      avgPartielOn30: null,
      avgFinalOn70: null,
      neededFinalOn70: null,
    };
  }

  let weightedPartiel = 0;
  let weightedFinal = 0;
  let weightedFull = 0;

  for (const subject of subjects) {
    const p = maps.partielGrades[subject.code];
    const f = maps.finalGrades[subject.code];
    const full = maps.fullGrades[subject.code];

    weightedPartiel += (isValidGrade(p) ? p : 0) * subject.credits;
    weightedFinal += (isValidGrade(f) ? f : 0) * subject.credits;
    weightedFull += (isValidGrade(full) ? full : 0) * subject.credits;
  }

  if (mode === 'partiel') {
    const avgPartielOn30 = weightedPartiel / totalCredits;
    const scoreOn100 = (avgPartielOn30 / 30) * 100;
    return {
      mode,
      scoreOn20: scoreOn100 / 5,
      scoreOn100,
      totalCredits,
      totalWeightedOn100: (weightedPartiel / 30) * 100,
      avgPartielOn30,
      avgFinalOn70: null,
      neededFinalOn70: Math.max(0, 50 - avgPartielOn30),
    };
  }

  if (mode === 'final') {
    const avgFinalOn70 = weightedFinal / totalCredits;
    const scoreOn100 = (avgFinalOn70 / 70) * 100;
    return {
      mode,
      scoreOn20: scoreOn100 / 5,
      scoreOn100,
      totalCredits,
      totalWeightedOn100: (weightedFinal / 70) * 100,
      avgPartielOn30: null,
      avgFinalOn70,
      neededFinalOn70: null,
    };
  }

  if (mode === 'both') {
    const avgPartielOn30 = weightedPartiel / totalCredits;
    const avgFinalOn70 = weightedFinal / totalCredits;
    const totalWeightedOn100 = weightedPartiel + weightedFinal;
    const scoreOn100 = totalWeightedOn100 / totalCredits;
    return {
      mode,
      scoreOn20: scoreOn100 / 5,
      scoreOn100,
      totalCredits,
      totalWeightedOn100,
      avgPartielOn30,
      avgFinalOn70,
      neededFinalOn70: null,
    };
  }

  const scoreOn100 = weightedFull / totalCredits;
  return {
    mode: 'full',
    scoreOn20: scoreOn100 / 5,
    scoreOn100,
    totalCredits,
    totalWeightedOn100: weightedFull,
    avgPartielOn30: null,
    avgFinalOn70: null,
    neededFinalOn70: null,
  };
}
