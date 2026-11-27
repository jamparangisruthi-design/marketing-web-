import React, { useState, useMemo } from 'react';
import { useTrading } from '../context/TradingContext';
import { PREBUILT_STRATEGIES } from '../data/indianMarketData';
import { runBacktest } from '../utils/backtestEngine';
import { BacktestResult } from '../types/market';
import {
  SlidersHorizontal,
  Play,
  TrendingUp,
  Award,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Percent,
} from 'lucide-react';

export const StrategyBacktester: React.FC = () => {
  const { selectedStock, candles, stocks, setSelectedSymbol } = useTrading();

  const [selectedStrategyId, setSelectedStrategyId] = useState<string>('strat-ema-crossover');
  const [params, setParams] = useState<Record<string, number>>({
    fastPeriod: 50,
    slowPeriod: 200,
    stopLossPct: 3.5,
    takeProfitPct: 10.0,
    rsiPeriod: 14,
    oversold: 30,
    overbought: 70,
    atrPeriod: 10,
    multiplier: 3.0,
  });
  const [initialCapital, setInitialCapital] = useState<number>(500000); // ₹5,00,000 INR
  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(() => {
    return runBacktest(
      'strat-ema-crossover',
      { fastPeriod: 50, slowPeriod: 200, stopLossPct: 3.5, takeProfitPct: 10.0 },
      candles,
      selectedStock.symbol,
      500000
    );
  });

  const currentStrategy = PREBUILT_STRATEGIES.find(s => s.id === selectedStrategyId) || PREBUILT_STRATEGIES[0];

  const handleParamChange = (paramId: string, value: number) => {
    setParams(prev => ({ ...prev, [paramId]: value }));
  };

  const handleRunBacktest = () => {
    const result = runBacktest(
      selectedStrategyId,
      params,
      candles,
      selectedStock.symbol,
      initialCapital
    );
    setBacktestResult(result);
  };

  // Helper for Equity Curve SVG
  const equityCurvePoints = useMemo(() => {
    if (!backtestResult || backtestResult.equityCurve.length === 0) return { portLine: '', benchLine: '', minVal: 0, maxVal: 0 };
    const curve = backtestResult.equityCurve;
    const allVals = curve.flatMap(p => [p.portfolioValue, p.benchmarkValue]);
    const minVal = Math.min(...allVals) * 0.98;
    const maxVal = Math.max(...allVals) * 1.02;

    const width = 800;
    const height = 180;
    const range = maxVal - minVal || 1;

    const portLine = curve
      .map((p, i) => {
        const x = (i / (curve.length - 1)) * width;
        const y = height - ((p.portfolioValue - minVal) / range) * height;
        return `${x},${y}`;
      })
      .join(' ');

    const benchLine = curve
      .map((p, i) => {
        const x = (i / (curve.length - 1)) * width;
        const y = height - ((p.benchmarkValue - minVal) / range) * height;
        return `${x},${y}`;
      })
      .join(' ');

    return { portLine, benchLine, minVal, maxVal };
  }, [backtestResult]);

  return (
    <div className="w-full max-w-[1920px] mx-auto p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Title & Stock Selector Banner */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-100">Quantitative Strategy & Backtest Lab</h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              SIMULATION ENGINE
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate institutional algorithmic models on NSE equity feeds with slippage, transaction costs & risk metrics.
          </p>
        </div>

        {/* Stock Selector for Backtesting */}
        <div className="flex items-center space-x-3">
          <label className="text-xs text-slate-400">Target Asset:</label>
          <select
            value={selectedStock.symbol}
            onChange={e => setSelectedSymbol(e.target.value)}
            className="bg-[#10162a] border border-market-border text-slate-200 text-xs rounded-xl px-3 py-2 font-mono font-bold focus:outline-none focus:border-emerald-500"
          >
            {stocks.map(s => (
              <option key={s.symbol} value={s.symbol}>
                {s.symbol} - ₹{s.currentPrice} ({s.changePercent >= 0 ? '+' : ''}{s.changePercent}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Strategy Configurator vs Backtest Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Strategy Selector & Parameter Sliders */}
        <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl space-y-5">
          <div>
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">
              Select Algorithmic Strategy
            </h2>
            <div className="space-y-2">
              {PREBUILT_STRATEGIES.map(strat => (
                <button
                  key={strat.id}
                  onClick={() => setSelectedStrategyId(strat.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    selectedStrategyId === strat.id
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                      : 'bg-[#10162a] border-market-border text-slate-400 hover:text-slate-200 hover:bg-[#141b30]'
                  }`}
                >
                  <div className="font-bold text-xs flex items-center justify-between">
                    <span>{strat.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {strat.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{strat.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Strategy Parameters */}
          <div className="space-y-4 pt-3 border-t border-market-border">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Strategy Parameter Tuning
            </h3>

            {currentStrategy.params.map(p => (
              <div key={p.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">{p.label}</span>
                  <span className="font-mono font-bold text-emerald-400">{params[p.id] ?? p.default}</span>
                </div>
                <input
                  type="range"
                  min={p.min || 1}
                  max={p.max || 100}
                  step={p.step || 1}
                  value={params[p.id] ?? p.default}
                  onChange={e => handleParamChange(p.id, parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>
            ))}

            {/* Initial Capital Input */}
            <div className="space-y-1 pt-2">
              <label className="block text-xs text-slate-400">Backtest Initial Capital (₹ INR)</label>
              <input
                type="number"
                step="50000"
                value={initialCapital}
                onChange={e => setInitialCapital(Math.max(10000, parseInt(e.target.value) || 100000))}
                className="w-full bg-[#10162a] border border-market-border rounded-xl px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              onClick={handleRunBacktest}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Execute Quantitative Backtest</span>
            </button>
          </div>
        </div>

        {/* Right 2 Columns: Backtest Results Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          {backtestResult && (
            <>
              {/* Performance KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Net Return</div>
                  <div className={`text-xl font-mono font-extrabold mt-1 ${backtestResult.totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {backtestResult.totalReturn >= 0 ? '+' : ''}₹{backtestResult.totalReturn.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {backtestResult.totalReturnPercent >= 0 ? '+' : ''}{backtestResult.totalReturnPercent}% (vs Benchmark {backtestResult.benchmarkReturnPercent}%)
                  </div>
                </div>

                <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Win Rate</div>
                  <div className="text-xl font-mono font-extrabold text-sky-400 mt-1">
                    {backtestResult.winRatePercent}%
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {backtestResult.winningTrades} wins / {backtestResult.totalTrades} total trades
                  </div>
                </div>

                <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Sharpe Ratio</div>
                  <div className="text-xl font-mono font-extrabold text-amber-400 mt-1">
                    {backtestResult.sharpeRatio.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">vs 6.5% Indian Risk-Free Rate</div>
                </div>

                <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Max Drawdown</div>
                  <div className="text-xl font-mono font-extrabold text-rose-400 mt-1">
                    -{backtestResult.maxDrawdownPercent}%
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Profit Factor: {backtestResult.profitFactor}</div>
                </div>
              </div>

              {/* Equity Curve SVG Visualization */}
              <div className="bg-[#0c101e] border border-market-border p-5 rounded-2xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-slate-200">Equity Growth: Strategy vs Buy & Hold</h3>
                  </div>
                  <div className="flex items-center space-x-4 text-xs font-mono">
                    <span className="flex items-center space-x-1.5 text-emerald-400">
                      <span className="w-3 h-0.5 bg-emerald-400" />
                      <span>Algo Strategy (₹{backtestResult.finalCapital.toLocaleString('en-IN')})</span>
                    </span>
                    <span className="flex items-center space-x-1.5 text-slate-400">
                      <span className="w-3 h-0.5 bg-slate-500" />
                      <span>Benchmark</span>
                    </span>
                  </div>
                </div>

                <div className="w-full bg-[#080c16] rounded-xl p-3 border border-market-border/60 overflow-hidden">
                  <svg viewBox="0 0 800 180" className="w-full h-auto">
                    {/* Grid lines */}
                    {[0.25, 0.5, 0.75].map(ratio => (
                      <line
                        key={ratio}
                        x1="0"
                        y1={180 * ratio}
                        x2="800"
                        y2={180 * ratio}
                        stroke="#162033"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                    ))}

                    {/* Benchmark line */}
                    {equityCurvePoints.benchLine && (
                      <polyline
                        fill="none"
                        stroke="#64748b"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        points={equityCurvePoints.benchLine}
                      />
                    )}

                    {/* Strategy Equity Curve */}
                    {equityCurvePoints.portLine && (
                      <polyline
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.2"
                        points={equityCurvePoints.portLine}
                      />
                    )}
                  </svg>
                </div>
              </div>

              {/* Trade Log Table */}
              <div className="bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden space-y-2">
                <div className="p-4 border-b border-market-border flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-200">Simulated Execution Trade Logs</h3>
                  <span className="text-xs text-slate-400 font-mono">{backtestResult.trades.length} Closed Trades</span>
                </div>

                <div className="overflow-x-auto max-h-72 no-scrollbar">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#090d18] text-slate-400 border-b border-market-border uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">Trade #</th>
                        <th className="py-2.5 px-3">Entry Date</th>
                        <th className="py-2.5 px-3">Exit Date</th>
                        <th className="py-2.5 px-3">Entry Price</th>
                        <th className="py-2.5 px-3">Exit Price</th>
                        <th className="py-2.5 px-3">Shares</th>
                        <th className="py-2.5 px-3">Net P&L (₹)</th>
                        <th className="py-2.5 px-3">Return %</th>
                        <th className="py-2.5 px-3">Exit Catalyst</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-market-border/60">
                      {backtestResult.trades.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-6 text-center text-slate-400 italic">
                            No trades triggered under current parameter thresholds.
                          </td>
                        </tr>
                      ) : (
                        backtestResult.trades.map(t => {
                          const isWin = t.pnl > 0;
                          return (
                            <tr key={t.id} className="hover:bg-slate-800/30 transition-colors">
                              <td className="py-2 px-3 text-slate-300 font-bold">{t.id}</td>
                              <td className="py-2 px-3 text-slate-400">{t.entryDate}</td>
                              <td className="py-2 px-3 text-slate-400">{t.exitDate}</td>
                              <td className="py-2 px-3 text-slate-200">₹{t.entryPrice.toFixed(2)}</td>
                              <td className="py-2 px-3 text-slate-200">₹{t.exitPrice.toFixed(2)}</td>
                              <td className="py-2 px-3 text-slate-400">{t.shares}</td>
                              <td className={`py-2 px-3 font-bold ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {isWin ? '+' : ''}₹{t.pnl.toLocaleString('en-IN')}
                              </td>
                              <td className={`py-2 px-3 font-bold ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {isWin ? '+' : ''}{t.pnlPercent}%
                              </td>
                              <td className="py-2 px-3 text-slate-400">{t.reason}</td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

