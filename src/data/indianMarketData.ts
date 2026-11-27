import { Stock, MarketIndex, Candle, MarketNews, TradingStrategy, OptionChainData, OptionStrike, FIIDIIData } from '../types/market';

export const INDIAN_INDICES: MarketIndex[] = [
  {
    symbol: 'NIFTY 50',
    name: 'NIFTY 50 Index',
    value: 24852.15,
    change: 142.30,
    changePercent: 0.58,
    high: 24890.50,
    low: 24710.20,
  },
  {
    symbol: 'BANK NIFTY',
    name: 'NIFTY Bank Index',
    value: 51420.80,
    change: 310.45,
    changePercent: 0.61,
    high: 51580.00,
    low: 51120.30,
  },
  {
    symbol: 'SENSEX',
    name: 'BSE SENSEX 30',
    value: 81685.40,
    change: 412.10,
    changePercent: 0.51,
    high: 81820.75,
    low: 81290.00,
  },
  {
    symbol: 'NIFTY IT',
    name: 'NIFTY IT Sector',
    value: 42180.20,
    change: -115.60,
    changePercent: -0.27,
    high: 42400.00,
    low: 41950.50,
  },
  {
    symbol: 'INDIA VIX',
    name: 'India Volatility Index',
    value: 12.84,
    change: -0.42,
    changePercent: -3.17,
    high: 13.45,
    low: 12.60,
  },
  {
    symbol: 'NIFTY AUTO',
    name: 'NIFTY Auto Sector',
    value: 25490.50,
    change: 228.30,
    changePercent: 0.90,
    high: 25550.00,
    low: 25210.00,
  },
];

