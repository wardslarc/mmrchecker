// mmr-calculator.ts - COMPLETE IMPROVED VERSION
import { 
  Rank, 
  PlayerStats, 
  MMRResult, 
  ClimbStrategy, 
  LoserQueueAnalysis, 
  GameResult,
  RealTimeMMRResult,
  RankInfo 
} from '@/types/mmr';

// Enhanced MMR values with better distribution and high-rank scaling
const RANK_MMR: Record<Rank, { base: number; max?: number; volatility: number }> = {
  IRON_IV: { base: 0, volatility: 50 }, IRON_III: { base: 100, volatility: 50 }, IRON_II: { base: 200, volatility: 50 }, IRON_I: { base: 300, volatility: 50 },
  BRONZE_IV: { base: 400, volatility: 50 }, BRONZE_III: { base: 500, volatility: 50 }, BRONZE_II: { base: 600, volatility: 50 }, BRONZE_I: { base: 700, volatility: 50 },
  SILVER_IV: { base: 800, volatility: 60 }, SILVER_III: { base: 900, volatility: 60 }, SILVER_II: { base: 1000, volatility: 60 }, SILVER_I: { base: 1100, volatility: 60 },
  GOLD_IV: { base: 1200, volatility: 70 }, GOLD_III: { base: 1300, volatility: 70 }, GOLD_II: { base: 1400, volatility: 70 }, GOLD_I: { base: 1500, volatility: 70 },
  PLATINUM_IV: { base: 1600, volatility: 80 }, PLATINUM_III: { base: 1700, volatility: 80 }, PLATINUM_II: { base: 1800, volatility: 80 }, PLATINUM_I: { base: 1900, volatility: 80 },
  EMERALD_IV: { base: 2000, volatility: 90 }, EMERALD_III: { base: 2100, volatility: 90 }, EMERALD_II: { base: 2200, volatility: 90 }, EMERALD_I: { base: 2300, volatility: 90 },
  DIAMOND_IV: { base: 2400, volatility: 100 }, DIAMOND_III: { base: 2500, volatility: 100 }, DIAMOND_II: { base: 2600, volatility: 100 }, DIAMOND_I: { base: 2700, volatility: 100 },
  MASTER: { base: 2800, max: 3400, volatility: 120 },
  GRANDMASTER: { base: 3000, max: 3800, volatility: 140 },
  CHALLENGER: { base: 3200, max: 4600, volatility: 160 },
};

const RANK_NAMES: Record<Rank, string> = {
  IRON_IV: 'Iron IV', IRON_III: 'Iron III', IRON_II: 'Iron II', IRON_I: 'Iron I',
  BRONZE_IV: 'Bronze IV', BRONZE_III: 'Bronze III', BRONZE_II: 'Bronze II', BRONZE_I: 'Bronze I',
  SILVER_IV: 'Silver IV', SILVER_III: 'Silver III', SILVER_II: 'Silver II', SILVER_I: 'Silver I',
  GOLD_IV: 'Gold IV', GOLD_III: 'Gold III', GOLD_II: 'Gold II', GOLD_I: 'Gold I',
  PLATINUM_IV: 'Platinum IV', PLATINUM_III: 'Platinum III', PLATINUM_II: 'Platinum II', PLATINUM_I: 'Platinum I',
  EMERALD_IV: 'Emerald IV', EMERALD_III: 'Emerald III', EMERALD_II: 'Emerald II', EMERALD_I: 'Emerald I',
  DIAMOND_IV: 'Diamond IV', DIAMOND_III: 'Diamond III', DIAMOND_II: 'Diamond II', DIAMOND_I: 'Diamond I',
  MASTER: 'Master', GRANDMASTER: 'Grandmaster', CHALLENGER: 'Challenger',
};

