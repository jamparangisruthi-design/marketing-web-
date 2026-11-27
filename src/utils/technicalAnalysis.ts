import { Candle, TechnicalIndicators } from '../types/market';

export function calculateSMA(data: number[], period: number): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(undefined);
    } else {
      const slice = data.slice(i - period + 1, i + 1);
      const sum = slice.reduce((acc, val) => acc + val, 0);
      result.push(Number((sum / period).toFixed(2)));
    }
  }
  return result;
}

export function calculateEMA(data: number[], period: number): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  const multiplier = 2 / (period + 1);
  let previousEMA: number | undefined = undefined;

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(undefined);
    } else if (i === period - 1) {
      const slice = data.slice(0, period);
      const sum = slice.reduce((acc, val) => acc + val, 0);
      previousEMA = sum / period;
      result.push(Number(previousEMA.toFixed(2)));
    } else {
      const currentEMA: number = (data[i] - (previousEMA as number)) * multiplier + (previousEMA as number);
      previousEMA = currentEMA;
      result.push(Number(currentEMA.toFixed(2)));
    }
  }
  return result;
}

export function calculateRSI(closes: number[], period: number = 14): (number | undefined)[] {
  const result: (number | undefined)[] = [];
  if (closes.length < period + 1) return closes.map(() => undefined);

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  for (let i = 0; i < closes.length; i++) {
    if (i < period) {
      result.push(undefined);
    } else if (i === period) {
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      const rsi = 100 - 100 / (1 + rs);
      result.push(Number(rsi.toFixed(2)));
    } else {
      const diff = closes[i] - closes[i - 1];
      const gain = diff > 0 ? diff : 0;
      const loss = diff < 0 ? Math.abs(diff) : 0;

      avgGain = (avgGain * (period - 1) + gain) / period;
      avgLoss = (avgLoss * (period - 1) + loss) / period;

      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      const rsi = 100 - 100 / (1 + rs);
      result.push(Number(rsi.toFixed(2)));
    }
  }

  return result;
}

