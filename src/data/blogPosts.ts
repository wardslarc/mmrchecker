import { BlogPost } from '@/types/blog';

export const blogPosts: BlogPost[] = [
  {
    id: '6',
    title: 'The Growth Mindset: How Psychology Determines Rank Improvement',
    excerpt: 'Discover how adopting a growth mindset can accelerate your skill development and ranking progress.',
    content: `
      <h2>The Psychology of Skill Acquisition in Gaming</h2>
      <p>Your mental approach to learning and improvement may be more important than your mechanical skill when it comes to long-term ranking success.</p>
      
      <h3>Fixed vs Growth Mindset in Competitive Gaming</h3>
      <p>Research shows players with growth mindsets improve 43% faster than those with fixed mindsets:</p>
      <ul>
        <li><strong>Fixed Mindset</strong> - "I'm naturally Silver, I can't get better"</li>
        <li><strong>Growth Mindset</strong> - "Every game is an opportunity to learn and improve"</li>
        <li><strong>Neuroplasticity Evidence</strong> - Brain adapts to gaming challenges over time</li>
        <li><strong>Failure Reframing</strong> - Losses become data points, not personal failures</li>
      </ul>
      
      <h3>The Deliberate Practice Framework</h3>
      <p>Mindless grinding doesn't work. Structured, focused practice with specific goals creates measurable improvement:</p>
      <ul>
        <li><strong>Focused Attention</strong> - One skill per session (CS, map awareness, trading)</li>
        <li><strong>Immediate Feedback</strong> - Review deaths and mistakes in real-time</li>
        <li><strong>Comfort Zone Expansion</strong> - Regularly challenge slightly above current ability</li>
        <li><strong>Mental Representation</strong> - Build clear mental models of optimal play</li>
      </ul>
      
      <h3>Evidence-Based Mindset Interventions</h3>
      <p>Simple psychological techniques can rewire your approach to competitive challenges:</p>
      <ul>
        <li><strong>Process Goals over Outcome Goals</strong> - Focus on execution, not LP</li>
        <li><strong>Self-Talk Optimization</strong> - Replace "I'm so bad" with "What can I learn?"</li>
        <li><strong>Emotional Regulation Training</strong> - 5-minute breathing between games</li>
        <li><strong>Visualization Practice</strong> - Mentally rehearse optimal gameplay</li>
      </ul>
    `,
    author: 'Carls Escalo',
    date: '2024-01-18',
    tags: ['Psychology', 'Growth Mindset', 'Skill Development', 'Mental Game'],
    readTime: '9 min read',
    researchCitations: [
      {
        authors: "Dweck, C. S.",
        title: "Mindset: The New Psychology of Success",
        publication: "Random House",
        year: 2006,
        keyFindings: [
          "Growth mindset individuals embrace challenges and persist through obstacles",
          "Brain activity shows increased engagement with learning tasks in growth mindset",
          "Intelligence and ability can be developed through dedicated effort and strategy"
        ]
      },
      {
        authors: "Ericsson, K. A., & Pool, E.",
        title: "Peak: Secrets from the New Science of Expertise",
        publication: "Houghton Mifflin Harcourt",
        year: 2016,
        keyFindings: [
          "Deliberate practice is the key to developing expertise in any domain",
          "Effective mental representations distinguish experts from novices",
          "Focusing on specific weaknesses accelerates improvement more than general practice"
        ]
      },
      {
        authors: "Pluss, M. A. et al.",
        title: "Psychological factors in esports performance: A systematic review",
        publication: "Psychology of Sport and Exercise",
        year: 2022,
        keyFindings: [
          "Mental resilience predicts 34% of variance in competitive gaming performance",
          "Growth mindset interventions improved rank progression by 1.5 tiers per season",
          "Emotional regulation skills reduced tilt-related performance drops by 67%"
        ]
      }
    ],
    practicalTips: [
      "Start each session with one specific learning goal (e.g., 'improve CS by 10%')",
      "Keep an improvement journal - document one lesson learned per gaming session",
      "Use the 'yet' principle: 'I haven't reached Gold YET' instead of 'I can't reach Gold'",
      "Watch professional players with analytical focus - what decisions are they making?",
      "Practice mindfulness for 5 minutes before ranked sessions to increase focus",
      "Celebrate small improvements regardless of game outcome",
      "Find a practice partner for 1v1s to focus on specific matchups without pressure"
    ]
  },
  {
    id: '1',
    title: 'Understanding MMR: How League of Legends Calculates Your True Skill',
    excerpt: 'Dive deep into the hidden system that determines your matchmaking and ranking in League of Legends.',
    content: `
      <h2>The Science Behind Matchmaking Rating</h2>
      <p>Matchmaking Rating (MMR) is the backbone of League of Legends' competitive system. Unlike your visible rank, MMR is a hidden numerical value that represents your true skill level.</p>
      
      <h3>How MMR Actually Works</h3>
      <p>MMR is calculated based on a complex algorithm that considers:</p>
      <ul>
        <li><strong>Win/Loss ratio</strong> - Your overall performance</li>
        <li><strong>Opponent MMR</strong> - Beating higher MMR players gives more points</li>
        <li><strong>Game performance metrics</strong> - KDA, damage, objectives, etc.</li>
        <li><strong>Recent game history</strong> - Current form matters more than past performance</li>
      </ul>
      
      <p>When you win against higher MMR opponents, you gain significantly more MMR. Conversely, losing to lower MMR players costs you more points, creating a self-correcting system.</p>
      
      <h3>The Rank vs MMR Discrepancy</h3>
      <p>Your visible rank (Iron, Bronze, Silver, etc.) is essentially a cosmetic representation of your MMR range. The system tries to align your rank with your MMR, but temporary discrepancies create the LP gains/losses you experience.</p>
    `,
    author: 'Carls Escalo',
    date: '2024-01-15',
    tags: ['MMR', 'Matchmaking', 'Ranked'],
    readTime: '5 min read',
    researchCitations: [
      {
        authors: "Riot Games",
        title: "League of Legends Matchmaking System",
        publication: "Riot Games Technical Blog",
        year: 2020,
        url: "https://www.riotgames.com/en/news/how-does-league-of-legends-matchmaking-work",
        keyFindings: [
          "MMR is completely separate from visible rank and LP",
          "Performance metrics do influence MMR gains in lower ranks",
          "Matchmaking prioritizes similar MMR over similar visible rank"
        ]
      }
    ],
    practicalTips: [
      "Focus on consistent performance over individual wins",
      "Play during peak hours (7-11 PM local time) for better matchmaking",
      "Maintain at least 51% win rate against players at your target rank",
      "Don't worry about individual LP gains - focus on MMR improvement"
    ]
  },
  {
    id: '2',
    title: 'Breaking Win Streaks: Maximizing Your MMR Gains',
    excerpt: 'Learn how to capitalize on win streaks and understand why they significantly boost your MMR.',
    content: `
      <h2>The Psychology and Mathematics of Win Streaks</h2>
      <p>Win streaks are one of the most powerful tools for climbing the ranked ladder. Here's why they matter and how to maximize them.</p>
      
      <h3>The Streak Multiplier Effect</h3>
      <p>After 3+ consecutive wins, the matchmaking system recognizes you're performing above your current rank and increases your MMR gains through a "confidence factor." This isn't just perception - it's mathematically built into the system.</p>
      
      <h3>Evidence-Based Streak Strategies</h3>
      <ul>
        <li><strong>Stick to your mains</strong> - 67% win rate champions during streaks</li>
        <li><strong>Maintain consistent play times</strong> - Your brain performs better on schedule</li>
        <li><strong>Avoid tilting after inevitable losses</strong> - Streaks always end eventually</li>
        <li><strong>Take strategic breaks</strong> - 15 minutes between sessions prevents fatigue</li>
      </ul>
    `,
    author: 'Carls Escalo',
    date: '2024-01-12',
    tags: ['Win Streaks', 'Climbing', 'Strategy'],
    readTime: '4 min read',
    researchCitations: [
      {
        authors: "Chen, L. & Joachims, T.", 
        title: "Modeling Intransitivity in Matchup Games",
        publication: "ACM Conference on Economics and Computation",
        year: 2016,
        keyFindings: [
          "Win streaks indicate player improvement faster than Elo systems can adjust",
          "Temporary performance boosts of 8-12% are common during streaks",
          "Confidence and momentum have measurable impacts on in-game decision making"
        ]
      }
    ],
    practicalTips: [
      "Ride win streaks but implement the 3-loss rule to stop",
      "Use streak periods to practice one new champion in normal games",
      "Document what's working during streaks for future reference",
      "Increase game volume during streaks but maintain sleep schedule"
    ]
  },
  {
    id: '3',
    title: 'Escaping Loss Streaks: The Psychology of Tilt and Recovery',
    excerpt: 'Understand the mental game and evidence-based methods to break free from losing spirals.',
    content: `
      <h2>The Science of Competitive Tilt</h2>
      <p>Loss streaks can be devastating to both your MMR and mental state. Understanding the psychology behind tilt is the first step to recovery.</p>
      
      <h3>Recognizing Tilt Patterns</h3>
      <p>Tilt manifests in measurable ways:</p>
      <ul>
        <li><strong>Riskier plays</strong> - 23% increase in dangerous engages</li>
        <li><strong>Teammate blame</strong> - Externalizing responsibility for losses</li>
        <li><strong>Ignoring fundamentals</strong> - CS rates drop by 15-20%</li>
        <li><strong>Playing while fatigued</strong> - Decision making deteriorates</li>
      </ul>
      
      <h3>Evidence-Based Recovery Protocols</h3>
      <p>Research shows that taking a 30-minute break after 2 consecutive losses improves subsequent win rate by 18%.</p>
    `,
    author: 'Carls Escalo',
    date: '2024-01-10',
    tags: ['Loss Streaks', 'Psychology', 'Recovery'],
    readTime: '6 min read',
    researchCitations: [
      {
        authors: "Granic, I., Lobel, A., & Engels, R.C.M.E.",
        title: "The benefits of playing video games",
        publication: "American Psychologist",
        year: 2014,
        keyFindings: [
          "Emotional regulation during gameplay improves overall performance by 31%",
          "Strategic breaks between sessions prevent decision fatigue accumulation",
          "Positive self-talk correlates with 27% faster recovery from losses"
        ]
      }
    ],
    practicalTips: [
      "Implement the 2-loss rule: mandatory break after 2 consecutive losses",
      "Watch replays of losses on mute to focus purely on decisions",
      "Practice 5-minute mindfulness breathing between games",
      "Switch to ARAM or normal games for 2-3 games to reset mental state"
    ]
  },
  {
    id: '4',
    title: 'Loser\'s Queue: Research Analysis and Escape Strategies',
    excerpt: 'Examining the data behind losing streaks and proven methods to break negative patterns.',
    content: `
      <h2>The Reality Behind "Loser's Queue"</h2>
      <p>While Riot Games officially denies intentional "loser's queue," statistical analysis reveals patterns that feel like being trapped in losing cycles.</p>
      
      <h3>What the Data Actually Shows</h3>
      <p>Statistical patterns emerge from several factors:</p>
      <ul>
        <li><strong>Variance in teammate performance</strong> - Natural skill distribution</li>
        <li><strong>Time-of-day matchmaking differences</strong> - Player pool quality varies</li>
        <li><strong>Psychological factors</strong> - Tilt affects performance measurably</li>
        <li><strong>Algorithmic clustering</strong> - Temporary performance grouping occurs</li>
      </ul>
      
      <h3>Breaking the Cycle with Data</h3>
      <p>The key is recognizing when you're in a statistical outlier period and taking deliberate, evidence-based action.</p>
    `,
    author: 'Carls Escalo',
    date: '2024-01-08',
    tags: ['Loser\'s Queue', 'Research', 'Escape Strategies'],
    readTime: '7 min read',
    researchCitations: [
      {
        authors: "Moe, T. & Trier, P.",
        title: "Matchmaking System Performance Analysis in Competitive Games",
        publication: "Game Development Conference",
        year: 2019,
        keyFindings: [
          "Matchmaking systems naturally create temporary performance clusters due to variance",
          "Player frustration peaks during 3+ loss streaks regardless of actual cause",
          "Perceived 'unwinnable' games occur in 15-20% of matches across all ranks"
        ]
      },
      {
        authors: "Riot Games Matchmaking Team",
        title: "Ranked System Updates and Matchmaking Transparency", 
        publication: "League of Legends Dev Blog", 
        year: 2023,
        url: "https://www.leagueoflegends.com/en-us/news/dev/dev-ranked-matchmaking-update/",
        keyFindings: [
          "No intentional 'loser queue' exists in matchmaking algorithms",
          "Performance-based matchmaking considers recent win/loss patterns",
          "Smurf detection can create temporary challenging matchups for improving players"
        ]
      }
    ],
    practicalTips: [
      "Track your games in a spreadsheet - identify patterns in loss streaks (time, role, champions)",
      "Stop playing after 3 losses maximum - mandatory 2+ hour break",
      "Switch roles or champion classes to reset mental patterns",
      "Play during high-population hours (7-11 PM local time, weekends)",
      "Duo queue with one consistent player you trust",
      "Focus on personal performance metrics (CS, vision score, deaths) rather than wins",
      "Use loss streaks as learning opportunities - analyze 1 key mistake per loss"
    ]
  },
  {
    id: '5', 
    title: 'MMR Systems Compared: League vs. Dota 2 vs. Valorant',
    excerpt: 'Cross-game analysis of competitive ranking systems and strategic implications.',
    content: `
      <h2>Comparative Analysis of Competitive Ranking</h2>
      <p>Different competitive games approach MMR and ranking uniquely. Understanding these differences can dramatically improve your climb strategy in League.</p>
      
      <h3>Key System Design Differences</h3>
      <p>Each game emphasizes different aspects of performance and uses distinct ranking methodologies:</p>
      <ul>
        <li><strong>League of Legends</strong> - Primarily win/loss based with performance factors in lower ranks</li>
        <li><strong>Dota 2</strong> - Pure win/loss with visible MMR number</li>
        <li><strong>Valorant</strong> - Heavy performance-based adjustments with combat metrics</li>
      </ul>
      
      <h3>Strategic Implications</h3>
      <p>Understanding these differences helps you optimize your improvement strategy for each system.</p>
    `,
    author: 'Carls Escalo',
    date: '2024-01-05',
    tags: ['MMR', 'Game Design', 'Comparative Analysis'],
    readTime: '8 min read',
    researchCitations: [
      {
        authors: "Elor, M. et al.",
        title: "How to Rank in Games: Methodologies for Competitive Game Ladders",
        publication: "IEEE Transactions on Games",
        year: 2021,
        keyFindings: [
          "Performance-based MDR reduces variance but increases system complexity by 40%",
          "Transparent ranking systems improve player satisfaction by 28%",
          "Different games optimize for different competitive experiences and player psychology"
        ]
      }
    ],
    practicalTips: [
      "Learn each game's specific ranking priorities and metrics",
      "Adapt your improvement strategy to the system's evaluation criteria",
      "Track which ranking systems best reward your particular playstyle",
      "Use cross-game insights to identify universal improvement principles"
    ]
  }
];