// Enhanced expected LP gains/losses by rank and MMR status
function getExpectedLPGain(rank: Rank, mmrStatus: 'HIGH' | 'NORMAL' | 'LOW' = 'NORMAL'): number {
  const expectations: Record<Rank, { high: number; normal: number; low: number }> = {
    IRON_IV: { high: 28, normal: 24, low: 20 },
    IRON_III: { high: 28, normal: 24, low: 20 },
    IRON_II: { high: 28, normal: 24, low: 20 },
    IRON_I: { high: 28, normal: 24, low: 20 },
    BRONZE_IV: { high: 26, normal: 22, low: 18 },
    BRONZE_III: { high: 26, normal: 22, low: 18 },
    BRONZE_II: { high: 26, normal: 22, low: 18 },
    BRONZE_I: { high: 26, normal: 22, low: 18 },
    SILVER_IV: { high: 24, normal: 20, low: 16 },
    SILVER_III: { high: 24, normal: 20, low: 16 },
    SILVER_II: { high: 24, normal: 20, low: 16 },
    SILVER_I: { high: 24, normal: 20, low: 16 },
    GOLD_IV: { high: 22, normal: 18, low: 14 },
    GOLD_III: { high: 22, normal: 18, low: 14 },
    GOLD_II: { high: 22, normal: 18, low: 14 },
    GOLD_I: { high: 22, normal: 18, low: 14 },
    PLATINUM_IV: { high: 20, normal: 16, low: 12 },
    PLATINUM_III: { high: 20, normal: 16, low: 12 },
    PLATINUM_II: { high: 20, normal: 16, low: 12 },
    PLATINUM_I: { high: 20, normal: 16, low: 12 },
    EMERALD_IV: { high: 18, normal: 15, low: 12 },
    EMERALD_III: { high: 18, normal: 15, low: 12 },
    EMERALD_II: { high: 18, normal: 15, low: 12 },
    EMERALD_I: { high: 18, normal: 15, low: 12 },
    DIAMOND_IV: { high: 16, normal: 14, low: 10 },
    DIAMOND_III: { high: 16, normal: 14, low: 10 },
    DIAMOND_II: { high: 16, normal: 14, low: 10 },
    DIAMOND_I: { high: 16, normal: 14, low: 10 },
    MASTER: { high: 14, normal: 12, low: 8 },
    GRANDMASTER: { high: 13, normal: 11, low: 7 },
    CHALLENGER: { high: 12, normal: 10, low: 6 },
  };
  
  return expectations[rank][mmrStatus.toLowerCase() as 'high' | 'normal' | 'low'];
}

function getExpectedLPLoss(rank: Rank, mmrStatus: 'HIGH' | 'NORMAL' | 'LOW' = 'NORMAL'): number {
  const expectations: Record<Rank, { high: number; normal: number; low: number }> = {
    IRON_IV: { high: 16, normal: 18, low: 22 },
    IRON_III: { high: 16, normal: 18, low: 22 },
    IRON_II: { high: 16, normal: 18, low: 22 },
    IRON_I: { high: 16, normal: 18, low: 22 },
    BRONZE_IV: { high: 16, normal: 18, low: 22 },
    BRONZE_III: { high: 16, normal: 18, low: 22 },
    BRONZE_II: { high: 16, normal: 18, low: 22 },
    BRONZE_I: { high: 16, normal: 18, low: 22 },
    SILVER_IV: { high: 16, normal: 18, low: 22 },
    SILVER_III: { high: 16, normal: 18, low: 22 },
    SILVER_II: { high: 16, normal: 18, low: 22 },
    SILVER_I: { high: 16, normal: 18, low: 22 },
    GOLD_IV: { high: 16, normal: 18, low: 22 },
    GOLD_III: { high: 16, normal: 18, low: 22 },
    GOLD_II: { high: 16, normal: 18, low: 22 },
    GOLD_I: { high: 16, normal: 18, low: 22 },
    PLATINUM_IV: { high: 16, normal: 18, low: 22 },
    PLATINUM_III: { high: 16, normal: 18, low: 22 },
    PLATINUM_II: { high: 16, normal: 18, low: 22 },
    PLATINUM_I: { high: 16, normal: 18, low: 22 },
    EMERALD_IV: { high: 16, normal: 18, low: 22 },
    EMERALD_III: { high: 16, normal: 18, low: 22 },
    EMERALD_II: { high: 16, normal: 18, low: 22 },
    EMERALD_I: { high: 16, normal: 18, low: 22 },
    DIAMOND_IV: { high: 16, normal: 18, low: 22 },
    DIAMOND_III: { high: 16, normal: 18, low: 22 },
    DIAMOND_II: { high: 16, normal: 18, low: 22 },
    DIAMOND_I: { high: 16, normal: 18, low: 22 },
    MASTER: { high: 16, normal: 18, low: 22 },
    GRANDMASTER: { high: 17, normal: 19, low: 23 },
    CHALLENGER: { high: 18, normal: 20, low: 24 },
  };
  
  return expectations[rank][mmrStatus.toLowerCase() as 'high' | 'normal' | 'low'];
}