export function calculateMACD(
  closes: number[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
) {
  const fastEMA = calculateEMA(closes, fastPeriod);
  const slowEMA = calculateEMA(closes, slowPeriod);

  const macdLine: (number | undefined)[] = [];
  for (let i = 0; i < closes.length; i++) {
    if (fastEMA[i] !== undefined && slowEMA[i] !== undefined) {
      macdLine.push(Number(((fastEMA[i] as number) - (slowEMA[i] as number)).toFixed(2)));
    } else {
      macdLine.push(undefined);
    }
  }

  const validMACD = macdLine.filter((v): v is number => v !== undefined);
  const validSignals = calculateEMA(validMACD, signalPeriod);

  const signalLine: (number | undefined)[] = [];
  const histogram: (number | undefined)[] = [];

  let signalIdx = 0;
  for (let i = 0; i < closes.length; i++) {
    if (macdLine[i] === undefined) {
      signalLine.push(undefined);
      histogram.push(undefined);
    } else {
      const sig = validSignals[signalIdx++];
      signalLine.push(sig);
      if (sig !== undefined) {
        histogram.push(Number(((macdLine[i] as number) - sig).toFixed(2)));
      } else {
        histogram.push(undefined);
      }
    }
  }

  return { macdLine, signalLine, histogram };
}

export function calculateBollingerBands(closes: number[], period: number = 20, multiplier: number = 2) {
  const sma = calculateSMA(closes, period);
  const upper: (number | undefined)[] = [];
  const lower: (number | undefined)[] = [];
  const bandwidth: (number | undefined)[] = [];

  for (let i = 0; i < closes.length; i++) {
    const mean = sma[i];
    if (mean === undefined) {
      upper.push(undefined);
      lower.push(undefined);
      bandwidth.push(undefined);
    } else {
      const slice = closes.slice(i - period + 1, i + 1);
      const variance = slice.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / period;
      const stdDev = Math.sqrt(variance);

      const u = Number((mean + multiplier * stdDev).toFixed(2));
      const l = Number((mean - multiplier * stdDev).toFixed(2));
      const bw = Number((((u - l) / mean) * 100).toFixed(2));

      upper.push(u);
      lower.push(l);
      bandwidth.push(bw);
    }
  }

  return { upper, middle: sma, lower, bandwidth };
}

export function calculateATR(candles: Candle[], period: number = 14): (number | undefined)[] {
  const tr: number[] = [];
  for (let i = 0; i < candles.length; i++) {
    if (i === 0) {
      tr.push(candles[i].high - candles[i].low);
    } else {
      const highLow = candles[i].high - candles[i].low;
      const highClose = Math.abs(candles[i].high - candles[i - 1].close);
      const lowClose = Math.abs(candles[i].low - candles[i - 1].close);
      tr.push(Math.max(highLow, highClose, lowClose));
    }
  }

  return calculateSMA(tr, period);
}

export function calculateSupertrend(candles: Candle[], period: number = 10, multiplier: number = 3) {
  const atr = calculateATR(candles, period);
  const result: { value: number; direction: 'BULLISH' | 'BEARISH' }[] = [];

  let prevUpper = 0;
  let prevLower = 0;
  let direction: 'BULLISH' | 'BEARISH' = 'BULLISH';

  for (let i = 0; i < candles.length; i++) {
    const curATR = atr[i];
    if (curATR === undefined || i === 0) {
      result.push({ value: candles[i].close, direction: 'BULLISH' });
      continue;
    }

    const hl2 = (candles[i].high + candles[i].low) / 2;
    let basicUpper = hl2 + multiplier * curATR;
    let basicLower = hl2 - multiplier * curATR;

    let finalUpper = basicUpper < prevUpper || candles[i - 1].close > prevUpper ? basicUpper : prevUpper;
    let finalLower = basicLower > prevLower || candles[i - 1].close < prevLower ? basicLower : prevLower;

    if (direction === 'BULLISH' && candles[i].close < finalLower) {
      direction = 'BEARISH';
    } else if (direction === 'BEARISH' && candles[i].close > finalUpper) {
      direction = 'BULLISH';
    }

    prevUpper = finalUpper;
    prevLower = finalLower;

    result.push({
      value: direction === 'BULLISH' ? Number(finalLower.toFixed(2)) : Number(finalUpper.toFixed(2)),
      direction,
    });
  }

  return result;
}

export function calculateLatestIndicators(candles: Candle[]): TechnicalIndicators {
  if (candles.length === 0) {
    return { supportLevel: 0, resistanceLevel: 0 };
  }

  const closes = candles.map(c => c.close);
  const lastIndex = candles.length - 1;

  const sma20Arr = calculateSMA(closes, 20);
  const sma50Arr = calculateSMA(closes, 50);
  const sma200Arr = calculateSMA(closes, 200);

  const ema9Arr = calculateEMA(closes, 9);
  const ema21Arr = calculateEMA(closes, 21);
  const ema50Arr = calculateEMA(closes, 50);
  const ema200Arr = calculateEMA(closes, 200);

  const rsiArr = calculateRSI(closes, 14);
  const macdData = calculateMACD(closes);
  const bbData = calculateBollingerBands(closes, 20, 2);
  const supertrendArr = calculateSupertrend(candles, 10, 3);
  const atrArr = calculateATR(candles, 14);

  // Volume Weighted Average Price (VWAP)
  let cumVol = 0;
  let cumVolPrice = 0;
  for (let i = Math.max(0, candles.length - 20); i < candles.length; i++) {
    const typicalPrice = (candles[i].high + candles[i].low + candles[i].close) / 3;
    cumVolPrice += typicalPrice * candles[i].volume;
    cumVol += candles[i].volume;
  }
  const vwap = cumVol > 0 ? Number((cumVolPrice / cumVol).toFixed(2)) : closes[lastIndex];

  // Swing High/Low for Support and Resistance
  const recentSlice = candles.slice(-30);
  const supportLevel = Math.min(...recentSlice.map(c => c.low));
  const resistanceLevel = Math.max(...recentSlice.map(c => c.high));

  const lastSupertrend = supertrendArr[lastIndex];

  return {
    sma20: sma20Arr[lastIndex],
    sma50: sma50Arr[lastIndex],
    sma200: sma200Arr[lastIndex],
    ema9: ema9Arr[lastIndex],
    ema21: ema21Arr[lastIndex],
    ema50: ema50Arr[lastIndex],
    ema200: ema200Arr[lastIndex],
    rsi14: rsiArr[lastIndex],
    macd: macdData.macdLine[lastIndex] !== undefined ? {
      macd: macdData.macdLine[lastIndex]!,
      signal: macdData.signalLine[lastIndex] ?? 0,
      histogram: macdData.histogram[lastIndex] ?? 0,
    } : undefined,
    bollinger: bbData.middle[lastIndex] !== undefined ? {
      upper: bbData.upper[lastIndex]!,
      middle: bbData.middle[lastIndex]!,
      lower: bbData.lower[lastIndex]!,
      bandwidth: bbData.bandwidth[lastIndex]!,
    } : undefined,
    supertrend: lastSupertrend,
    vwap,
    atr14: atrArr[lastIndex],
    supportLevel: Number(supportLevel.toFixed(2)),
    resistanceLevel: Number(resistanceLevel.toFixed(2)),
  };
}
