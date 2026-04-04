export interface MarketAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  category: 'stock' | 'crypto' | 'forex';
  icon: string;
}

const BASE_ASSETS: MarketAsset[] = [
  // Stocks
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change24h: 1.2, category: 'stock', icon: '🍎' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change24h: -0.8, category: 'stock', icon: '🔍' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change24h: 3.5, category: 'stock', icon: '⚡' },
  { symbol: 'MSFT', name: 'Microsoft', price: 378.20, change24h: 0.6, category: 'stock', icon: '💻' },
  { symbol: 'AMZN', name: 'Amazon', price: 178.30, change24h: -1.1, category: 'stock', icon: '📦' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.40, change24h: 4.2, category: 'stock', icon: '🎮' },
  { symbol: 'META', name: 'Meta Platforms', price: 505.60, change24h: 1.8, category: 'stock', icon: '👓' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 628.50, change24h: -0.3, category: 'stock', icon: '🎬' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 162.30, change24h: 2.7, category: 'stock', icon: '🔴' },
  { symbol: 'DIS', name: 'Walt Disney', price: 112.40, change24h: -1.5, category: 'stock', icon: '🏰' },
  { symbol: 'PYPL', name: 'PayPal Holdings', price: 63.20, change24h: 0.9, category: 'stock', icon: '💳' },
  { symbol: 'BA', name: 'Boeing Co.', price: 185.70, change24h: -2.1, category: 'stock', icon: '✈️' },
  { symbol: 'V', name: 'Visa Inc.', price: 278.90, change24h: 0.4, category: 'stock', icon: '💳' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 195.80, change24h: 1.1, category: 'stock', icon: '🏦' },
  { symbol: 'WMT', name: 'Walmart Inc.', price: 165.30, change24h: -0.5, category: 'stock', icon: '🛒' },
  { symbol: 'INTC', name: 'Intel Corp.', price: 42.60, change24h: -1.3, category: 'stock', icon: '🔵' },
  { symbol: 'CRM', name: 'Salesforce', price: 272.40, change24h: 1.6, category: 'stock', icon: '☁️' },
  { symbol: 'UBER', name: 'Uber Technologies', price: 75.30, change24h: 2.1, category: 'stock', icon: '🚗' },
  { symbol: 'SPOT', name: 'Spotify', price: 312.80, change24h: 0.8, category: 'stock', icon: '🎵' },
  { symbol: 'SQ', name: 'Block Inc.', price: 78.50, change24h: -0.7, category: 'stock', icon: '⬛' },
  // Crypto
  { symbol: 'BTC', name: 'Bitcoin', price: 62450.00, change24h: 2.1, category: 'crypto', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', price: 3380.00, change24h: -1.5, category: 'crypto', icon: '💎' },
  { symbol: 'SOL', name: 'Solana', price: 148.60, change24h: 5.2, category: 'crypto', icon: '☀️' },
  { symbol: 'BNB', name: 'Binance Coin', price: 605.30, change24h: 1.3, category: 'crypto', icon: '🔶' },
  { symbol: 'ADA', name: 'Cardano', price: 0.62, change24h: -2.8, category: 'crypto', icon: '🟢' },
  { symbol: 'XRP', name: 'Ripple', price: 0.58, change24h: 3.1, category: 'crypto', icon: '💧' },
  { symbol: 'DOGE', name: 'Dogecoin', price: 0.165, change24h: 7.5, category: 'crypto', icon: '🐕' },
  { symbol: 'DOT', name: 'Polkadot', price: 7.85, change24h: -1.2, category: 'crypto', icon: '⭕' },
  { symbol: 'AVAX', name: 'Avalanche', price: 38.50, change24h: 4.8, category: 'crypto', icon: '🔺' },
  { symbol: 'LINK', name: 'Chainlink', price: 14.20, change24h: 2.3, category: 'crypto', icon: '🔗' },
  { symbol: 'MATIC', name: 'Polygon', price: 0.72, change24h: -0.9, category: 'crypto', icon: '🟣' },
  { symbol: 'UNI', name: 'Uniswap', price: 7.45, change24h: 1.6, category: 'crypto', icon: '🦄' },
  { symbol: 'ATOM', name: 'Cosmos', price: 9.20, change24h: -1.8, category: 'crypto', icon: '⚛️' },
  { symbol: 'LTC', name: 'Litecoin', price: 72.30, change24h: 0.7, category: 'crypto', icon: '🪙' },
  { symbol: 'SHIB', name: 'Shiba Inu', price: 0.0000245, change24h: 12.3, category: 'crypto', icon: '🐶' },
  { symbol: 'APT', name: 'Aptos', price: 9.45, change24h: 3.4, category: 'crypto', icon: '🌀' },
  { symbol: 'ARB', name: 'Arbitrum', price: 1.18, change24h: -2.1, category: 'crypto', icon: '🔷' },
  { symbol: 'OP', name: 'Optimism', price: 2.65, change24h: 1.9, category: 'crypto', icon: '🔴' },
  { symbol: 'SUI', name: 'Sui', price: 1.85, change24h: 6.2, category: 'crypto', icon: '💠' },
  { symbol: 'NEAR', name: 'NEAR Protocol', price: 5.30, change24h: -0.5, category: 'crypto', icon: '🌐' },
  // Forex (Major Pairs)
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', price: 1.0852, change24h: 0.15, category: 'forex', icon: '🇪🇺' },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', price: 1.2645, change24h: -0.22, category: 'forex', icon: '🇬🇧' },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', price: 151.42, change24h: 0.35, category: 'forex', icon: '🇯🇵' },
  { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', price: 0.8820, change24h: -0.08, category: 'forex', icon: '🇨🇭' },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', price: 0.6548, change24h: 0.42, category: 'forex', icon: '🇦🇺' },
  { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', price: 1.3580, change24h: -0.18, category: 'forex', icon: '🇨🇦' },
  { symbol: 'NZD/USD', name: 'New Zealand Dollar / US Dollar', price: 0.6085, change24h: 0.28, category: 'forex', icon: '🇳🇿' },
  // Forex (Minor / Cross Pairs)
  { symbol: 'EUR/GBP', name: 'Euro / British Pound', price: 0.8582, change24h: 0.12, category: 'forex', icon: '💱' },
  { symbol: 'EUR/JPY', name: 'Euro / Japanese Yen', price: 164.28, change24h: 0.45, category: 'forex', icon: '💱' },
  { symbol: 'GBP/JPY', name: 'British Pound / Japanese Yen', price: 191.35, change24h: -0.32, category: 'forex', icon: '💱' },
  // Forex (Exotic Pairs)
  { symbol: 'USD/TRY', name: 'US Dollar / Turkish Lira', price: 32.15, change24h: 0.85, category: 'forex', icon: '🇹🇷' },
  { symbol: 'USD/ZAR', name: 'US Dollar / South African Rand', price: 18.72, change24h: -0.55, category: 'forex', icon: '🇿🇦' },
  { symbol: 'USD/MXN', name: 'US Dollar / Mexican Peso', price: 17.08, change24h: 0.22, category: 'forex', icon: '🇲🇽' },
];

