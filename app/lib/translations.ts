export type Language = 'EN' | 'FR';

export interface Translations {
  title: string;
  subtitle: string;
  tagline: string;
  tipTitle: string;
  tipText: string;
  calculator: string;
  simulator: string;
  selectMajor: string;
  selectYear: string;
  selectPeriod: string;
  startCalculation: string;
  searchSubject: string;
  searchPlaceholder: string;
  credits: string;
  code: string;
  gradeOutOf100: string;
  showResults: string;
  back: string;
  adjustGrades: string;
  startOver: string;
  fillPassing: string;
  clearAll: string;
  resultsTitle: string;
  annualResultTitle: string;
  semesterResultTitle: string;
  summarySubtitle: string;
  outOf20: string;
  outOf100: string;
  passingResult: string;
  failingResult: string;
  passBadge: string;
  failBadge: string;
  congratsMessage: string;
  failMessage: string;
  totalCredits: string;
  weightedScore: string;
  averageGrade: string;
  honorsMention: string;
  mentionTresBien: string;
  mentionBien: string;
  mentionAssezBien: string;
  mentionPassable: string;
  mentionAjourne: string;
  copySummary: string;
  copiedToast: string;
  resetToast: string;
  filledToast: string;
  noSubjectsFound: string;
  quickActions: string;
  allSubjects: string;
  savedSimulations: string;
  saveSimulation: string;
  savedSuccessToast: string;
  footerArabic: string;
  footerHashtag: string;
  footerCredits: string;
  footerDisclaimer: string;
  gradesEntered: string;
  projectedGpa: string;
  clearSearch: string;
  curriculumSummary: string;
  courses: string;
  selectPlaceholder: string;
  searchSelectPlaceholder: string;
  noSelectMatches: string;
  // Calculation Modes (Partiel 30% / Final 70% / Both / Full)
  chooseModeTitle: string;
  chooseModeSubtitle: string;
  modePartielLabel: string;
  modePartielShort: string;
  modePartielBadge: string;
  modePartielDesc: string;
  modeFinalLabel: string;
  modeFinalShort: string;
  modeFinalBadge: string;
  modeFinalDesc: string;
  modeBothLabel: string;
  modeBothShort: string;
  modeBothBadge: string;
  modeBothDesc: string;
  modeFullLabel: string;
  modeFullShort: string;
  modeFullBadge: string;
  modeFullDesc: string;
  calculationModeLabel: string;
  partielInputLabel: string;
  finalInputLabel: string;
  subjectTotalLabel: string;
  needFinalToPass: string;
  partielResultTitle: string;
  finalResultTitle: string;
  partielAvgLabel: string;
  finalAvgLabel: string;
  neededFinalPassLabel: string;
  partielPassMessage: string;
  partielFailMessage: string;
  finalPassMessage: string;
  finalFailMessage: string;
  cancel: string;
}

