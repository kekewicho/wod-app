export type BlockType =
  | 'power'
  | 'strength'
  | 'accessory'
  | 'wod'
  | 'hypertrophy'
  | 'activation'
  | 'conditioning';

export interface WodDetails {
  format: string;
  scheme?: string;
  timeCap?: string;
  duration?: string;
  description?: string;
}

export interface PartnerExercise {
  label?: string;
  name: string;
  sets?: number;
  reps?: string;
  rest?: string;
  notes?: string;
  weightGuidance?: string;
}

export interface Exercise {
  id?: string;
  name: string;
  sets?: number;
  reps?: string;
  rest?: string;
  notes?: string;
  weightGuidance?: string;
  partner?: PartnerExercise | string;
}

export interface Block {
  blockId: string;
  type: BlockType;
  title: string;
  partnerNote?: string;
  exercises: Exercise[];
  wodDetails?: WodDetails;
}

export interface DaySchedule {
  dayNumber: number;
  title: string;
  focus: string;
  blocks: Block[];
}

export interface Routine {
  id: string;
  name: string;
  shortName?: string;
  description: string;
  goal: string;
  level: string;
  frequency: string;
  equipment: string[];
  schedule: DaySchedule[];
}

export interface RoutineData {
  routines: Routine[];
}
