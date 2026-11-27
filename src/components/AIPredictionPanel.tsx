import React, { useMemo } from 'react';
import { useTrading } from '../context/TradingContext';
import { generateAIPrediction } from '../utils/aiPredictor';
import { INDIAN_MARKET_NEWS } from '../data/indianMarketData';
import {
  Brain,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Target,
  Shield,
  Zap,
  CheckCircle,
  AlertOctagon,
  Gauge,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react';

export const AIPredictionPanel: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { selectedStock, candles, placeOrder } = useTrading();

  const aiPrediction = useMemo(() => {
    return generateAIPrediction(selectedStock, candles, INDIAN_MARKET_NEWS);
  }, [selectedStock, candles]);

  const isBullish = aiPrediction.signal === 'STRONG_BUY' || aiPrediction.signal === 'BUY';
  const isBearish = aiPrediction.signal === 'STRONG_SELL' || aiPrediction.signal === 'SELL';

  const badgeColor = isBullish
    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
    : isBearish
    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
    : 'bg-amber-500/20 text-amber-300 border-amber-500/40';

  const handleQuickDeploy = () => {
    const side = isBullish ? 'BUY' : 'SELL';
    placeOrder({
      symbol: selectedStock.symbol,
      side,
      type: 'MARKET',
      product: 'CNC',
      qty: Math.max(10, Math.floor(50000 / selectedStock.currentPrice)), // ~₹50,000 position
    });
  };

  return (
    <div
      className={`w-full bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl ${
        isStandalone ? 'p-6 max-w-7xl mx-auto space-y-6' : 'p-5 space-y-5'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-market-border/80 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-sky-500 p-0.5 shadow-md shadow-purple-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#090d18] rounded-[10px] flex items-center justify-center">
              <Brain className="w-5 h-5 text-purple-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-slate-100">STOCK AI 360 Intelligence Engine</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30">
                v4.2 NEURAL
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Confluence signals synthesized from Technical Momentum, Volume Clusters & Sentiment
            </p>
          </div>
        </div>

        {/* Confidence Meter Badge */}
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-xl text-xs font-extrabold uppercase border flex items-center space-x-1.5 ${badgeColor}`}>
            {isBullish ? <TrendingUp className="w-3.5 h-3.5" /> : isBearish ? <TrendingDown className="w-3.5 h-3.5" /> : <Activity className="w-3.5 h-3.5" />}
            <span>{aiPrediction.signal.replace('_', ' ')}</span>
          </span>
          <div className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-[#111728] border border-market-border text-sky-400">
            {aiPrediction.confidenceScore}% Confidence
          </div>
        </div>
      </div>

      {/* Target & Stop-loss Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#10162a] border border-market-border p-3.5 rounded-xl">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1 font-semibold uppercase">
            <span>Stop Loss</span>
            <Shield className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="text-base font-mono font-bold text-rose-400">₹{aiPrediction.stopLoss.toFixed(2)}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {(((aiPrediction.stopLoss - selectedStock.currentPrice) / selectedStock.currentPrice) * 100).toFixed(1)}% risk buffer
          </div>
        </div>

        <div className="bg-[#10162a] border border-market-border p-3.5 rounded-xl">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1 font-semibold uppercase">
            <span>Target 1 (Base)</span>
            <Target className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-base font-mono font-bold text-emerald-400">₹{aiPrediction.target1.toFixed(2)}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            +{(((aiPrediction.target1 - selectedStock.currentPrice) / selectedStock.currentPrice) * 100).toFixed(1)}% expected
          </div>
        </div>

        <div className="bg-[#10162a] border border-market-border p-3.5 rounded-xl">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1 font-semibold uppercase">
            <span>Target 2 (Extended)</span>
            <Target className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="text-base font-mono font-bold text-sky-400">₹{aiPrediction.target2.toFixed(2)}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            +{(((aiPrediction.target2 - selectedStock.currentPrice) / selectedStock.currentPrice) * 100).toFixed(1)}% stretch
          </div>
        </div>

        <div className="bg-[#10162a] border border-market-border p-3.5 rounded-xl">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1 font-semibold uppercase">
            <span>Risk : Reward</span>
            <Zap className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-base font-mono font-bold text-amber-400">{aiPrediction.riskRewardRatio}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Favorable asymmetry</div>
        </div>
      </div>

      {/* Multi-Horizon Forecasting Cards */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
          <span className="flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Multi-Horizon Price Projections</span>
          </span>
          <span className="text-[11px] text-slate-400 font-mono">Calibrated to NSE Historical Volatility</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { label: '1-Day Horizon (Intraday / BTST)', data: aiPrediction.horizon1Day },
            { label: '5-Day Horizon (Weekly Swing)', data: aiPrediction.horizon5Day },
            { label: '1-Month Horizon (Monthly Trend)', data: aiPrediction.horizon1Month },
          ].map(h => {
            const isPos = h.data.changePercent >= 0;
            return (
              <div key={h.label} className="bg-[#090d18] border border-market-border/80 p-3.5 rounded-xl space-y-2">
                <div className="text-[11px] text-slate-400 font-medium">{h.label}</div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-mono font-bold text-slate-100">₹{h.data.price.toFixed(2)}</span>
                  <span className={`text-xs font-mono font-bold flex items-center ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isPos ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
                    {isPos ? '+' : ''}{h.data.changePercent}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 rounded-full"
                    style={{ width: `${h.data.probability}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Probability Model</span>
                  <span className="text-slate-300 font-bold">{h.data.probability}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Factor Breakdown & Thesis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
        {/* Factor Breakdown */}
        <div className="bg-[#0a0e1b] border border-market-border p-4 rounded-xl space-y-3">
          <div className="text-xs font-bold text-slate-200 flex items-center justify-between">
            <span>Confluence Factor Scores</span>
            <span className="text-[10px] text-slate-400 font-mono">-100 to +100 Scale</span>
          </div>

          <div className="space-y-2.5 text-xs">
            {[
              { label: 'Trend Alignment (EMA 50/200)', val: aiPrediction.factorScores.trend },
              { label: 'Oscillator Momentum (RSI + MACD)', val: aiPrediction.factorScores.momentum },
              { label: 'News & Sentiment Confluence', val: aiPrediction.factorScores.sentiment },
              { label: 'Institutional Volume Surge', val: aiPrediction.factorScores.volumeSurge },
              { label: 'Volatility Compression / Squeeze', val: aiPrediction.factorScores.volatility },
            ].map(f => {
              const isPositive = f.val >= 0;
              const absVal = Math.abs(f.val);
              return (
                <div key={f.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300">{f.label}</span>
                    <span className={`font-mono font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isPositive ? '+' : ''}{f.val}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      style={{ width: `${Math.min(100, absVal)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Synthesis Narrative */}
        <div className="bg-[#0a0e1b] border border-market-border p-4 rounded-xl flex flex-col justify-between space-y-3">
          <div>
            <div className="text-xs font-bold text-slate-200 mb-2 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Institutional AI Synthesis</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {aiPrediction.summary}
            </p>

            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-emerald-400 flex items-center space-x-1">
                <CheckCircle className="w-3 h-3" />
                <span>Primary Catalysts</span>
              </div>
              <ul className="text-[11px] text-slate-400 space-y-1 pl-4 list-disc">
                {aiPrediction.keyDrivers.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-3 border-t border-market-border flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Automated paper order routing</span>
            <button
              onClick={handleQuickDeploy}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                isBullish
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-rose-500 hover:bg-rose-400 text-white shadow-lg shadow-rose-500/20'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Deploy {isBullish ? 'BUY' : 'SELL'} Signal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