export const INDIAN_STOCKS: Stock[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd.',
    exchange: 'NSE',
    sector: 'Oil, Gas & Consumable Fuels',
    currentPrice: 2984.50,
    change: 32.15,
    changePercent: 1.09,
    open: 2955.00,
    high: 2995.00,
    low: 2950.10,
    previousClose: 2952.35,
    volume: 6420000,
    vwap: 2978.40,
    high52W: 3217.90,
    low52W: 2220.30,
    marketCap: 2018500, // Cr
    pe: 28.4,
    pb: 2.6,
    dividendYield: 0.35,
    beta: 1.12,
    lotSize: 250,
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services Ltd.',
    exchange: 'NSE',
    sector: 'Information Technology',
    currentPrice: 4132.80,
    change: -18.40,
    changePercent: -0.44,
    open: 4155.00,
    high: 4168.00,
    low: 4118.50,
    previousClose: 4151.20,
    volume: 2150000,
    vwap: 4136.20,
    high52W: 4585.90,
    low52W: 3310.00,
    marketCap: 1495000,
    pe: 31.2,
    pb: 14.8,
    dividendYield: 1.25,
    beta: 0.78,
    lotSize: 175,
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd.',
    exchange: 'NSE',
    sector: 'Private Banking',
    currentPrice: 1682.40,
    change: 15.60,
    changePercent: 0.94,
    open: 1670.00,
    high: 1688.50,
    low: 1664.20,
    previousClose: 1666.80,
    volume: 14200000,
    vwap: 1678.90,
    high52W: 1794.00,
    low52W: 1363.55,
    marketCap: 1282000,
    pe: 18.9,
    pb: 2.8,
    dividendYield: 1.16,
    beta: 1.05,
    lotSize: 550,
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd.',
    exchange: 'NSE',
    sector: 'Information Technology',
    currentPrice: 1894.10,
    change: 8.75,
    changePercent: 0.46,
    open: 1888.00,
    high: 1905.00,
    low: 1881.00,
    previousClose: 1885.35,
    volume: 5800000,
    vwap: 1891.60,
    high52W: 1991.45,
    low52W: 1358.35,
    marketCap: 786000,
    pe: 29.8,
    pb: 8.9,
    dividendYield: 2.30,
    beta: 0.92,
    lotSize: 400,
  },
  {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Ltd.',
    exchange: 'NSE',
    sector: 'Private Banking',
    currentPrice: 1248.90,
    change: 14.30,
    changePercent: 1.16,
    open: 1238.00,
    high: 1254.00,
    low: 1234.50,
    previousClose: 1234.60,
    volume: 9800000,
    vwap: 1245.80,
    high52W: 1332.00,
    low52W: 910.00,
    marketCap: 881000,
    pe: 18.2,
    pb: 3.1,
    dividendYield: 0.85,
    beta: 1.18,
    lotSize: 700,
  },
  {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Ltd.',
    exchange: 'NSE',
    sector: 'Automobile',
    currentPrice: 998.60,
    change: 18.45,
    changePercent: 1.88,
    open: 982.00,
    high: 1005.00,
    low: 980.10,
    previousClose: 980.15,
    volume: 11500000,
    vwap: 994.20,
    high52W: 1179.00,
    low52W: 650.00,
    marketCap: 367000,
    pe: 14.8,
    pb: 4.2,
    dividendYield: 0.60,
    beta: 1.45,
    lotSize: 500,
  },
  {
    symbol: 'SBIN',
    name: 'State Bank of India',
    exchange: 'NSE',
    sector: 'Public Banking',
    currentPrice: 818.75,
    change: 6.80,
    changePercent: 0.84,
    open: 814.00,
    high: 822.40,
    low: 811.50,
    previousClose: 811.95,
    volume: 15400000,
    vwap: 816.50,
    high52W: 912.10,
    low52W: 555.30,
    marketCap: 730000,
    pe: 10.4,
    pb: 1.7,
    dividendYield: 1.65,
    beta: 1.25,
    lotSize: 750,
  },
  {
    symbol: 'BHARTIARTL',
    name: 'Bharti Airtel Ltd.',
    exchange: 'NSE',
    sector: 'Telecommunication',
    currentPrice: 1588.20,
    change: 16.50,
    changePercent: 1.05,
    open: 1575.00,
    high: 1595.00,
    low: 1570.00,
    previousClose: 1571.70,
    volume: 4800000,
    vwap: 1584.10,
    high52W: 1712.00,
    low52W: 915.00,
    marketCap: 924000,
    pe: 72.1,
    pb: 8.5,
    dividendYield: 0.55,
    beta: 0.85,
    lotSize: 475,
  },
  {
    symbol: 'ITC',
    name: 'ITC Ltd.',
    exchange: 'NSE',
    sector: 'FMCG & Diversified',
    currentPrice: 494.60,
    change: 3.20,
    changePercent: 0.65,
    open: 492.00,
    high: 496.50,
    low: 490.50,
    previousClose: 491.40,
    volume: 8900000,
    vwap: 493.80,
    high52W: 528.55,
    low52W: 399.30,
    marketCap: 618000,
    pe: 27.5,
    pb: 8.1,
    dividendYield: 2.85,
    beta: 0.65,
    lotSize: 1600,
  },
  {
    symbol: 'LT',
    name: 'Larsen & Toubro Ltd.',
    exchange: 'NSE',
    sector: 'Construction & Infrastructure',
    currentPrice: 3574.80,
    change: 28.50,
    changePercent: 0.80,
    open: 3550.00,
    high: 3590.00,
    low: 3540.00,
    previousClose: 3546.30,
    volume: 1800000,
    vwap: 3568.00,
    high52W: 3948.00,
    low52W: 2860.00,
    marketCap: 491000,
    pe: 34.2,
    pb: 5.4,
    dividendYield: 0.95,
    beta: 1.15,
    lotSize: 150,
  },
  {
    symbol: 'BAJFINANCE',
    name: 'Bajaj Finance Ltd.',
    exchange: 'NSE',
    sector: 'Financial Services / NBFC',
    currentPrice: 7185.00,
    change: -42.00,
    changePercent: -0.58,
    open: 7230.00,
    high: 7260.00,
    low: 7150.00,
    previousClose: 7227.00,
    volume: 1100000,
    vwap: 7192.00,
    high52W: 8190.00,
    low52W: 6350.00,
    marketCap: 444000,
    pe: 30.5,
    pb: 5.2,
    dividendYield: 0.50,
    beta: 1.30,
    lotSize: 125,
  },
  {
    symbol: 'SUNPHARMA',
    name: 'Sun Pharmaceutical Ind. Ltd.',
    exchange: 'NSE',
    sector: 'Pharmaceuticals',
    currentPrice: 1792.50,
    change: 18.20,
    changePercent: 1.03,
    open: 1775.00,
    high: 1802.00,
    low: 1770.00,
    previousClose: 1774.30,
    volume: 2400000,
    vwap: 1788.00,
    high52W: 1960.00,
    low52W: 1180.00,
    marketCap: 430000,
    pe: 38.6,
    pb: 6.8,
    dividendYield: 0.75,
    beta: 0.68,
    lotSize: 350,
  },
  {
    symbol: 'MARUTI',
    name: 'Maruti Suzuki India Ltd.',
    exchange: 'NSE',
    sector: 'Automobile',
    currentPrice: 12480.00,
    change: 110.00,
    changePercent: 0.89,
    open: 12400.00,
    high: 12550.00,
    low: 12380.00,
    previousClose: 12370.00,
    volume: 450000,
    vwap: 12460.00,
    high52W: 13680.00,
    low52W: 9735.00,
    marketCap: 392000,
    pe: 27.2,
    pb: 4.3,
    dividendYield: 1.00,
    beta: 0.88,
    lotSize: 50,
  },
  {
    symbol: 'TITAN',
    name: 'Titan Company Ltd.',
    exchange: 'NSE',
    sector: 'Consumer Durables',
    currentPrice: 3435.00,
    change: 22.00,
    changePercent: 0.64,
    open: 3415.00,
    high: 3450.00,
    low: 3405.00,
    previousClose: 3413.00,
    volume: 1300000,
    vwap: 3428.00,
    high52W: 3886.00,
    low52W: 3055.00,
    marketCap: 305000,
    pe: 85.0,
    pb: 25.4,
    dividendYield: 0.35,
    beta: 0.95,
    lotSize: 175,
  },
  {
    symbol: 'ADANIENT',
    name: 'Adani Enterprises Ltd.',
    exchange: 'NSE',
    sector: 'Metals, Mining & Conglomerate',
    currentPrice: 2845.00,
    change: -15.50,
    changePercent: -0.54,
    open: 2865.00,
    high: 2885.00,
    low: 2830.00,
    previousClose: 2860.50,
    volume: 2900000,
    vwap: 2852.00,
    high52W: 3743.00,
    low52W: 2142.00,
    marketCap: 324000,
    pe: 88.0,
    pb: 7.2,
    dividendYield: 0.05,
    beta: 1.85,
    lotSize: 300,
  },
  {
    symbol: 'WIPRO',
    name: 'Wipro Ltd.',
    exchange: 'NSE',
    sector: 'Information Technology',
    currentPrice: 564.30,
    change: 4.80,
    changePercent: 0.86,
    open: 560.00,
    high: 568.00,
    low: 558.00,
    previousClose: 559.50,
    volume: 7200000,
    vwap: 563.20,
    high52W: 595.00,
    low52W: 375.00,
    marketCap: 295000,
    pe: 23.4,
    pb: 3.8,
    dividendYield: 0.20,
    beta: 1.10,
    lotSize: 1500,
  },
  {
    symbol: 'KOTAKBANK',
    name: 'Kotak Mahindra Bank Ltd.',
    exchange: 'NSE',
    sector: 'Private Banking',
    currentPrice: 1768.40,
    change: 12.30,
    changePercent: 0.70,
    open: 1758.00,
    high: 1775.00,
    low: 1752.00,
    previousClose: 1756.10,
    volume: 3800000,
    vwap: 1764.50,
    high52W: 1928.00,
    low52W: 1544.00,
    marketCap: 351000,
    pe: 21.3,
    pb: 2.9,
    dividendYield: 0.12,
    beta: 0.98,
    lotSize: 400,
  },
  {
    symbol: 'HINDUNILVR',
    name: 'Hindustan Unilever Ltd.',
    exchange: 'NSE',
    sector: 'Fast Moving Consumer Goods',
    currentPrice: 2486.00,
    change: 8.50,
    changePercent: 0.34,
    open: 2480.00,
    high: 2498.00,
    low: 2470.00,
    previousClose: 2477.50,
    volume: 1600000,
    vwap: 2484.00,
    high52W: 3035.00,
    low52W: 2170.00,
    marketCap: 584000,
    pe: 56.4,
    pb: 11.2,
    dividendYield: 1.70,
    beta: 0.60,
    lotSize: 300,
  },
];

