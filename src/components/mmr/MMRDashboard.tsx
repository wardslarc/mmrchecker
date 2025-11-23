import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import DashboardHeader from './DashboardHeader';
import StatsInputForm from './StatsInputForm';
import MMRCard from './MMRCard';
import ClimbStrategyCard from './ClimbStrategyCard';
import LoserQueueCard from './LoserQueueCard';
import ChartsSection from './ChartsSection';
import BlogSection from './BlogSection';
import { PlayerStats, MMRResult, ClimbStrategy, LoserQueueAnalysis } from '@/types/mmr';
import { calculateMMR, determineClimbStrategy, analyzeLoserQueue } from '@/lib/mmr-calculator';

export default function MMRDashboard() {
  // Changed default from true to false for light mode
  const [darkMode, setDarkMode] = useState(false);
  const [results, setResults] = useState<{
    mmr: MMRResult;
    strategy: ClimbStrategy;
    loserQueue: LoserQueueAnalysis;
    stats: PlayerStats;
  } | null>(null);

  useEffect(() => {
    // Apply dark mode on mount - now defaults to light mode
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Load saved profile from localStorage
    const saved = localStorage.getItem('mmr-profile');
    if (saved) {
      try {
        const stats = JSON.parse(saved) as PlayerStats;
        handleAnalyze(stats);
      } catch (e) {
        console.error('Failed to load saved profile', e);
      }
    }
  }, []);

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleAnalyze = (stats: PlayerStats) => {
    const mmr = calculateMMR(stats);
    const strategy = determineClimbStrategy(stats);
    const loserQueue = analyzeLoserQueue(stats.recentGames, stats);

    setResults({ mmr, strategy, loserQueue, stats });

    // Save to localStorage
    localStorage.setItem('mmr-profile', JSON.stringify(stats));

    // Trigger confetti if climbing
    if (strategy.tier === 'climbing') {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#fbbf24', '#3b82f6'],
        });
      }, 300);
    }

    // Smooth scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="max-w-4xl mx-auto">
          <StatsInputForm onAnalyze={handleAnalyze} />
        </div>

        {results && (
          <div id="results-section" className="space-y-8 animate-in fade-in duration-500">
            <div className="grid gap-6 md:grid-cols-3">
              <MMRCard result={results.mmr} />
              <ClimbStrategyCard strategy={results.strategy} />
              <LoserQueueCard analysis={results.loserQueue} />
            </div>

            <ChartsSection
              wins={results.stats.wins}
              losses={results.stats.losses}
              recentGames={results.stats.recentGames}
            />

            {/* Add Blog Section Here */}
            <BlogSection />
          </div>
        )}

        {/* Show blog section even when no results are available */}
        {!results && (
          <div className="animate-in fade-in duration-500">
            <BlogSection />
          </div>
        )}
      </main>

      <footer className="border-t mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>MMR Checker - League of Legends Rank Analytics Dashboard</p>
          <p className="mt-1">Built by Carls Escalo</p>
        </div>
      </footer>
    </div>
  );
}