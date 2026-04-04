import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  module: string;
  content: string;
  quiz: QuizQuestion[];
  xpReward: number;
  coinReward: number;
  requiredLevel: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Trade {
  id: string;
  asset: string;
  type: 'buy' | 'sell';
  quantity: number;
  entryPrice: number;
  exitPrice?: number;
  timestamp: number;
  status: 'open' | 'closed';
  pnl?: number;
}

export interface Holding {
  asset: string;
  quantity: number;
  avgPrice: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

interface GameState {
  // User progress
  xp: number;
  level: number;
  coins: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: string[];
  
  // Trading
  holdings: Holding[];
  tradeHistory: Trade[];
  
  // Achievements
  achievements: Achievement[];
  
  // Actions
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  completeLesson: (lessonId: string) => void;
  updateStreak: () => void;
  executeTrade: (trade: Omit<Trade, 'id' | 'timestamp' | 'status'>) => void;
  closeTrade: (tradeId: string, exitPrice: number) => void;
  unlockAchievement: (achievementId: string) => void;
  buyAsset: (asset: string, quantity: number, price: number) => boolean;
  sellAsset: (asset: string, quantity: number, price: number) => boolean;
}

const XP_PER_LEVEL = 100;

function calculateLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      level: 1,
      coins: 1000,
      streak: 0,
      lastActiveDate: null,
      completedLessons: [],
      holdings: [],
      tradeHistory: [],
      achievements: [],

      addXP: (amount) =>
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = calculateLevel(newXP);
          const leveledUp = newLevel > state.level;
          return {
            xp: newXP,
            level: newLevel,
            coins: leveledUp ? state.coins + 50 * newLevel : state.coins,
          };
        }),

      addCoins: (amount) =>
        set((state) => ({ coins: state.coins + amount })),

      spendCoins: (amount) => {
        const state = get();
        if (state.coins < amount) return false;
        set({ coins: state.coins - amount });
        return true;
      },

      completeLesson: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
        })),

      updateStreak: () =>
        set((state) => {
          const today = new Date().toDateString();
          if (state.lastActiveDate === today) return state;
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          const newStreak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
          return { streak: newStreak, lastActiveDate: today };
        }),

      executeTrade: (trade) =>
        set((state) => ({
          tradeHistory: [
            ...state.tradeHistory,
            {
              ...trade,
              id: crypto.randomUUID(),
              timestamp: Date.now(),
              status: 'open' as const,
            },
          ],
        })),

      closeTrade: (tradeId, exitPrice) =>
        set((state) => ({
          tradeHistory: state.tradeHistory.map((t) =>
            t.id === tradeId
              ? {
                  ...t,
                  exitPrice,
                  status: 'closed' as const,
                  pnl: (exitPrice - t.entryPrice) * t.quantity * (t.type === 'buy' ? 1 : -1),
                }
              : t
          ),
        })),

      unlockAchievement: (achievementId) =>
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.id === achievementId ? { ...a, unlockedAt: Date.now() } : a
          ),
        })),

      buyAsset: (asset, quantity, price) => {
        const state = get();
        const cost = quantity * price;
        if (state.coins < cost) return false;
        
        const existing = state.holdings.find((h) => h.asset === asset);
        const newHoldings = existing
          ? state.holdings.map((h) =>
              h.asset === asset
                ? {
                    ...h,
                    quantity: h.quantity + quantity,
                    avgPrice: (h.avgPrice * h.quantity + price * quantity) / (h.quantity + quantity),
                  }
                : h
            )
          : [...state.holdings, { asset, quantity, avgPrice: price }];

        set({
          coins: state.coins - cost,
          holdings: newHoldings,
          tradeHistory: [
            ...state.tradeHistory,
            {
              id: crypto.randomUUID(),
              asset,
              type: 'buy',
              quantity,
              entryPrice: price,
              timestamp: Date.now(),
              status: 'closed',
              pnl: 0,
            },
          ],
        });
        return true;
      },

      sellAsset: (asset, quantity, price) => {
        const state = get();
        const holding = state.holdings.find((h) => h.asset === asset);
        if (!holding || holding.quantity < quantity) return false;

        const pnl = (price - holding.avgPrice) * quantity;
        const revenue = quantity * price;
        const newQuantity = holding.quantity - quantity;

        set({
          coins: state.coins + revenue,
          holdings: newQuantity === 0
            ? state.holdings.filter((h) => h.asset !== asset)
            : state.holdings.map((h) =>
                h.asset === asset ? { ...h, quantity: newQuantity } : h
              ),
          tradeHistory: [
            ...state.tradeHistory,
            {
              id: crypto.randomUUID(),
              asset,
              type: 'sell',
              quantity,
              entryPrice: holding.avgPrice,
              exitPrice: price,
              timestamp: Date.now(),
              status: 'closed',
              pnl,
            },
          ],
        });
        return true;
      },
    }),
    { name: 'tradecraft-game-store' }
  )
);