// Generates authentic daily candlestick data for the given stock
export function generateStockCandles(symbol: string, days: number = 120): Candle[] {
  const stock = INDIAN_STOCKS.find(s => s.symbol === symbol) || INDIAN_STOCKS[0];
  const candles: Candle[] = [];
  const basePrice = stock.currentPrice;
  
  // Deterministic seed based on symbol name
  let seed = 0;
  for (let i = 0; i < symbol.length; i++) {
    seed += symbol.charCodeAt(i);
  }
  
  const pseudoRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const now = new Date();
  let currentClose = basePrice * (1 - (stock.changePercent / 100));
  
  // Build backwards from current date
  const tempCandles: Candle[] = [];
  
  for (let i = days; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    // Skip weekends (Saturday=6, Sunday=0)
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const dateStr = d.toISOString().split('T')[0];
    
    // Daily volatility 0.8% - 2.2%
    const volatility = 0.012 + (pseudoRandom() * 0.01);
    const drift = (pseudoRandom() - 0.48) * volatility;
    
    const open = i === 0 ? stock.open : currentClose * (1 + (pseudoRandom() - 0.5) * 0.004);
    const close = i === 0 ? stock.currentPrice : open * (1 + drift);
    const high = Math.max(open, close) * (1 + pseudoRandom() * volatility * 0.8);
    const low = Math.min(open, close) * (1 - pseudoRandom() * volatility * 0.8);
    const volume = Math.floor(stock.volume * (0.6 + pseudoRandom() * 0.8));

    tempCandles.push({
      time: dateStr,
      timestamp: d.getTime(),
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume,
    });

    currentClose = close;
  }

  // Smooth final candle to match exact current stock state
  if (tempCandles.length > 0) {
    const last = tempCandles[tempCandles.length - 1];
    last.open = stock.open;
    last.high = stock.high;
    last.low = stock.low;
    last.close = stock.currentPrice;
    last.volume = stock.volume;
  }

  return tempCandles;
}

