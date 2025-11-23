import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HelpCircle, TrendingUp, Shield, AlertTriangle, Zap, Target } from 'lucide-react';
import { Rank, GameResult, PlayerStats } from '@/types/mmr';
import { RANK_OPTIONS, calculateRealTimeMMR, analyzeLoserQueue } from '@/lib/mmr-calculator';

interface StatsInputFormProps {
  onAnalyze: (stats: PlayerStats) => void;
}

export default function StatsInputForm({ onAnalyze }: StatsInputFormProps) {
  const [rank, setRank] = useState<Rank>('SILVER_II');
  const [lp, setLp] = useState<string>('50');
  const [wins, setWins] = useState<string>('45');
  const [losses, setLosses] = useState<string>('42');
  const [recentGames, setRecentGames] = useState<GameResult[]>([]);
  const [avgLPGain, setAvgLPGain] = useState<string>('20');
  const [avgLPLoss, setAvgLPLoss] = useState<string>('18');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Build stats object for real-time calculations
  const currentStats: PlayerStats = {
    rank,
    lp: parseInt(lp) || 0,
    wins: parseInt(wins) || 0,
    losses: parseInt(losses) || 0,
    recentGames,
    avgLPGain: parseInt(avgLPGain) || undefined,
    avgLPLoss: parseInt(avgLPLoss) || undefined,
  };

  // Calculate real-time MMR and loser queue status
  const realTimeMMR = calculateRealTimeMMR(currentStats);
  const loserQueueAnalysis = analyzeLoserQueue(recentGames, currentStats);

  // Function to get rank image based on rank tier
  const getRankImage = (rankTier: string) => {
    const rankName = rankTier.toLowerCase().split(' ')[0];
    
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
    };

    return rankImages[rankName] || '/silver.png';
  };

  const handleAddGame = (result: GameResult) => {
    if (recentGames.length >= 20) {
      setErrors({ ...errors, recentGames: 'Maximum 20 recent games allowed' });
      return;
    }
    setRecentGames([...recentGames, result]);
    setErrors({ ...errors, recentGames: '' });
  };

  const handleRemoveLastGame = () => {
    setRecentGames(recentGames.slice(0, -1));
  };

  const handleClearGames = () => {
    setRecentGames([]);
  };

  const handleQuickAdd = (results: GameResult[]) => {
    const availableSlots = 20 - recentGames.length;
    const gamesToAdd = results.slice(0, availableSlots);
    if (gamesToAdd.length > 0) {
      setRecentGames([...recentGames, ...gamesToAdd]);
    }
  };

  const validateInputs = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    const lpNum = parseInt(lp);
    if (isNaN(lpNum) || lpNum < 0 || lpNum > 10000) {
      newErrors.lp = 'LP must be between 0 and 10000';
    }
    
    const winsNum = parseInt(wins);
    if (isNaN(winsNum) || winsNum < 0) {
      newErrors.wins = 'Wins must be a non-negative number';
    }
    
    const lossesNum = parseInt(losses);
    if (isNaN(lossesNum) || lossesNum < 0) {
      newErrors.losses = 'Losses must be a non-negative number';
    }
    
    if (avgLPGain) {
      const gainNum = parseInt(avgLPGain);
      if (isNaN(gainNum) || gainNum < 10 || gainNum > 30) {
        newErrors.avgLPGain = 'LP gain must be between 10 and 30';
      }
    }
    
    if (avgLPLoss) {
      const lossNum = parseInt(avgLPLoss);
      if (isNaN(lossNum) || lossNum < 10 || lossNum > 30) {
        newErrors.avgLPLoss = 'LP loss must be between 10 and 30';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateInputs()) return;
    onAnalyze(currentStats);
  };

  // Calculate win rate for display
  const totalGames = (parseInt(wins) || 0) + (parseInt(losses) || 0);
  const winRate = totalGames > 0 ? ((parseInt(wins) || 0) / totalGames * 100).toFixed(1) : '0';

  return (
    <Card className="w-full max-w-4xl mx-auto border-2 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-4 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
          Player Statistics Analyzer
        </CardTitle>
        <CardDescription className="text-sm sm:text-base mt-2">
          Enter your current rank and match history for detailed MMR analysis
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6">
        {/* Real-time Analysis Preview - Stack on mobile */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          <Card className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/30 dark:to-green-950/30 border-2">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <span className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
                  <Target className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500" />
                  Estimated MMR
                </span>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  realTimeMMR.mmrStatus === 'HIGH' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' 
                    : realTimeMMR.mmrStatus === 'LOW' 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                }`}>
                  {realTimeMMR.mmrStatus}
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  {realTimeMMR.estimatedMMR}
                </div>
                
                <div className="flex flex-col items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="flex items-center gap-2 sm:gap-3 bg-background/50 rounded-lg px-3 py-2 sm:px-4 sm:py-3 border">
                    <Badge variant="secondary" className="text-sm sm:text-lg py-1 px-2 sm:py-2 sm:px-4 font-semibold">
                      {realTimeMMR.estimatedRank}
                    </Badge>
                    <img
                      src={getRankImage(realTimeMMR.estimatedRank)}
                      alt={realTimeMMR.estimatedRank}
                      className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-2 sm:mt-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Shield className={`h-4 w-4 sm:h-5 sm:w-5 ${
                    realTimeMMR.mmrStatus === 'HIGH' 
                      ? 'text-green-500' 
                      : realTimeMMR.mmrStatus === 'LOW' 
                      ? 'text-red-500'
                      : 'text-yellow-500'
                  }`} />
                  <span className="text-xs text-muted-foreground">
                    Hidden MMR
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  {realTimeMMR.confidence}% confidence
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className={`border-2 ${
            realTimeMMR.loserQueueStatus === 'WARNING' 
              ? 'bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border-red-200 dark:border-red-800' 
              : 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800'
          }`}>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <span className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                  Queue Status
                </span>
                {realTimeMMR.loserQueueStatus === 'WARNING' ? (
                  <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                ) : (
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
                )}
              </div>
              <div className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">
                {realTimeMMR.loserQueueStatus === 'WARNING' ? 'Warning' : 'Normal'}
              </div>
              <div className="text-xs text-muted-foreground line-clamp-2">
                {loserQueueAnalysis.pattern}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rank and Basic Stats - Improved mobile layout */}
        <div className="space-y-4 sm:space-y-6">
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="rank" className="text-sm font-medium">Current Rank</Label>
              <Select value={rank} onValueChange={(value) => setRank(value as Rank)}>
                <SelectTrigger id="rank" className="h-11 text-sm sm:text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {RANK_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="text-sm sm:text-base">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="lp" className="text-sm font-medium">League Points (LP)</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="text-xs max-w-[200px] text-center">
                      <p>Your current LP in your rank (0-100)</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Input
                id="lp"
                type="number"
                min="0"
                max="100"
                value={lp}
                onChange={(e) => setLp(e.target.value)}
                className={`h-11 text-sm sm:text-base ${errors.lp ? 'border-red-500' : ''}`}
              />
              {errors.lp && <p className="text-xs text-red-500">{errors.lp}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="wins" className="text-sm font-medium">Total Wins</Label>
              <Input
                id="wins"
                type="number"
                min="0"
                value={wins}
                onChange={(e) => setWins(e.target.value)}
                className={`h-11 text-sm sm:text-base ${errors.wins ? 'border-red-500' : ''}`}
              />
              {errors.wins && <p className="text-xs text-red-500">{errors.wins}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="losses" className="text-sm font-medium">Total Losses</Label>
              <Input
                id="losses"
                type="number"
                min="0"
                value={losses}
                onChange={(e) => setLosses(e.target.value)}
                className={`h-11 text-sm sm:text-base ${errors.losses ? 'border-red-500' : ''}`}
              />
              {errors.losses && <p className="text-xs text-red-500">{errors.losses}</p>}
            </div>
          </div>

          {/* Win Rate Display */}
          {totalGames > 0 && (
            <Card className="bg-muted/50">
              <CardContent className="p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Overall Win Rate</span>
                  <span className="text-base sm:text-lg font-bold">{winRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${winRate}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{wins} Wins</span>
                  <span>{losses} Losses</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* LP Trends */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="avgLPGain" className="text-sm font-medium">Avg LP Gain</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="text-xs max-w-[250px]">
                      <p>Average LP you gain per win (10-30)</p>
                      <p className="mt-1 font-medium text-green-600">Higher gains = MMR above current rank</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Input
                id="avgLPGain"
                type="number"
                min="10"
                max="30"
                placeholder="e.g., 20"
                value={avgLPGain}
                onChange={(e) => setAvgLPGain(e.target.value)}
                className={`h-11 text-sm sm:text-base ${errors.avgLPGain ? 'border-red-500' : ''}`}
              />
              {errors.avgLPGain && <p className="text-xs text-red-500">{errors.avgLPGain}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="avgLPLoss" className="text-sm font-medium">Avg LP Loss</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="text-xs max-w-[250px]">
                      <p>Average LP you lose per loss (10-30)</p>
                      <p className="mt-1 font-medium text-red-600">Higher losses = MMR below current rank</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Input
                id="avgLPLoss"
                type="number"
                min="10"
                max="30"
                placeholder="e.g., 18"
                value={avgLPLoss}
                onChange={(e) => setAvgLPLoss(e.target.value)}
                className={`h-11 text-sm sm:text-base ${errors.avgLPLoss ? 'border-red-500' : ''}`}
              />
              {errors.avgLPLoss && <p className="text-xs text-red-500">{errors.avgLPLoss}</p>}
            </div>
          </div>
        </div>

        {/* Recent Games Section - Improved mobile layout */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-medium">Recent Games (Last 20)</Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <HelpCircle className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent className="text-xs max-w-[280px]">
                    <p>Add your last 20 games for detailed pattern analysis</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-muted-foreground">{recentGames.length}/20</span>
              {recentGames.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClearGames}
                  className="h-8 text-xs"
                >
                  Clear All
                </Button>
              )}
            </div>
          </div>
          
          {/* Game Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex gap-2 flex-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950 text-sm h-10"
                onClick={() => handleAddGame('W')}
                disabled={recentGames.length >= 20}
              >
                Add Win
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 text-sm h-10"
                onClick={() => handleAddGame('L')}
                disabled={recentGames.length >= 20}
              >
                Add Loss
              </Button>
            </div>
            {recentGames.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                onClick={handleRemoveLastGame}
                className="h-10 text-sm min-w-[80px]"
              >
                Undo
              </Button>
            )}
          </div>

          {/* Quick Patterns */}
          {recentGames.length < 15 && (
            <div className="flex gap-2 flex-wrap">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleQuickAdd(['W', 'W', 'W'])}
                disabled={recentGames.length >= 18}
                className="text-xs h-8"
              >
                +3 Wins
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleQuickAdd(['L', 'L', 'L'])}
                disabled={recentGames.length >= 18}
                className="text-xs h-8"
              >
                +3 Losses
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleQuickAdd(['W', 'L', 'W', 'L'])}
                disabled={recentGames.length >= 17}
                className="text-xs h-8"
              >
                +4 Alternating
              </Button>
            </div>
          )}

          {errors.recentGames && (
            <p className="text-xs text-red-500">{errors.recentGames}</p>
          )}

          {recentGames.length > 0 && (
            <div className="space-y-3">
              {/* Games History with horizontal scroll on mobile */}
              <div className="overflow-x-auto">
                <div className="flex gap-1 p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/30 dark:to-gray-800/30 rounded-lg border-2 min-w-min min-h-[60px]">
                  {recentGames.map((game, index) => (
                    <Badge
                      key={index}
                      variant={game === 'W' ? 'default' : 'destructive'}
                      className={`text-xs font-mono min-w-[32px] justify-center ${
                        game === 'W' 
                          ? 'bg-green-500 hover:bg-green-600 shadow-sm' 
                          : 'bg-red-500 hover:bg-red-600 shadow-sm'
                      }`}
                    >
                      {game}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* Recent Performance Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-sm">
                <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="font-bold text-green-600 text-sm sm:text-base">{recentGames.filter(g => g === 'W').length}</div>
                  <div className="text-xs text-muted-foreground">Recent Wins</div>
                </div>
                <div className="text-center p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="font-bold text-red-600 text-sm sm:text-base">{recentGames.filter(g => g === 'L').length}</div>
                  <div className="text-xs text-muted-foreground">Recent Losses</div>
                </div>
                <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="font-bold text-blue-600 text-sm sm:text-base">
                    {Math.round((recentGames.filter(g => g === 'W').length / recentGames.length) * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Recent Win Rate</div>
                </div>
                <div className="text-center p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="font-bold text-purple-600 text-sm sm:text-base">
                    {loserQueueAnalysis.confidence}%
                  </div>
                  <div className="text-xs text-muted-foreground">Analysis Confidence</div>
                </div>
              </div>

              {/* Loser Queue Factors */}
              {loserQueueAnalysis.factors && loserQueueAnalysis.factors.length > 0 && (
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-2">
                    Pattern Analysis:
                  </div>
                  <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1">
                    {loserQueueAnalysis.factors.map((factor, index) => (
                      <li key={index}>• {factor}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit} 
          className="w-full h-12 text-base sm:text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 mt-2"
          size="lg"
        >
          <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          Analyze Detailed Stats
        </Button>
      </CardContent>
    </Card>
  );
}