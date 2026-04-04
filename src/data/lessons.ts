import { Lesson } from '@/store/gameStore';

export const lessons: Lesson[] = [
  // ===== MODULE 1: GETTING STARTED =====
  {
    id: 'intro-what-is-trading',
    title: 'What is Trading?',
    description: 'Learn the basics of buying and selling financial assets.',
    module: 'Getting Started',
    content: `Trading is the act of buying and selling financial assets like stocks, currencies, or cryptocurrencies. When you buy an asset at a low price and sell it at a higher price, you make a profit. If the price drops after you buy, you face a loss.

Key concepts:
• **Market** – A place where buyers and sellers meet
• **Asset** – Something of value you can trade (stocks, crypto, etc.)
• **Price** – How much an asset costs right now
• **Profit** – Money you gain when selling higher than you bought
• **Loss** – Money you lose when selling lower than you bought

**Real-World Example:**
Imagine you buy 10 shares of Apple at $150 each (cost: $1,500). A week later, Apple announces strong earnings and the price rises to $165. You sell all 10 shares for $1,650, making a $150 profit (10% return).

**Key Takeaway:** Trading is about buying low and selling high — but timing and knowledge are everything.`,
    quiz: [
      { question: 'What is trading?', options: ['Saving money in a bank', 'Buying and selling financial assets', 'Lending money to friends', 'Collecting coins'], correctIndex: 1, explanation: 'Trading involves buying and selling financial assets to potentially make a profit.' },
      { question: 'What happens if you buy an asset and the price goes down?', options: ['You make a profit', 'Nothing changes', 'You face a potential loss', 'The asset disappears'], correctIndex: 2, explanation: 'If the price drops below your purchase price, you face an unrealized loss.' },
      { question: 'What is a "market" in trading?', options: ['A grocery store', 'A place where buyers and sellers exchange assets', 'A type of stock', 'A trading strategy'], correctIndex: 1, explanation: 'A market is where buyers and sellers come together to trade assets.' },
    ],
    xpReward: 30, coinReward: 100, requiredLevel: 1,
  },
  {
    id: 'intro-risk-reward',
    title: 'Risk vs Reward',
    description: 'Understand the relationship between risk and potential returns.',
    module: 'Getting Started',
    content: `Every trade involves risk. The golden rule: higher potential reward = higher risk.

**Risk Management Basics:**
• Never invest more than you can afford to lose
• Diversify – don't put all your coins in one asset
• Set stop-losses to limit your downside
• The risk-reward ratio compares potential loss to potential gain

**Example:**
If you risk 10 coins to potentially gain 30 coins, your risk-reward ratio is 1:3. Most experienced traders look for at least 1:2 ratios.

**Real-World Scenario:**
You're eyeing Tesla stock at $200. You believe it could go to $240 (potential gain: $40/share). You set a stop-loss at $190 (potential loss: $10/share). Your risk-reward ratio is 1:4 — excellent!

**The Math of Survival:**
• With 2% risk per trade, even 10 consecutive losses only cost 18% of your account
• With 10% risk per trade, 5 losses in a row costs 41% of your account
• Professional traders survive bad streaks because they manage risk

**Key Takeaway:** It's not about winning every trade — it's about making more when you win than you lose when you're wrong.`,
    quiz: [
      { question: 'What does a 1:3 risk-reward ratio mean?', options: ['You risk 3 to gain 1', 'You risk 1 to potentially gain 3', 'You always win 3x', 'You lose 3 times more'], correctIndex: 1, explanation: 'A 1:3 ratio means for every 1 unit of risk, you aim for 3 units of reward.' },
      { question: 'What is diversification?', options: ['Buying only one asset', 'Spreading investments across different assets', 'Trading as fast as possible', 'Avoiding all risk'], correctIndex: 1, explanation: 'Diversification means spreading your investments to reduce risk.' },
      { question: 'Scenario: You buy BTC at $60,000 with a stop-loss at $57,000 and target of $69,000. What is your risk-reward ratio?', options: ['1:1', '1:2', '1:3', '3:1'], correctIndex: 2, explanation: 'Risk = $3,000, Reward = $9,000. Ratio = 3,000:9,000 = 1:3.' },
    ],
    xpReward: 35, coinReward: 120, requiredLevel: 1,
  },
  {
    id: 'intro-market-types',
    title: 'Types of Markets',
    description: 'Stocks, forex, crypto, commodities — what are they?',
    module: 'Getting Started',
    content: `There are several major financial markets you can trade in:

**Stock Market** 📊
Buy shares of companies like Apple, Tesla, Google. You own a tiny piece of the company. Stocks trade on exchanges like NYSE and NASDAQ during set hours.

**Forex (Foreign Exchange)** 💱
Trade currencies against each other (EUR/USD, GBP/JPY). The largest market in the world — over $6 trillion traded daily. Open 24/5.

**Cryptocurrency** ₿
Digital assets like Bitcoin, Ethereum. Highly volatile, 24/7 market. Decentralized — no central exchange.

**Commodities** 🛢️
Physical goods: gold, oil, wheat, coffee. Prices driven by supply/demand and geopolitical events.

**Bonds** 📜
Loaning money to governments or corporations. Lower risk, lower return. Interest rate sensitive.

**Key Takeaway:** Each market has its own characteristics, risks, and opportunities. Most traders specialize in one or two markets.`,
    quiz: [
      { question: 'Which market trades over $6 trillion daily?', options: ['Stock market', 'Crypto market', 'Forex market', 'Bond market'], correctIndex: 2, explanation: 'The forex (foreign exchange) market is the largest financial market, with over $6 trillion in daily volume.' },
      { question: 'What is unique about the crypto market?', options: ['It only opens on weekdays', 'It trades 24/7', 'It only sells Bitcoin', 'It requires a license'], correctIndex: 1, explanation: 'Cryptocurrency markets operate 24 hours a day, 7 days a week, unlike traditional markets.' },
      { question: 'What are commodities?', options: ['Digital currencies', 'Company shares', 'Physical goods like gold and oil', 'Government loans'], correctIndex: 2, explanation: 'Commodities are physical goods like gold, oil, and agricultural products that can be traded.' },
    ],
    xpReward: 35, coinReward: 130, requiredLevel: 1,
  },
  {
    id: 'intro-order-types',
    title: 'Understanding Order Types',
    description: 'Market, limit, and stop-loss orders explained.',
    module: 'Getting Started',
    content: `When placing a trade, the type of order you use matters:

**Market Order** ⚡
Buy or sell immediately at the current market price. Fast execution but you don't control the exact price. Best when speed matters more than price.

**Limit Order** 🎯
Set a specific price you want to buy/sell at. The order only fills if the market reaches your price. You control the price but might miss the trade.

**Stop-Loss Order** 🛡️
Automatically sells your asset if it drops to a certain price. Protects you from large losses. Essential for risk management.

**Take-Profit Order** 💰
Automatically sells when price reaches your profit target. Locks in gains without watching the screen.

**Example:**
You buy AAPL at 150. You set a stop-loss at 140 (max loss: 10) and take-profit at 170 (target gain: 20). Risk-reward = 1:2.

**Key Takeaway:** The right order type can be the difference between a good and bad trade.`,
    quiz: [
      { question: 'What does a market order do?', options: ['Waits for a specific price', 'Executes immediately at current price', 'Only works after hours', 'Cancels after 24 hours'], correctIndex: 1, explanation: 'A market order executes immediately at the best available current price.' },
      { question: 'What is the purpose of a stop-loss?', options: ['To maximize profits', 'To limit potential losses', 'To buy more shares', 'To delay execution'], correctIndex: 1, explanation: 'A stop-loss automatically sells your position if the price drops to your specified level, limiting losses.' },
      { question: 'Scenario: You want to buy ETH but only if it drops to $3,000. Which order type should you use?', options: ['Market order', 'Limit order', 'Stop-loss order', 'Take-profit order'], correctIndex: 1, explanation: 'A limit buy order lets you set a maximum price you\'re willing to pay — it executes only when the price reaches $3,000 or lower.' },
    ],
    xpReward: 40, coinReward: 150, requiredLevel: 1,
  },

  // ===== MODULE 2: CHART READING =====
  {
    id: 'charts-candlesticks',
    title: 'Reading Candlestick Charts',
    description: 'Learn to read the most popular chart type in trading.',
    module: 'Chart Reading',
    content: `Candlestick charts show price movement over time. Each "candle" shows four data points:

• **Open** – Price at the start of the period
• **Close** – Price at the end
• **High** – Highest price during the period
• **Low** – Lowest price during the period

**Green candle** = Price went UP (close > open)
**Red candle** = Price went DOWN (close < open)

The "body" shows the open-close range. The "wicks" show the high-low range. Long wicks suggest rejection of a price level.

**Bullish Patterns to Know:**
• **Hammer** – Small body, long lower wick. Found at bottoms. Buyers stepping in.
• **Morning Star** – Three candles: big red, small body, big green. Reversal signal.
• **Bullish Engulfing** – Green candle completely covers the previous red candle.

**Bearish Patterns to Know:**
• **Shooting Star** – Small body, long upper wick. Found at tops. Sellers stepping in.
• **Evening Star** – Three candles: big green, small body, big red. Reversal signal.
• **Bearish Engulfing** – Red candle completely covers the previous green candle.

**Key Takeaway:** Candlestick patterns give you clues about market sentiment and potential reversals.`,
    quiz: [
      { question: 'What does a green candlestick mean?', options: ['Price went down', 'Price stayed the same', 'Price went up', 'Market is closed'], correctIndex: 2, explanation: 'A green candle means the closing price was higher than the opening price.' },
      { question: 'What do the "wicks" of a candlestick show?', options: ['Open and close prices', 'The highest and lowest prices', 'Trading volume', 'Market sentiment'], correctIndex: 1, explanation: 'Wicks extend to the high and low prices of that period.' },
      { question: 'Scenario: You see a candle with a very long lower wick and small body at the top, after a downtrend. What pattern is this?', options: ['Shooting Star', 'Doji', 'Hammer (bullish reversal)', 'Engulfing'], correctIndex: 2, explanation: 'A Hammer candle at the bottom of a downtrend shows buyers rejected lower prices — a bullish reversal signal.' },
    ],
    xpReward: 40, coinReward: 150, requiredLevel: 2,
  },
  {
    id: 'charts-timeframes',
    title: 'Chart Timeframes',
    description: 'How different timeframes tell different stories.',
    module: 'Chart Reading',
    content: `The timeframe you choose changes how the chart looks and what kind of trader you are:

**Scalping (1m - 5m charts)** ⚡
Very short trades, seconds to minutes. Requires fast reflexes and low fees. High stress, small profits per trade.

**Day Trading (15m - 1h charts)** 📊
Trades opened and closed within the same day. No overnight risk. Requires full-time attention.

**Swing Trading (4h - Daily charts)** 🌊
Hold positions for days to weeks. Capture larger moves. Good for part-time traders.

**Position Trading (Weekly - Monthly charts)** 📅
Long-term holds, weeks to months. Based on big picture trends. Least time-intensive.

**Golden Rule:** Higher timeframes = more reliable signals but slower profits. Lower timeframes = more noise but faster action.

**Multi-timeframe analysis:** Check the trend on a higher timeframe, then time your entry on a lower one.

**Key Takeaway:** Choose your timeframe based on your lifestyle and personality — not just potential profits.`,
    quiz: [
      { question: 'Which timeframe is best for swing trading?', options: ['1-minute charts', '4-hour to daily charts', '1-second charts', 'Monthly charts only'], correctIndex: 1, explanation: 'Swing traders typically use 4-hour to daily charts to capture moves over days to weeks.' },
      { question: 'What is multi-timeframe analysis?', options: ['Using only one chart', 'Checking trends on higher timeframes and entries on lower ones', 'Trading all timeframes at once', 'Ignoring timeframes'], correctIndex: 1, explanation: 'Multi-timeframe analysis involves using a higher timeframe for direction and a lower one for precise entries.' },
    ],
    xpReward: 40, coinReward: 140, requiredLevel: 2,
  },
  {
    id: 'charts-patterns',
    title: 'Common Chart Patterns',
    description: 'Recognize patterns that predict price movement.',
    module: 'Chart Reading',
    content: `Chart patterns are shapes formed by price action that often predict future movement:

**Reversal Patterns (trend changes direction):**
• **Head & Shoulders** – Three peaks, middle one highest. Signals bearish reversal.
• **Double Top** – Price hits resistance twice, fails. Bearish signal.
• **Double Bottom** – Price hits support twice, bounces. Bullish signal.

**Continuation Patterns (trend continues):**
• **Flag/Pennant** – Brief consolidation then breakout in the trend direction.
• **Triangle** – Price compresses into a narrowing range before breaking out.
  - Ascending triangle → usually bullish
  - Descending triangle → usually bearish
  - Symmetrical → could break either way

**Candlestick Patterns:**
• **Doji** – Open and close nearly equal. Indecision in the market.
• **Hammer** – Long lower wick, small body at top. Bullish reversal at support.
• **Engulfing** – A larger candle completely covers the previous one. Strong reversal signal.

⚠️ Patterns are not guarantees – they show probabilities, not certainties.

**Key Takeaway:** Combine chart patterns with volume and indicators for higher-probability trades.`,
    quiz: [
      { question: 'What does a "Head & Shoulders" pattern signal?', options: ['Bullish continuation', 'Bearish reversal', 'Sideways movement', 'Market close'], correctIndex: 1, explanation: 'Head & Shoulders is a classic bearish reversal pattern with three peaks.' },
      { question: 'What does a "Hammer" candlestick suggest?', options: ['Bearish continuation', 'Market crash', 'Potential bullish reversal', 'No significance'], correctIndex: 2, explanation: 'A hammer with a long lower wick at support suggests buyers stepped in, hinting at a bullish reversal.' },
      { question: 'Scenario: BTC price hits $70,000 twice and fails both times, then drops. What pattern is this?', options: ['Double Bottom', 'Head & Shoulders', 'Double Top (bearish)', 'Flag'], correctIndex: 2, explanation: 'A Double Top occurs when price tests resistance twice and fails — it\'s a bearish reversal pattern.' },
    ],
    xpReward: 50, coinReward: 180, requiredLevel: 3,
  },
  {
    id: 'charts-trendlines',
    title: 'Drawing Trendlines',
    description: 'Connect price points to identify the direction of the market.',
    module: 'Chart Reading',
    content: `Trendlines are one of the simplest yet most powerful tools in technical analysis.

**How to draw trendlines:**
• **Uptrend line:** Connect two or more swing lows (the "valleys"). Price should stay above this line.
• **Downtrend line:** Connect two or more swing highs (the "peaks"). Price should stay below this line.

**Rules for valid trendlines:**
1. Must connect at least 2 points (3+ is better)
2. More touches = stronger trendline
3. Steeper trendlines break sooner
4. When a trendline breaks, the trend may be changing

**How to trade with trendlines:**
• In an uptrend: Buy when price pulls back to the trendline
• In a downtrend: Sell/short when price rallies to the trendline
• Trendline break: Potential trend reversal — wait for confirmation

**Channels:**
When you draw parallel trendlines, you get a channel. Price bounces between the upper and lower bounds.
• Buy at the bottom of an ascending channel
• Sell at the top of the channel

**Real-World Example:**
Gold has been in an ascending trendline since 2018. Every time it pulled back to the trendline, it bounced — giving traders multiple profitable entries.

**Key Takeaway:** Trendlines visualize market direction and give clear buy/sell zones.`,
    quiz: [
      { question: 'How do you draw an uptrend line?', options: ['Connect the highs', 'Connect the lows', 'Draw a horizontal line', 'Connect open and close'], correctIndex: 1, explanation: 'An uptrend line connects two or more swing lows (valleys) showing rising support.' },
      { question: 'What does a trendline break suggest?', options: ['Trend continues', 'Nothing important', 'Potential trend reversal', 'Market is closing'], correctIndex: 2, explanation: 'When price breaks through a trendline, it often signals the current trend may be reversing.' },
    ],
    xpReward: 45, coinReward: 160, requiredLevel: 2,
  },

  // ===== MODULE 3: TECHNICAL INDICATORS =====
  {
    id: 'indicators-moving-averages',
    title: 'Moving Averages (MA)',
    description: 'Smooth out price data to identify trends.',
    module: 'Technical Indicators',
    content: `Moving averages are one of the most-used indicators in trading. They smooth out price noise to show the underlying trend.

**Simple Moving Average (SMA)**
Average price over a set number of periods. SMA(20) = average of last 20 candles.

**Exponential Moving Average (EMA)**
Gives more weight to recent prices. Reacts faster to changes than SMA.

**Common Strategies:**
• **Price above MA** → Bullish trend
• **Price below MA** → Bearish trend
• **Golden Cross** → 50 MA crosses above 200 MA → Strong buy signal
• **Death Cross** → 50 MA crosses below 200 MA → Strong sell signal

**Popular periods:**
• 9 & 21 EMA – short-term (day trading)
• 50 SMA – medium-term (swing trading)
• 200 SMA – long-term trend direction

**Pro tip:** Moving averages act as dynamic support/resistance. Price often bounces off major MAs.

**Key Takeaway:** MAs help you see the forest through the trees — they filter noise to reveal the true trend direction.`,
    quiz: [
      { question: 'What is a "Golden Cross"?', options: ['Price hitting all-time high', '50 MA crossing above 200 MA', 'Two candles crossing', 'Market opening'], correctIndex: 1, explanation: 'A Golden Cross occurs when the 50-period MA crosses above the 200-period MA, signaling a potential bullish trend.' },
      { question: 'Which MA reacts faster to price changes?', options: ['SMA', 'EMA', 'Both are the same', 'Neither reacts'], correctIndex: 1, explanation: 'The EMA (Exponential Moving Average) gives more weight to recent prices, making it more responsive.' },
    ],
    xpReward: 45, coinReward: 160, requiredLevel: 3,
  },
  {
    id: 'indicators-rsi',
    title: 'RSI – Relative Strength Index',
    description: 'Measure if an asset is overbought or oversold.',
    module: 'Technical Indicators',
    content: `The RSI is a momentum oscillator that measures the speed and change of price movements on a scale of 0 to 100.

**Key Levels:**
• **Above 70** → Overbought (price may reverse down)
• **Below 30** → Oversold (price may reverse up)
• **50 line** → Neutral; above 50 = bullish momentum, below = bearish

**How to use RSI:**
1. **Overbought/Oversold:** Look for reversals at 70/30
2. **Divergence:** Price makes new high but RSI doesn't → weakening momentum (bearish divergence). Price makes new low but RSI doesn't → bullish divergence.
3. **Trend confirmation:** In strong uptrends, RSI stays between 40-80. In downtrends, 20-60.

**Settings:**
• Default period: 14
• Shorter period (7) = more sensitive, more signals
• Longer period (21) = smoother, fewer signals

⚠️ RSI can stay overbought/oversold for extended periods in strong trends. Don't blindly sell just because RSI hits 70.

**Key Takeaway:** RSI tells you the "temperature" of an asset — is it overheated or cooled down?`,
    quiz: [
      { question: 'What does an RSI above 70 typically indicate?', options: ['Oversold condition', 'Strong buy signal', 'Overbought condition', 'Market equilibrium'], correctIndex: 2, explanation: 'RSI above 70 suggests the asset is overbought and may be due for a pullback.' },
      { question: 'What is RSI divergence?', options: ['RSI matching price perfectly', 'RSI and price moving in opposite directions', 'RSI staying at 50', 'RSI breaking above 100'], correctIndex: 1, explanation: 'Divergence occurs when price and RSI move in opposite directions, suggesting a potential reversal.' },
      { question: 'Scenario: ETH price makes a new all-time high, but RSI makes a lower high. What does this mean?', options: ['Buy signal — momentum is strong', 'Bearish divergence — momentum is weakening', 'RSI is broken', 'Nothing significant'], correctIndex: 1, explanation: 'When price makes higher highs but RSI makes lower highs, it\'s bearish divergence — the uptrend may be losing steam.' },
    ],
    xpReward: 50, coinReward: 170, requiredLevel: 4,
  },
  {
    id: 'indicators-volume',
    title: 'Volume Analysis',
    description: 'Volume confirms trends and signals breakouts.',
    module: 'Technical Indicators',
    content: `Volume is the number of shares/contracts traded in a given period. It's the fuel behind price moves.

**Core Principles:**
• **Rising price + rising volume** = Strong uptrend ✅
• **Rising price + falling volume** = Weakening uptrend ⚠️
• **Falling price + rising volume** = Strong downtrend ✅
• **Falling price + falling volume** = Weakening downtrend ⚠️

**Volume Signals:**
• **Breakout confirmation:** A breakout with high volume is more likely to sustain
• **Climax volume:** Extremely high volume often marks a reversal (exhaustion)
• **Low volume pullbacks:** In an uptrend, low volume pullbacks suggest the trend is healthy

**VWAP (Volume Weighted Average Price):**
The average price weighted by volume. Institutional traders use it as a benchmark. Price above VWAP = bullish, below = bearish.

**Key Takeaway:** Volume is the lie detector of the market — it confirms whether price moves are genuine or fake.`,
    quiz: [
      { question: 'Rising price with falling volume suggests:', options: ['Strong uptrend', 'Weakening uptrend', 'Strong reversal', 'No significance'], correctIndex: 1, explanation: 'When price rises but volume decreases, it suggests the move is losing steam and may not sustain.' },
      { question: 'What confirms a breakout?', options: ['Low volume', 'High volume', 'No volume', 'Equal volume'], correctIndex: 1, explanation: 'High volume during a breakout confirms strong participation and increases the likelihood the move will sustain.' },
    ],
    xpReward: 45, coinReward: 160, requiredLevel: 4,
  },
  {
    id: 'indicators-macd',
    title: 'MACD Indicator',
    description: 'Identify momentum shifts and trend changes.',
    module: 'Technical Indicators',
    content: `MACD (Moving Average Convergence Divergence) is a trend-following momentum indicator.

**Components:**
• **MACD Line** = 12 EMA − 26 EMA
• **Signal Line** = 9 EMA of the MACD line
• **Histogram** = MACD Line − Signal Line

**Signals:**
• **Bullish crossover:** MACD crosses above signal line → buy signal
• **Bearish crossover:** MACD crosses below signal line → sell signal
• **Zero line cross:** MACD crossing above zero = bullish momentum shift
• **Divergence:** Like RSI, divergence between price and MACD signals potential reversals

**Histogram:**
• Growing bars = increasing momentum
• Shrinking bars = momentum slowing (potential crossover coming)

**Best practices:**
• Use on higher timeframes (4h, daily) for more reliable signals
• Combine with price action – don't trade MACD signals alone
• Works best in trending markets, less reliable in sideways/ranging markets

**Key Takeaway:** MACD shows you when momentum is shifting — giving you early warning of trend changes.`,
    quiz: [
      { question: 'What does a bullish MACD crossover mean?', options: ['MACD crosses below signal line', 'MACD crosses above signal line', 'Both lines hit zero', 'Histogram disappears'], correctIndex: 1, explanation: 'A bullish crossover occurs when the MACD line crosses above the signal line, suggesting upward momentum.' },
      { question: 'When is MACD least reliable?', options: ['In strong uptrends', 'In strong downtrends', 'In sideways/ranging markets', 'On daily charts'], correctIndex: 2, explanation: 'MACD is a trend-following indicator and gives many false signals in ranging, sideways markets.' },
    ],
    xpReward: 50, coinReward: 175, requiredLevel: 4,
  },
  {
    id: 'indicators-bollinger',
    title: 'Bollinger Bands',
    description: 'Measure volatility and identify squeeze breakouts.',
    module: 'Technical Indicators',
    content: `Bollinger Bands consist of three lines that wrap around price, measuring volatility.

**Components:**
• **Middle Band** = 20-period SMA
• **Upper Band** = Middle Band + 2 standard deviations
• **Lower Band** = Middle Band − 2 standard deviations

**How they work:**
• Bands widen when volatility increases
• Bands narrow when volatility decreases (called a "squeeze")
• Price tends to stay within the bands ~95% of the time

**Trading Signals:**
1. **Bollinger Squeeze:** When bands tighten significantly, a big move is coming. The direction isn't certain, but the explosion is. Trade the breakout direction.
2. **Band Touch:** Price touching the upper band doesn't always mean "sell." In strong uptrends, price rides the upper band.
3. **Mean Reversion:** In ranging markets, buy at the lower band, sell at the upper band.
4. **W-Bottoms & M-Tops:** Double bottoms where the second low is above the lower band = bullish. Double tops where the second high is below the upper band = bearish.

**Real-World Example:**
Before Bitcoin's 2021 rally from $30k to $69k, the Bollinger Bands squeezed tightly for weeks — signaling a massive move was brewing. Traders who recognized the squeeze positioned early.

**Key Takeaway:** Bollinger Bands tell you when markets are quiet (squeeze) and about to move — giving you a heads-up to prepare.`,
    quiz: [
      { question: 'What is a Bollinger Band Squeeze?', options: ['Bands widening rapidly', 'Bands narrowing, signaling low volatility before a big move', 'Price breaking all bands', 'Bands disappearing'], correctIndex: 1, explanation: 'A squeeze occurs when bands narrow significantly, indicating low volatility — often preceding a major price move.' },
      { question: 'How many standard deviations are the default Bollinger Bands set to?', options: ['1', '2', '3', '5'], correctIndex: 1, explanation: 'The default Bollinger Band setting uses 2 standard deviations from the 20-period moving average.' },
      { question: 'Scenario: Price is riding the upper Bollinger Band with expanding bands. Should you sell?', options: ['Yes, price is overbought', 'No, this shows strong uptrend momentum', 'Wait for bands to disappear', 'Only sell on Fridays'], correctIndex: 1, explanation: 'In strong trends, price often "walks the band." Expanding bands + price riding the upper band = strong bullish momentum, not a sell signal.' },
    ],
    xpReward: 55, coinReward: 190, requiredLevel: 4,
  },

  // ===== MODULE 4: TRADING STRATEGIES =====
  {
    id: 'strategy-support-resistance',
    title: 'Support & Resistance',
    description: 'Learn key price levels where markets tend to reverse.',
    module: 'Trading Strategies',
    content: `Support and resistance are key price levels:

**Support** – A price level where buying pressure tends to prevent further decline. Think of it as a "floor."

**Resistance** – A price level where selling pressure tends to prevent further increase. Think of it as a "ceiling."

**How to use them:**
• Buy near support levels
• Sell near resistance levels
• When support breaks, it often becomes new resistance (and vice versa)
• The more times a level is tested, the stronger it is

**Real-World Example:**
Bitcoin had strong support at $30,000 throughout 2021. Every time it dropped there, buyers stepped in. When it finally broke below in 2022, $30,000 became resistance — price struggled to get back above it.

**Key Takeaway:** Support and resistance are the "guardrails" of price action — knowing them gives you a major edge.`,
    quiz: [
      { question: 'What is a support level?', options: ['A price ceiling', 'A price floor where buying tends to occur', 'A trading tool', 'A type of order'], correctIndex: 1, explanation: 'Support is a price level where demand tends to prevent the price from falling further.' },
      { question: 'What happens when a support level breaks?', options: ['It becomes stronger', 'It often becomes resistance', 'Nothing happens', 'The market closes'], correctIndex: 1, explanation: 'Broken support levels often flip and become new resistance levels.' },
    ],
    xpReward: 45, coinReward: 175, requiredLevel: 3,
  },
  {
    id: 'strategy-trend-following',
    title: 'Trend Following Strategy',
    description: 'The most fundamental trading approach: follow the trend.',
    module: 'Trading Strategies',
    content: `"The trend is your friend" — one of the oldest trading sayings.

**Identifying Trends:**
• **Uptrend:** Higher highs and higher lows
• **Downtrend:** Lower highs and lower lows
• **Sideways:** No clear direction, price bounces in a range

**How to Trade Trends:**
1. Identify the trend on a higher timeframe
2. Wait for a pullback (price moves against the trend temporarily)
3. Enter in the direction of the trend when the pullback ends
4. Place stop-loss below the recent low (uptrend) or above recent high (downtrend)

**Tools for trend following:**
• Moving averages (price above 200 SMA = uptrend)
• Trendlines (connect swing lows in uptrend)
• ADX indicator (above 25 = strong trend)

**Common mistake:** Trading against the trend. Beginners often try to pick tops and bottoms — this is extremely difficult and leads to losses.

**"Don't fight the tape."**

**Key Takeaway:** Trend following is the most profitable strategy for beginners because you're swimming with the current, not against it.`,
    quiz: [
      { question: 'What defines an uptrend?', options: ['Lower lows', 'Higher highs and higher lows', 'Flat price', 'Only green candles'], correctIndex: 1, explanation: 'An uptrend is characterized by a series of higher highs and higher lows.' },
      { question: 'When should you enter a trend trade?', options: ['At the very top', 'During a pullback', 'When the trend ends', 'Only on Mondays'], correctIndex: 1, explanation: 'Entering during a pullback within a trend gives better risk-reward than chasing the move.' },
    ],
    xpReward: 50, coinReward: 180, requiredLevel: 3,
  },
  {
    id: 'strategy-breakout',
    title: 'Breakout Trading',
    description: 'Trade the explosive moves when price breaks key levels.',
    module: 'Trading Strategies',
    content: `Breakout trading catches the moment price moves beyond a defined range.

**What is a breakout?**
When price moves above resistance or below support with momentum and volume.

**Steps:**
1. Identify consolidation (sideways range)
2. Mark the boundaries (support & resistance)
3. Wait for price to break out
4. Confirm with volume (high volume = real breakout)
5. Enter trade in the breakout direction

**False Breakouts:**
Price briefly breaks a level but reverses back. Very common!

**How to avoid fakeouts:**
• Wait for a candle to close beyond the level
• Require volume confirmation
• Use a breakout + retest strategy (enter when price retests the broken level)

**Pro tip:** The longer the consolidation, the more explosive the breakout tends to be. Think of it like compressing a spring.

**Key Takeaway:** Patience is key — wait for the breakout, confirm with volume, then act.`,
    quiz: [
      { question: 'What confirms a real breakout?', options: ['Low volume', 'A single wick beyond the level', 'High volume and candle close beyond level', 'Time of day'], correctIndex: 2, explanation: 'A real breakout is confirmed by high volume and a candle closing beyond the key level.' },
      { question: 'What is a false breakout (fakeout)?', options: ['A guaranteed reversal', 'Price briefly breaks a level then reverses', 'A type of order', 'An indicator'], correctIndex: 1, explanation: 'A false breakout occurs when price temporarily moves beyond a level but quickly reverses back.' },
    ],
    xpReward: 50, coinReward: 185, requiredLevel: 4,
  },

  // ===== MODULE 5: RISK MANAGEMENT =====
  {
    id: 'risk-position-sizing',
    title: 'Position Sizing',
    description: 'How much to risk on each trade — the most important skill.',
    module: 'Risk Management',
    content: `Position sizing determines how much of your capital to risk on a single trade. It's arguably the most important concept in trading.

**The 1-2% Rule:**
Never risk more than 1-2% of your total capital on any single trade.

**Example:**
• Total capital: 10,000 coins
• Max risk per trade (2%): 200 coins
• If your stop-loss is 10 coins away from entry → max 20 shares

**Formula:**
Position Size = (Account Risk) ÷ (Trade Risk per Unit)

**Why this matters:**
• With 2% risk, you need 50 consecutive losers to blow your account
• With 10% risk, only 10 losers in a row wipes you out
• Even the best traders have losing streaks of 5-10 trades

**Position sizing protects you from yourself.** It ensures no single trade can destroy your portfolio.

**Advanced:** Kelly Criterion — a formula that calculates optimal position size based on your win rate and average win/loss ratio.

**Key Takeaway:** How much you bet matters more than what you bet on.`,
    quiz: [
      { question: 'What is the recommended max risk per trade?', options: ['10-20%', '1-2%', '50%', 'All-in'], correctIndex: 1, explanation: 'Most professional traders recommend risking no more than 1-2% of total capital per trade.' },
      { question: 'If you have 10,000 coins and risk 2% per trade, how much can you risk?', options: ['100 coins', '200 coins', '1,000 coins', '2,000 coins'], correctIndex: 1, explanation: '2% of 10,000 = 200 coins maximum risk per trade.' },
    ],
    xpReward: 55, coinReward: 200, requiredLevel: 5,
  },
  {
    id: 'risk-stop-loss-strategies',
    title: 'Stop-Loss Strategies',
    description: 'Different ways to protect your trades from excessive losses.',
    module: 'Risk Management',
    content: `A stop-loss is your safety net. Here are different strategies for placing them:

**1. Fixed Percentage Stop**
Set stop at a fixed % below entry (e.g., 5%). Simple but doesn't account for market structure.

**2. Support/Resistance Stop**
Place stop just below a support level. More intelligent — uses market structure.

**3. ATR (Average True Range) Stop**
Use the ATR indicator to set stops based on volatility. In volatile markets, wider stops. In calm markets, tighter stops.
Formula: Stop = Entry − (ATR × multiplier, typically 1.5-2)

**4. Trailing Stop**
A stop that moves UP with price but never moves down. Locks in profits as the trend continues.
• Fixed trailing: stop always X points behind
• ATR trailing: stop trails by ATR distance

**5. Time-Based Stop**
Exit if the trade hasn't moved in your favor within a set time period. Avoids capital being tied up in dead trades.

**Common Mistakes:**
❌ Moving your stop-loss further away when price approaches it
❌ Setting stops too tight (getting stopped out by normal volatility)
❌ Not using a stop-loss at all

**Key Takeaway:** The best stop-loss strategy depends on market conditions — but having one is non-negotiable.`,
    quiz: [
      { question: 'What is a trailing stop?', options: ['A stop that moves against you', 'A stop that follows price in your favor', 'A fixed stop that never moves', 'A stop at market open'], correctIndex: 1, explanation: 'A trailing stop moves in the direction of your profit, locking in gains while still protecting against reversals.' },
      { question: 'Scenario: You enter a trade on AAPL at $170. ATR is $5 and you use a 2x ATR stop. Where is your stop?', options: ['$165', '$160', '$175', '$150'], correctIndex: 1, explanation: 'Stop = Entry ($170) − ATR ($5) × 2 = $170 − $10 = $160.' },
    ],
    xpReward: 50, coinReward: 190, requiredLevel: 5,
  },
  {
    id: 'risk-portfolio-management',
    title: 'Portfolio Management',
    description: 'Build and manage a balanced trading portfolio.',
    module: 'Risk Management',
    content: `Portfolio management is about the big picture — how all your positions work together.

**Diversification Rules:**
• Don't put more than 20% in a single asset
• Spread across different sectors/categories
• Mix high-risk and low-risk assets
• Consider correlation — if two assets move together, owning both doesn't diversify risk

**Portfolio Allocation Models:**
• **Aggressive (high risk):** 70% growth assets, 20% speculative, 10% stable
• **Balanced:** 40% growth, 40% stable, 20% speculative
• **Conservative:** 20% growth, 60% stable, 20% cash reserve

**Rebalancing:**
Periodically adjust your portfolio back to target allocations. If one asset grew a lot, take some profits and rebalance.

**Tracking metrics:**
• Total portfolio value over time
• Max drawdown (largest peak-to-trough decline)
• Sharpe ratio (return per unit of risk)
• Win rate and average win vs average loss

**Key Takeaway:** A well-managed portfolio is like a sports team — each position plays a role, and the overall balance matters more than any single player.`,
    quiz: [
      { question: 'What is the max recommended allocation to a single asset?', options: ['50%', '100%', '20%', '5%'], correctIndex: 2, explanation: 'Keeping any single asset below 20% of your portfolio helps manage concentration risk.' },
      { question: 'What is rebalancing?', options: ['Buying more of losing trades', 'Adjusting portfolio back to target allocations', 'Closing all positions', 'Adding more money'], correctIndex: 1, explanation: 'Rebalancing means adjusting your positions back to your target allocation percentages.' },
    ],
    xpReward: 55, coinReward: 200, requiredLevel: 5,
  },

  // ===== MODULE 6: PSYCHOLOGY =====
  {
    id: 'psychology-emotions',
    title: 'Trading Psychology',
    description: 'Master your emotions to become a better trader.',
    module: 'Psychology',
    content: `The biggest enemy in trading is your own emotions.

**Common emotional traps:**
• **FOMO** (Fear of Missing Out) – Jumping into trades too late
• **Revenge Trading** – Making impulsive trades after a loss
• **Greed** – Holding too long, not taking profits
• **Fear** – Exiting winners too early
• **Overconfidence** – After a winning streak, taking oversized positions
• **Analysis Paralysis** – So afraid of losing that you never enter a trade

**How to stay disciplined:**
• Follow a trading plan religiously
• Set clear entry and exit rules before each trade
• Accept that losses are part of trading (even pros lose 40-50% of trades)
• Never trade money you can't afford to lose
• Take breaks after losing streaks
• Celebrate the process, not individual results

**The 90/90/90 Rule:**
90% of beginner traders lose 90% of their money in the first 90 days. The difference between them and pros? Psychology and risk management.

**Key Takeaway:** The best strategy in the world won't work if you can't control your emotions.`,
    quiz: [
      { question: 'What is FOMO in trading?', options: ['A trading strategy', 'Fear of Missing Out on a trade', 'A chart pattern', 'A type of order'], correctIndex: 1, explanation: 'FOMO causes traders to enter positions impulsively because they fear missing a move.' },
      { question: 'What is revenge trading?', options: ['Trading with a plan', 'Making impulsive trades after a loss', 'Selling at profit', 'Diversifying your portfolio'], correctIndex: 1, explanation: 'Revenge trading is making emotional, impulsive trades to recover losses.' },
      { question: 'Scenario: You just had 3 winning trades in a row and feel invincible. You decide to put 50% of your account on one trade. What emotion is driving you?', options: ['Fear', 'FOMO', 'Overconfidence', 'Discipline'], correctIndex: 2, explanation: 'After a winning streak, overconfidence makes traders take excessive risk — this is one of the most dangerous emotional states.' },
    ],
    xpReward: 40, coinReward: 150, requiredLevel: 2,
  },
  {
    id: 'psychology-trading-plan',
    title: 'Building a Trading Plan',
    description: 'Create a structured approach to every trade.',
    module: 'Psychology',
    content: `A trading plan is your rulebook. It removes emotion from decision-making.

**Every trading plan should include:**

1. **Entry criteria** — What signals must appear before you enter?
2. **Exit criteria** — When do you take profit? When do you cut losses?
3. **Position size** — How much capital per trade?
4. **Risk per trade** — Maximum loss allowed (1-2%)
5. **Markets & timeframes** — What do you trade and when?
6. **Trading hours** — When are you active?
7. **Max daily loss** — Stop trading after losing X% in a day
8. **Journal** — Record every trade, reason, outcome, emotions

**Trading journal template:**
• Date & time
• Asset & direction (long/short)
• Entry price & exit price
• Position size
• Reason for entry
• Outcome & P/L
• Emotional state
• What I learned

**Review your journal weekly.** Look for patterns in your winning and losing trades. Adjust your plan based on data, not feelings.

**Key Takeaway:** A trading plan is like GPS — without it, you're driving blindfolded.`,
    quiz: [
      { question: 'Why is a trading plan important?', options: ['To guarantee profits', 'To remove emotion from decisions', 'To impress other traders', 'It is not important'], correctIndex: 1, explanation: 'A trading plan provides structure and removes emotional decision-making from trading.' },
      { question: 'What should you do after a losing streak?', options: ['Trade bigger to recover', 'Review your journal and adjust', 'Quit trading', 'Ignore it'], correctIndex: 1, explanation: 'Reviewing your journal helps identify mistakes and refine your strategy based on data.' },
    ],
    xpReward: 45, coinReward: 165, requiredLevel: 3,
  },

  // ===== MODULE 7: FOREX TRADING =====
  {
    id: 'forex-intro',
    title: 'Introduction to Forex',
    description: 'The world\'s largest financial market — currency trading basics.',
    module: 'Forex Trading',
    content: `Forex (Foreign Exchange) is the global marketplace for trading currencies. It's the largest and most liquid financial market in the world.

**Key Facts:**
• $6.6 trillion traded daily (dwarfs the stock market)
• Open 24 hours, 5 days a week (Sunday 5pm EST to Friday 5pm EST)
• Decentralized — no central exchange, trades happen electronically
• Very low transaction costs (tight spreads)

**Currency Pairs:**
Currencies are always traded in pairs — you buy one currency while selling another.
• **EUR/USD** = Euro vs US Dollar (most traded pair)
• The first currency is the "base," the second is the "quote"
• EUR/USD = 1.0850 means 1 Euro costs 1.0850 US Dollars

**Types of Currency Pairs:**
• **Major pairs:** Include USD (EUR/USD, GBP/USD, USD/JPY, USD/CHF). Most liquid, tightest spreads.
• **Minor pairs:** Don't include USD (EUR/GBP, GBP/JPY, AUD/NZD). Less liquid.
• **Exotic pairs:** Include an emerging market currency (USD/TRY, EUR/ZAR). Wide spreads, high volatility.

**Why trade Forex?**
• High liquidity — easy to enter/exit
• Low capital requirements
• Can profit in both rising and falling markets
• Leverage available (but dangerous for beginners)

**Key Takeaway:** Forex is the most accessible market for beginners due to low costs and 24/5 availability.`,
    quiz: [
      { question: 'How much is traded daily in the forex market?', options: ['$500 billion', '$6.6 trillion', '$100 million', '$1 billion'], correctIndex: 1, explanation: 'The forex market trades approximately $6.6 trillion per day, making it the largest financial market.' },
      { question: 'In EUR/USD = 1.0850, what does this mean?', options: ['1 USD = 1.0850 EUR', '1 EUR = 1.0850 USD', 'EUR is stronger by 1.085%', 'The spread is 1.0850'], correctIndex: 1, explanation: 'EUR/USD = 1.0850 means 1 Euro equals 1.0850 US Dollars. The base currency (EUR) is priced in terms of the quote currency (USD).' },
      { question: 'Which type of pair typically has the tightest spreads?', options: ['Exotic pairs', 'Minor pairs', 'Major pairs', 'All pairs have equal spreads'], correctIndex: 2, explanation: 'Major pairs like EUR/USD have the highest liquidity, resulting in the tightest (lowest) spreads.' },
    ],
    xpReward: 45, coinReward: 170, requiredLevel: 3,
  },
  {
    id: 'forex-pips-lots',
    title: 'Pips, Lots & Leverage',
    description: 'Understanding the building blocks of forex trading.',
    module: 'Forex Trading',
    content: `Every forex trader must understand pips, lots, and leverage.

**Pips (Percentage in Point):**
• A pip is the smallest standard price move in a currency pair
• For most pairs: 1 pip = 0.0001 (4th decimal place)
• For JPY pairs: 1 pip = 0.01 (2nd decimal place)
• EUR/USD moves from 1.0850 to 1.0851 = 1 pip move

**Lots (Position Sizes):**
• **Standard lot** = 100,000 units of base currency (1 pip ≈ $10)
• **Mini lot** = 10,000 units (1 pip ≈ $1)
• **Micro lot** = 1,000 units (1 pip ≈ $0.10)
• **Nano lot** = 100 units (1 pip ≈ $0.01)

**Leverage:**
• Allows controlling larger positions with less capital
• 1:100 leverage = control $100,000 with $1,000
• Higher leverage = higher risk
• Many brokers offer 1:30 to 1:500

**Margin:**
• The capital required to open a leveraged position
• Margin = Position size ÷ Leverage
• Example: $100,000 position with 1:100 leverage = $1,000 margin required

**Spread:**
• Difference between bid (sell) and ask (buy) price
• EUR/USD typical spread: 0.1-2 pips
• This is how brokers make money

**Key Takeaway:** Understanding pips and lots lets you calculate exact risk per trade — crucial for position sizing in forex.`,
    quiz: [
      { question: 'How much is 1 pip for EUR/USD?', options: ['0.01', '0.001', '0.0001', '0.1'], correctIndex: 2, explanation: 'For most currency pairs, 1 pip = 0.0001 (the 4th decimal place).' },
      { question: 'A standard lot is how many units?', options: ['1,000', '10,000', '100,000', '1,000,000'], correctIndex: 2, explanation: 'A standard lot in forex equals 100,000 units of the base currency.' },
      { question: 'With 1:100 leverage, how much margin do you need for a $50,000 position?', options: ['$50,000', '$5,000', '$500', '$50'], correctIndex: 2, explanation: '$50,000 ÷ 100 = $500 margin required.' },
    ],
    xpReward: 50, coinReward: 180, requiredLevel: 3,
  },
  {
    id: 'forex-sessions',
    title: 'Forex Market Sessions',
    description: 'When the best trading opportunities occur around the world.',
    module: 'Forex Trading',
    content: `The forex market operates 24/5 across four major trading sessions:

**Asian Session (Tokyo)** 🌏
• Hours: 7 PM - 4 AM EST
• Key pairs: USD/JPY, AUD/USD, NZD/USD
• Character: Generally lower volatility, range-bound
• Best for: Scalping, range trading

**European Session (London)** 🌍
• Hours: 3 AM - 12 PM EST
• Key pairs: EUR/USD, GBP/USD, EUR/GBP
• Character: Highest volume session (~35% of daily volume). Trends often start here.
• Best for: Trend following, breakout trading

**American Session (New York)** 🌎
• Hours: 8 AM - 5 PM EST
• Key pairs: EUR/USD, USD/CAD, USD/MXN
• Character: High volatility, especially during London overlap
• Best for: News trading, breakouts

**Pacific Session (Sydney)** 🌊
• Hours: 5 PM - 2 AM EST
• Key pairs: AUD/USD, NZD/USD
• Character: Lowest volatility, thin liquidity
• Best for: Long-term position management

**Session Overlaps (Best Trading Times):**
• **London + New York** (8 AM - 12 PM EST): Highest volume and volatility. Best time for most traders.
• **Tokyo + London** (3 AM - 4 AM EST): Good for EUR/JPY, GBP/JPY trades.

**News Events to Watch:**
• NFP (Non-Farm Payrolls) – first Friday of each month
• FOMC interest rate decisions
• CPI (Consumer Price Index) data
• GDP reports

**Key Takeaway:** Trade during the session that matches the currency pair you're trading — and the London-NY overlap is prime time.`,
    quiz: [
      { question: 'Which session has the highest trading volume?', options: ['Asian', 'European (London)', 'American (New York)', 'Pacific (Sydney)'], correctIndex: 1, explanation: 'The London session accounts for approximately 35% of daily forex volume, making it the most active.' },
      { question: 'When is the best time to trade most forex pairs?', options: ['Asian session only', 'London-New York overlap (8 AM-12 PM EST)', 'Pacific session', 'Weekends'], correctIndex: 1, explanation: 'The London-New York overlap combines the two busiest sessions, creating peak liquidity and volatility.' },
      { question: 'Which pairs are most active during the Asian session?', options: ['EUR/USD, GBP/USD', 'USD/JPY, AUD/USD', 'USD/CAD, USD/MXN', 'EUR/GBP, EUR/CHF'], correctIndex: 1, explanation: 'USD/JPY and AUD/USD are most active during the Asian session because Japan and Australia are in that timezone.' },
    ],
    xpReward: 50, coinReward: 185, requiredLevel: 4,
  },
  {
    id: 'forex-strategies',
    title: 'Forex Trading Strategies',
    description: 'Proven approaches specifically designed for currency markets.',
    module: 'Forex Trading',
    content: `Forex has unique strategies that leverage the characteristics of currency markets:

**1. Carry Trade**
Borrow a low-interest currency and invest in a high-interest one. Profit from the interest rate differential.
• Example: Borrow JPY (low rates) → buy AUD (higher rates) → earn the spread
• Works best in stable, low-volatility environments
• Risk: Currency moves can wipe out interest gains

**2. London Breakout**
Trade the breakout from the Asian session range at the London open.
• Mark the Asian session high and low
• When London opens, trade the breakout direction
• Set stop-loss at the opposite end of the range
• Works because London session typically establishes the day's trend

**3. News Straddling**
Place buy and sell stop orders before a major news event.
• Set buy stop above current price and sell stop below
• One triggers on the news move, cancel the other
• Risk: Slippage during high-volatility news events

**4. Forex Range Trading**
In the Asian session, currencies often trade in a range.
• Identify the range (support/resistance)
• Buy at support, sell at resistance
• Use Bollinger Bands to confirm range boundaries

**5. Correlation Trading**
Some currency pairs move together or opposite:
• EUR/USD and GBP/USD: positively correlated (move similarly)
• EUR/USD and USD/CHF: negatively correlated (move opposite)
• Avoid doubling risk by trading correlated pairs in the same direction

**Key Takeaway:** The best forex strategy matches your timezone, personality, and available time to trade.`,
    quiz: [
      { question: 'What is a carry trade?', options: ['Trading during the carry session', 'Profiting from interest rate differences between currencies', 'Carrying a position overnight', 'A type of stop-loss'], correctIndex: 1, explanation: 'A carry trade involves borrowing a low-interest-rate currency and investing in a higher-interest-rate currency to profit from the differential.' },
      { question: 'The London Breakout strategy trades the break from which session\'s range?', options: ['New York session', 'Asian session', 'Pacific session', 'Previous day\'s range'], correctIndex: 1, explanation: 'The London Breakout strategy trades the breakout from the Asian session\'s relatively tight range when the London session opens.' },
    ],
    xpReward: 55, coinReward: 200, requiredLevel: 5,
  },

  // ===== MODULE 8: ADVANCED TRADING =====
  {
    id: 'advanced-short-selling',
    title: 'Short Selling',
    description: 'Learn how to profit when prices fall.',
    module: 'Advanced Trading',
    content: `Short selling allows you to profit when an asset's price decreases.

**How it works:**
1. You borrow shares you don't own
2. Sell them at the current price
3. Wait for the price to drop
4. Buy them back at a lower price
5. Return the borrowed shares
6. Keep the difference as profit

**Example:**
• Short sell TSLA at 250
• Price drops to 200
• Buy back at 200
• Profit = 50 per share

**Risks of shorting:**
• **Unlimited loss potential** — price can theoretically rise to infinity
• **Short squeeze** — when many shorts are forced to buy back, causing rapid price increase
• **Margin requirements** — you need collateral to short

**Famous short squeezes:** GameStop (2021) — short sellers lost billions when retail traders drove the price up.

⚠️ Short selling is advanced. Start with small positions and always use stop-losses.

**Key Takeaway:** Short selling lets you profit in bear markets, but the unlimited loss potential means strict risk management is essential.`,
    quiz: [
      { question: 'In short selling, you profit when:', options: ['Price goes up', 'Price goes down', 'Price stays flat', 'Volume increases'], correctIndex: 1, explanation: 'Short selling profits when the price decreases — you sell high and buy back low.' },
      { question: 'What is a short squeeze?', options: ['Gradual price decline', 'Rapid price increase forcing short sellers to buy back', 'A type of chart pattern', 'Normal trading activity'], correctIndex: 1, explanation: 'A short squeeze occurs when rapid price increases force short sellers to buy back, further accelerating the rise.' },
    ],
    xpReward: 60, coinReward: 220, requiredLevel: 6,
  },
  {
    id: 'advanced-leverage',
    title: 'Leverage & Margin Trading',
    description: 'Amplify your gains (and losses) with borrowed capital.',
    module: 'Advanced Trading',
    content: `Leverage lets you control a larger position with less capital by borrowing from your broker.

**How it works:**
• **2x leverage** = Control $200 with $100 of your money
• **10x leverage** = Control $1000 with $100
• **100x leverage** = Control $10,000 with $100

**The double-edged sword:**
• 10x leverage + 10% price increase = **100% profit** 🎉
• 10x leverage + 10% price decrease = **100% loss (liquidation)** 💀

**Key terms:**
• **Margin** — Your own capital used as collateral
• **Liquidation** — Broker closes your position when losses approach your margin
• **Margin call** — Warning that you're close to liquidation, must add funds
• **Funding rate** — Fee for holding leveraged positions

**Rules for leverage:**
1. Never use more than 3-5x leverage as a beginner
2. Always use stop-losses with leveraged positions
3. Position size should be SMALLER with leverage, not larger
4. High leverage is the #1 reason traders blow their accounts

🚨 **Most retail traders lose money with leverage. This tool demands respect.**

**Key Takeaway:** Leverage is a tool, not a strategy. Use it wisely or it will destroy your account.`,
    quiz: [
      { question: 'With 10x leverage and a 10% price drop, you lose:', options: ['10% of capital', '50% of capital', '100% of capital (liquidated)', '1% of capital'], correctIndex: 2, explanation: 'With 10x leverage, a 10% adverse move wipes out your entire margin (100% loss).' },
      { question: 'What is a margin call?', options: ['A phone call from your broker to congratulate you', 'A warning that you are close to liquidation', 'An order type', 'A trading strategy'], correctIndex: 1, explanation: 'A margin call warns you that your position is approaching liquidation and you may need to add more funds.' },
    ],
    xpReward: 65, coinReward: 250, requiredLevel: 7,
  },
  {
    id: 'advanced-fundamental-analysis',
    title: 'Fundamental Analysis',
    description: 'Value assets based on financial data, not just charts.',
    module: 'Advanced Trading',
    content: `While technical analysis looks at charts, fundamental analysis evaluates the intrinsic value of an asset.

**For Stocks:**
• **Earnings (EPS)** — How much profit per share. Growing = good.
• **P/E Ratio** — Price ÷ Earnings. High P/E = expensive/growth stock. Low = value/cheap.
• **Revenue growth** — Is the company growing?
• **Debt-to-equity** — How much debt vs equity. Lower = healthier.
• **Free cash flow** — Cash left after expenses. Positive = can invest and grow.

**For Crypto:**
• **Market cap** — Total value of all coins. Larger = generally safer.
• **TVL (Total Value Locked)** — For DeFi projects, how much value is locked in the protocol.
• **Active addresses** — How many people use it.
• **Tokenomics** — Supply schedule, inflation rate, utility.

**Catalysts (events that move prices):**
• Earnings reports
• Product launches
• Regulatory news
• Partnerships
• Macroeconomic data (interest rates, inflation)

**Technical + Fundamental** = Most powerful combination. Use fundamentals to pick WHAT to trade, technicals to decide WHEN.

**Key Takeaway:** Charts tell you what IS happening. Fundamentals tell you what SHOULD happen. Use both.`,
    quiz: [
      { question: 'What does P/E ratio measure?', options: ['Profit per employee', 'Price relative to earnings', 'Performance efficiency', 'Portfolio exposure'], correctIndex: 1, explanation: 'P/E ratio is Price ÷ Earnings per share, showing how much investors pay per dollar of profit.' },
      { question: 'Why combine technical and fundamental analysis?', options: ['They are the same thing', 'Fundamentals pick WHAT, technicals pick WHEN', 'Only one works', 'They cancel each other out'], correctIndex: 1, explanation: 'Fundamentals help identify good assets to trade, while technicals help time your entry and exit.' },
    ],
    xpReward: 60, coinReward: 230, requiredLevel: 6,
  },
  {
    id: 'advanced-economic-indicators',
    title: 'Economic Indicators',
    description: 'How macro data like CPI, GDP, and interest rates move markets.',
    module: 'Advanced Trading',
    content: `Understanding economic indicators gives you an edge in predicting market movements.

**Key Economic Indicators:**

**1. Interest Rates (Central Bank Decisions)**
• Higher rates → stronger currency, often bearish for stocks
• Lower rates → weaker currency, often bullish for stocks
• The Fed (US), ECB (Europe), BOJ (Japan) are key central banks
• Markets move on the surprise, not the number itself

**2. CPI (Consumer Price Index) — Inflation**
• Measures the change in prices consumers pay
• Higher CPI → central bank may raise rates → currency strengthens
• "Core CPI" excludes food and energy (more stable)

**3. GDP (Gross Domestic Product)**
• Total value of goods/services produced by a country
• Positive GDP growth → healthy economy → bullish for stocks & currency
• Negative for 2 quarters = recession

**4. NFP (Non-Farm Payrolls)**
• US jobs data released first Friday of each month
• Strong NFP → strong economy → USD strengthens
• One of the highest-volatility events in forex

**5. PMI (Purchasing Managers' Index)**
• Above 50 = expansion, below 50 = contraction
• Leading indicator — shows economic direction before GDP

**How to Trade News:**
• Check the economic calendar daily
• Know the consensus forecast vs actual number
• The surprise moves markets, not the number itself
• Be cautious: spreads widen and slippage increases during news

**Key Takeaway:** Economic indicators are the fundamental drivers of all markets — understanding them puts you ahead of 90% of retail traders.`,
    quiz: [
      { question: 'What typically happens to a currency when its central bank raises interest rates?', options: ['Currency weakens', 'Currency strengthens', 'No effect', 'Currency crashes'], correctIndex: 1, explanation: 'Higher interest rates attract foreign investment, increasing demand for the currency and strengthening it.' },
      { question: 'What does NFP stand for?', options: ['National Financial Policy', 'Non-Farm Payrolls', 'New Forex Platform', 'Net Financial Performance'], correctIndex: 1, explanation: 'Non-Farm Payrolls measures the change in the number of US employed people, excluding farm workers.' },
      { question: 'Scenario: CPI comes in at 4.5% vs expected 3.8%. What likely happens to the US Dollar?', options: ['Weakens — inflation is bad', 'Strengthens — the Fed may raise rates to fight inflation', 'No effect on USD', 'Only affects crypto'], correctIndex: 1, explanation: 'Higher-than-expected inflation increases the probability of rate hikes, which strengthens the USD.' },
    ],
    xpReward: 60, coinReward: 225, requiredLevel: 6,
  },
];

export const modules = [...new Set(lessons.map((l) => l.module))];
