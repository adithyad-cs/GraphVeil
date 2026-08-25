import { Company } from '../../types/entities';

export interface ClusterLifecycleAnalysis {
  meanDormancyDays: number;
  dormancyRatio: number;
  reactivationWindowSpanDays: number;
  lifecycleSynchronicityScore: number;
  earliestIncorporation: string;
  latestIncorporation: string;
  incorporationSpreadDays: number;
}

/**
 * Calculates lifecycle and temporal synchronicity metrics for a set of companies
 */
export function analyzeClusterLifecycle(companies: Company[]): ClusterLifecycleAnalysis {
  if (companies.length === 0) {
    return {
      meanDormancyDays: 0,
      dormancyRatio: 0,
      reactivationWindowSpanDays: 0,
      lifecycleSynchronicityScore: 0,
      earliestIncorporation: '',
      latestIncorporation: '',
      incorporationSpreadDays: 0,
    };
  }

  // 1. Dormancy analysis
  let totalDormancyDays = 0;
  let dormantCompanyCount = 0;

  companies.forEach((comp) => {
    if (comp.dormancyPeriods && comp.dormancyPeriods.length > 0) {
      dormantCompanyCount++;
      comp.dormancyPeriods.forEach((period) => {
        const start = new Date(period.startDate).getTime();
        const end = new Date(period.endDate).getTime();
        const days = Math.max(0, (end - start) / (1000 * 60 * 60 * 24));
        totalDormancyDays += days;
      });
    }
  });

  const meanDormancyDays = dormantCompanyCount > 0
    ? Math.round(totalDormancyDays / dormantCompanyCount)
    : 0;

  const dormancyRatio = parseFloat((dormantCompanyCount / companies.length).toFixed(2));

  // 2. Reactivation Synchronicity Analysis
  const reactivationTimestamps: number[] = [];
  companies.forEach((c) => {
    if (c.reactivationDate) {
      reactivationTimestamps.push(new Date(c.reactivationDate).getTime());
    }
  });

  let reactivationWindowSpanDays = 0;
  let lifecycleSynchronicityScore = 0;

  if (reactivationTimestamps.length > 1) {
    const minReactivation = Math.min(...reactivationTimestamps);
    const maxReactivation = Math.max(...reactivationTimestamps);
    reactivationWindowSpanDays = Math.round((maxReactivation - minReactivation) / (1000 * 60 * 60 * 24));

    // High score (close to 1.0) when entities reactivate within a narrow window (< 30 days)
    // Low score if spread over years
    if (reactivationWindowSpanDays <= 7) {
      lifecycleSynchronicityScore = 0.98;
    } else if (reactivationWindowSpanDays <= 21) {
      lifecycleSynchronicityScore = 0.92;
    } else if (reactivationWindowSpanDays <= 45) {
      lifecycleSynchronicityScore = 0.80;
    } else if (reactivationWindowSpanDays <= 90) {
      lifecycleSynchronicityScore = 0.55;
    } else {
      lifecycleSynchronicityScore = Math.max(0.1, 1 - (reactivationWindowSpanDays / 365));
    }
  } else if (reactivationTimestamps.length === 1 && dormantCompanyCount > 0) {
    lifecycleSynchronicityScore = 0.45;
  }

  // 3. Incorporation spread
  const incDates = companies.map((c) => new Date(c.incorporationDate).getTime()).sort((a, b) => a - b);
  const earliestInc = new Date(incDates[0]).toISOString().split('T')[0];
  const latestInc = new Date(incDates[incDates.length - 1]).toISOString().split('T')[0];
  const incorporationSpreadDays = Math.round((incDates[incDates.length - 1] - incDates[0]) / (1000 * 60 * 60 * 24));

  return {
    meanDormancyDays,
    dormancyRatio,
    reactivationWindowSpanDays,
    lifecycleSynchronicityScore: parseFloat(lifecycleSynchronicityScore.toFixed(2)),
    earliestIncorporation: earliestInc,
    latestIncorporation: latestInc,
    incorporationSpreadDays,
  };
}
