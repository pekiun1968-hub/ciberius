export type Day = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';

export type Role = 'employee' | 'manager';

export interface Employee {
  id: string;
  name: string;
  role: Role;
  performance: Record<Day, number>;
}

export interface AdjustedDailyPerformance {
  original: number;
  adjusted: number;
}

export type AdjustedPerformance = Record<Day, AdjustedDailyPerformance>;