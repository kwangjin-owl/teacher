export interface Instructor {
  id: string;
  instructor_name: string;
  intro_text: string;
  teaching_history: string;
  subject_note: string;
  available_note: string;
  region: string;
}

export type GradeTarget = 'low_elem' | 'all_elem' | 'mid_adult' | 'any';
export type FocusCompetency = 'multicultural' | 'computer_digital' | 'afterschool' | 'balanced';
export type MatchMode = 'filter' | 'score';

export interface EvaluationRuleConfig {
  presetName: string;
  // Grade/Age Rule
  targetGrade: GradeTarget;
  // Focus Competency Rule
  focusCompetency: FocusCompetency;
  // Mandatory Conditions
  requireMulticultural: boolean;
  requireElementary: boolean;
  requireComputerSubject: boolean;
  // Filters & Matching
  selectedSubject: string; // '전체' or specific subject
  subjectMatchMode: MatchMode;
  selectedRegion: string; // '전체' or specific region
  regionMatchMode: MatchMode;
  selectedAvailability: string; // '전체' or specific timing
  availabilityMatchMode: MatchMode;
  // Keyword Search
  searchKeyword: string;
  // Custom Scoring Weights (total 100 max base)
  weightMulticultural: number; // 0 ~ 40
  weightElementary: number;    // 0 ~ 40
  weightSubject: number;       // 0 ~ 30
  weightRegionTime: number;    // 0 ~ 20
  // Sort
  sortBy: 'score_desc' | 'score_asc' | 'id_asc' | 'name_asc';
}

export interface RuleEvaluationDetail {
  ruleName: string;
  scoreGained: number;
  maxScore: number;
  matchedReason: string;
  isMatched: boolean;
}

export interface EvaluationResult {
  instructor: Instructor;
  totalScore: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  passedMandatory: boolean;
  failedMandatoryReasons: string[];
  evaluationDetails: RuleEvaluationDetail[];
  matchTags: string[];
}
