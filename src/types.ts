export type DimensionType =
  | 'Realistic'
  | 'Investigative'
  | 'Artistic'
  | 'Social'
  | 'Enterprising'
  | 'Conventional'
  | 'Spasial'
  | 'Linguistik'
  | 'Logis'
  | 'Kinestetik'
  | 'Musik'
  | 'Interpersonal'
  | 'Intrapersonal'
  | 'Naturalistik';

export interface Question {
  id: number; // 1 to 120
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
  testType: 'minat' | 'bakat';
}

export interface TestCompletion {
  id: string;
  name: string;
  className: string;
  schoolName: string;
  testType: 'minat' | 'bakat';
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  scores: Record<string, number>;
  recommendedMajor: {
    major: string; // dominant dimension name
    scores: Record<string, number>; // scores formatted as percentage
    explanation: string;
  };
  aiAnalysis?: string;
  timestamp: string;
}

