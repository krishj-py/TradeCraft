import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

interface PriceChartProps {
  data: number[];
  height?: number;
}

export default function PriceChart({ data, height = 200 }: PriceChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const chartData = useMemo(() => {
    if (data.length < 2) return null;

    const min = Math.min(...data);
    const max = Math.max(...data);
    const padding = (max - min) * 0.1 || 1;
    const adjMin = min - padding;
    const adjMax = max + padding;
    const range = adjMax - adjMin;

    const chartW = 100;
    const chartH = 100;
    const step = chartW / (data.length - 1);

    const pts = data.map((p, i) => ({
      x: i * step,
      y: chartH - ((p - adjMin) / range) * chartH,
    }));

    const lineStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
    const fillStr = `0,${chartH} ${lineStr} ${chartW},${chartH}`;

    const gridLines = [0.25, 0.5, 0.75].map((pct) => ({
      y: chartH * (1 - pct),
      price: adjMin + range * pct,
    }));

    return {
      points: lineStr,
      fillPoints: fillStr,
      adjMin,
      adjMax,
      range,
      isUp: data[data.length - 1] >= data[0],
      gridLines,
      step,
    };
  }, [data]);

  if (!chartData) return null;

  const { points, fillPoints, adjMin, adjMax, range, isUp, gridLines, step } = chartData;
  const gradientId = isUp ? 'chartGradientUp' : 'chartGradientDown';
  const lineColor = isUp ? 'hsl(145, 100%, 45%)' : 'hsl(0, 72%, 51%)';
  const fillColorStart = isUp ? 'hsla(145, 100%, 45%, 0.25)' : 'hsla(0, 72%, 51%, 0.25)';
  const fillColorEnd = isUp ? 'hsla(145, 100%, 45%, 0)' : 'hsla(0, 72%, 51%, 0)';

  const hoverPrice = hoverIndex !== null ? data[hoverIndex] : null;
  const hoverX = hoverIndex !== null ? hoverIndex * step : null;
  const hoverY = hoverIndex !== null && hoverPrice !== null
    ? 100 - ((hoverPrice - adjMin) / range) * 100
    : null;

  return (
    <div className="relative" style={{ height }}>
      {/* Price labels */}
      <div className="absolute right-0 top-0 bottom-0 w-16 flex flex-col justify-between py-3 pointer-events-none z-10">
        {gridLines.slice().reverse().map((l, i) => (
          <span key={i} className="text-[10px] font-mono text-muted-foreground text-right pr-1">
            {l.price.toFixed(2)}
          </span>
        ))}
      </div>

      {/* Hover tooltip */}
      {hoverPrice !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-2 left-2 z-20 glass-card px-3 py-1.5 text-xs font-mono"
        >
          <span className={isUp ? 'text-profit' : 'text-loss'}>{hoverPrice.toFixed(2)}</span>
        </motion.div>
      )}

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full cursor-crosshair"
        preserveAspectRatio="none"
        onMouseLeave={() => setHoverIndex(null)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const idx = Math.round(x * (data.length - 1));
          setHoverIndex(Math.max(0, Math.min(data.length - 1, idx)));
        }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillColorStart} />
            <stop offset="100%" stopColor={fillColorEnd} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {gridLines.map((l, i) => (
          <line
            key={i}
            x1="0" y1={l.y} x2="100" y2={l.y}
            stroke="hsl(220, 14%, 18%)"
            strokeWidth="0.3"
            strokeDasharray="2,2"
          />
        ))}

        {/* Gradient fill */}
        <polygon points={fillPoints} fill={`url(#${gradientId})`} />

        {/* Price line */}
        <polyline
          fill="none"
          stroke={lineColor}
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          filter="url(#glow)"
        />

        {/* Hover crosshair */}
        {hoverX !== null && hoverY !== null && (
          <>
            <line x1={hoverX} y1="0" x2={hoverX} y2="100" stroke="hsl(210, 20%, 35%)" strokeWidth="0.2" strokeDasharray="1,1" />
            <line x1="0" y1={hoverY} x2="100" y2={hoverY} stroke="hsl(210, 20%, 35%)" strokeWidth="0.2" strokeDasharray="1,1" />
            <circle cx={hoverX} cy={hoverY} r="1.5" fill={lineColor} stroke="hsl(220, 20%, 7%)" strokeWidth="0.5" />
          </>
        )}
      </svg>
    </div>
  );
}
