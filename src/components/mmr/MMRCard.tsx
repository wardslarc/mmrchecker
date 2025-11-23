import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Award } from 'lucide-react';
import { MMRResult } from '@/types/mmr';
import { cn } from '@/lib/utils';

interface MMRCardProps {
  result?: MMRResult;
}

// Default fallback values when result is undefined
const defaultResult: MMRResult = {
  estimatedMMR: 0,
  baseMMR: 0,
  rankTier: 'Unranked',
  nextRankMMR: 100,
  progressPercent: 0,
  colorTheme: 'yellow',
  estimatedRank: 'Unranked',
  estimatedRankTier: 'IRON_IV',
};

export default function MMRCard({ result }: MMRCardProps) {
  // Use the provided result or fall back to default values
  const safeResult = result || defaultResult;

  const colorClasses = {
    red: 'border-red-500 bg-red-50 dark:bg-red-950/20',
    yellow: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20',
    green: 'border-green-500 bg-green-50 dark:bg-green-950/20',
  };

  const badgeClasses = {
    red: 'bg-red-500 hover:bg-red-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
    green: 'bg-green-500 hover:bg-green-600',
  };

  // Function to get rank image based on rank tier
  const getRankImage = (rankTier: string) => {
    const rankName = rankTier.toLowerCase().split(' ')[0]; // Get "silver" from "Silver II"
    
    // Map rank names to image paths in public folder
    const rankImages: Record<string, string> = {
      iron: '/iron.png',
      bronze: '/bronze.png',
      silver: '/silver.png',
      gold: '/gold.png',
      platinum: '/platinum.png',
      emerald: '/emerald.png',
      diamond: '/diamond.png',
      master: '/master.png',
      grandmaster: '/grandmaster.png',
      challenger: '/challenger.png',
      unranked: '/silver.png', // Fallback for unranked
    };

    return rankImages[rankName] || '/silver.png'; // Default fallback
  };

  // Function to get estimated rank image
  const getEstimatedRankImage = () => {
    if (!safeResult.estimatedRank) return '/silver.png'; // Default fallback
    
    const rankName = safeResult.estimatedRank.toLowerCase().split(' ')[0];
    
    const rankImages: Record<string, string> = {
      iron: '/iron.png',
      bronze: '/bronze.png',
      silver: '/silver.png',
      gold: '/gold.png',
      platinum: '/platinum.png',
      emerald: '/emerald.png',
      diamond: '/diamond.png',
      master: '/master.png',
      grandmaster: '/grandmaster.png',
      challenger: '/challenger.png',
      unranked: '/silver.png',
    };

    return rankImages[rankName] || '/silver.png';
  };

  // Show loading state if no result is provided
  if (!result) {
    return (
      <Card className="border-2 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Estimated MMR
          </CardTitle>
          <CardDescription>
            No data available. Please analyze your stats first.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">Waiting for player data...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn('border-2 transition-all duration-300', colorClasses[safeResult.colorTheme])}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Estimated MMR
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={badgeClasses[safeResult.colorTheme]}>
              {safeResult.rankTier}
            </Badge>
            <img
              src={getRankImage(safeResult.rankTier)}
              alt={safeResult.rankTier}
              className="w-8 h-8 object-contain"
            />
          </div>
        </div>
        <CardDescription>
          Your calculated Match Making Rating
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <img
              src={getEstimatedRankImage()}
              alt={safeResult.estimatedRank || 'Estimated Rank'}
              className="w-16 h-16 object-contain"
            />
            <div>
              <div className="text-5xl font-bold tracking-tight">
                {safeResult.estimatedMMR}
              </div>
              <p className="text-sm text-muted-foreground mt-1">MMR Points</p>
            </div>
          </div>
          {safeResult.estimatedRank && (
            <div className="mt-2 p-3 bg-background/50 rounded-lg border">
              <p className="text-lg font-semibold text-center">
                Estimated Rank: {safeResult.estimatedRank}
              </p>
              <p className="text-sm text-muted-foreground text-center mt-1">
                Your hidden MMR corresponds to {safeResult.estimatedRank}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress to Next Rank</span>
            <span className="font-medium">{Math.round(safeResult.progressPercent)}%</span>
          </div>
          <Progress value={safeResult.progressPercent} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{safeResult.baseMMR} MMR</span>
            <span>{safeResult.nextRankMMR} MMR</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-background/50 p-3">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {safeResult.progressPercent >= 75
              ? 'Almost at the next rank! Keep it up!'
              : safeResult.progressPercent >= 50
              ? 'Halfway there! Stay consistent.'
              : 'Keep grinding to reach the next tier.'}
          </p>
        </div>

        {/* MMR Status Indicator */}
        {safeResult.mmrStatus && (
          <div className={cn(
            'p-3 rounded-lg text-center text-sm font-medium',
            safeResult.mmrStatus === 'HIGH' 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
              : safeResult.mmrStatus === 'LOW'
              ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
          )}>
            {safeResult.mmrStatus === 'HIGH' && '🎯 Your MMR is higher than your current rank!'}
            {safeResult.mmrStatus === 'LOW' && '⚠️ Your MMR is lower than your current rank'}
            {safeResult.mmrStatus === 'NORMAL' && '📊 Your MMR matches your current rank'}
          </div>
        )}
      </CardContent>
    </Card>
  );
}