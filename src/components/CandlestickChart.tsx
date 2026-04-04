import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CandleData, calculateRSI, calculateSMA, calculateEMA, calculateMACD, calculateBollingerBands } from '@/data/marketData';

interface CandlestickChartProps {
  candles: CandleData[];
  height?: number;
  showIndicators?: boolean;
}

type Indicator = 'sma20' | 'ema9' | 'ema21' | 'bollinger' | 'rsi' | 'macd';

export default function CandlestickChart({ candles, height = 300, showIndicators = true }: CandlestickChartProps) {
  const [activeIndicators, setActiveIndicators] = useState<Set<Indicator>>(new Set(['sma20']));
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const toggleIndicator = (ind: Indicator) => {
    setActiveIndicators((prev) => {
      const next = new Set(prev);
      if (next.has(ind)) next.delete(ind);
      else next.add(ind);
      return next;
    });
  };

  const hasSubChart = activeIndicators.has('rsi') || activeIndicators.has('macd');
  const mainChartHeight = hasSubChart ? 0.65 : 0.88;
  const subChartHeight = hasSubChart ? 0.25 : 0;
  const volumeHeight = 0.1;

  const chartData = useMemo(() => {
    if (candles.length < 2) return null;

    const closes = candles.map((c) => c.close);
    const allPrices = candles.flatMap((c) => [c.high, c.low]);
    const priceMin = Math.min(...allPrices);
    const priceMax = Math.max(...allPrices);
    const pricePadding = (priceMax - priceMin) * 0.08;
    const adjMin = priceMin - pricePadding;
    const adjMax = priceMax + pricePadding;
    const priceRange = adjMax - adjMin;

    const maxVol = Math.max(...candles.map((c) => c.volume));

    // Indicators
    const sma20 = activeIndicators.has('sma20') ? calculateSMA(closes, 20) : [];
    const ema9 = activeIndicators.has('ema9') ? calculateEMA(closes, 9) : [];
    const ema21 = activeIndicators.has('ema21') ? calculateEMA(closes, 21) : [];
    const bollinger = activeIndicators.has('bollinger') ? calculateBollingerBands(closes) : null;
    const rsi = activeIndicators.has('rsi') ? calculateRSI(closes) : [];
    const macd = activeIndicators.has('macd') ? calculateMACD(closes) : null;

    return { adjMin, adjMax, priceRange, maxVol, sma20, ema9, ema21, bollinger, rsi, macd };
  }, [candles, activeIndicators]);

  if (!chartData) return null;

  const { adjMin, priceRange, maxVol, sma20, ema9, ema21, bollinger, rsi, macd } = chartData;
  const candleWidth = 100 / candles.length;
  const bodyWidth = candleWidth * 0.7;

  const priceToY = (price: number, chartH: number = 100) => {
    return chartH - ((price - adjMin) / priceRange) * chartH;
  };

  const indicatorLine = (data: number[], color: string, chartH: number = 100) => {
    if (data.length === 0) return null;
    const pts = data
      .map((v, i) => `${i * candleWidth + candleWidth / 2},${priceToY(v, chartH)}`)
      .join(' ');
    return (
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="0.4"
        strokeLinecap="round"
        points={pts}
        opacity="0.8"
      />
    );
  };

  const hoverCandle = hoverIndex !== null ? candles[hoverIndex] : null;

  const indicators: { key: Indicator; label: string; color: string }[] = [
    { key: 'sma20', label: 'SMA 20', color: '#f59e0b' },
    { key: 'ema9', label: 'EMA 9', color: '#3b82f6' },
    { key: 'ema21', label: 'EMA 21', color: '#8b5cf6' },
    { key: 'bollinger', label: 'BB', color: '#06b6d4' },
    { key: 'rsi', label: 'RSI', color: '#f97316' },
    { key: 'macd', label: 'MACD', color: '#10b981' },
  ];

  return (
    <div className="space-y-2">
      {/* Indicator toggles */}
      {showIndicators && (
        <div className="flex gap-1.5 flex-wrap">
          {indicators.map((ind) => (
            <button
              key={ind.key}
              onClick={() => toggleIndicator(ind.key)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors border ${
                activeIndicators.has(ind.key)
                  ? 'border-primary/50 bg-primary/10 text-foreground'
                  : 'border-border/50 text-muted-foreground hover:text-foreground'
              }`}
              style={activeIndicators.has(ind.key) ? { borderColor: ind.color + '80', color: ind.color } : {}}
            >
              {ind.label}
            </button>
          ))}
        </div>
      )}

      {/* Hover info */}
      {hoverCandle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-3 text-[10px] font-mono"
        >
          <span className="text-muted-foreground">O: <span className="text-foreground">{hoverCandle.open.toFixed(2)}</span></span>
          <span className="text-muted-foreground">H: <span className="text-profit">{hoverCandle.high.toFixed(2)}</span></span>
          <span className="text-muted-foreground">L: <span className="text-loss">{hoverCandle.low.toFixed(2)}</span></span>
          <span className="text-muted-foreground">C: <span className={hoverCandle.close >= hoverCandle.open ? 'text-profit' : 'text-loss'}>{hoverCandle.close.toFixed(2)}</span></span>
          <span className="text-muted-foreground">V: <span className="text-foreground">{(hoverCandle.volume / 1000).toFixed(0)}K</span></span>
        </motion.div>
      )}

      <div className="relative" style={{ height }}>
        <svg
          viewBox={`0 0 100 ${100 + (hasSubChart ? 35 : 0)}`}
          className="w-full h-full cursor-crosshair"
          preserveAspectRatio="none"
          onMouseLeave={() => setHoverIndex(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const idx = Math.floor(x * candles.length);
            setHoverIndex(Math.max(0, Math.min(candles.length - 1, idx)));
          }}
        >
          {/* Main price chart area */}
          <g>
            {/* Grid lines */}
            {[0.25, 0.5, 0.75].map((pct) => {
              const y = 100 * mainChartHeight * (1 - pct);
              return (
                <line key={pct} x1="0" y1={y} x2="100" y2={y}
                  stroke="hsl(220, 14%, 15%)" strokeWidth="0.2" strokeDasharray="1,1" />
              );
            })}

            {/* Bollinger Bands fill */}
            {bollinger && (
              <polygon
                points={
                  bollinger.upper.map((v, i) => `${i * candleWidth + candleWidth / 2},${priceToY(v, 100 * mainChartHeight)}`).join(' ') +
                  ' ' +
                  [...bollinger.lower].reverse().map((v, i) => `${(bollinger.lower.length - 1 - i) * candleWidth + candleWidth / 2},${priceToY(v, 100 * mainChartHeight)}`).join(' ')
                }
                fill="hsla(190, 80%, 50%, 0.08)"
                stroke="none"
              />
            )}

            {/* Bollinger lines */}
            {bollinger && (
              <>
                {indicatorLine(bollinger.upper, '#06b6d480', 100 * mainChartHeight)}
                {indicatorLine(bollinger.middle, '#06b6d4', 100 * mainChartHeight)}
                {indicatorLine(bollinger.lower, '#06b6d480', 100 * mainChartHeight)}
              </>
            )}

            {/* Indicator lines */}
            {indicatorLine(sma20, '#f59e0b', 100 * mainChartHeight)}
            {indicatorLine(ema9, '#3b82f6', 100 * mainChartHeight)}
            {indicatorLine(ema21, '#8b5cf6', 100 * mainChartHeight)}

            {/* Candlesticks */}
            {candles.map((c, i) => {
              const x = i * candleWidth + candleWidth / 2;
              const isUp = c.close >= c.open;
              const color = isUp ? 'hsl(145, 100%, 45%)' : 'hsl(0, 72%, 51%)';
              const bodyTop = priceToY(Math.max(c.open, c.close), 100 * mainChartHeight);
              const bodyBottom = priceToY(Math.min(c.open, c.close), 100 * mainChartHeight);
              const wickTop = priceToY(c.high, 100 * mainChartHeight);
              const wickBottom = priceToY(c.low, 100 * mainChartHeight);
              const bodyH = Math.max(0.3, bodyBottom - bodyTop);

              return (
                <g key={i}>
                  {/* Wick */}
                  <line x1={x} y1={wickTop} x2={x} y2={wickBottom} stroke={color} strokeWidth="0.2" />
                  {/* Body */}
                  <rect
                    x={x - bodyWidth / 2}
                    y={bodyTop}
                    width={bodyWidth}
                    height={bodyH}
                    fill={isUp ? color : color}
                    opacity={isUp ? 0.9 : 0.9}
                    rx="0.1"
                  />
                </g>
              );
            })}

            {/* Volume bars at bottom of main chart */}
            {candles.map((c, i) => {
              const x = i * candleWidth + candleWidth / 2;
              const isUp = c.close >= c.open;
              const volH = (c.volume / maxVol) * 100 * volumeHeight;
              const volY = 100 * mainChartHeight - volH;
              return (
                <rect
                  key={`vol-${i}`}
                  x={x - bodyWidth / 2}
                  y={volY}
                  width={bodyWidth}
                  height={volH}
                  fill={isUp ? 'hsla(145, 100%, 45%, 0.2)' : 'hsla(0, 72%, 51%, 0.2)'}
                  rx="0.1"
                />
              );
            })}

            {/* Hover line */}
            {hoverIndex !== null && (
              <line
                x1={hoverIndex * candleWidth + candleWidth / 2}
                y1="0"
                x2={hoverIndex * candleWidth + candleWidth / 2}
                y2={100 * mainChartHeight}
                stroke="hsl(210, 20%, 40%)"
                strokeWidth="0.2"
                strokeDasharray="1,1"
              />
            )}
          </g>

          {/* RSI Sub-chart */}
          {activeIndicators.has('rsi') && rsi.length > 0 && (
            <g transform={`translate(0, ${100 * mainChartHeight + 5})`}>
              {/* RSI background */}
              <rect x="0" y="0" width="100" height={100 * subChartHeight} fill="hsla(220, 18%, 8%, 0.5)" rx="0.5" />
              
              {/* 70/30 lines */}
              <line x1="0" y1={100 * subChartHeight * 0.3} x2="100" y2={100 * subChartHeight * 0.3}
                stroke="hsla(0, 72%, 51%, 0.3)" strokeWidth="0.2" strokeDasharray="1,1" />
              <line x1="0" y1={100 * subChartHeight * 0.7} x2="100" y2={100 * subChartHeight * 0.7}
                stroke="hsla(145, 100%, 45%, 0.3)" strokeWidth="0.2" strokeDasharray="1,1" />
              <line x1="0" y1={100 * subChartHeight * 0.5} x2="100" y2={100 * subChartHeight * 0.5}
                stroke="hsla(220, 14%, 25%, 0.5)" strokeWidth="0.15" strokeDasharray="1,1" />

              {/* RSI line */}
              <polyline
                fill="none"
                stroke="#f97316"
                strokeWidth="0.5"
                strokeLinecap="round"
                points={rsi.map((v, i) => `${i * candleWidth + candleWidth / 2},${100 * subChartHeight * (1 - v / 100)}`).join(' ')}
              />

              {/* Labels */}
              <text x="1" y={100 * subChartHeight * 0.3 - 0.5} fill="#ef4444" fontSize="2" fontFamily="monospace">70</text>
              <text x="1" y={100 * subChartHeight * 0.7 + 2.5} fill="#22c55e" fontSize="2" fontFamily="monospace">30</text>
              <text x="1" y="3" fill="#f97316" fontSize="2.5" fontFamily="monospace" fontWeight="bold">RSI</text>
            </g>
          )}

          {/* MACD Sub-chart */}
          {activeIndicators.has('macd') && macd && !activeIndicators.has('rsi') && (
            <g transform={`translate(0, ${100 * mainChartHeight + 5})`}>
              <rect x="0" y="0" width="100" height={100 * subChartHeight} fill="hsla(220, 18%, 8%, 0.5)" rx="0.5" />
              
              {/* Zero line */}
              <line x1="0" y1={100 * subChartHeight * 0.5} x2="100" y2={100 * subChartHeight * 0.5}
                stroke="hsla(220, 14%, 30%, 0.5)" strokeWidth="0.2" />

              {/* MACD histogram */}
              {(() => {
                const maxH = Math.max(...macd.histogram.map(Math.abs)) || 1;
                return macd.histogram.map((v, i) => {
                  const barH = (Math.abs(v) / maxH) * 100 * subChartHeight * 0.4;
                  const y = v >= 0 ? 100 * subChartHeight * 0.5 - barH : 100 * subChartHeight * 0.5;
                  return (
                    <rect
                      key={i}
                      x={i * candleWidth + candleWidth * 0.2}
                      y={y}
                      width={candleWidth * 0.6}
                      height={barH}
                      fill={v >= 0 ? 'hsla(145, 100%, 45%, 0.4)' : 'hsla(0, 72%, 51%, 0.4)'}
                      rx="0.1"
                    />
                  );
                });
              })()}

              {/* MACD & Signal lines */}
              {(() => {
                const allVals = [...macd.macd, ...macd.signal];
                const maxV = Math.max(...allVals.map(Math.abs)) || 1;
                const scale = (v: number) => 100 * subChartHeight * 0.5 - (v / maxV) * 100 * subChartHeight * 0.4;
                return (
                  <>
                    <polyline fill="none" stroke="#10b981" strokeWidth="0.4"
                      points={macd.macd.map((v, i) => `${i * candleWidth + candleWidth / 2},${scale(v)}`).join(' ')} />
                    <polyline fill="none" stroke="#f97316" strokeWidth="0.4"
                      points={macd.signal.map((v, i) => `${i * candleWidth + candleWidth / 2},${scale(v)}`).join(' ')} />
                  </>
                );
              })()}

              <text x="1" y="3" fill="#10b981" fontSize="2.5" fontFamily="monospace" fontWeight="bold">MACD</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
