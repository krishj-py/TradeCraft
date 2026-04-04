export interface Mission {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'daily' | 'weekly' | 'achievement';
  target: number;
  xpReward: number;
  coinReward: number;
  checkProgress: (state: MissionCheckState) => number;
}

export interface MissionCheckState {
  completedLessons: string[];
  tradeHistory: any[];
  holdings: any[];
  coins: number;
  level: number;
  streak: number;
  todayLessons: number;
  todayTrades: number;
  todayProfitableTrades: number;
}

export const dailyMissions: Mission[] = [
  {
    id: 'daily-lesson',
    title: 'Knowledge Seeker',
    description: 'Complete 1 lesson today',
    icon: '📚',
    type: 'daily',
    target: 1,
    xpReward: 25,
    coinReward: 50,
    checkProgress: (s) => s.todayLessons,
  },
  {
    id: 'daily-3trades',
    title: 'Active Trader',
    description: 'Make 3 trades today',
    icon: '📈',
    type: 'daily',
    target: 3,
    xpReward: 30,
    coinReward: 75,
    checkProgress: (s) => s.todayTrades,
  },
  {
    id: 'daily-profit',
    title: 'Green Day',
    description: 'Make 1 profitable trade today',
    icon: '💰',
    type: 'daily',
    target: 1,
    xpReward: 35,
    coinReward: 100,
    checkProgress: (s) => s.todayProfitableTrades,
  },
];

export const weeklyMissions: Mission[] = [
  {
    id: 'weekly-5lessons',
    title: 'Scholar',
    description: 'Complete 5 lessons this week',
    icon: '🎓',
    type: 'weekly',
    target: 5,
    xpReward: 100,
    coinReward: 250,
    checkProgress: (s) => s.completedLessons.length,
  },
  {
    id: 'weekly-10trades',
    title: 'Market Warrior',
    description: 'Execute 10 trades this week',
    icon: '⚔️',
    type: 'weekly',
    target: 10,
    xpReward: 120,
    coinReward: 300,
    checkProgress: (s) => s.tradeHistory.length,
  },
  {
    id: 'weekly-diversify',
    title: 'Diversifier',
    description: 'Hold 3 different assets',
    icon: '🌈',
    type: 'weekly',
    target: 3,
    xpReward: 80,
    coinReward: 200,
    checkProgress: (s) => s.holdings.length,
  },
];

export const achievementMissions: Mission[] = [
  {
    id: 'mission-breakout',
    title: 'Breakout Hunter',
    description: 'Complete 3 profitable trades',
    icon: '🎯',
    type: 'achievement',
    target: 3,
    xpReward: 75,
    coinReward: 200,
    checkProgress: (s) => s.tradeHistory.filter((t: any) => t.pnl && t.pnl > 0).length,
  },
  {
    id: 'mission-portfolio-1k',
    title: 'Portfolio Builder',
    description: 'Grow portfolio to 2,000 coins value',
    icon: '🏗️',
    type: 'achievement',
    target: 2000,
    xpReward: 100,
    coinReward: 300,
    checkProgress: (s) => s.holdings.reduce((sum: number, h: any) => sum + h.quantity * h.avgPrice, 0),
  },
  {
    id: 'mission-streak-5',
    title: 'Streak Master',
    description: 'Maintain a 5-day streak',
    icon: '🔥',
    type: 'achievement',
    target: 5,
    xpReward: 150,
    coinReward: 500,
    checkProgress: (s) => s.streak,
  },
  {
    id: 'mission-level-10',
    title: 'Trading Expert',
    description: 'Reach Level 10',
    icon: '⭐',
    type: 'achievement',
    target: 10,
    xpReward: 200,
    coinReward: 750,
    checkProgress: (s) => s.level,
  },
  {
    id: 'mission-rich-5k',
    title: 'Wealthy Trader',
    description: 'Accumulate 5,000 coins',
    icon: '💎',
    type: 'achievement',
    target: 5000,
    xpReward: 150,
    coinReward: 0,
    checkProgress: (s) => s.coins,
  },
  {
    id: 'mission-all-lessons',
    title: 'Complete Scholar',
    description: 'Complete all available lessons',
    icon: '🏆',
    type: 'achievement',
    target: 30,
    xpReward: 500,
    coinReward: 1000,
    checkProgress: (s) => s.completedLessons.length,
  },
];
