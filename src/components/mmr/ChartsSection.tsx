import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { BarChart3, Activity } from 'lucide-react';
import { GameResult } from '@/types/mmr';

interface ChartsSectionProps {
  wins: number;
  losses: number;
  recentGames: GameResult[];
}

export default function ChartsSection({ wins, losses, recentGames }: ChartsSectionProps) {
  const totalGames = wins + losses;
  const winrate = totalGames > 0 ? ((wins / totalGames) * 100).toFixed(1) : '0.0';

  const pieData = [
    { name: 'Wins', value: wins, color: '#22c55e' },
    { name: 'Losses', value: losses, color: '#ef4444' },
  ];

  const last10Games = recentGames.slice(-10);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Winrate Distribution
          </CardTitle>
          <CardDescription>
            Overall performance breakdown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold">{winrate}%</div>
              <p className="text-sm text-muted-foreground">
                {wins}W - {losses}L ({totalGames} games)
              </p>
            </div>
            
            {totalGames > 0 && (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Match History
          </CardTitle>
          <CardDescription>
            Last {last10Games.length} games sequence
          </CardDescription>
        </CardHeader>
        <CardContent>
          {last10Games.length > 0 ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {last10Games.map((game, index) => (
                  <Badge
                    key={index}
                    variant={game === 'W' ? 'default' : 'destructive'}
                    className={cn(
                      'h-12 w-12 flex items-center justify-center text-lg font-bold',
                      game === 'W' ? 'bg-green-500 hover:bg-green-600' : ''
                    )}
                  >
                    {game}
                  </Badge>
                ))}
              </div>
              
              <div className="rounded-lg bg-muted p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Recent Wins:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {last10Games.filter(g => g === 'W').length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Recent Losses:</span>
                  <span className="font-medium text-red-600 dark:text-red-400">
                    {last10Games.filter(g => g === 'L').length}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-[200px] items-center justify-center text-center">
              <p className="text-sm text-muted-foreground">
                No recent games recorded.<br />
                Add games in the input form above.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