export const INDIAN_MARKET_NEWS: MarketNews[] = [
  {
    id: 'news-1',
    title: 'RBI MPC Keeps Repo Rate Unchanged at 6.50%; Stance Maintained on Disinflation Focus',
    source: 'Financial Express',
    timeAgo: '28m ago',
    sentiment: 'BULLISH',
    score: 0.72,
    impact: 'HIGH',
    relatedSymbols: ['BANK NIFTY', 'HDFCBANK', 'ICICIBANK', 'SBIN'],
    summary: 'Governor Das emphasizes sustained GDP growth projections of 7.2% for FY25 while keeping headline inflation target at 4.5%. Banking liquidity remains resilient.',
  },
  {
    id: 'news-2',
    title: 'FIIs Turn Net Buyers with ₹3,240 Crore Inflows; DIIs Infuse ₹2,110 Crore in Cash Segment',
    source: 'Economic Times',
    timeAgo: '1h ago',
    sentiment: 'BULLISH',
    score: 0.85,
    impact: 'HIGH',
    relatedSymbols: ['NIFTY 50', 'RELIANCE', 'INFY', 'TCS'],
    summary: 'Institutional flows reinforce benchmark recovery above 24,800. Capital goods and auto segments witness highest foreign portfolio allocations.',
  },
  {
    id: 'news-3',
    title: 'Reliance Retail Expands FMCG Footprint; Jio 5G Monetization Accelerates ARPU Growth',
    source: 'LiveMint',
    timeAgo: '2h ago',
    sentiment: 'BULLISH',
    score: 0.68,
    impact: 'MEDIUM',
    relatedSymbols: ['RELIANCE'],
    summary: 'Brokerages upgrade Reliance target price to ₹3,350 citing telecom tariff revisions and robust downstream refining margins.',
  },
  {
    id: 'news-4',
    title: 'IT Stocks Face Margin Headwinds on Discretionary Tech Spends Despite AI Deal Momentum',
    source: 'Business Standard',
    timeAgo: '3h ago',
    sentiment: 'NEUTRAL',
    score: -0.15,
    impact: 'MEDIUM',
    relatedSymbols: ['TCS', 'INFY', 'WIPRO'],
    summary: 'Tier-1 IT majors report steady total contract value (TCV) in generative AI pipelines, though conversion cycles in BFSI clients remain slightly elongated.',
  },
  {
    id: 'news-5',
    title: 'Tata Motors EV Market Share Crosses 72% Amid Domestic Festive Demand Spike',
    source: 'CNBC-TV18',
    timeAgo: '4h ago',
    sentiment: 'BULLISH',
    score: 0.81,
    impact: 'HIGH',
    relatedSymbols: ['TATAMOTORS', 'MARUTI'],
    summary: 'Commercial vehicle realization improves while JLR order book stands strong at 160,000 units with high EBIT margins in UK and Europe.',
  },
  {
    id: 'news-6',
    title: 'Global Crude Prices Soften to $74/bbl; Favorable Tailwinds for Indian OMCs and Rupee Stability',
    source: 'Moneycontrol',
    timeAgo: '5h ago',
    sentiment: 'BULLISH',
    score: 0.65,
    impact: 'MEDIUM',
    relatedSymbols: ['NIFTY 50', 'RELIANCE', 'BHARTIARTL'],
    summary: 'Easing oil import bill cushions Current Account Deficit (CAD) expectations, supporting Indian sovereign bond yields around 6.78%.',
  },
];

