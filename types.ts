
export enum FitnessGoal {
  BULK = 'BULK',
  CUT = 'CUT',
  MAINTAIN = 'MAINTAIN'
}

export enum BodyType {
  ECTOMORPH = 'ECTOMORPH',
  MESOMORPH = 'MESOMORPH',
  ENDOMORPH = 'ENDOMORPH'
}

export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  height: number;
  goal: FitnessGoal;
  bodyType: BodyType;
  dailyStepGoal: number;
  dailyCalorieGoal: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  imageUrl: string;
  timestamp: string;
}

export interface DailyLog {
  date: string;
  steps: number;
  caloriesConsumed: number;
  meals: Meal[];
}
