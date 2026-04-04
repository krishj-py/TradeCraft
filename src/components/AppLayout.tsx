import { NavLink as RouterNavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, TrendingUp, Wallet, Medal, LogOut, LogIn } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { useAuth } from '@/contexts/AuthContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/learn', icon: BookOpen, label: 'Learn' },
  { to: '/trade', icon: TrendingUp, label: 'Trade' },
  { to: '/leaderboard', icon: Medal, label: 'Rank' },
  { to: '/wallet', icon: Wallet, label: 'Wallet' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { coins, level, xp } = useGameStore();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const xpInLevel = xp % 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-border/50 px-4 py-3 flex items-center justify-between glass-card rounded-none">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold gradient-text-primary">TradeCraft</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-coin font-mono font-semibold">🪙 {coins.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-xp font-mono font-semibold">⚡ Lv.{level}</span>
            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-xp rounded-full transition-all" style={{ width: `${xpInLevel}%` }} />
            </div>
          </div>
          {user ? (
            <button
              onClick={signOut}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => navigate('/auth')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Guest Banner */}
      {!user && (
        <div className="bg-accent/10 border-b border-accent/20 px-4 py-2 text-center">
          <p className="text-xs text-muted-foreground">
            👋 You're browsing as a guest. <button onClick={() => navigate('/auth')} className="text-primary font-semibold hover:underline">Sign up</button> to save your progress and compete on the leaderboard!
          </p>
        </div>
      )}

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-20 px-4 py-6 max-w-5xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 inset-x-0 border-t border-border/50 glass-card rounded-none">
        <div className="flex justify-around items-center py-2 max-w-5xl mx-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <RouterNavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors text-xs ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </RouterNavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