// Helper function to find the closest rank for a given MMR
function findRankForMMR(mmr: number): { rank: Rank; name: string; difference: number } {
  const ranks = Object.entries(RANK_MMR) as [Rank, { base: number; max?: number; volatility: number }][];
  
  let closestRank: Rank = 'IRON_IV';
  let closestDifference = Math.abs(mmr - RANK_MMR.IRON_IV.base);
  
  for (const [rank, rankData] of ranks) {
    const difference = Math.abs(mmr - rankData.base);
    if (difference < closestDifference) {
      closestDifference = difference;
      closestRank = rank;
    }
  }
  
  return {
    rank: closestRank,
    name: RANK_NAMES[closestRank],
    difference: closestDifference
  };
}

// Improved Winrate Weight Calculation
function calculateWinrateWeight(totalGames: number, isHighRank: boolean): number {
  if (isHighRank) {
    return Math.min(totalGames / 120, 1); // More games needed for high rank confidence
  }
  return Math.min(totalGames / 80, 1);
}

// Phase 1: Initial MMR calculation
function calculateInitialMMR(stats: PlayerStats, baseMMR: number, isHighRank: boolean): number {
  const totalGames = stats.wins + stats.losses;
  const winrate = totalGames > 0 ? stats.wins / totalGames : 0.5;
  
  // LP contribution - different scaling for high ranks
  let lpContribution: number;
  if (isHighRank) {
    if (stats.rank === 'CHALLENGER' && stats.lp > 1000) {
      // Diminishing returns for very high LP Challenger
      const excessLP = stats.lp - 1000;
      lpContribution = 1000 * 0.8 + (excessLP * 0.5);
    } else {
      lpContribution = stats.lp * 0.8;
    }
  } else {
    lpContribution = stats.lp;
  }
  
  // Winrate adjustment - more sophisticated calculation
  const winrateWeight = calculateWinrateWeight(totalGames, isHighRank);
  let winrateAdjustment: number;
  
  if (winrate > 0.55) {
    // Bonus for high winrates (exponential scaling)
    winrateAdjustment = Math.pow((winrate - 0.55) * 2, 2) * 200 * winrateWeight;
  } else if (winrate < 0.45) {
    // Penalty for low winrates
    winrateAdjustment = -Math.pow((0.45 - winrate) * 2, 2) * 150 * winrateWeight;
  } else {
    // Linear adjustment for average winrates
    winrateAdjustment = (winrate - 0.5) * 300 * winrateWeight;
  }
  
  return baseMMR + lpContribution + winrateAdjustment;
}

// Phase 2: LP Trend Analysis
function calculateLPTrendAdjustment(stats: PlayerStats, isHighRank: boolean): number {
  if (!stats.avgLPGain || !stats.avgLPLoss) return 0;
  
  // Get expected values based on rank
  const expectedGain = getExpectedLPGain(stats.rank);
  const expectedLoss = getExpectedLPLoss(stats.rank);
  
  const gainDeviation = stats.avgLPGain - expectedGain;
  const lossDeviation = expectedLoss - stats.avgLPLoss;
  
  // More sensitive adjustment for high ranks
  const sensitivity = isHighRank ? 15 : 10;
  let adjustment = (gainDeviation * sensitivity) + (lossDeviation * (sensitivity * 0.8));
  
  // Cap adjustment based on rank volatility
  const maxAdjustment = RANK_MMR[stats.rank].volatility;
  return Math.max(-maxAdjustment, Math.min(maxAdjustment, adjustment));
}

