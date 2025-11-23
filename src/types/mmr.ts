// types/mmr.ts
export type Rank = 
  | 'IRON_IV' | 'IRON_III' | 'IRON_II' | 'IRON_I'
  | 'BRONZE_IV' | 'BRONZE_III' | 'BRONZE_II' | 'BRONZE_I'
  | 'SILVER_IV' | 'SILVER_III' | 'SILVER_II' | 'SILVER_I'
  | 'GOLD_IV' | 'GOLD_III' | 'GOLD_II' | 'GOLD_I'
  | 'PLATINUM_IV' | 'PLATINUM_III' | 'PLATINUM_II' | 'PLATINUM_I'
  | 'EMERALD_IV' | 'EMERALD_III' | 'EMERALD_II' | 'EMERALD_I'
  | 'DIAMOND_IV' | 'DIAMOND_III' | 'DIAMOND_II' | 'DIAMOND_I'
  | 'MASTER' | 'GRANDMASTER' | 'CHALLENGER';

export type GameResult = 'W' | 'L';

export interface PlayerStats {
  rank: Rank;
  lp: number;
  wins: number;
  losses: number;
  recentGames: GameResult[];
  avgLPGain?: number;
  avgLPLoss?: number;
}

export interface MMRResult {
  estimatedMMR: number;
  baseMMR: number;
  rankTier: string;
  nextRankMMR: number;
  progressPercent: number;
  colorTheme: 'red' | 'yellow' | 'green';
  mmrStatus?: 'HIGH' | 'NORMAL' | 'LOW';
  confidence?: number;
  estimatedRank?: string;
  estimatedRankTier?: Rank;
}

export interface ClimbStrategy {
  tier: 'negative' | 'neutral' | 'climbing';
  winrate: number;
  advice: string[];
  colorTheme: 'red' | 'yellow' | 'green';
}

export interface LoserQueueAnalysis {
  detected: boolean;
  pattern: string;
  reasoning: string;
  streakData: { type: GameResult; count: number }[];
  confidence?: number;
  factors?: string[];
}

export interface RealTimeMMRResult {
  estimatedMMR: number;
  mmrStatus: 'HIGH' | 'NORMAL' | 'LOW';
  loserQueueStatus: 'WARNING' | 'NORMAL';
  confidence: number;
  estimatedRank: string;
  estimatedRankTier: Rank;
}

export interface RankInfo {
  value: string;
  label: string;
  baseMMR: number;
  lpRange: number;
}