export const PREBUILT_STRATEGIES: TradingStrategy[] = [
  {
    id: 'strat-ema-crossover',
    name: 'EMA Golden Cross (50/200)',
    category: 'TREND_FOLLOWING',
    description: 'Long-term trend confluence strategy. Triggers BUY when EMA 50 crosses above EMA 200, exits on Death Cross or Stop Loss.',
    params: [
      { id: 'fastPeriod', label: 'Fast EMA Period', type: 'number', default: 50, min: 10, max: 100 },
      { id: 'slowPeriod', label: 'Slow EMA Period', type: 'number', default: 200, min: 100, max: 300 },
      { id: 'stopLossPct', label: 'Stop Loss %', type: 'number', default: 3.5, min: 1, max: 10, step: 0.5 },
      { id: 'takeProfitPct', label: 'Take Profit %', type: 'number', default: 10.0, min: 2, max: 25, step: 0.5 },
    ],
  },
  {
    id: 'strat-rsi-mean-reversion',
    name: 'RSI Mean Reversion (14)',
    category: 'MEAN_REVERSION',
    description: 'Capitalizes on extreme price exhaustion. Enters when RSI falls below oversold threshold with bullish candle confirmation, exits at overbought.',
    params: [
      { id: 'rsiPeriod', label: 'RSI Period', type: 'number', default: 14, min: 7, max: 28 },
      { id: 'oversold', label: 'Oversold Level', type: 'number', default: 30, min: 20, max: 40 },
      { id: 'overbought', label: 'Overbought Level', type: 'number', default: 70, min: 60, max: 80 },
      { id: 'stopLossPct', label: 'Stop Loss %', type: 'number', default: 2.5, min: 1, max: 8, step: 0.5 },
    ],
  },
  {
    id: 'strat-supertrend-momentum',
    name: 'Supertrend Trend-Following (10, 3)',
    category: 'BREAKOUT',
    description: 'Dynamic volatility trailing strategy based on Average True Range (ATR). Follows institutional momentum and flips direction dynamically.',
    params: [
      { id: 'atrPeriod', label: 'ATR Period', type: 'number', default: 10, min: 5, max: 20 },
      { id: 'multiplier', label: 'ATR Multiplier', type: 'number', default: 3.0, min: 1.5, max: 5.0, step: 0.5 },
      { id: 'stopLossPct', label: 'Trailing SL %', type: 'number', default: 2.0, min: 1, max: 6, step: 0.5 },
    ],
  },
  {
    id: 'strat-macd-confluence',
    name: 'MACD Zero-Lag Confluence',
    category: 'BREAKOUT',
    description: 'Trades bullish momentum bursts when MACD crosses above Signal Line while histogram expands positively above zero.',
    params: [
      { id: 'fastPeriod', label: 'Fast Period', type: 'number', default: 12, min: 5, max: 25 },
      { id: 'slowPeriod', label: 'Slow Period', type: 'number', default: 26, min: 20, max: 40 },
      { id: 'signalPeriod', label: 'Signal Period', type: 'number', default: 9, min: 5, max: 15 },
      { id: 'takeProfitPct', label: 'Take Profit %', type: 'number', default: 6.0, min: 2, max: 15, step: 0.5 },
    ],
  },
];

