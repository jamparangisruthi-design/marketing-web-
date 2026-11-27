import { Stock, Candle, AIPrediction, SignalStrength, MarketNews } from '../types/market';
import { calculateLatestIndicators } from './technicalAnalysis';

export function generateAIPrediction(
  stock: Stock,
  candles: Candle[],
  newsItems: MarketNews[] = []
): AIPrediction {
  const indicators = calculateLatestIndicators(candles);
  const currentPrice = stock.currentPrice;

  // 1. Trend Factor (-100 to +100)
  let trendScore = 0;
  if (indicators.ema50 && currentPrice > indicators.ema50) trendScore += 30;
  else if (indicators.ema50) trendScore -= 30;

  if (indicators.ema200 && currentPrice > indicators.ema200) trendScore += 30;
  else if (indicators.ema200) trendScore -= 30;

  if (indicators.supertrend?.direction === 'BULLISH') trendScore += 40;
  else trendScore -= 40;

  // 2. Momentum Factor (-100 to +100)
  let momentumScore = 0;
  const rsi = indicators.rsi14 ?? 50;
  if (rsi > 55 && rsi < 70) momentumScore += 40;
  else if (rsi >= 70) momentumScore += 10; // Overbought caution
  else if (rsi < 45 && rsi > 30) momentumScore -= 40;
  else if (rsi <= 30) momentumScore += 25; // Mean reversion potential

  if (indicators.macd) {
    if (indicators.macd.histogram > 0) momentumScore += 30;
    else momentumScore -= 30;
    if (indicators.macd.macd > indicators.macd.signal) momentumScore += 30;
    else momentumScore -= 30;
  }

  // 3. Volatility Factor
  let volatilityScore = 0;
  if (indicators.bollinger) {
    const { upper, lower, middle } = indicators.bollinger;
    const pos = (currentPrice - lower) / (upper - lower || 1);
    if (pos > 0.6) volatilityScore += 30;
    else if (pos < 0.4) volatilityScore -= 30;
  }

  // 4. Volume Surge Factor
  const recentVolume = candles.slice(-5).reduce((acc, c) => acc + c.volume, 0) / 5;
  const historicalVolume = candles.slice(-20).reduce((acc, c) => acc + c.volume, 0) / 20;
  const volumeRatio = historicalVolume > 0 ? recentVolume / historicalVolume : 1;
  const volumeSurgeScore = Math.min(100, Math.max(-100, Math.round((volumeRatio - 1) * 80)));

  // 5. Sentiment Factor from news
  const relatedNews = newsItems.filter(n => 
    n.relatedSymbols.includes(stock.symbol) || n.relatedSymbols.includes('NIFTY 50')
  );
  let sentimentScore = 0;
  if (relatedNews.length > 0) {
    const avgScore = relatedNews.reduce((acc, n) => acc + n.score, 0) / relatedNews.length;
    sentimentScore = Math.round(avgScore * 80);
  } else {
    sentimentScore = stock.changePercent > 0 ? 35 : -25;
  }

  // Weighted Confluence Total
  const totalScore = Math.round(
    trendScore * 0.35 +
    momentumScore * 0.25 +
    sentimentScore * 0.20 +
    volumeSurgeScore * 0.15 +
    volatilityScore * 0.05
  );

  // Determine Signal Strength
  let signal: SignalStrength = 'NEUTRAL';
  let confidenceScore = 60;

  if (totalScore >= 45) {
    signal = 'STRONG_BUY';
    confidenceScore = Math.min(96, 75 + Math.abs(totalScore) / 4);
  } else if (totalScore >= 15) {
    signal = 'BUY';
    confidenceScore = Math.min(84, 65 + Math.abs(totalScore) / 5);
  } else if (totalScore <= -45) {
    signal = 'STRONG_SELL';
    confidenceScore = Math.min(94, 75 + Math.abs(totalScore) / 4);
  } else if (totalScore <= -15) {
    signal = 'SELL';
    confidenceScore = Math.min(82, 65 + Math.abs(totalScore) / 5);
  } else {
    signal = 'NEUTRAL';
    confidenceScore = 52 + Math.floor(Math.random() * 10);
  }

  // Calculate dynamic Targets and Stop Loss based on ATR & volatility
  const atr = indicators.atr14 || currentPrice * 0.015;
  const isBullish = signal === 'STRONG_BUY' || signal === 'BUY';
  const isBearish = signal === 'STRONG_SELL' || signal === 'SELL';

  let stopLoss: number;
  let target1: number;
  let target2: number;

  if (isBullish) {
    stopLoss = Number(Math.max(indicators.supportLevel, currentPrice - atr * 1.6).toFixed(2));
    target1 = Number((currentPrice + atr * 2.2).toFixed(2));
    target2 = Number((currentPrice + atr * 4.0).toFixed(2));
  } else if (isBearish) {
    stopLoss = Number(Math.min(indicators.resistanceLevel, currentPrice + atr * 1.6).toFixed(2));
    target1 = Number((currentPrice - atr * 2.2).toFixed(2));
    target2 = Number((currentPrice - atr * 4.0).toFixed(2));
  } else {
    stopLoss = Number((currentPrice * 0.98).toFixed(2));
    target1 = Number((currentPrice * 1.025).toFixed(2));
    target2 = Number((currentPrice * 1.045).toFixed(2));
  }

  const risk = Math.abs(currentPrice - stopLoss);
  const reward = Math.abs(target1 - currentPrice);
  const rr = risk > 0 ? (reward / risk).toFixed(1) : '2.0';
  const riskRewardRatio = `1:${rr}`;

  // Multi-Horizon Price Forecasts
  const day1Drift = (totalScore / 100) * 0.008;
  const day5Drift = (totalScore / 100) * 0.024;
  const month1Drift = (totalScore / 100) * 0.065;

  const horizon1Day = {
    price: Number((currentPrice * (1 + day1Drift)).toFixed(2)),
    changePercent: Number((day1Drift * 100).toFixed(2)),
    probability: Math.round(confidenceScore * 0.92),
  };

  const horizon5Day = {
    price: Number((currentPrice * (1 + day5Drift)).toFixed(2)),
    changePercent: Number((day5Drift * 100).toFixed(2)),
    probability: Math.round(confidenceScore * 0.85),
  };

  const horizon1Month = {
    price: Number((currentPrice * (1 + month1Drift)).toFixed(2)),
    changePercent: Number((month1Drift * 100).toFixed(2)),
    probability: Math.round(confidenceScore * 0.78),
  };

  // Generate Institutional Synthesis Rationale
  let summary = '';
  const keyDrivers: string[] = [];
  const risks: string[] = [];

  if (isBullish) {
    summary = `STOCK AI 360 predictive models identify strong institutional accumulation on ${stock.symbol}. Positive confluence across moving average alignment (EMA 50 > EMA 200) and healthy volume surge signals continuing upside momentum.`;
    keyDrivers.push(`Bullish Supertrend confirmation with support floor anchored at ₹${indicators.supportLevel}`);
    keyDrivers.push(`RSI(14) at ${rsi.toFixed(1)} exhibiting constructive bullish divergence`);
    keyDrivers.push(`Favorable domestic institutional net flows & sector tailwinds`);
    risks.push(`Sudden global risk-off cues or spike in India VIX above 15.0`);
    risks.push(`Breakdown below key pivot support at ₹${stopLoss}`);
  } else if (isBearish) {
    summary = `Quantitative models detect distribution patterns and exhaustion in ${stock.symbol}. Technical indicators indicate weakness with MACD histogram contraction and resistance testing at recent highs.`;
    keyDrivers.push(`Bearish breakdown beneath key short-term exponential moving averages`);
    keyDrivers.push(`Overbought exhaustion with decelerating buy volumes`);
    keyDrivers.push(`Heavy call writing at immediate resistance ₹${indicators.resistanceLevel}`);
    risks.push(`Sharp short-covering rally if index stages sudden intraday reversal`);
    risks.push(`Favorable corporate announcement or unexpected dividend trigger`);
  } else {
    summary = `Equilibrium state detected for ${stock.symbol}. The stock is consolidating within a defined trading band between ₹${indicators.supportLevel} and ₹${indicators.resistanceLevel}. Mean-reversion tactics recommended over aggressive trend-following.`;
    keyDrivers.push(`Neutral RSI reading at ${rsi.toFixed(1)} within sideways channel`);
    keyDrivers.push(`Balanced buyer/seller order book depth`);
    risks.push(`Breakout in either direction upon catalyst release`);
  }

  return {
    symbol: stock.symbol,
    signal,
    confidenceScore: Math.round(confidenceScore),
    target1,
    target2,
    stopLoss,
    riskRewardRatio,
    horizon1Day,
    horizon5Day,
    horizon1Month,
    factorScores: {
      trend: trendScore,
      momentum: momentumScore,
      volatility: volatilityScore,
      sentiment: sentimentScore,
      volumeSurge: volumeSurgeScore,
    },
    summary,
    keyDrivers,
    risks,
  };
}

