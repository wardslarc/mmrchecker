import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, CheckCircle2 } from 'lucide-react';
import { ClimbStrategy } from '@/types/mmr';
import { cn } from '@/lib/utils';

interface ClimbStrategyCardProps {
  strategy: ClimbStrategy;
}

export default function ClimbStrategyCard({ strategy }: ClimbStrategyCardProps) {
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

  const tierLabels = {
    negative: 'Needs Improvement',
    neutral: 'Maintaining',
    climbing: 'Climbing',
  };

  return (
    <Card className={cn('border-2 transition-all duration-300', colorClasses[strategy.colorTheme])}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Climb Strategy
          </CardTitle>
          <Badge className={badgeClasses[strategy.colorTheme]}>
            {tierLabels[strategy.tier]}
          </Badge>
        </div>
        <CardDescription>
          Personalized recommendations based on your performance
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg bg-background/50 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Current Winrate</p>
            <p className="text-3xl font-bold">{strategy.winrate.toFixed(1)}%</p>
          </div>
          <div className={cn(
            'flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold',
            strategy.colorTheme === 'red' && 'bg-red-500 text-white',
            strategy.colorTheme === 'yellow' && 'bg-yellow-500 text-white',
            strategy.colorTheme === 'green' && 'bg-green-500 text-white'
          )}>
            {strategy.tier === 'climbing' ? '↑' : strategy.tier === 'neutral' ? '→' : '↓'}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Recommended Actions:</h4>
          <ul className="space-y-2">
            {strategy.advice.map((tip, index) => (
              <li key={index} className="flex gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
