import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Target, Medal, Crown, Star } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';

type SortBy = 'total_profit' | 'portfolio_value' | 'xp' | 'win_rate';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [sortBy, setSortBy] = useState<SortBy>('total_profit');

  const { data: leaderboard = [], isLoading } = useQuery({
    queryKey: ['leaderboard', sortBy],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order(sortBy, { ascending: false })
        .limit(50);
      if (error) throw error;
      return data;
    },
    refetchInterval: 15000,
  });

  const userRank = leaderboard.findIndex((e) => e.user_id === user?.id) + 1;

  const sortOptions: { key: SortBy; label: string; icon: string }[] = [
    { key: 'total_profit', label: 'Profit', icon: '💰' },
    { key: 'portfolio_value', label: 'Portfolio', icon: '📊' },
    { key: 'xp', label: 'XP', icon: '⚡' },
    { key: 'win_rate', label: 'Win Rate', icon: '🎯' },
  ];

  function getRankIcon(rank: number) {
    if (rank === 1) return <Crown className="w-5 h-5 text-coin" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-accent" />;
    return <span className="w-5 h-5 flex items-center justify-center text-xs font-mono text-muted-foreground">{rank}</span>;
  }

  function formatValue(entry: any) {
    if (sortBy === 'total_profit') return `${entry.total_profit >= 0 ? '+' : ''}${Number(entry.total_profit).toFixed(0)}`;
    if (sortBy === 'portfolio_value') return Number(entry.portfolio_value).toFixed(0);
    if (sortBy === 'xp') return `${entry.xp} XP`;
    if (sortBy === 'win_rate') return `${Number(entry.win_rate).toFixed(1)}%`;
    return '';
  }

  return (
    <div className="space-y-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Leaderboard 🏆</h1>
        <p className="text-muted-foreground text-sm mt-1">Compete with other traders worldwide.</p>
      </motion.div>

      {/* Your Rank */}
      {user && userRank > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 glow-green">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Your Rank</p>
                <p className="text-xs text-muted-foreground">Keep trading to climb!</p>
              </div>
            </div>
            <span className="text-2xl font-bold font-mono text-primary">#{userRank}</span>
          </div>
        </motion.div>
      )}

      {/* Sort Options */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {sortOptions.map((opt) => (
          <button
            key={opt.key}
            onClick={() => setSortBy(opt.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              sortBy === opt.key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {opt.icon} {opt.label}
          </button>
        ))}
      </div>

      {/* Leaderboard List */}
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="glass-card p-4 animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="glass-card p-8 text-center">
          <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No traders yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {leaderboard.map((entry, i) => {
            const rank = i + 1;
            const isYou = entry.user_id === user?.id;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`glass-card p-3 flex items-center gap-3 ${
                  isYou ? 'border-primary/50 glow-green' : ''
                } ${rank <= 3 ? 'border-yellow-500/20' : ''}`}
              >
                <div className="w-8 flex justify-center">{getRankIcon(rank)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm truncate">
                      {entry.display_name}
                      {isYou && <span className="text-primary text-xs ml-1">(You)</span>}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Lv.{entry.level} · {entry.total_trades} trades
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-mono text-sm font-semibold ${
                    sortBy === 'total_profit'
                      ? Number(entry.total_profit) >= 0 ? 'text-profit' : 'text-loss'
                      : 'text-foreground'
                  }`}>
                    {formatValue(entry)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
