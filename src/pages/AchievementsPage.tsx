import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { lessons } from '@/data/lessons';
import { Trophy, Star, Zap, BookOpen, TrendingUp, Target, Flame, Coins, Medal, Shield } from 'lucide-react';
import MissionsPanel from '@/components/MissionsPanel';

interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  check: (state: { completedLessons: string[]; level: number; coins: number; streak: number; tradeHistory: any[] }) => boolean;
}

const achievementDefs: AchievementDef[] = [
  { id: 'first-lesson', title: 'First Steps', description: 'Complete your first lesson', icon: <BookOpen className="w-5 h-5" />, check: (s) => s.completedLessons.length >= 1 },
  { id: 'five-lessons', title: 'Quick Learner', description: 'Complete 5 lessons', icon: <Star className="w-5 h-5" />, check: (s) => s.completedLessons.length >= 5 },
  { id: 'ten-lessons', title: 'Knowledge Seeker', description: 'Complete 10 lessons', icon: <Medal className="w-5 h-5" />, check: (s) => s.completedLessons.length >= 10 },
  { id: 'all-lessons', title: 'Scholar', description: 'Complete all available lessons', icon: <Star className="w-5 h-5" />, check: (s) => s.completedLessons.length >= lessons.length },
  { id: 'level-3', title: 'Apprentice', description: 'Reach Level 3', icon: <Zap className="w-5 h-5" />, check: (s) => s.level >= 3 },
  { id: 'level-5', title: 'Rising Trader', description: 'Reach Level 5', icon: <Zap className="w-5 h-5" />, check: (s) => s.level >= 5 },
  { id: 'level-10', title: 'Pro Trader', description: 'Reach Level 10', icon: <Trophy className="w-5 h-5" />, check: (s) => s.level >= 10 },
  { id: 'first-trade', title: 'Market Debut', description: 'Make your first trade', icon: <TrendingUp className="w-5 h-5" />, check: (s) => s.tradeHistory.length >= 1 },
  { id: '10-trades', title: 'Active Trader', description: 'Complete 10 trades', icon: <Target className="w-5 h-5" />, check: (s) => s.tradeHistory.length >= 10 },
  { id: '50-trades', title: 'Market Veteran', description: 'Complete 50 trades', icon: <Shield className="w-5 h-5" />, check: (s) => s.tradeHistory.length >= 50 },
  { id: 'streak-3', title: 'Consistent', description: 'Maintain a 3-day streak', icon: <Flame className="w-5 h-5" />, check: (s) => s.streak >= 3 },
  { id: 'streak-7', title: 'Dedicated', description: 'Maintain a 7-day streak', icon: <Flame className="w-5 h-5" />, check: (s) => s.streak >= 7 },
  { id: 'streak-14', title: 'Unstoppable', description: 'Maintain a 14-day streak', icon: <Flame className="w-5 h-5" />, check: (s) => s.streak >= 14 },
  { id: 'rich-2k', title: 'Coin Collector', description: 'Accumulate 2,000 coins', icon: <Coins className="w-5 h-5" />, check: (s) => s.coins >= 2000 },
  { id: 'rich-5k', title: 'Wealthy Trader', description: 'Accumulate 5,000 coins', icon: <Coins className="w-5 h-5" />, check: (s) => s.coins >= 5000 },
  { id: 'rich-10k', title: 'Market Mogul', description: 'Accumulate 10,000 coins', icon: <Trophy className="w-5 h-5" />, check: (s) => s.coins >= 10000 },
  { id: 'profitable', title: 'In the Green', description: 'Have positive total P&L', icon: <TrendingUp className="w-5 h-5" />, check: (s) => s.tradeHistory.filter(t => t.pnl && t.pnl > 0).length >= 3 },
];

export default function AchievementsPage() {
  const { completedLessons, level, coins, streak, tradeHistory, xp } = useGameStore();
  const state = { completedLessons, level, coins, streak, tradeHistory };
  const xpInLevel = xp % 100;

  const unlocked = achievementDefs.filter((a) => a.check(state));
  const locked = achievementDefs.filter((a) => !a.check(state));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Rewards & Achievements 🏆</h1>
        <p className="text-muted-foreground text-sm mt-1">{unlocked.length}/{achievementDefs.length} unlocked</p>
      </motion.div>

      {/* Level Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card p-6 glow-green text-center">
        <p className="text-sm text-muted-foreground mb-1">Current Level</p>
        <p className="font-mono text-5xl font-bold text-primary">{level}</p>
        <div className="w-full h-2 bg-muted rounded-full mt-3 max-w-xs mx-auto">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${xpInLevel}%` }} />
        </div>
        <p className="text-xs text-muted-foreground mt-2">{xpInLevel}/100 XP to next level</p>
      </motion.div>

      {/* Missions */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Missions & Challenges</h2>
        <MissionsPanel />
      </div>

      {/* Unlocked */}
      {unlocked.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unlocked ✨</h2>
          {unlocked.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 flex items-center gap-4 glow-green">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">{a.icon}</div>
              <div>
                <p className="font-semibold text-sm">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Locked 🔒</h2>
          {locked.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 flex items-center gap-4 opacity-40">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">{a.icon}</div>
              <div>
                <p className="font-semibold text-sm">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