export const FII_DII_FLOWS: FIIDIIData[] = [
  { date: 'Today (Provisional)', fiiCashBuy: 12840.5, fiiCashSell: 9600.2, fiiNet: 3240.3, diiCashBuy: 8950.4, diiCashSell: 6840.1, diiNet: 2110.3, totalNet: 5350.6 },
  { date: 'Yesterday', fiiCashBuy: 10420.0, fiiCashSell: 11180.5, fiiNet: -760.5, diiCashBuy: 7890.2, diiCashSell: 6120.0, diiNet: 1770.2, totalNet: 1009.7 },
  { date: '2 days ago', fiiCashBuy: 13200.8, fiiCashSell: 11950.3, fiiNet: 1250.5, diiCashBuy: 8400.1, diiCashSell: 7920.4, diiNet: 479.7, totalNet: 1730.2 },
  { date: '3 days ago', fiiCashBuy: 9800.0, fiiCashSell: 12450.0, fiiNet: -2650.0, diiCashBuy: 9450.0, diiCashSell: 6980.0, diiNet: 2470.0, totalNet: -180.0 },
  { date: '4 days ago', fiiCashBuy: 14500.2, fiiCashSell: 12380.0, fiiNet: 2120.2, diiCashBuy: 7600.5, diiCashSell: 7950.0, diiNet: -349.5, totalNet: 1770.7 },
  { date: '5 days ago', fiiCashBuy: 11200.0, fiiCashSell: 10850.4, fiiNet: 349.6, diiCashBuy: 8120.0, diiCashSell: 7420.0, diiNet: 700.0, totalNet: 1049.6 },
];

