import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { dailyMissions, weeklyMissions, achievementMissions, MissionCheckState } from '@/data/missions';
import { CheckCircle } from 'lucide-react';

interface MissionsPanelProps {
  compact?: boolean;
}

export default function MissionsPanel({ compact = false }: MissionsPanelProps) {
  const { completedLessons, tradeHistory, holdings, coins, level, streak, addXP, addCoins } = useGameStore();

  const today = new Date().toDateString();
  const todayLessons = 0; // Simplified — would track per-day in full implementation
  const todayTrades = tradeHistory.filter(
    (t) => new Date(t.timestamp).toDateString() === today
  ).length;
  const todayProfitableTrades = tradeHistory.filter(
    (t) => new Date(t.timestamp).toDateString() === today && t.pnl && t.pnl > 0
  ).length;

  const checkState: MissionCheckState = {
    completedLessons,
    tradeHistory,
    holdings,
    coins,
    level,
    streak,
    todayLessons,
    todayTrades,
    todayProfitableTrades,
  };

  const allMissions = compact
    ? [...dailyMissions, ...achievementMissions.slice(0, 2)]
    : [...dailyMissions, ...weeklyMissions, ...achievementMissions];

  const missionProgress = useMemo(() => {
    return allMissions.map((m) => {
      const progress = m.checkProgress(checkState);
      const completed = progress >= m.target;
      const pct = Math.min(100, (progress / m.target) * 100);
      return { ...m, progress, completed, pct };
    });
  }, [checkState, allMissions]);

  const groupedMissions = compact
    ? { 'Daily & Missions': missionProgress }
    : {
        '📅 Daily Challenges': missionProgress.filter((m) => m.type === 'daily'),
        '📆 Weekly Missions': missionProgress.filter((m) => m.type === 'weekly'),
        '🏆 Achievement Missions': missionProgress.filter((m) => m.type === 'achievement'),
      };

  return (
    <div className="space-y-4">
      {Object.entries(groupedMissions).map(([group, missions]) => (
        <div key={group} className="space-y-2">
          {!compact && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{group}</h3>
          )}
          {missions.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`glass-card p-3 flex items-center gap-3 ${m.completed ? 'border-profit/30' : ''}`}
            >
              <span className="text-lg">{m.completed ? '✅' : m.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-xs font-semibold ${m.completed ? 'text-profit' : ''}`}>{m.title}</p>
                  {m.completed && <CheckCircle className="w-3 h-3 text-profit" />}
                </div>
                <p className="text-[10px] text-muted-foreground">{m.description}</p>
                {/* Progress bar */}
                <div className="w-full h-1 bg-muted rounded-full mt-1">
                  <div
                    className={`h-full rounded-full transition-all ${m.completed ? 'bg-profit' : 'bg-primary'}`}
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[10px] font-mono text-muted-foreground">
                  {m.progress}/{m.target}
                </p>
                <p className="text-[10px] font-mono text-coin">+{m.coinReward}🪙</p>
              </div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}
