import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, TrendingDown } from 'lucide-react';
import { LoserQueueAnalysis } from '@/types/mmr';
import { cn } from '@/lib/utils';

interface LoserQueueCardProps {
  analysis: LoserQueueAnalysis;
}

export default function LoserQueueCard({ analysis }: LoserQueueCardProps) {
  return (
    <Card className={cn(
      'border-2 transition-all duration-300',
      analysis.detected
        ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
        : 'border-green-500 bg-green-50 dark:bg-green-950/20'
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Loser Queue Detector
          </CardTitle>
          <Badge className={analysis.detected ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}>
            {analysis.detected ? 'Detected' : 'Not Detected'}
          </Badge>
        </div>
        <CardDescription>
          Pattern analysis from your recent games
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-background/50 p-4 space-y-2">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
            <p className="font-semibold text-sm">Pattern Detected:</p>
          </div>
          <p className="text-sm">{analysis.pattern}</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-sm">Analysis:</h4>
          <p className="text-sm text-muted-foreground">{analysis.reasoning}</p>
        </div>

        {analysis.streakData.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Streak Visualization:</h4>
            <div className="flex flex-wrap gap-2">
              {analysis.streakData.map((streak, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium',
                    streak.type === 'W'
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                  )}
                >
                  <span>{streak.count}</span>
                  <span>{streak.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
