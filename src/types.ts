export type DimensionType =
  | 'Realistic'
  | 'Investigative'
  | 'Artistic'
  | 'Social'
  | 'Enterprising'
  | 'Conventional';

export interface Question {
  id: number; // 1 to 90
  dimension: DimensionType;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  points: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
}

export interface Student {
  name: string;
  className: string;
  schoolName: string;
}

export interface TestCompletion {
  id: string;
  name: string;
  className: string;
  schoolName: string;
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  scores: Record<DimensionType, number>;
  recommendedMajor: {
    major: string; // Will store the dominant RIASEC dimension name (e.g. "Realistic")
    scores: Record<string, number>; // Will store RIASEC scores in % format
    explanation: string;
  };
  aiAnalysis?: string;
  timestamp: string;
}