// Phase 3: Recent Performance
function calculateRecentPerformanceAdjustment(
  stats: PlayerStats, 
  overallWinrate: number, 
  totalGames: number
): number {
  if (!stats.recentGames || stats.recentGames.length === 0) return 0;
  
  const recentWins = stats.recentGames.filter(g => g === 'W').length;
  const recentTotal = stats.recentGames.length;
  const recentWinrate = recentWins / recentTotal;
  
  // Calculate performance delta with confidence weighting
  const performanceDelta = recentWinrate - overallWinrate;
  const recentGamesWeight = Math.min(recentTotal / 25, 1); // More weight with more recent games
  
  // Scale adjustment based on significance of delta
  let adjustment = 0;
  if (Math.abs(performanceDelta) > 0.1) {
    // Significant recent change
    adjustment = performanceDelta * 200 * recentGamesWeight;
  } else {
    // Minor fluctuation
    adjustment = performanceDelta * 100 * recentGamesWeight;
  }
  
  return adjustment;
}

// Phase 4: Volatility Adjustment
function applyVolatilityAdjustment(mmr: number, rank: Rank, totalGames: number): number {
  const volatility = RANK_MMR[rank].volatility;
  const gamesWeight = Math.min(totalGames / 100, 1);
  
  // Reduce volatility as player has more games (more established MMR)
  const volatilityReduction = (1 - gamesWeight) * volatility * 0.5;
  return mmr - volatilityReduction;
}

// Phase 5: Loser Queue Penalty
function calculateLoserQueuePenalty(analysis: LoserQueueAnalysis, isHighRank: boolean): number {
  let penalty = analysis.confidence! * (isHighRank ? 1.5 : 2);
  
  // Additional penalty for severe patterns
  const lossStreaks = analysis.streakData.filter(s => s.type === 'L' && s.count >= 3);
  if (lossStreaks.length > 0) {
    const maxLossStreak = Math.max(...lossStreaks.map(s => s.count));
    penalty += (maxLossStreak * (isHighRank ? 15 : 20));
  }
  
  return Math.min(250, penalty);
}

