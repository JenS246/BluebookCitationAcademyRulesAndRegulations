export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  BUILD_CITATION = 'BUILD_CITATION',
  REDLINING = 'REDLINING'
}

export interface RedlineSegment {
  id: string;
  text: string;
  isInteractive: boolean;
  correctVariant?: string;
  wrongVariant?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  // For Multiple Choice
  options?: string[];
  correctOptionIndex?: number;
  // For Build Citation
  citationSegments?: string[]; // The correct segments in order
  distractorSegments?: string[]; // Extra wrong segments
  // For Redlining
  redlineText?: RedlineSegment[]; 
  
  explanation: string;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  xpReward: number;
  questions: Question[];
}

export interface UserProgress {
  xp: number;
  completedLevels: number[]; // Array of level IDs
  currentRank: string;
}

export const RANKS = [
  { name: '1L Candidate', minXp: 0 },
  { name: 'Summer Associate', minXp: 300 },
  { name: 'Junior Associate', minXp: 800 },
  { name: 'Senior Associate', minXp: 1500 },
  { name: 'Junior Partner', minXp: 2500 },
  { name: 'Senior Partner', minXp: 4000 },
  { name: 'Name Partner', minXp: 6000 },
];