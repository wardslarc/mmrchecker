import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface DashboardHeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function DashboardHeader({ darkMode, onToggleDarkMode }: DashboardHeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg">
            <img 
              src="/logo2.png" 
              alt="MMR Checker Logo" 
              width={60}
              height={60}
              className="h-10 w-10 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">MMR Checker</h1>
            <p className="text-xs text-muted-foreground">League of Legends Rank Analytics</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* How to Use Button that opens modal */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                className="text-sm font-medium"
              >
                How to use
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>How to Use MMR Checker</DialogTitle>
                <DialogDescription asChild>
                  <div className="space-y-6 mt-4">
                    <section>
                      <h3 className="font-semibold text-foreground mb-3">Getting Started</h3>
                      <p className="mb-2">
                        MMR Checker helps you understand your League of Legends matchmaking rating 
                        and provides personalized insights to improve your ranked experience.
                      </p>
                    </section>

                    <section>
                      <h3 className="font-semibold text-foreground mb-3">Step-by-Step Guide</h3>
                      <div className="space-y-4">
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">1. Enter Your Rank Information</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                            <li>Select your current rank tier (Iron, Bronze, Silver, etc.)</li>
                            <li>Choose your division (I, II, III, IV)</li>
                            <li>Enter your current LP (League Points)</li>
                          </ul>
                        </div>

                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">2. Provide Match History</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                            <li>Enter total wins and losses from your match history</li>
                            <li>Add details of your last 10-20 games for best accuracy</li>
                          </ul>
                        </div>

                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">3. Analyze Your Results</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                            <li>View your estimated MMR compared to your current rank</li>
                            <li>Get personalized climb strategy recommendations</li>
                            <li>Check if you're in "Loser's Queue" and get tips to break the cycle</li>
                            <li>Explore detailed charts of your performance trends</li>
                          </ul>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h3 className="font-semibold text-foreground mb-3">Tips for Best Results</h3>
                      <ul className="list-disc list-inside space-y-2 text-sm ml-2">
                        <li><strong>Be accurate:</strong> Use exact numbers from your match history for precise calculations</li>
                        <li><strong>Update regularly:</strong> Your profile saves automatically - update after each gaming session</li>
                        <li><strong>Track patterns:</strong> Use the charts to identify when you perform best (time of day, champions, etc.)</li>
                        <li><strong>Follow recommendations:</strong> The climb strategy is tailored to your specific situation</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="font-semibold text-foreground mb-3">Understanding Your MMR</h3>
                      <div className="text-sm space-y-2">
                        <p>
                          <strong>MMR (Matchmaking Rating)</strong> is a hidden value that determines who you play against 
                          and how much LP you gain/lose. If your MMR is higher than your rank, you'll gain more LP per win.
                        </p>
                        <p>
                          Our calculator estimates your MMR based on your recent performance, win rates, 
                          and game outcomes compared to players at similar ranks.
                        </p>
                      </div>
                    </section>

                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground">
                        Built by Carls Escalo • Your data is processed locally and never stored on our servers
                      </p>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          {/* Dark Mode Toggle Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={onToggleDarkMode}
            className="rounded-full"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}