// Improved MMR Status Determination
function determineMMRStatus(
  estimatedMMR: number, 
  currentRankMMR: number, 
  rank: Rank, 
  lp: number
): 'HIGH' | 'NORMAL' | 'LOW' {
  const isHighRank = ['MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(rank);
  
  // Dynamic thresholds based on rank
  let highThreshold, lowThreshold;
  
  if (isHighRank) {
    highThreshold = 150 + (lp * 0.1); // Scale with LP for high ranks
    lowThreshold = -150 - (lp * 0.05);
  } else {
    highThreshold = 100;
    lowThreshold = -100;
  }
  
  const mmrRelativeToRank = estimatedMMR - (currentRankMMR + 50);
  
  if (mmrRelativeToRank > highThreshold) return 'HIGH';
  if (mmrRelativeToRank < lowThreshold) return 'LOW';
  return 'NORMAL';
}

// Improved Confidence Calculation
function calculateConfidence(stats: PlayerStats, isHighRank: boolean): number {
  const totalGames = stats.wins + stats.losses;
  
  let confidence = isHighRank ? 60 : 70; // Base confidence
  
  // LP data quality
  if (stats.avgLPGain && stats.avgLPLoss) {
    const lpDataSample = Math.min((stats.avgLPGain + stats.avgLPLoss) * 5, 100);
    confidence += (lpDataSample * 0.15);
  }
  
  // Recent games data
  if (stats.recentGames && stats.recentGames.length > 0) {
    const recentGamesWeight = Math.min(stats.recentGames.length / 20, 1) * 10;
    confidence += recentGamesWeight;
  }
  
  // Total games played - more important for high ranks
  if (isHighRank) {
    if (totalGames >= 200) confidence += 20;
    else if (totalGames >= 100) confidence += 15;
    else if (totalGames >= 50) confidence += 10;
    else if (totalGames >= 25) confidence += 5;
  } else {
    if (totalGames >= 100) confidence += 15;
    else if (totalGames >= 50) confidence += 10;
    else if (totalGames >= 25) confidence += 5;
  }
  
  // Consistency bonus
  const winrate = totalGames > 0 ? stats.wins / totalGames : 0.5;
  if (winrate >= 0.45 && winrate <= 0.55 && totalGames >= 30) {
    confidence += 5; // Consistent player bonus
  }
  
  return Math.min(95, Math.max(30, confidence));
}

// Enhanced MMR calculation with better accuracy
export function calculateMMR(stats: PlayerStats): MMRResult {
  const isHighRank = ['MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(stats.rank);
  const baseMMR = RANK_MMR[stats.rank].base;
  const totalGames = stats.wins + stats.losses;
  const winrate = totalGames > 0 ? stats.wins / totalGames : 0.5;
  
  // Phase 1: Initial MMR estimation
  let estimatedMMR = calculateInitialMMR(stats, baseMMR, isHighRank);
  
  // Phase 2: Apply LP trend analysis (more accurate)
  estimatedMMR += calculateLPTrendAdjustment(stats, isHighRank);
  
  // Phase 3: Apply recent performance weighting
  estimatedMMR += calculateRecentPerformanceAdjustment(stats, winrate, totalGames);
  
  // Phase 4: Apply volatility adjustment based on rank
  estimatedMMR = applyVolatilityAdjustment(estimatedMMR, stats.rank, totalGames);
  
  // Phase 5: Apply loser queue penalty if detected
  const loserQueueAnalysis = analyzeLoserQueue(stats.recentGames || [], stats);
  if (loserQueueAnalysis.detected) {
    estimatedMMR -= calculateLoserQueuePenalty(loserQueueAnalysis, isHighRank);
  }
  
  // Apply maximum MMR caps if defined
  const maxMMR = RANK_MMR[stats.rank].max;
  if (maxMMR && estimatedMMR > maxMMR) {
    estimatedMMR = maxMMR;
  }
  
  // Calculate rank progression
  const rankKeys = Object.keys(RANK_MMR) as Rank[];
  const currentRankIndex = rankKeys.indexOf(stats.rank);
  const nextRank = currentRankIndex < rankKeys.length - 1 ? rankKeys[currentRankIndex + 1] : stats.rank;
  const nextRankMMR = RANK_MMR[nextRank].base;
  
  const currentRankMMR = RANK_MMR[stats.rank].base;
  const rankRange = nextRankMMR - currentRankMMR;
  const progressInRange = estimatedMMR - currentRankMMR;
  const progressPercent = Math.min(100, Math.max(0, (progressInRange / rankRange) * 100));
  
  // Find estimated rank based on MMR
  const estimatedRankInfo = findRankForMMR(estimatedMMR);
  
  // Determine MMR status with improved thresholds
  const mmrStatus = determineMMRStatus(estimatedMMR, currentRankMMR, stats.rank, stats.lp);
  
  // Calculate confidence with improved accuracy
  const confidence = calculateConfidence(stats, isHighRank);
  
  // Determine color theme based on MMR status
  const colorTheme = mmrStatus === 'HIGH' ? 'green' : mmrStatus === 'LOW' ? 'red' : 'yellow';
  
  return {
    estimatedMMR: Math.round(estimatedMMR),
    baseMMR: currentRankMMR,
    rankTier: RANK_NAMES[stats.rank],
    nextRankMMR,
    progressPercent,
    colorTheme,
    mmrStatus,
    confidence,
    estimatedRank: estimatedRankInfo.name,
    estimatedRankTier: estimatedRankInfo.rank,
  };
}

export function determineClimbStrategy(stats: PlayerStats): ClimbStrategy {
  const totalGames = stats.wins + stats.losses;
  const winrate = totalGames > 0 ? (stats.wins / totalGames) * 100 : 50;
  
  // Get MMR analysis for more accurate strategy
  const mmrResult = calculateMMR(stats);
  
  // Advanced analysis
  const hasLPData = stats.avgLPGain && stats.avgLPLoss;
  const lpDifference = hasLPData ? stats.avgLPGain! - stats.avgLPLoss! : 0;
  const isLosingMoreLP = hasLPData && lpDifference < -3;
  const isGainingMoreLP = hasLPData && lpDifference > 3;
  
  // Recent performance analysis
  let recentWinrate = winrate;
  if (stats.recentGames && stats.recentGames.length > 0) {
    const recentWins = stats.recentGames.filter(g => g === 'W').length;
    recentWinrate = (recentWins / stats.recentGames.length) * 100;
  }
  
  // Check for loser queue
  const loserQueueAnalysis = analyzeLoserQueue(stats.recentGames || [], stats);
  const inLoserQueue = loserQueueAnalysis.detected;
  
  let tier: 'negative' | 'neutral' | 'climbing';
  let advice: string[];
  let colorTheme: 'red' | 'yellow' | 'green';
  
  // Multi-factor tier determination using improved MMR data
  const hasNegativeTrend = recentWinrate < winrate - 5;
  const hasPositiveTrend = recentWinrate > winrate + 5;
  const hasLowMMR = mmrResult.mmrStatus === 'LOW';
  const hasHighMMR = mmrResult.mmrStatus === 'HIGH';

  if (inLoserQueue || hasLowMMR || winrate < 48 || (winrate < 50 && hasNegativeTrend)) {
    tier = 'negative';
    colorTheme = 'red';
    
    if (inLoserQueue) {
      advice = [
        'LOSER QUEUE DETECTED: Your MMR is significantly below your current rank',
        'Consider taking a 1-2 day break to reset matchmaking algorithm',
        'Play during different hours to encounter different player pools',
        'Focus on improving fundamentals rather than winning during this period',
        'Avoid playing when tilted - the system may be testing your consistency',
      ];
    } else if (hasLowMMR) {
      advice = [
        'Your MMR is below your current rank - focus on consistency over wins',
        'Play your main champions to increase performance stability',
        'Review games where you lost despite playing well',
        'Consider duoing with a consistent player to improve team coordination',
      ];
    } else {
      advice = [
        'Focus on fundamentals: CS, vision, and map awareness',
        'Review replays to identify recurring mistakes',
        'Consider playing fewer champions to master mechanics',
        'Take breaks after consecutive losses to avoid tilt',
      ];
    }
    
    if (isLosingMoreLP) {
      advice.push('Your LP losses confirm MMR below current rank - focus on consistency');
      advice.push('Consider playing during peak hours for better match quality');
    }
    
    if (hasNegativeTrend) {
      advice.push('Recent performance decline detected - review last few games');
    }
    
  } else if ((winrate >= 48 && winrate <= 52) || (winrate > 52 && isLosingMoreLP) || mmrResult.mmrStatus === 'NORMAL') {
    tier = 'neutral';
    colorTheme = 'yellow';
    advice = [
      'You\'re maintaining your rank - good consistency',
      'Work on macro play and objective control',
      'Expand your champion pool strategically',
      'Focus on mid-game decision making',
    ];
    
    if (isLosingMoreLP) {
      advice.push('Your MMR may be slightly below your rank - focus on win streaks');
      advice.push('Consider dodging obviously bad matchups');
    } else if (isGainingMoreLP) {
      advice.push('Your MMR is healthy - keep playing consistently');
    }
    
    if (hasPositiveTrend) {
      advice.push('Recent improvement detected - build on what\'s working');
    }
    
  } else {
    tier = 'climbing';
    colorTheme = 'green';
    advice = [
      'Excellent winrate - keep up the momentum!',
      'Maintain your current playstyle and champion pool',
      'Review wins to understand what works and reinforce good habits',
    ];
    
    if (isGainingMoreLP || hasHighMMR) {
      advice.push('High LP gains detected - your MMR is excellent!');
      advice.push('Keep playing while momentum lasts - this is prime climbing time');
      advice.push('Consider longer sessions while performing well');
    } else {
      advice.push('Focus on consistency to maintain climb rate');
    }
    
    if (hasPositiveTrend) {
      advice.push('Strong recent performance - you\'re in the zone!');
    }
  }
  
  return { tier, winrate, advice, colorTheme };
}

export function analyzeLoserQueue(recentGames: GameResult[], stats?: PlayerStats): LoserQueueAnalysis {
  if (recentGames.length < 5) {
    return {
      detected: false,
      pattern: 'Insufficient data',
      reasoning: 'Need at least 5 recent games to detect patterns',
      streakData: [],
      confidence: 0,
      factors: [],
    };
  }
  
  // Calculate streaks and patterns
  const streakData: { type: GameResult; count: number }[] = [];
  let currentStreak: GameResult | null = null;
  let currentCount = 0;
  
  for (const game of recentGames) {
    if (game === currentStreak) {
      currentCount++;
    } else {
      if (currentStreak) {
        streakData.push({ type: currentStreak, count: currentCount });
      }
      currentStreak = game;
      currentCount = 1;
    }
  }
  if (currentStreak) {
    streakData.push({ type: currentStreak, count: currentCount });
  }
  
  // Advanced pattern detection
  const totalGames = recentGames.length;
  const wins = recentGames.filter(g => g === 'W').length;
  const losses = recentGames.filter(g => g === 'L').length;
  const winrate = (wins / totalGames) * 100;
  
  // Detect specific patterns
  const lossStreaks = streakData.filter(s => s.type === 'L' && s.count >= 2);
  const maxLossStreak = lossStreaks.length > 0 ? Math.max(...lossStreaks.map(s => s.count)) : 0;
  
  const recentLosses = recentGames.slice(-5).filter(g => g === 'L').length;
  const veryRecentLosses = recentGames.slice(-3).filter(g => g === 'L').length;
  
  // Check for alternating patterns (W-L-W-L) which can indicate forced 50% winrate
  let alternatingPatternScore = 0;
  for (let i = 1; i < recentGames.length; i++) {
    if (recentGames[i] !== recentGames[i-1]) {
      alternatingPatternScore++;
    }
  }
  const alternatingRate = alternatingPatternScore / (recentGames.length - 1);
  
  // LP trend analysis - CRITICAL for loser queue detection
  const hasHighLPLoss = stats?.avgLPLoss && stats.avgLPLoss > 22; // Very high LP losses
  const hasLowLPGain = stats?.avgLPGain && stats.avgLPGain < 16; // Very low LP gains
  const negativeLPTrend = hasHighLPLoss || hasLowLPGain;
  
  // Calculate confidence and detection factors
  let detected = false;
  let confidence = 0;
  let pattern = '';
  let reasoning = '';
  const factors: string[] = [];
  
  // Detection criteria with weighted scoring
  let detectionScore = 0;
  
  // Loss streak detection (weight: 40%)
  if (maxLossStreak >= 3) {
    detectionScore += 40;
    factors.push(`${maxLossStreak}-game loss streak`);
  } else if (maxLossStreak >= 2) {
    detectionScore += 20;
  }
  
  // Recent performance (weight: 30%)
  if (recentLosses >= 4) {
    detectionScore += 30;
    factors.push(`${recentLosses} losses in last 5 games`);
  } else if (recentLosses >= 3) {
    detectionScore += 15;
  }
  
  // Alternating pattern (weight: 15%)
  if (alternatingRate > 0.7 && totalGames >= 8) {
    detectionScore += 15;
    factors.push('Strong alternating win/loss pattern');
  }
  
  // LP trends (weight: 25% - increased importance)
  if (negativeLPTrend) {
    detectionScore += 25;
    if (hasHighLPLoss) factors.push(`Very high LP losses (${stats?.avgLPLoss})`);
    if (hasLowLPGain) factors.push(`Very low LP gains (${stats?.avgLPGain})`);
  }
  
  // Very recent collapse (emergency detection)
  if (veryRecentLosses >= 3) {
    detectionScore += 25;
    factors.push('Collapse in last 3 games');
  }
  
  // Overall winrate consideration
  if (winrate < 40 && totalGames >= 10) {
    detectionScore += 20;
    factors.push(`Low overall win rate (${winrate.toFixed(1)}%)`);
  }
  
  // Determine detection and confidence
  detected = detectionScore >= 60; // Increased threshold for more accuracy
  confidence = Math.min(95, detectionScore);
  
  if (detected) {
    if (detectionScore >= 80) {
      pattern = 'STRONG LOSER QUEUE INDICATORS';
      reasoning = 'Multiple strong patterns suggest your MMR is significantly below your current rank. The system is testing you against higher-skilled opponents. Take a 1-2 day break to reset matchmaking.';
    } else if (detectionScore >= 70) {
      pattern = 'Moderate loser queue indicators';
      reasoning = 'Your MMR appears lower than your rank. The matchmaking system may be adjusting your matches. Consider shorter sessions and focus on improvement over wins.';
    } else {
      pattern = 'Potential loser queue patterns';
      reasoning = 'Early signs of MMR adjustment detected. Be mindful of tilt and consider taking breaks between losses.';
    }
  } else {
    // Check for positive patterns
    const winStreaks = streakData.filter(s => s.type === 'W' && s.count >= 2);
    const maxWinStreak = winStreaks.length > 0 ? Math.max(...winStreaks.map(s => s.count)) : 0;
    const hasHighLPGain = stats?.avgLPGain && stats.avgLPGain > 24;
    const hasLowLPLoss = stats?.avgLPLoss && stats.avgLPLoss < 16;
    
    if ((maxWinStreak >= 3 && hasHighLPGain) || (hasHighLPGain && hasLowLPLoss)) {
      pattern = 'WINNER QUEUE - High MMR detected';
      reasoning = 'Excellent performance! Your MMR is above your current rank. Keep playing while the system gives you favorable matches.';
      factors.push(`${maxWinStreak}-game win streak`, 'High LP gains', 'Low LP losses');
    } else if (winrate > 60) {
      pattern = 'High recent win rate';
      reasoning = 'Strong recent performance. You\'re climbing effectively.';
      factors.push(`${winrate.toFixed(1)}% win rate in last ${totalGames} games`);
    } else {
      pattern = 'Normal variance pattern';
      reasoning = 'Your recent games show normal matchmaking variance. Keep playing consistently.';
    }
  }
  
  return { 
    detected, 
    confidence,
    pattern, 
    reasoning, 
    streakData,
    factors 
  };
}

// Additional helper function for real-time MMR calculation
export function calculateRealTimeMMR(stats: PlayerStats): RealTimeMMRResult {
  const mmrResult = calculateMMR(stats);
  const loserQueueResult = analyzeLoserQueue(stats.recentGames || [], stats);
  
  return {
    estimatedMMR: mmrResult.estimatedMMR,
    mmrStatus: mmrResult.mmrStatus || 'NORMAL',
    loserQueueStatus: loserQueueResult.detected ? 'WARNING' : 'NORMAL',
    confidence: Math.round((mmrResult.confidence! + loserQueueResult.confidence!) / 2),
    estimatedRank: mmrResult.estimatedRank!,
    estimatedRankTier: mmrResult.estimatedRankTier!,
  };
}

export function getRankDisplayName(rank: Rank): string {
  return RANK_NAMES[rank];
}

export const RANK_OPTIONS: { value: Rank; label: string }[] = Object.entries(RANK_NAMES).map(
  ([value, label]) => ({ value: value as Rank, label })
);