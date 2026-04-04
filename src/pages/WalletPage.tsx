import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function WalletPage() {
  const { coins, tradeHistory, holdings } = useGameStore();

  const totalPnL = tradeHistory
    .filter((t) => t.pnl !== undefined)
    .reduce((sum, t) => sum + (t.pnl || 0), 0);

  const wins = tradeHistory.filter((t) => t.pnl !== undefined && t.pnl > 0).length;
  const losses = tradeHistory.filter((t) => t.pnl !== undefined && t.pnl < 0).length;

  const recentTrades = [...tradeHistory].reverse().slice(0, 20);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Wallet 💰</h1>
        <p className="text-muted-foreground text-sm mt-1">Your coin balance and trading history.</p>
      </motion.div>

      {/* Balance Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card p-6 glow-coin text-center">
        <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
        <p className="font-mono text-4xl font-bold gradient-text-coin">🪙 {coins.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground mt-2">Platform coins · Not real currency</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-3 text-center">
          <p className={`font-mono font-bold text-lg ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
            {totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(0)}
          </p>
          <p className="text-xs text-muted-foreground">Total P&L</p>
        </div>
        <div className="glass-card p-3 text-center">
          <p className="font-mono font-bold text-lg text-profit">{wins}</p>
          <p className="text-xs text-muted-foreground">Winning</p>
        </div>
        <div className="glass-card p-3 text-center">
          <p className="font-mono font-bold text-lg text-loss">{losses}</p>
          <p className="text-xs text-muted-foreground">Losing</p>
        </div>
      </div>

      {/* Holdings */}
      {holdings.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Current Holdings</h2>
          {holdings.map((h) => (
            <div key={h.asset} className="glass-card p-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">{h.asset}</p>
                <p className="text-xs text-muted-foreground">{h.quantity} units @ {h.avgPrice.toFixed(2)} avg</p>
              </div>
              <p className="font-mono text-sm">{(h.quantity * h.avgPrice).toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}

      {/* Trade History */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Trade History</h2>
        {recentTrades.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No trades yet. Start trading!</p>
        ) : (
          recentTrades.map((trade) => (
            <div key={trade.id} className="glass-card p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${trade.type === 'buy' ? 'bg-profit/10' : 'bg-loss/10'}`}>
                  {trade.type === 'buy' ? <ArrowUpRight className="w-4 h-4 text-profit" /> : <ArrowDownRight className="w-4 h-4 text-loss" />}
                </div>
                <div>
                  <p className="text-sm font-semibold">{trade.type === 'buy' ? 'Bought' : 'Sold'} {trade.asset}</p>
                  <p className="text-xs text-muted-foreground">{trade.quantity} × {trade.entryPrice.toFixed(2)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm">{(trade.quantity * trade.entryPrice).toFixed(2)}</p>
                {trade.pnl !== undefined && trade.pnl !== 0 && (
                  <p className={`text-xs font-mono ${trade.pnl >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
