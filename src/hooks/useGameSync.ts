import { useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useGameStore } from '@/store/gameStore';
import { supabase } from '@/integrations/supabase/client';

export function useGameSync() {
  const { user } = useAuth();
  const loaded = useRef(false);
  const store = useGameStore;

  // Load game state from DB on login
  useEffect(() => {
    if (!user || loaded.current) return;

    async function loadState() {
      const { data } = await supabase
        .from('game_state')
        .select('*')
        .eq('user_id', user!.id)
        .maybeSingle();

      if (data) {
        useGameStore.setState({
          xp: data.xp,
          level: data.level,
          coins: data.coins,
          streak: data.streak,
          lastActiveDate: data.last_active_date,
          completedLessons: data.completed_lessons || [],
          holdings: (data.holdings as any[]) || [],
          tradeHistory: (data.trade_history as any[]) || [],
          achievements: (data.achievements as any[]) || [],
        });
      }
      loaded.current = true;
    }

    loadState();
  }, [user]);

  // Save game state to DB on changes (debounced)
  useEffect(() => {
    if (!user) return;

    const unsub = store.subscribe((state) => {
      // Debounce saves
      clearTimeout((window as any).__gameSaveTimeout);
      (window as any).__gameSaveTimeout = setTimeout(async () => {
        await supabase.from('game_state').upsert({
          user_id: user.id,
          xp: state.xp,
          level: state.level,
          coins: state.coins,
          streak: state.streak,
          last_active_date: state.lastActiveDate,
          completed_lessons: state.completedLessons,
          holdings: state.holdings as any,
          trade_history: state.tradeHistory as any,
          achievements: state.achievements as any,
        }, { onConflict: 'user_id' });

        // Update leaderboard
        const totalPnL = state.tradeHistory
          .filter((t: any) => t.pnl !== undefined)
          .reduce((sum: number, t: any) => sum + (t.pnl || 0), 0);
        const totalTrades = state.tradeHistory.length;
        const wins = state.tradeHistory.filter((t: any) => t.pnl && t.pnl > 0).length;
        const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0;
        const portfolioValue = state.holdings.reduce(
          (sum: number, h: any) => sum + h.quantity * h.avgPrice, 0
        );

        const { data: profile } = await supabase
          .from('profiles')
          .select('display_name')
          .eq('user_id', user.id)
          .maybeSingle();

        await supabase.from('leaderboard').upsert({
          user_id: user.id,
          display_name: profile?.display_name || 'Trader',
          total_profit: totalPnL,
          total_trades: totalTrades,
          win_rate: winRate,
          portfolio_value: portfolioValue,
          level: state.level,
          xp: state.xp,
        }, { onConflict: 'user_id' });
      }, 2000);
    });

    return unsub;
  }, [user]);

  // Reset loaded flag on logout
  useEffect(() => {
    if (!user) {
      loaded.current = false;
    }
  }, [user]);
}
