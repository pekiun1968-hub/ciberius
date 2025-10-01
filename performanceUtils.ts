import { Day, AdjustedPerformance } from './types';
import { DAILY_GOAL, DAYS_OF_WEEK } from './constants';

export const calculateAdjustedPerformance = (performance: Record<Day, number>): AdjustedPerformance => {
  const adjustedPerformance: Partial<AdjustedPerformance> = {};
  let availableSurplus = 0;

  // 1. Initialize adjusted performance and calculate total surplus
  for (const { key } of DAYS_OF_WEEK) {
    const accounts = performance[key] || 0;
    adjustedPerformance[key] = { original: accounts, adjusted: accounts };
    if (accounts > DAILY_GOAL) {
      availableSurplus += accounts - DAILY_GOAL;
    }
  }

  // 2. Identify days with deficits and sort them by the amount needed (smallest first)
  const deficits = DAYS_OF_WEEK
    .map(({ key }) => ({
      key,
      needed: DAILY_GOAL - (performance[key] || 0),
    }))
    .filter(d => d.needed > 0)
    .sort((a, b) => a.needed - b.needed);

  // 3. Distribute the surplus to the days with deficits
  for (const deficit of deficits) {
    if (availableSurplus <= 0) break;
    
    const amountToApply = Math.min(deficit.needed, availableSurplus);
    if(adjustedPerformance[deficit.key]) {
        adjustedPerformance[deficit.key]!.adjusted += amountToApply;
    }
    availableSurplus -= amountToApply;
  }

  return adjustedPerformance as AdjustedPerformance;
};
