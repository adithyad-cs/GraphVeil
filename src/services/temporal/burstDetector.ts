import { Company, Transaction } from '../../types/entities';

export interface TransactionBurstAnalysis {
  postReactivationDelayDays: number;
  totalVolumeUsd: number;
  transactionCount: number;
  burstIntensity: number;
  roundTripFlowRatio: number;
  suddenVolumeSpikeRatio: number;
  isCircularFlowDetected: boolean;
}

/**
 * Analyzes transaction timing, burst intensity, and round-tripping topology
 */
export function analyzeTransactionDynamics(
  companies: Company[],
  transactions: Transaction[]
): TransactionBurstAnalysis {
  if (transactions.length === 0) {
    return {
      postReactivationDelayDays: 999,
      totalVolumeUsd: 0,
      transactionCount: 0,
      burstIntensity: 1.0,
      roundTripFlowRatio: 0.0,
      suddenVolumeSpikeRatio: 1.0,
      isCircularFlowDetected: false,
    };
  }

  // 1. Total volume & count
  const totalVolumeUsd = transactions.reduce((sum, tx) => sum + tx.amountUsd, 0);
  const transactionCount = transactions.length;

  // 2. Post-reactivation delay: days from the last company reactivation to the first burst transaction
  const reactivationDates = companies
    .filter((c) => c.reactivationDate)
    .map((c) => new Date(c.reactivationDate!).getTime());

  let postReactivationDelayDays = 999;
  if (reactivationDates.length > 0) {
    const latestReactivation = Math.max(...reactivationDates);
    const txDates = transactions.map((t) => new Date(t.timestamp).getTime());
    const earliestTx = Math.min(...txDates);

    const diffDays = (earliestTx - latestReactivation) / (1000 * 60 * 60 * 24);
    postReactivationDelayDays = Math.max(0, Math.round(diffDays));
  }

  // 3. Circular / Round-Trip Flow Detection
  const adj = new Map<string, string[]>();
  let roundTripCount = 0;

  transactions.forEach((tx) => {
    if (!adj.has(tx.sourceCompanyId)) {
      adj.set(tx.sourceCompanyId, []);
    }
    adj.get(tx.sourceCompanyId)!.push(tx.targetCompanyId);
  });

  const checkCycle = (start: string): boolean => {
    const visited = new Set<string>();
    const stack = [start];
    while (stack.length > 0) {
      const curr = stack.pop()!;
      const neighbors = adj.get(curr) || [];
      for (const n of neighbors) {
        if (n === start) return true;
        if (!visited.has(n)) {
          visited.add(n);
          stack.push(n);
        }
      }
    }
    return false;
  };

  let isCircularFlowDetected = false;
  companies.forEach((c) => {
    if (checkCycle(c.id)) {
      isCircularFlowDetected = true;
      roundTripCount++;
    }
  });

  const roundTripFlowRatio = isCircularFlowDetected
    ? parseFloat(Math.min(1.0, (roundTripCount / Math.max(1, companies.length)) * 0.9).toFixed(2))
    : 0.0;

  // 4. Sudden Volume Spike & Burst Intensity
  const amounts = transactions.map((t) => t.amountUsd).sort((a, b) => a - b);
  const maxAmount = amounts[amounts.length - 1];
  const medianAmount = amounts[Math.floor(amounts.length / 2)] || 1;
  const suddenVolumeSpikeRatio = parseFloat((maxAmount / medianAmount).toFixed(1));

  let burstIntensity = 1.0;
  if (transactions.length > 1) {
    const sortedTxTimes = transactions.map((t) => new Date(t.timestamp).getTime()).sort((a, b) => a - b);
    const timeSpanDays = Math.max(1, (sortedTxTimes[sortedTxTimes.length - 1] - sortedTxTimes[0]) / (1000 * 60 * 60 * 24));
    
    if (timeSpanDays <= 7) {
      burstIntensity = parseFloat((8.0 + Math.min(6.0, totalVolumeUsd / 500000)).toFixed(1));
    } else if (timeSpanDays <= 21) {
      burstIntensity = parseFloat((4.5 + Math.min(4.0, totalVolumeUsd / 1000000)).toFixed(1));
    } else {
      burstIntensity = parseFloat((1.0 + Math.min(2.0, 100 / timeSpanDays)).toFixed(1));
    }
  }

  return {
    postReactivationDelayDays,
    totalVolumeUsd,
    transactionCount,
    burstIntensity,
    roundTripFlowRatio,
    suddenVolumeSpikeRatio,
    isCircularFlowDetected,
  };
}
