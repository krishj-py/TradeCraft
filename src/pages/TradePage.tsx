import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { BASE_ASSETS, generatePriceHistory, getSimulatedPrice, MarketAsset } from '@/data/marketData';
import { TrendingUp, TrendingDown, Minus, Plus, AlertTriangle, Info, BarChart3, Clock, ArrowUpDown } from 'lucide-react';
import PriceChart from '@/components/PriceChart';
import CandlestickChart from '@/components/CandlestickChart';
import { generateCandleData, CandleData } from '@/data/marketData';
import { toast } from 'sonner';

type OrderType = 'market' | 'limit' | 'stop-loss';

interface PendingOrder {
  id: string;
  asset: string;
  type: 'buy' | 'sell';
  orderType: OrderType;
  quantity: number;
  targetPrice: number;
  timestamp: number;
}

export default function TradePage() {
  const { coins, holdings, buyAsset, sellAsset } = useGameStore();
  const [assets, setAssets] = useState<MarketAsset[]>(BASE_ASSETS);
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [limitPrice, setLimitPrice] = useState('');
  const [stopPrice, setStopPrice] = useState('');
  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>([]);
  const [showOrderBook, setShowOrderBook] = useState(false);
  const [filterCategory, setFilterCategory] = useState<'all' | 'stock' | 'crypto' | 'forex'>('all');
  const [chartType, setChartType] = useState<'line' | 'candle'>('line');
  const [candleData, setCandleData] = useState<CandleData[]>([]);

  // Generate simulated order book
  const orderBook = useMemo(() => {
    if (!selectedAsset) return { bids: [], asks: [] };
    const price = selectedAsset.price;
    const bids = Array.from({ length: 8 }, (_, i) => ({
      price: price - (i + 1) * price * 0.002,
      quantity: Math.floor(Math.random() * 500) + 50,
      total: 0,
    }));
    const asks = Array.from({ length: 8 }, (_, i) => ({
      price: price + (i + 1) * price * 0.002,
      quantity: Math.floor(Math.random() * 500) + 50,
      total: 0,
    }));
    let bidTotal = 0;
    bids.forEach((b) => { bidTotal += b.quantity; b.total = bidTotal; });
    let askTotal = 0;
    asks.forEach((a) => { askTotal += a.quantity; a.total = askTotal; });
    return { bids, asks: asks.reverse() };
  }, [selectedAsset?.price]);

  // Market stats
  const marketStats = useMemo(() => {
    if (!selectedAsset || priceHistory.length < 2) return null;
    const high = Math.max(...priceHistory);
    const low = Math.min(...priceHistory);
    const avg = priceHistory.reduce((s, p) => s + p, 0) / priceHistory.length;
    const volatility = ((high - low) / avg * 100);
    const volume = Math.floor(Math.random() * 1000000) + 100000;
    return { high, low, avg, volatility, volume };
  }, [selectedAsset?.symbol, priceHistory]);

  // Update prices every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((a) => ({
          ...a,
          price: getSimulatedPrice(a.price, 0.008),
          change24h: a.change24h + (Math.random() - 0.5) * 0.3,
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Check pending orders against current prices
  useEffect(() => {
    if (pendingOrders.length === 0) return;
    setPendingOrders((orders) => {
      const remaining: PendingOrder[] = [];
      orders.forEach((order) => {
        const asset = assets.find((a) => a.symbol === order.asset);
        if (!asset) { remaining.push(order); return; }

        let shouldExecute = false;
        if (order.orderType === 'limit') {
          if (order.type === 'buy' && asset.price <= order.targetPrice) shouldExecute = true;
          if (order.type === 'sell' && asset.price >= order.targetPrice) shouldExecute = true;
        } else if (order.orderType === 'stop-loss') {
          if (order.type === 'sell' && asset.price <= order.targetPrice) shouldExecute = true;
        }

        if (shouldExecute) {
          if (order.type === 'buy') {
            const success = buyAsset(order.asset, order.quantity, asset.price);
            if (success) toast.success(`Limit buy executed: ${order.quantity} ${order.asset} @ ${asset.price.toFixed(2)}`);
          } else {
            const success = sellAsset(order.asset, order.quantity, asset.price);
            if (success) toast.success(`${order.orderType === 'stop-loss' ? 'Stop-loss' : 'Limit sell'} executed: ${order.quantity} ${order.asset} @ ${asset.price.toFixed(2)}`);
          }
        } else {
          remaining.push(order);
        }
      });
      return remaining;
    });
  }, [assets, pendingOrders.length, buyAsset, sellAsset]);

  // Update selected asset price and history
  useEffect(() => {
    if (selectedAsset) {
      const updated = assets.find((a) => a.symbol === selectedAsset.symbol);
      if (updated) {
        setSelectedAsset(updated);
        setPriceHistory((prev) => [...prev.slice(-59), updated.price]);
      }
    }
  }, [assets, selectedAsset?.symbol]);

  const selectAsset = useCallback((asset: MarketAsset) => {
    setSelectedAsset(asset);
    setPriceHistory(generatePriceHistory(asset.price, 60));
    setCandleData(generateCandleData(asset.price, 60));
    setQuantity(1);
    setOrderType('market');
    setLimitPrice('');
    setStopPrice('');
  }, []);

  const holding = selectedAsset ? holdings.find((h) => h.asset === selectedAsset.symbol) : null;
  const cost = selectedAsset ? quantity * (orderType === 'limit' ? (parseFloat(limitPrice) || selectedAsset.price) : selectedAsset.price) : 0;

  const tradingFee = cost * 0.001; // 0.1% fee
  const totalCost = cost + (tab === 'buy' ? tradingFee : -tradingFee);

  // P&L calculation for holding
  const holdingPnL = holding && selectedAsset
    ? (selectedAsset.price - holding.avgPrice) * holding.quantity
    : 0;
  const holdingPnLPercent = holding
    ? ((selectedAsset!.price - holding.avgPrice) / holding.avgPrice) * 100
    : 0;

  function handleTrade() {
    if (!selectedAsset) return;

    if (orderType === 'market') {
      if (tab === 'buy') {
        if (totalCost > coins) { toast.error('Insufficient coins'); return; }
        const success = buyAsset(selectedAsset.symbol, quantity, selectedAsset.price);
        if (success) toast.success(`Bought ${quantity} ${selectedAsset.symbol} @ ${selectedAsset.price.toFixed(2)}`);
      } else {
        if (!holding || holding.quantity < quantity) { toast.error('Insufficient holdings'); return; }
        const success = sellAsset(selectedAsset.symbol, quantity, selectedAsset.price);
        if (success) toast.success(`Sold ${quantity} ${selectedAsset.symbol} @ ${selectedAsset.price.toFixed(2)}`);
      }
    } else {
      const targetPrice = orderType === 'limit' ? parseFloat(limitPrice) : parseFloat(stopPrice);
      if (!targetPrice || targetPrice <= 0) { toast.error('Enter a valid price'); return; }
      setPendingOrders((prev) => [...prev, {
        id: crypto.randomUUID(),
        asset: selectedAsset.symbol,
        type: tab,
        orderType,
        quantity,
        targetPrice,
        timestamp: Date.now(),
      }]);
      toast.success(`${orderType === 'limit' ? 'Limit' : 'Stop-loss'} order placed: ${tab} ${quantity} ${selectedAsset.symbol} @ ${targetPrice.toFixed(2)}`);
    }
  }

  const filteredAssets = filterCategory === 'all' ? assets : assets.filter((a) => a.category === filterCategory);

  // ========== ASSET DETAIL VIEW ==========
  if (selectedAsset) {
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedAsset(null)} className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to market
        </button>

        {/* Price Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedAsset.icon}</span>
              <div>
                <h2 className="font-bold text-lg">{selectedAsset.symbol}</h2>
                <p className="text-xs text-muted-foreground">{selectedAsset.name}</p>
              </div>
            </div>
            <button
              onClick={() => setShowOrderBook(!showOrderBook)}
              className={`p-2 rounded-lg transition-colors ${showOrderBook ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-mono text-3xl font-bold">{selectedAsset.price.toFixed(2)}</span>
            <span className={`text-sm font-mono ${selectedAsset.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
              {selectedAsset.change24h >= 0 ? '+' : ''}{selectedAsset.change24h.toFixed(2)}%
            </span>
          </div>

          {/* Market Stats */}
          {marketStats && (
            <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-border/50">
              <div>
                <p className="text-[10px] text-muted-foreground">High</p>
                <p className="text-xs font-mono text-profit">{marketStats.high.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Low</p>
                <p className="text-xs font-mono text-loss">{marketStats.low.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Volatility</p>
                <p className="text-xs font-mono">{marketStats.volatility.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Volume</p>
                <p className="text-xs font-mono">{(marketStats.volume / 1000).toFixed(0)}K</p>
              </div>
            </div>
          )}

          {/* Chart Type Toggle & Chart */}
          <div className="mt-3 flex gap-1.5 px-4">
            <button onClick={() => setChartType('line')} className={`px-2 py-0.5 rounded text-[10px] font-mono ${chartType === 'line' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}>Line</button>
            <button onClick={() => setChartType('candle')} className={`px-2 py-0.5 rounded text-[10px] font-mono ${chartType === 'candle' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}>Candle</button>
          </div>
          <div className="mt-2 -mx-4 -mb-4 px-2 pb-2">
            {chartType === 'line' ? (
              <PriceChart data={priceHistory} height={200} />
            ) : (
              <CandlestickChart candles={candleData} height={280} />
            )}
          </div>
        </motion.div>

        {/* Order Book */}
        <AnimatePresence>
          {showOrderBook && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="glass-card p-4 overflow-hidden">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-primary" /> Order Book
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {/* Asks (sells) */}
                <div>
                  <p className="text-[10px] text-muted-foreground mb-1 flex justify-between"><span>Price</span><span>Qty</span></p>
                  {orderBook.asks.map((a, i) => (
                    <div key={i} className="flex justify-between text-xs font-mono py-0.5 relative">
                      <div className="absolute right-0 top-0 bottom-0 bg-loss/10" style={{ width: `${(a.quantity / (orderBook.asks[0]?.total || 1)) * 100}%` }} />
                      <span className="text-loss relative z-10">{a.price.toFixed(2)}</span>
                      <span className="text-muted-foreground relative z-10">{a.quantity}</span>
                    </div>
                  ))}
                </div>
                {/* Bids (buys) */}
                <div>
                  <p className="text-[10px] text-muted-foreground mb-1 flex justify-between"><span>Price</span><span>Qty</span></p>
                  {orderBook.bids.map((b, i) => (
                    <div key={i} className="flex justify-between text-xs font-mono py-0.5 relative">
                      <div className="absolute left-0 top-0 bottom-0 bg-profit/10" style={{ width: `${(b.quantity / (orderBook.bids[orderBook.bids.length - 1]?.total || 1)) * 100}%` }} />
                      <span className="text-profit relative z-10">{b.price.toFixed(2)}</span>
                      <span className="text-muted-foreground relative z-10">{b.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Holdings Info */}
        {holding && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-2">Your Position</h3>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-[10px] text-muted-foreground">Shares</p>
                <p className="font-mono text-sm font-semibold">{holding.quantity}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Avg Price</p>
                <p className="font-mono text-sm">{holding.avgPrice.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">P&L</p>
                <p className={`font-mono text-sm font-semibold ${holdingPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                  {holdingPnL >= 0 ? '+' : ''}{holdingPnL.toFixed(2)} ({holdingPnLPercent >= 0 ? '+' : ''}{holdingPnLPercent.toFixed(1)}%)
                </p>
              </div>
            </div>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${holdingPnL >= 0 ? 'bg-profit' : 'bg-loss'}`}
                style={{ width: `${Math.min(100, Math.abs(holdingPnLPercent) * 2 + 50)}%` }}
              />
            </div>
          </motion.div>
        )}

        {/* Order Panel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4 space-y-4">
          {/* Buy/Sell Toggle */}
          <div className="flex gap-2">
            {(['buy', 'sell'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  tab === t
                    ? t === 'buy' ? 'bg-profit text-primary-foreground' : 'bg-loss text-destructive-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {t === 'buy' ? 'Buy' : 'Sell'}
              </button>
            ))}
          </div>

          {/* Order Type */}
          <div className="flex gap-1.5">
            {([
              { key: 'market' as const, label: 'Market', icon: '⚡' },
              { key: 'limit' as const, label: 'Limit', icon: '🎯' },
              { key: 'stop-loss' as const, label: 'Stop-Loss', icon: '🛡️' },
            ]).map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setOrderType(key)}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  orderType === key ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>

          {/* Limit/Stop Price Input */}
          {orderType === 'limit' && (
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">
                Limit Price {tab === 'buy' ? '(buy at or below)' : '(sell at or above)'}
              </label>
              <input
                type="number"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder={selectedAsset.price.toFixed(2)}
                className="w-full bg-muted rounded-lg px-3 py-2 font-mono text-sm border border-border focus:border-primary focus:outline-none"
              />
            </div>
          )}
          {orderType === 'stop-loss' && tab === 'sell' && (
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Stop Price (sell if price drops to)</label>
              <input
                type="number"
                value={stopPrice}
                onChange={(e) => setStopPrice(e.target.value)}
                placeholder={(selectedAsset.price * 0.95).toFixed(2)}
                className="w-full bg-muted rounded-lg px-3 py-2 font-mono text-sm border border-border focus:border-primary focus:outline-none"
              />
            </div>
          )}
          {orderType === 'stop-loss' && tab === 'buy' && (
            <div className="flex items-center gap-2 p-2 bg-accent/10 rounded-lg">
              <Info className="w-4 h-4 text-accent flex-shrink-0" />
              <p className="text-xs text-muted-foreground">Stop-loss is only available for sell orders.</p>
            </div>
          )}

          {/* Quantity */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Quantity</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80">
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 bg-muted rounded-lg px-2 py-1 font-mono text-sm text-center border border-border focus:border-primary focus:outline-none"
                />
                <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            {/* Quick quantity buttons */}
            <div className="flex gap-1.5 mt-1">
              {[1, 5, 10, 25].map((q) => (
                <button key={q} onClick={() => setQuantity(q)} className={`flex-1 py-1 rounded text-xs font-mono transition-colors ${quantity === q ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>
                  {q}
                </button>
              ))}
              {tab === 'sell' && holding && (
                <button onClick={() => setQuantity(holding.quantity)} className="flex-1 py-1 rounded text-xs font-mono text-muted-foreground hover:bg-muted">
                  Max
                </button>
              )}
            </div>
          </div>

          {/* Cost Summary */}
          <div className="space-y-1.5 p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono">{cost.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Fee (0.1%)</span>
              <span className="font-mono text-muted-foreground">{tradingFee.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm font-semibold border-t border-border/50 pt-1.5">
              <span>Total</span>
              <span className="font-mono">{totalCost.toFixed(2)} coins</span>
            </div>
          </div>

          {/* Risk Warning */}
          {tab === 'buy' && cost > coins * 0.3 && (
            <div className="flex items-center gap-2 p-2 bg-accent/10 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-accent flex-shrink-0" />
              <p className="text-xs text-muted-foreground">This trade uses over 30% of your balance. Consider reducing position size.</p>
            </div>
          )}

          <div className="text-xs text-muted-foreground text-center">Balance: 🪙 {coins.toLocaleString()} coins</div>

          <button
            onClick={handleTrade}
            disabled={
              (orderType === 'stop-loss' && tab === 'buy') ||
              (tab === 'buy' && orderType === 'market' && totalCost > coins) ||
              (tab === 'sell' && (!holding || holding.quantity < 1))
            }
            className={`w-full py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed ${
              tab === 'buy' ? 'bg-profit text-primary-foreground' : 'bg-loss text-destructive-foreground'
            }`}
          >
            {orderType === 'market'
              ? tab === 'buy'
                ? totalCost > coins ? 'Insufficient Coins' : `Buy ${quantity} ${selectedAsset.symbol}`
                : !holding ? 'No Holdings' : `Sell ${Math.min(quantity, holding.quantity)} ${selectedAsset.symbol}`
              : `Place ${orderType === 'limit' ? 'Limit' : 'Stop-Loss'} Order`
            }
          </button>
        </motion.div>

        {/* Pending Orders */}
        {pendingOrders.filter((o) => o.asset === selectedAsset.symbol).length > 0 && (
          <div className="glass-card p-4 space-y-2">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" /> Pending Orders
            </h3>
            {pendingOrders.filter((o) => o.asset === selectedAsset.symbol).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                <div>
                  <p className="text-xs font-semibold">
                    <span className={order.type === 'buy' ? 'text-profit' : 'text-loss'}>
                      {order.type.toUpperCase()}
                    </span>
                    {' '}{order.quantity} @ {order.targetPrice.toFixed(2)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {order.orderType === 'limit' ? '🎯 Limit' : '🛡️ Stop-Loss'}
                  </p>
                </div>
                <button
                  onClick={() => setPendingOrders((prev) => prev.filter((o) => o.id !== order.id))}
                  className="text-xs text-loss hover:underline"
                >
                  Cancel
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ========== MARKET LIST VIEW ==========
  return (
    <div className="space-y-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Trade 📈</h1>
        <p className="text-muted-foreground text-sm mt-1">Buy and sell assets with your virtual coins.</p>
        <p className="text-xs text-coin mt-1">Balance: 🪙 {coins.toLocaleString()} coins</p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex gap-2">
        {(['all', 'stock', 'crypto', 'forex'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filterCategory === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat === 'all' ? '📊 All' : cat === 'stock' ? '📈 Stocks' : cat === 'crypto' ? '₿ Crypto' : '💱 Forex'}
          </button>
        ))}
      </div>

      {/* Pending Orders Summary */}
      {pendingOrders.length > 0 && (
        <div className="glass-card p-3">
          <p className="text-xs font-semibold flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-accent" />
            {pendingOrders.length} pending order{pendingOrders.length > 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* Holdings */}
      {holdings.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Your Holdings</h2>
          {holdings.map((h) => {
            const asset = assets.find((a) => a.symbol === h.asset);
            const currentPrice = asset?.price || h.avgPrice;
            const pnl = (currentPrice - h.avgPrice) * h.quantity;
            const pnlPercent = ((currentPrice - h.avgPrice) / h.avgPrice) * 100;
            return (
              <button
                key={h.asset}
                onClick={() => asset && selectAsset(asset)}
                className="w-full glass-card p-3 flex items-center justify-between hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{asset?.icon}</span>
                  <div className="text-left">
                    <p className="font-semibold text-sm">{h.asset}</p>
                    <p className="text-xs text-muted-foreground">{h.quantity} units · avg {h.avgPrice.toFixed(2)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm">{(currentPrice * h.quantity).toFixed(2)}</p>
                  <p className={`text-xs font-mono ${pnl >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {pnl >= 0 ? '+' : ''}{pnl.toFixed(2)} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(1)}%)
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Market */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Market {filterCategory !== 'all' && `· ${filterCategory === 'stock' ? 'Stocks' : 'Crypto'}`}
        </h2>
        {filteredAssets.map((asset, i) => (
          <motion.button
            key={asset.symbol}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => selectAsset(asset)}
            className="w-full glass-card p-3 flex items-center justify-between hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{asset.icon}</span>
              <div className="text-left">
                <p className="font-semibold text-sm">{asset.symbol}</p>
                <p className="text-xs text-muted-foreground">{asset.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm">{asset.price.toFixed(2)}</p>
              <p className={`text-xs font-mono flex items-center gap-0.5 justify-end ${asset.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
                {asset.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
