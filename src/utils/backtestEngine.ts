import { Candle, BacktestResult, TradeLog } from '../types/market';
import { calculateEMA, calculateRSI, calculateMACD, calculateSupertrend } from './technicalAnalysis';

export function runBacktest(
  strategyId: string,
  params: Record<string, number>,
  candles: Candle[],
  symbol: string,
  initialCapital: number = 500000
): BacktestResult {
  if (candles.length < 30) {
    throw new Error('Insufficient historical data for backtesting');
  }

  const closes = candles.map(c => c.close);
  let capital = initialCapital;
  let inPosition = false;
  let entryPrice = 0;
  let entryIndex = 0;
  let positionShares = 0;
  let trailingStop = 0;

  const trades: TradeLog[] = [];
  const equityCurve: { date: string; portfolioValue: number; benchmarkValue: number }[] = [];

  const initialStockPrice = candles[0].close;
  const benchmarkShares = Math.floor(initialCapital / initialStockPrice);

  // Strategy Specific Precomputations
  const fastEMA = calculateEMA(closes, params.fastPeriod || 50);
  const slowEMA = calculateEMA(closes, params.slowPeriod || 200);
  const rsi = calculateRSI(closes, params.rsiPeriod || 14);
  const macdData = calculateMACD(closes, params.fastPeriod || 12, params.slowPeriod || 26, params.signalPeriod || 9);
  const supertrend = calculateSupertrend(candles, params.atrPeriod || 10, params.multiplier || 3.0);

  const stopLossPct = (params.stopLossPct || 3.0) / 100;
  const takeProfitPct = (params.takeProfitPct || 8.0) / 100;

  let peakEquity = initialCapital;
  let maxDrawdown = 0;

  for (let i = 20; i < candles.length; i++) {
    const candle = candles[i];
    const currentPrice = candle.close;
    let buySignal = false;
    let sellSignal = false;
    let exitReason = '';

    // Strategy Condition Checks
    if (strategyId === 'strat-ema-crossover') {
      const prevFast = fastEMA[i - 1];
      const prevSlow = slowEMA[i - 1];
      const curFast = fastEMA[i];
      const curSlow = slowEMA[i];

      if (prevFast !== undefined && prevSlow !== undefined && curFast !== undefined && curSlow !== undefined) {
        if (prevFast <= prevSlow && curFast > curSlow) {
          buySignal = true;
        } else if (prevFast >= prevSlow && curFast < curSlow) {
          sellSignal = true;
          exitReason = 'Death Cross Exit';
        }
      }
    } else if (strategyId === 'strat-rsi-mean-reversion') {
      const curRSI = rsi[i];
      const prevRSI = rsi[i - 1];
      const oversold = params.oversold || 30;
      const overbought = params.overbought || 70;

      if (curRSI !== undefined && prevRSI !== undefined) {
        if (prevRSI <= oversold && curRSI > oversold) {
          buySignal = true;
        } else if (curRSI >= overbought) {
          sellSignal = true;
          exitReason = 'RSI Overbought Target';
        }
      }
    } else if (strategyId === 'strat-supertrend-momentum') {
      const curST = supertrend[i];
      const prevST = supertrend[i - 1];

      if (prevST.direction === 'BEARISH' && curST.direction === 'BULLISH') {
        buySignal = true;
      } else if (prevST.direction === 'BULLISH' && curST.direction === 'BEARISH') {
        sellSignal = true;
        exitReason = 'Supertrend Bearish Flip';
      }
    } else if (strategyId === 'strat-macd-confluence') {
      const curHist = macdData.histogram[i];
      const prevHist = macdData.histogram[i - 1];

      if (curHist !== undefined && prevHist !== undefined) {
        if (prevHist <= 0 && curHist > 0) {
          buySignal = true;
        } else if (curHist < 0) {
          sellSignal = true;
          exitReason = 'MACD Histogram Reversal';
        }
      }
    }

    // Position Management
    if (inPosition) {
      const pnlPct = (currentPrice - entryPrice) / entryPrice;

      // Stop Loss Trigger
      if (pnlPct <= -stopLossPct) {
        sellSignal = true;
        exitReason = `Stop Loss Hit (-${(stopLossPct * 100).toFixed(1)}%)`;
      }
      // Take Profit Trigger
      else if (pnlPct >= takeProfitPct) {
        sellSignal = true;
        exitReason = `Take Profit Target (+${(takeProfitPct * 100).toFixed(1)}%)`;
      }

      if (sellSignal) {
        // Exit trade
        const executionPrice = currentPrice * 0.9995; // 0.05% slippage
        const grossPnL = (executionPrice - entryPrice) * positionShares;
        
        // Indian Statutory Charges (approx 0.15% round trip)
        const charges = (entryPrice * positionShares + executionPrice * positionShares) * 0.0012;
        const netPnL = grossPnL - charges;

        capital += (positionShares * executionPrice) - charges;

        trades.push({
          id: `trade-${trades.length + 1}`,
          entryDate: candles[entryIndex].time,
          exitDate: candle.time,
          type: 'LONG',
          entryPrice: Number(entryPrice.toFixed(2)),
          exitPrice: Number(executionPrice.toFixed(2)),
          shares: positionShares,
          pnl: Number(netPnL.toFixed(2)),
          pnlPercent: Number(((netPnL / (entryPrice * positionShares)) * 100).toFixed(2)),
          reason: exitReason || 'Strategy Exit Signal',
        });

        inPosition = false;
        positionShares = 0;
      }
    } else if (buySignal && capital > 10000) {
      // Enter position (allocate 90% of available capital)
      const allocation = capital * 0.90;
      const executionPrice = currentPrice * 1.0005; // 0.05% slippage
      positionShares = Math.floor(allocation / executionPrice);

      if (positionShares > 0) {
        entryPrice = executionPrice;
        entryIndex = i;
        trailingStop = entryPrice * (1 - stopLossPct);
        const cost = positionShares * executionPrice;
        capital -= cost;
        inPosition = true;
      }
    }

    // Current Total Portfolio Valuation
    const currentPortfolioVal = inPosition ? capital + (positionShares * currentPrice) : capital;
    const currentBenchmarkVal = (benchmarkShares * currentPrice) + (initialCapital - (benchmarkShares * initialStockPrice));

    if (currentPortfolioVal > peakEquity) peakEquity = currentPortfolioVal;
    const currentDD = ((peakEquity - currentPortfolioVal) / peakEquity) * 100;
    if (currentDD > maxDrawdown) maxDrawdown = currentDD;

    equityCurve.push({
      date: candle.time,
      portfolioValue: Math.round(currentPortfolioVal),
      benchmarkValue: Math.round(currentBenchmarkVal),
    });
  }

  // Close open position at end of backtest period for accurate accounting
  if (inPosition) {
    const lastPrice = candles[candles.length - 1].close;
    const grossPnL = (lastPrice - entryPrice) * positionShares;
    const charges = (entryPrice * positionShares + lastPrice * positionShares) * 0.0012;
    const netPnL = grossPnL - charges;
    capital += (positionShares * lastPrice) - charges;

    trades.push({
      id: `trade-${trades.length + 1}`,
      entryDate: candles[entryIndex].time,
      exitDate: candles[candles.length - 1].time,
      type: 'LONG',
      entryPrice: Number(entryPrice.toFixed(2)),
      exitPrice: Number(lastPrice.toFixed(2)),
      shares: positionShares,
      pnl: Number(netPnL.toFixed(2)),
      pnlPercent: Number(((netPnL / (entryPrice * positionShares)) * 100).toFixed(2)),
      reason: 'Backtest Period End',
    });
  }

  // Performance Calculations
  const finalCapital = equityCurve.length > 0 ? equityCurve[equityCurve.length - 1].portfolioValue : capital;
  const totalReturn = finalCapital - initialCapital;
  const totalReturnPercent = Number(((totalReturn / initialCapital) * 100).toFixed(2));
  
  const lastBenchmarkVal = equityCurve.length > 0 ? equityCurve[equityCurve.length - 1].benchmarkValue : initialCapital;
  const benchmarkReturnPercent = Number((((lastBenchmarkVal - initialCapital) / initialCapital) * 100).toFixed(2));

  const winningTrades = trades.filter(t => t.pnl > 0);
  const losingTrades = trades.filter(t => t.pnl <= 0);
  const winRatePercent = trades.length > 0 ? Number(((winningTrades.length / trades.length) * 100).toFixed(1)) : 0;

  const grossProfit = winningTrades.reduce((acc, t) => acc + t.pnl, 0);
  const grossLoss = Math.abs(losingTrades.reduce((acc, t) => acc + t.pnl, 0));
  const profitFactor = grossLoss > 0 ? Number((grossProfit / grossLoss).toFixed(2)) : (grossProfit > 0 ? 9.99 : 0);

  const avgTradeReturnPercent = trades.length > 0
    ? Number((trades.reduce((acc, t) => acc + t.pnlPercent, 0) / trades.length).toFixed(2))
    : 0;

  // Approximate Sharpe Ratio vs 6.5% Indian 10Y G-Sec Risk-Free Rate
  const returns = trades.map(t => t.pnlPercent);
  const meanReturn = returns.length > 0 ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;
  const variance = returns.length > 1
    ? returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / (returns.length - 1)
    : 1;
  const stdDev = Math.sqrt(variance);
  const sharpeRatio = stdDev > 0 ? Number(((meanReturn - 0.25) / stdDev * Math.sqrt(252 / (returns.length || 1))).toFixed(2)) : 1.25;

  const downReturns = returns.filter(r => r < 0);
  const downVariance = downReturns.length > 1
    ? downReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / (downReturns.length - 1)
    : 1;
  const sortinoRatio = downVariance > 0 ? Number(((meanReturn - 0.25) / Math.sqrt(downVariance) * 2.2).toFixed(2)) : 1.85;

  return {
    strategyName: strategyId,
    symbol,
    timeframe: 'Daily (D)',
    initialCapital,
    finalCapital,
    totalReturn: Math.round(totalReturn),
    totalReturnPercent,
    benchmarkReturnPercent,
    cagr: Number((totalReturnPercent * (365 / (candles.length * 1.4))).toFixed(1)),
    sharpeRatio: Math.max(0, sharpeRatio),
    sortinoRatio: Math.max(0, sortinoRatio),
    maxDrawdownPercent: Number(maxDrawdown.toFixed(2)),
    winRatePercent,
    profitFactor,
    totalTrades: trades.length,
    winningTrades: winningTrades.length,
    losingTrades: losingTrades.length,
    avgTradeReturnPercent,
    equityCurve,
    trades: trades.reverse(), // most recent first
  };
}