export const translations: Record<Language, Translations> = {
  EN: {
    title: 'Grade',
    subtitle: 'Calculator',
    tagline: 'Faculty of Sciences • Lebanese University',
    tipTitle: 'Tip:',
    tipText: 'Select "Annual" for a full-year combined grade simulation.',
    calculator: 'Grade Calculator',
    simulator: 'Simulator',
    selectMajor: 'Select Major',
    selectYear: 'Academic Year',
    selectPeriod: 'Academic Period',
    startCalculation: 'Start Calculation',
    searchSubject: 'Search subjects...',
    searchPlaceholder: 'Type course name or code...',
    credits: 'Credits',
    code: 'Code',
    gradeOutOf100: 'Grade (/100)',
    showResults: 'Show Results',
    back: 'Back',
    adjustGrades: 'Adjust Grades',
    startOver: 'Start Over',
    fillPassing: 'Fill 50 (Pass)',
    clearAll: 'Clear All',
    resultsTitle: 'Grade Result',
    annualResultTitle: 'Annual GPA Result',
    semesterResultTitle: 'Semester GPA Result',
    summarySubtitle: 'Simulation Summary',
    outOf20: 'OUT OF 20',
    outOf100: 'OUT OF 100',
    passingResult: 'PASSING RESULT',
    failingResult: 'FAILING RESULT',
    passBadge: 'PASS',
    failBadge: 'FAIL',
    congratsMessage: 'Congratulations! You have successfully passed this academic period with a grade above 10/20.',
    failMessage: 'You have not reached the passing grade of 10/20 for this academic period.',
    totalCredits: 'Total Credits',
    weightedScore: 'Weighted Points',
    averageGrade: 'Average / 100',
    honorsMention: 'Academic Standing',
    mentionTresBien: 'Very High Distinction (Très Bien)',
    mentionBien: 'High Distinction (Bien)',
    mentionAssezBien: 'Distinction (Assez Bien)',
    mentionPassable: 'Pass (Passable)',
    mentionAjourne: 'Fail (Ajourné)',
    copySummary: 'Copy Summary',
    copiedToast: 'Summary copied to clipboard!',
    resetToast: 'Grades have been reset.',
    filledToast: 'All grades filled with passing score (50/100).',
    noSubjectsFound: 'No subjects found for this search.',
    quickActions: 'Quick Actions',
    allSubjects: 'All Subjects',
    savedSimulations: 'Saved',
    saveSimulation: 'Save Simulation',
    savedSuccessToast: 'Simulation saved to your device!',
    footerArabic: 'تقدمة شعبة كلية العلوم',
    footerHashtag: '#خدمتكم_شرف_لنا 💚',
    footerCredits: 'Faculty of Sciences. Created by',
    footerDisclaimer: 'Official Grade Simulator for the Faculty of Sciences - Branch 1.',
    gradesEntered: 'Grades entered',
    projectedGpa: 'Live GPA',
    clearSearch: 'Clear Search',
    curriculumSummary: 'Curriculum Overview',
    courses: 'Courses',
    selectPlaceholder: 'Select...',
    searchSelectPlaceholder: 'Search...',
    noSelectMatches: 'No matches found',
    chooseModeTitle: 'Choose Calculation Mode',
    chooseModeSubtitle: 'Each subject (/100) is split into Partiel (30%) and Final (70%). Select what you want to calculate:',
    modePartielLabel: 'Partiel Only',
    modePartielShort: 'Partiel',
    modePartielBadge: '30% • /30',
    modePartielDesc: 'Enter Partiel grades out of 30. View your Partiel GPA and the Final score needed to pass.',
    modeFinalLabel: 'Final Only',
    modeFinalShort: 'Final',
    modeFinalBadge: '70% • /70',
    modeFinalDesc: 'Enter Final exam grades out of 70 to calculate your Final average and GPA.',
    modeBothLabel: 'Partiel + Final (Both)',
    modeBothShort: 'Both',
    modeBothBadge: '30% + 70%',
    modeBothDesc: 'Enter both Partiel (/30) and Final (/70) together for a complete /100 calculation.',
    modeFullLabel: 'Full Subject Grade',
    modeFullShort: 'Full /100',
    modeFullBadge: '100% • /100',
    modeFullDesc: 'Enter each subject’s combined final grade directly out of 100.',
    calculationModeLabel: 'Mode',
    partielInputLabel: 'Partiel',
    finalInputLabel: 'Final',
    subjectTotalLabel: 'Total',
    needFinalToPass: 'Need {score}/70 Final',
    partielResultTitle: 'Partiel Result (30%)',
    finalResultTitle: 'Final Result (70%)',
    partielAvgLabel: 'Partiel Avg (/30)',
    finalAvgLabel: 'Final Avg (/70)',
    neededFinalPassLabel: 'Final Needed to Pass',
    partielPassMessage: 'Great Partiel score! Your normalized Partiel average is above 10/20.',
    partielFailMessage: 'Your Partiel average is below 10/20. Check the Final average needed below to reach 50/100.',
    finalPassMessage: 'Strong Final exam performance! Your normalized Final average is above 10/20.',
    finalFailMessage: 'Your normalized Final average is below 10/20.',
    cancel: 'Cancel',
  },
  FR: {
    title: 'Calculateur de',
    subtitle: 'Notes',
    tagline: 'Simulateur officiel de notes pour la Faculté des Sciences de l\'Université Libanaise',
    tipTitle: 'Conseil:',
    tipText: 'Sélectionnez « Annuel » pour calculer la moyenne de l\'année complète.',
    calculator: 'Calculateur',
    simulator: 'Simulateur',
    selectMajor: 'Sélectionner la Filière',
    selectYear: 'Année Universitaire',
    selectPeriod: 'Période Académique',
    startCalculation: 'Lancer le Calcul',
    searchSubject: 'Rechercher une matière...',
    searchPlaceholder: 'Nom ou code du cours...',
    credits: 'Crédits',
    code: 'Code',
    gradeOutOf100: 'Note (/100)',
    showResults: 'Afficher le Résultat',
    back: 'Retour',
    adjustGrades: 'Modifier les Notes',
    startOver: 'Recommencer',
    fillPassing: 'Remplir 50 (Moyenne)',
    clearAll: 'Effacer Tout',
    resultsTitle: 'Résultat des Notes',
    annualResultTitle: 'Résultat Annuel (Moyenne)',
    semesterResultTitle: 'Résultat Semestriel',
    summarySubtitle: 'Résumé de la Simulation',
    outOf20: 'SUR 20',
    outOf100: 'SUR 100',
    passingResult: 'RÉSULTAT ADMIS',
    failingResult: 'RÉSULTAT AJOURNÉ',
    passBadge: 'ADMIS',
    failBadge: 'AJOURNÉ',
    congratsMessage: 'Félicitations ! Vous avez validé cette période académique avec une moyenne supérieure à 10/20.',
    failMessage: 'Vous n\'avez pas atteint la moyenne requise de 10/20 pour cette période académique.',
    totalCredits: 'Total des Crédits',
    weightedScore: 'Points Pondérés',
    averageGrade: 'Moyenne / 100',
    honorsMention: 'Mention Académique',
    mentionTresBien: 'Très Bien',
    mentionBien: 'Bien',
    mentionAssezBien: 'Assez Bien',
    mentionPassable: 'Passable',
    mentionAjourne: 'Ajourné',
    copySummary: 'Copier le Résumé',
    copiedToast: 'Résumé copié dans le presse-papiers !',
    resetToast: 'Les notes ont été réinitialisées.',
    filledToast: 'Toutes les notes ont été fixées à 50/100.',
    noSubjectsFound: 'Aucune matière trouvée pour cette recherche.',
    quickActions: 'Actions Rapides',
    allSubjects: 'Toutes les Matières',
    savedSimulations: 'Sauvegardé',
    saveSimulation: 'Enregistrer la Simulation',
    savedSuccessToast: 'Simulation enregistrée sur cet appareil !',
    footerArabic: 'تقدمة شعبة كلية العلوم',
    footerHashtag: '#خدمتكم_شرف_لنا 💚',
    footerCredits: 'Faculté des Sciences. Conçu par',
    footerDisclaimer: 'Simulateur officiel de notes pour la Faculté des Sciences - Section 1 (Hadath).',
    gradesEntered: 'Notes saisies',
    projectedGpa: 'Moyenne actuelle',
    clearSearch: 'Effacer la recherche',
    curriculumSummary: 'Aperçu du programme',
    courses: 'Cours',
    selectPlaceholder: 'Sélectionner...',
    searchSelectPlaceholder: 'Rechercher...',
    noSelectMatches: 'Aucun résultat trouvé',
    chooseModeTitle: 'Choisir le Mode de Calcul',
    chooseModeSubtitle: 'Chaque matière (/100) est divisée en Partiel (30%) et Final (70%). Choisissez quoi calculer :',
    modePartielLabel: 'Partiel Uniquement',
    modePartielShort: 'Partiel',
    modePartielBadge: '30% • /30',
    modePartielDesc: 'Saisissez vos notes de Partiel sur 30. Voyez votre moyenne et la note requise au Final.',
    modeFinalLabel: 'Final Uniquement',
    modeFinalShort: 'Final',
    modeFinalBadge: '70% • /70',
    modeFinalDesc: 'Saisissez vos notes d’Examen Final sur 70 pour calculer votre moyenne du Final.',
    modeBothLabel: 'Partiel + Final (Les Deux)',
    modeBothShort: 'Les deux',
    modeBothBadge: '30% + 70%',
    modeBothDesc: 'Saisissez le Partiel (/30) et le Final (/70) ensemble pour le calcul complet sur 100.',
    modeFullLabel: 'Note Complète (/100)',
    modeFullShort: 'Total /100',
    modeFullBadge: '100% • /100',
    modeFullDesc: 'Saisissez directement la note finale globale de chaque matière sur 100.',
    calculationModeLabel: 'Mode',
    partielInputLabel: 'Partiel',
    finalInputLabel: 'Final',
    subjectTotalLabel: 'Total',
    needFinalToPass: '{score}/70 requis au Final',
    partielResultTitle: 'Résultat Partiel (30%)',
    finalResultTitle: 'Résultat Final (70%)',
    partielAvgLabel: 'Moy. Partiel (/30)',
    finalAvgLabel: 'Moy. Final (/70)',
    neededFinalPassLabel: 'Final Requis pour Admis',
    partielPassMessage: 'Bon résultat au Partiel ! Votre moyenne normalisée dépasse 10/20.',
    partielFailMessage: 'Votre moyenne au Partiel est sous 10/20. Consultez la note requise au Final ci-dessous.',
    finalPassMessage: 'Excellente performance au Final ! Votre moyenne normalisée dépasse 10/20.',
    finalFailMessage: 'Votre moyenne normalisée au Final est inférieure à 10/20.',
    cancel: 'Annuler',
  },
};