// Simple simulated price movement
export function getSimulatedPrice(basePrice: number, volatility: number = 0.02): number {
  const change = (Math.random() - 0.5) * 2 * volatility * basePrice;
  return Math.max(0.01, basePrice + change);
}

export function getMarketAssets(): MarketAsset[] {
  return BASE_ASSETS.map((asset) => ({
    ...asset,
    price: getSimulatedPrice(asset.price),
    change24h: asset.change24h + (Math.random() - 0.5) * 2,
  }));
}

export function generatePriceHistory(basePrice: number, points: number = 30): number[] {
  const history: number[] = [basePrice];
  for (let i = 1; i < points; i++) {
    history.push(getSimulatedPrice(history[i - 1], 0.015));
  }
  return history;
}

// Generate OHLC candle data for candlestick charts
export interface CandleData {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: number;
}

export function generateCandleData(basePrice: number, count: number = 60): CandleData[] {
  const candles: CandleData[] = [];
  let price = basePrice;
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const open = price;
    const volatility = 0.015;
    const moves = Array.from({ length: 4 }, () => (Math.random() - 0.48) * volatility * price);
    
    const intraHigh = Math.max(open, open + Math.max(...moves));
    const intraLow = Math.min(open, open + Math.min(...moves));
    const close = open + moves.reduce((a, b) => a + b, 0) * 0.7;
    
    const high = intraHigh + Math.random() * volatility * 0.3 * price;
    const low = intraLow - Math.random() * volatility * 0.3 * price;

    candles.push({
      open: Math.max(0.01, open),
      high: Math.max(0.01, high),
      low: Math.max(0.01, low),
      close: Math.max(0.01, close),
      volume: Math.floor(Math.random() * 500000) + 50000,
      timestamp: now - (count - i) * 3600000,
    });
    price = close;
  }
  return candles;
}

