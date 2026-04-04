import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { lessons } from '@/data/lessons';
import { Flame, TrendingUp, BookOpen, Coins, Target, ChevronRight, Zap, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import MissionsPanel from '@/components/MissionsPanel';

export default function DashboardPage() {
  const { xp, level, coins, streak, completedLessons, holdings, tradeHistory, updateStreak } = useGameStore();
  const navigate = useNavigate();
  const xpInLevel = xp % 100;
  const totalLessons = lessons.length;
  const completedCount = completedLessons.length;

  useEffect(() => { updateStreak(); }, [updateStreak]);

  const totalPnL = tradeHistory
    .filter((t) => t.status === 'closed' && t.pnl !== undefined)
    .reduce((sum, t) => sum + (t.pnl || 0), 0);

  const portfolioValue = holdings.reduce((sum, h) => sum + h.quantity * h.avgPrice, 0);
  const nextLesson = lessons.find((l) => !completedLessons.includes(l.id) && l.requiredLevel <= level);
  const wins = tradeHistory.filter((t) => t.pnl && t.pnl > 0).length;
  const totalTrades = tradeHistory.length;
  const winRate = totalTrades > 0 ? ((wins / totalTrades) * 100).toFixed(0) : '0';

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Welcome back, Trader! 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">Your journey to trading mastery continues.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon="⚡" label="Level" value={`${level}`} sub={`${xpInLevel}/100 XP`} color="text-xp" delay={0.05}>
          <div className="w-full h-1.5 bg-muted rounded-full mt-2">
            <div className="h-full bg-xp rounded-full transition-all" style={{ width: `${xpInLevel}%` }} />
          </div>
        </StatCard>
        <StatCard icon="🪙" label="Coins" value={coins.toLocaleString()} color="text-coin" delay={0.1} />
        <StatCard icon="🔥" label="Streak" value={`${streak} day${streak !== 1 ? 's' : ''}`} color="text-streak" delay={0.15} />
        <StatCard icon="🎯" label="Win Rate" value={`${winRate}%`} sub={`${wins}W / ${totalTrades - wins}L`} color="text-primary" delay={0.2} />
      </div>

      {/* Streak Bonus Banner */}
      {streak >= 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-3 border-streak/30 flex items-center gap-3"
        >
          <span className="text-2xl">🔥</span>
          <div>
            <p className="text-sm font-semibold">{streak}-Day Streak Bonus!</p>
            <p className="text-xs text-muted-foreground">
              +{Math.min(streak * 5, 50)}% XP bonus on all activities
            </p>
          </div>
        </motion.div>
      )}

      {/* Next Lesson CTA */}
      {nextLesson && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          onClick={() => navigate('/learn')}
          className="w-full glass-card p-4 glow-green flex items-center gap-4 text-left hover:border-primary/50 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-primary font-semibold uppercase tracking-wider">Continue Learning</p>
            <p className="font-semibold mt-0.5">{nextLesson.title}</p>
            <p className="text-xs text-muted-foreground mt-0.5">+{nextLesson.xpReward} XP · +{nextLesson.coinReward} coins</p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </motion.button>
      )}

      {/* Missions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Missions & Challenges
          </h2>
          <button onClick={() => navigate('/achievements')} className="text-xs text-primary hover:underline">
            View all →
          </button>
        </div>
        <MissionsPanel compact />
      </motion.div>

      {/* Portfolio Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-card p-4 space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" /> Portfolio
          </h2>
          <button onClick={() => navigate('/trade')} className="text-xs text-primary hover:underline">
            Trade →
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Portfolio Value</p>
            <p className="font-mono font-semibold text-lg">{portfolioValue.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total P&L</p>
            <p className={`font-mono font-semibold text-lg ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
              {totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(2)}
            </p>
          </div>
        </div>
        {holdings.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-2">No holdings yet. Start trading!</p>
        )}
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { icon: <BookOpen className="w-5 h-5" />, label: 'Learn', to: '/learn' },
          { icon: <TrendingUp className="w-5 h-5" />, label: 'Trade', to: '/trade' },
          { icon: <Award className="w-5 h-5" />, label: 'Rewards', to: '/achievements' },
          { icon: <Zap className="w-5 h-5" />, label: 'Rank', to: '/leaderboard' },
        ].map(({ icon, label, to }) => (
          <motion.button
            key={label}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(to)}
            className="glass-card p-3 flex flex-col items-center gap-1.5 hover:border-primary/30 transition-colors"
          >
            <span className="text-primary">{icon}</span>
            <span className="text-[10px] font-medium">{label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function StatCard({
  icon, label, value, sub, color, delay, children,
}: {
  icon: string; label: string; value: string; sub?: string; color: string; delay: number; children?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card p-4"
    >
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <p className={`font-mono font-bold text-xl ${color}`}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      {children}
    </motion.div>
  );
}
