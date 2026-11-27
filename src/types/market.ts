export type Exchange = 'NSE' | 'BSE';

export interface Stock {
  symbol: string;
  name: string;
  exchange: Exchange;
  sector: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  previousClose: number;
  volume: number;
  vwap: number;
  high52W: number;
  low52W: number;
  marketCap: number; // in Crores
  pe: number;
  pb: number;
  dividendYield: number;
  beta: number;
  lotSize: number;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
}

export interface Candle {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TechnicalIndicators {
  sma20?: number;
  sma50?: number;
  sma200?: number;
  ema9?: number;
  ema21?: number;
  ema50?: number;
  ema200?: number;
  rsi14?: number;
  macd?: {
    macd: number;
    signal: number;
    histogram: number;
  };
  bollinger?: {
    upper: number;
    middle: number;
    lower: number;
    bandwidth: number;
  };
  supertrend?: {
    value: number;
    direction: 'BULLISH' | 'BEARISH';
  };
  vwap?: number;
  atr14?: number;
  supportLevel: number;
  resistanceLevel: number;
}

export type SignalStrength = 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';

export interface AIPrediction {
  symbol: string;
  signal: SignalStrength;
  confidenceScore: number; // 0 - 100
  target1: number;
  target2: number;
  stopLoss: number;
  riskRewardRatio: string;
  horizon1Day: {
    price: number;
    changePercent: number;
    probability: number;
  };
  horizon5Day: {
    price: number;
    changePercent: number;
    probability: number;
  };
  horizon1Month: {
    price: number;
    changePercent: number;
    probability: number;
  };
  factorScores: {
    trend: number; // -100 to +100
    momentum: number;
    volatility: number;
    sentiment: number;
    volumeSurge: number;
  };
  summary: string;
  keyDrivers: string[];
  risks: string[];
}

export type OrderType = 'MARKET' | 'LIMIT' | 'SL' | 'SL_M';
export type OrderSide = 'BUY' | 'SELL';
export type ProductType = 'MIS' | 'CNC'; // Intraday vs Delivery
export type OrderStatus = 'COMPLETE' | 'OPEN' | 'CANCELLED' | 'REJECTED';

export interface Order {
  id: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  product: ProductType;
  qty: number;
  price: number;
  triggerPrice?: number;
  status: OrderStatus;
  timestamp: string;
  filledQty: number;
  avgExecutionPrice: number;
  exchange: Exchange;
  charges: {
    brokerage: number;
    stt: number;
    turnoverCharges: number;
    gst: number;
    sebiCharges: number;
    stampDuty: number;
    totalCharges: number;
  };
}

export interface Position {
  symbol: string;
  exchange: Exchange;
  product: ProductType;
  side: 'LONG' | 'SHORT';
  qty: number;
  buyAvgPrice: number;
  currentPrice: number;
  investedValue: number;
  currentValue: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  dayPnL: number;
  dayPnLPercent: number;
}

export interface StrategyParam {
  id: string;
  label: string;
  type: 'number' | 'select';
  default: number | string;
  min?: number;
  max?: number;
  step?: number;
  options?: { label: string; value: string }[];
}

export interface TradingStrategy {
  id: string;
  name: string;
  description: string;
  category: 'TREND_FOLLOWING' | 'MEAN_REVERSION' | 'BREAKOUT' | 'VOLATILITY';
  params: StrategyParam[];
}

export interface TradeLog {
  id: string;
  entryDate: string;
  exitDate: string;
  type: 'LONG' | 'SHORT';
  entryPrice: number;
  exitPrice: number;
  shares: number;
  pnl: number;
  pnlPercent: number;
  reason: string;
}

export interface BacktestResult {
  strategyName: string;
  symbol: string;
  timeframe: string;
  initialCapital: number;
  finalCapital: number;
  totalReturn: number;
  totalReturnPercent: number;
  benchmarkReturnPercent: number;
  cagr: number;
  sharpeRatio: number;
  sortinoRatio: number;
  maxDrawdownPercent: number;
  winRatePercent: number;
  profitFactor: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  avgTradeReturnPercent: number;
  equityCurve: { date: string; portfolioValue: number; benchmarkValue: number }[];
  trades: TradeLog[];
}

export interface MarketNews {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  score: number; // -1.0 to 1.0
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  relatedSymbols: string[];
  summary: string;
}

export interface BrokerIntegration {
  name: 'Zerodha Kite' | 'Upstox Developer' | 'Angel One SmartAPI' | 'Groww API';
  connected: boolean;
  apiKey: string;
  apiSecret?: string;
  userId: string;
  statusText: string;
  liveBalance?: number;
  autoSync: boolean;
}

export interface OptionStrike {
  strikePrice: number;
  callOI: number;
  callChangeOI: number;
  callLTP: number;
  callIV: number;
  callDelta: number;
  putOI: number;
  putChangeOI: number;
  putLTP: number;
  putIV: number;
  putDelta: number;
}

export interface OptionChainData {
  underlyingSymbol: string;
  underlyingPrice: number;
  expiryDate: string;
  pcr: number;
  maxPainStrike: number;
  totalCallOI: number;
  totalPutOI: number;
  strikes: OptionStrike[];
}

export interface FIIDIIData {
  date: string;
  fiiCashBuy: number;
  fiiCashSell: number;
  fiiNet: number;
  diiCashBuy: number;
  diiCashSell: number;
  diiNet: number;
  totalNet: number;
}