// Calculate RSI from price data
export function calculateRSI(prices: number[], period: number = 14): number[] {
  const rsi: number[] = [];
  if (prices.length < period + 1) return prices.map(() => 50);

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses += Math.abs(change);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  for (let i = 0; i < period; i++) rsi.push(50);
  
  const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  rsi.push(100 - 100 / (1 + rs));

  for (let i = period + 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    const currentRs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi.push(100 - 100 / (1 + currentRs));
  }

  return rsi;
}

// Calculate EMA
export function calculateEMA(prices: number[], period: number): number[] {
  const ema: number[] = [];
  const multiplier = 2 / (period + 1);
  
  // First EMA value is SMA
  let sum = 0;
  for (let i = 0; i < Math.min(period, prices.length); i++) {
    sum += prices[i];
  }
  const sma = sum / Math.min(period, prices.length);
  
  for (let i = 0; i < period - 1 && i < prices.length; i++) {
    ema.push(sma);
  }
  
  ema.push(sma);
  
  for (let i = period; i < prices.length; i++) {
    ema.push((prices[i] - ema[ema.length - 1]) * multiplier + ema[ema.length - 1]);
  }
  
  return ema;
}

// Calculate MACD
export function calculateMACD(prices: number[]): { macd: number[]; signal: number[]; histogram: number[] } {
  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  
  const macdLine = prices.map((_, i) => (ema12[i] || 0) - (ema26[i] || 0));
  const signalLine = calculateEMA(macdLine, 9);
  const histogram = macdLine.map((m, i) => m - (signalLine[i] || 0));
  
  return { macd: macdLine, signal: signalLine, histogram };
}

// Calculate SMA
export function calculateSMA(prices: number[], period: number): number[] {
  const sma: number[] = [];
  for (let i = 0; i < prices.length; i++) {
    if (i < period - 1) {
      sma.push(prices[i]);
    } else {
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) {
        sum += prices[j];
      }
      sma.push(sum / period);
    }
  }
  return sma;
}

// Calculate Bollinger Bands
export function calculateBollingerBands(prices: number[], period: number = 20, stdDev: number = 2): { upper: number[]; middle: number[]; lower: number[] } {
  const middle = calculateSMA(prices, period);
  const upper: number[] = [];
  const lower: number[] = [];

  for (let i = 0; i < prices.length; i++) {
    if (i < period - 1) {
      upper.push(middle[i] + prices[i] * 0.02);
      lower.push(middle[i] - prices[i] * 0.02);
    } else {
      let sumSq = 0;
      for (let j = i - period + 1; j <= i; j++) {
        sumSq += Math.pow(prices[j] - middle[i], 2);
      }
      const sd = Math.sqrt(sumSq / period);
      upper.push(middle[i] + sd * stdDev);
      lower.push(middle[i] - sd * stdDev);
    }
  }

  return { upper, middle, lower };
}

export { BASE_ASSETS };