export const SECTOR_HEATMAP = [
  { sector: 'Private Banks', changePercent: 1.15, mcapCr: 3200000, topStock: 'HDFCBANK (+0.94%)', breadth: '11 Adv / 1 Dec' },
  { sector: 'Automobile', changePercent: 1.42, mcapCr: 1250000, topStock: 'TATAMOTORS (+1.88%)', breadth: '14 Adv / 2 Dec' },
  { sector: 'Oil & Gas', changePercent: 0.98, mcapCr: 2450000, topStock: 'RELIANCE (+1.09%)', breadth: '8 Adv / 2 Dec' },
  { sector: 'Public Banks', changePercent: 0.84, mcapCr: 1120000, topStock: 'SBIN (+0.84%)', breadth: '10 Adv / 2 Dec' },
  { sector: 'Telecom', changePercent: 1.05, mcapCr: 980000, topStock: 'BHARTIARTL (+1.05%)', breadth: '4 Adv / 1 Dec' },
  { sector: 'Infrastructure', changePercent: 0.80, mcapCr: 650000, topStock: 'LT (+0.80%)', breadth: '7 Adv / 3 Dec' },
  { sector: 'IT Services', changePercent: -0.32, mcapCr: 2850000, topStock: 'WIPRO (+0.86%)', breadth: '3 Adv / 7 Dec' },
  { sector: 'FMCG', changePercent: 0.45, mcapCr: 1450000, topStock: 'ITC (+0.65%)', breadth: '9 Adv / 5 Dec' },
  { sector: 'Pharma', changePercent: 0.92, mcapCr: 890000, topStock: 'SUNPHARMA (+1.03%)', breadth: '12 Adv / 3 Dec' },
];

export function generateOptionChain(underlyingSymbol: string, spotPrice: number): OptionChainData {
  const isNifty = underlyingSymbol.includes('NIFTY') && !underlyingSymbol.includes('BANK');
  const step = isNifty ? 50 : 100;
  const atmStrike = Math.round(spotPrice / step) * step;

  const strikes: OptionStrike[] = [];
  let totalCallOI = 0;
  let totalPutOI = 0;

  for (let i = -7; i <= 7; i++) {
    const strikePrice = atmStrike + i * step;
    const moneyness = (spotPrice - strikePrice) / spotPrice;

    // Call Calculations
    const callIntrinsic = Math.max(0, spotPrice - strikePrice);
    const callTimeValue = Math.max(15, (12 - Math.abs(i) * 1.5) * (spotPrice * 0.0015));
    const callLTP = Number((callIntrinsic + callTimeValue).toFixed(2));
    const callIV = Number((11.5 + Math.abs(i) * 0.4 + (i > 0 ? 0.3 : 0)).toFixed(1));
    const callDelta = Number((1 / (1 + Math.exp(-moneyness * 40))).toFixed(2));
    const callOI = Math.max(12000, Math.floor((120000 - Math.abs(i) * 11000) * (i > 0 ? 1.3 : 0.8)));
    const callChangeOI = Math.floor((callOI * 0.12) * (i >= 0 ? 1 : -0.5));

    // Put Calculations
    const putIntrinsic = Math.max(0, strikePrice - spotPrice);
    const putTimeValue = Math.max(15, (12 - Math.abs(i) * 1.5) * (spotPrice * 0.0015));
    const putLTP = Number((putIntrinsic + putTimeValue).toFixed(2));
    const putIV = Number((12.2 + Math.abs(i) * 0.35 + (i < 0 ? 0.4 : 0)).toFixed(1));
    const putDelta = Number((callDelta - 1).toFixed(2));
    const putOI = Math.max(15000, Math.floor((135000 - Math.abs(i) * 10500) * (i < 0 ? 1.35 : 0.75)));
    const putChangeOI = Math.floor((putOI * 0.14) * (i <= 0 ? 1 : -0.4));

    totalCallOI += callOI;
    totalPutOI += putOI;

    strikes.push({
      strikePrice,
      callOI,
      callChangeOI,
      callLTP,
      callIV,
      callDelta,
      putOI,
      putChangeOI,
      putLTP,
      putIV,
      putDelta,
    });
  }

  const pcr = Number((totalPutOI / (totalCallOI || 1)).toFixed(2));
  // Max pain is typically near ATM with heavy combined OI
  const maxPainStrike = atmStrike;

  return {
    underlyingSymbol,
    underlyingPrice: spotPrice,
    expiryDate: 'Current Weekly (Thursday Expiry)',
    pcr,
    maxPainStrike,
    totalCallOI,
    totalPutOI,
    strikes,
  };
}


