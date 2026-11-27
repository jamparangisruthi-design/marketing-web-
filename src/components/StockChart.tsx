import React, { useState, useMemo } from 'react';
import { useTrading } from '../context/TradingContext';
import { Candle, TechnicalIndicators } from '../types/market';
import {
  calculateEMA,
  calculateBollingerBands,
  calculateSupertrend,
  calculateRSI,
  calculateMACD,
  calculateLatestIndicators,
} from '../utils/technicalAnalysis';
import { generateAIPrediction } from '../utils/aiPredictor';
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Activity,
  Layers,
  Sparkles,
  Maximize2,
  Calendar,
} from 'lucide-react';

export const StockChart: React.FC = () => {
  const { selectedStock, candles, timeframe, setTimeframe } = useTrading();

  // Indicator Visibility Toggles
  const [showEMA20, setShowEMA20] = useState(true);
  const [showEMA50, setShowEMA50] = useState(true);
  const [showEMA200, setShowEMA200] = useState(false);
  const [showBollinger, setShowBollinger] = useState(false);
  const [showSupertrend, setShowSupertrend] = useState(true);
  const [showAIForecast, setShowAIForecast] = useState(true);
  const [subChart, setSubChart] = useState<'volume' | 'rsi' | 'macd'>('volume');

  // Hover state for crosshair
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Time slice of candles to show (last 50 candles for crisp display)
  const visibleCandles = useMemo(() => {
    return candles.slice(-50);
  }, [candles]);

  const closes = useMemo(() => visibleCandles.map(c => c.close), [visibleCandles]);

  // Compute Indicators for the visible set
  const ema20 = useMemo(() => calculateEMA(closes, 20), [closes]);
  const ema50 = useMemo(() => calculateEMA(closes, 50), [closes]);
  const ema200 = useMemo(() => calculateEMA(closes, 200), [closes]);
  const bb = useMemo(() => calculateBollingerBands(closes, 20, 2), [closes]);
  const supertrend = useMemo(() => calculateSupertrend(visibleCandles, 10, 3), [visibleCandles]);
  const rsi = useMemo(() => calculateRSI(closes, 14), [closes]);
  const macdData = useMemo(() => calculateMACD(closes), [closes]);

  // AI Prediction for projection cone
  const aiPrediction = useMemo(() => {
    return generateAIPrediction(selectedStock, candles);
  }, [selectedStock, candles]);

  // Layout bounds for SVG
  const chartWidth = 900;
  const mainHeight = 320;
  const subHeight = 90;
  const padding = { top: 20, right: 65, bottom: 25, left: 10 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = mainHeight - padding.top - padding.bottom;

  // Price Scale Calculation
  const { minPrice, maxPrice } = useMemo(() => {
    let min = Math.min(...visibleCandles.map(c => c.low));
    let max = Math.max(...visibleCandles.map(c => c.high));

    if (showBollinger) {
      const validUpper = bb.upper.filter((v): v is number => v !== undefined);
      const validLower = bb.lower.filter((v): v is number => v !== undefined);
      if (validUpper.length > 0) max = Math.max(max, ...validUpper);
      if (validLower.length > 0) min = Math.min(min, ...validLower);
    }

    if (showAIForecast) {
      max = Math.max(max, aiPrediction.target1, aiPrediction.target2);
      min = Math.min(min, aiPrediction.stopLoss);
    }

    const margin = (max - min) * 0.08 || 10;
    return { minPrice: min - margin, maxPrice: max + margin };
  }, [visibleCandles, showBollinger, showAIForecast, bb, aiPrediction]);

  const priceToY = (price: number) => {
    return padding.top + usableHeight - ((price - minPrice) / (maxPrice - minPrice)) * usableHeight;
  };

  const candleSpacing = usableWidth / visibleCandles.length;
  const candleBodyWidth = Math.max(2, candleSpacing * 0.7);

  // Volume scale
  const maxVolume = Math.max(...visibleCandles.map(c => c.volume), 1000);

  // Active Candle to display in HUD (either hovered or the latest)
  const activeCandle = hoveredIndex !== null && visibleCandles[hoveredIndex]
    ? visibleCandles[hoveredIndex]
    : visibleCandles[visibleCandles.length - 1];

  const activeIndex = hoveredIndex !== null ? hoveredIndex : visibleCandles.length - 1;

  const isPositiveStock = selectedStock.change >= 0;

  return (
    <div className="w-full bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl flex flex-col">
      {/* Stock Header & Live Metrics */}
      <div className="p-4 bg-[#090d18] border-b border-market-border flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-100 tracking-tight">{selectedStock.symbol}</h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
                {selectedStock.exchange}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">{selectedStock.name}</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5 flex items-center space-x-3">
              <span>Sector: <strong className="text-slate-300">{selectedStock.sector}</strong></span>
              <span>•</span>
              <span>MCap: <strong className="text-slate-300">₹{(selectedStock.marketCap / 1000).toFixed(1)}k Cr</strong></span>
              <span>•</span>
              <span>P/E: <strong className="text-slate-300">{selectedStock.pe}</strong></span>
            </div>
          </div>
        </div>

        {/* Current Price & Day Range */}
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <div className="text-2xl font-mono font-extrabold text-slate-100 tracking-tight">
              ₹{selectedStock.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div
              className={`flex items-center justify-end font-mono text-xs font-bold ${
                isPositiveStock ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {isPositiveStock ? <TrendingUp className="w-3.5 h-3.5 mr-1" /> : <TrendingDown className="w-3.5 h-3.5 mr-1" />}
              {isPositiveStock ? '+' : ''}₹{selectedStock.change.toFixed(2)} ({isPositiveStock ? '+' : ''}
              {selectedStock.changePercent.toFixed(2)}%)
            </div>
          </div>

          <div className="hidden lg:flex flex-col text-[11px] font-mono border-l border-market-border pl-4 space-y-1 text-slate-400">
            <div>
              High: <span className="text-emerald-400">₹{selectedStock.high.toFixed(2)}</span>
            </div>
            <div>
              Low: <span className="text-rose-400">₹{selectedStock.low.toFixed(2)}</span>
            </div>
            <div>
              VWAP: <span className="text-sky-300">₹{selectedStock.vwap.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar: Timeframe + Indicator Filters */}
      <div className="px-4 py-2 bg-[#0a0e1b] border-b border-market-border flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Timeframe Buttons */}
        <div className="flex items-center space-x-1 bg-[#10162a] p-1 rounded-lg border border-market-border/60">
          {['1m', '5m', '15m', '1h', '1D', '1W'].map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded font-mono font-medium text-[11px] transition-all ${
                timeframe === tf
                  ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Technical Overlays Toggles */}
        <div className="flex items-center flex-wrap gap-1.5">
          <button
            onClick={() => setShowEMA20(!showEMA20)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
              showEMA20
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            EMA 20
          </button>

          <button
            onClick={() => setShowEMA50(!showEMA50)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
              showEMA50
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            EMA 50
          </button>

          <button
            onClick={() => setShowEMA200(!showEMA200)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
              showEMA200
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            EMA 200
          </button>

          <button
            onClick={() => setShowBollinger(!showBollinger)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
              showBollinger
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            Bollinger (20,2)
          </button>

          <button
            onClick={() => setShowSupertrend(!showSupertrend)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
              showSupertrend
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            Supertrend (10,3)
          </button>

          <button
            onClick={() => setShowAIForecast(!showAIForecast)}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
              showAIForecast
                ? 'bg-gradient-to-r from-purple-500/25 to-sky-500/25 text-sky-200 border-sky-400/50 shadow-sm shadow-sky-500/10'
                : 'bg-slate-900/40 text-slate-500 border-market-border'
            }`}
          >
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span>AI Forecast Cone</span>
          </button>
        </div>

        {/* Sub-chart Selector */}
        <div className="flex items-center space-x-1 bg-[#10162a] p-1 rounded-lg border border-market-border/60">
          {(['volume', 'rsi', 'macd'] as const).map(type => (
            <button
              key={type}
              onClick={() => setSubChart(type)}
              className={`px-2 py-0.5 rounded text-[11px] font-medium uppercase transition-all ${
                subChart === type
                  ? 'bg-slate-800 text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* OHLCV Crosshair HUD */}
      {activeCandle && (
        <div className="px-4 py-1.5 bg-[#090d18] border-b border-market-border flex items-center space-x-4 text-[11px] font-mono text-slate-400">
          <span className="text-slate-200 flex items-center space-x-1">
            <Calendar className="w-3 h-3 text-sky-400 inline" />
            <span>{activeCandle.time}</span>
          </span>
          <span>O: <strong className="text-slate-200">₹{activeCandle.open.toFixed(2)}</strong></span>
          <span>H: <strong className="text-emerald-400">₹{activeCandle.high.toFixed(2)}</strong></span>
          <span>L: <strong className="text-rose-400">₹{activeCandle.low.toFixed(2)}</strong></span>
          <span>C: <strong className={activeCandle.close >= activeCandle.open ? 'text-emerald-400' : 'text-rose-400'}>
            ₹{activeCandle.close.toFixed(2)}
          </strong></span>
          <span>Vol: <strong className="text-slate-200">{(activeCandle.volume / 1000).toFixed(0)}k</strong></span>
        </div>
      )}

      {/* SVG Candlestick & Indicator Canvas */}
      <div className="relative w-full overflow-hidden bg-[#070a14] select-none">
        <svg
          viewBox={`0 0 ${chartWidth} ${mainHeight + subHeight}`}
          className="w-full h-auto cursor-crosshair"
          onMouseMove={e => {
            const rect = e.currentTarget.getBoundingClientRect();
            const mouseX = ((e.clientX - rect.left) / rect.width) * chartWidth;
            const index = Math.floor((mouseX - padding.left) / candleSpacing);
            if (index >= 0 && index < visibleCandles.length) {
              setHoveredIndex(index);
            }
          }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Horizontal Grid lines */}
          {[0.2, 0.4, 0.6, 0.8].map(ratio => {
            const price = minPrice + (maxPrice - minPrice) * ratio;
            const y = priceToY(price);
            return (
              <g key={ratio}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={chartWidth - padding.right}
                  y2={y}
                  stroke="#172033"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={chartWidth - padding.right + 6}
                  y={y + 3}
                  fill="#64748b"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  ₹{price.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Bollinger Band Shaded Area */}
          {showBollinger && bb.upper.length > 0 && (
            <path
              d={visibleCandles
                .map((_, i) => {
                  const u = bb.upper[i];
                  if (u === undefined) return '';
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const y = priceToY(u);
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                })
                .join(' ')
                .concat(
                  ' ' +
                    visibleCandles
                      .map((_, i) => {
                        const revI = visibleCandles.length - 1 - i;
                        const l = bb.lower[revI];
                        if (l === undefined) return '';
                        const x = padding.left + revI * candleSpacing + candleSpacing / 2;
                        const y = priceToY(l);
                        return `L ${x} ${y}`;
                      })
                      .join(' ') +
                    ' Z'
                )}
              fill="rgba(59, 130, 246, 0.08)"
            />
          )}

          {/* AI Prediction Cone Projection Overlay */}
          {showAIForecast && (
            <g>
              {/* Target 1 Line */}
              <line
                x1={padding.left}
                y1={priceToY(aiPrediction.target1)}
                x2={chartWidth - padding.right}
                y2={priceToY(aiPrediction.target1)}
                stroke="#10b981"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(aiPrediction.target1) + 3}
                fill="#10b981"
                fontSize="9"
                fontWeight="bold"
                fontFamily="monospace"
              >
                T1: ₹{aiPrediction.target1}
              </text>

              {/* Stop Loss Line */}
              <line
                x1={padding.left}
                y1={priceToY(aiPrediction.stopLoss)}
                x2={chartWidth - padding.right}
                y2={priceToY(aiPrediction.stopLoss)}
                stroke="#ef4444"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <text
                x={chartWidth - padding.right + 6}
                y={priceToY(aiPrediction.stopLoss) + 3}
                fill="#ef4444"
                fontSize="9"
                fontWeight="bold"
                fontFamily="monospace"
              >
                SL: ₹{aiPrediction.stopLoss}
              </text>
            </g>
          )}

          {/* Candlesticks */}
          {visibleCandles.map((c, i) => {
            const x = padding.left + i * candleSpacing + candleSpacing / 2;
            const isGreen = c.close >= c.open;
            const openY = priceToY(c.open);
            const closeY = priceToY(c.close);
            const highY = priceToY(c.high);
            const lowY = priceToY(c.low);

            const candleColor = isGreen ? '#10b981' : '#ef4444';
            const bodyY = Math.min(openY, closeY);
            const bodyH = Math.max(Math.abs(closeY - openY), 1.5);

            return (
              <g key={i}>
                {/* Wick */}
                <line
                  x1={x}
                  y1={highY}
                  x2={x}
                  y2={lowY}
                  stroke={candleColor}
                  strokeWidth="1.2"
                />
                {/* Real Body */}
                <rect
                  x={x - candleBodyWidth / 2}
                  y={bodyY}
                  width={candleBodyWidth}
                  height={bodyH}
                  fill={candleColor}
                  rx="1"
                />
              </g>
            );
          })}

          {/* EMA 20 Line (Cyan) */}
          {showEMA20 && (
            <polyline
              fill="none"
              stroke="#06b6d4"
              strokeWidth="1.6"
              points={visibleCandles
                .map((_, i) => {
                  const val = ema20[i];
                  if (val === undefined) return null;
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const y = priceToY(val);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(' ')}
            />
          )}

          {/* EMA 50 Line (Amber) */}
          {showEMA50 && (
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.6"
              points={visibleCandles
                .map((_, i) => {
                  const val = ema50[i];
                  if (val === undefined) return null;
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const y = priceToY(val);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(' ')}
            />
          )}

          {/* EMA 200 Line (Purple) */}
          {showEMA200 && (
            <polyline
              fill="none"
              stroke="#a855f7"
              strokeWidth="1.8"
              points={visibleCandles
                .map((_, i) => {
                  const val = ema200[i];
                  if (val === undefined) return null;
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const y = priceToY(val);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(' ')}
            />
          )}

          {/* Supertrend (Green / Red Dots) */}
          {showSupertrend &&
            visibleCandles.map((_, i) => {
              const st = supertrend[i];
              if (!st) return null;
              const x = padding.left + i * candleSpacing + candleSpacing / 2;
              const y = priceToY(st.value);
              const isBull = st.direction === 'BULLISH';
              return (
                <circle
                  key={`st-${i}`}
                  cx={x}
                  cy={y}
                  r="2"
                  fill={isBull ? '#10b981' : '#f43f5e'}
                />
              );
            })}

          {/* Hover Crosshair */}
          {hoveredIndex !== null && (
            <g>
              <line
                x1={padding.left + hoveredIndex * candleSpacing + candleSpacing / 2}
                y1={padding.top}
                x2={padding.left + hoveredIndex * candleSpacing + candleSpacing / 2}
                y2={mainHeight + subHeight - 10}
                stroke="#38bdf8"
                strokeWidth="1"
                strokeDasharray="2 2"
                opacity="0.8"
              />
            </g>
          )}

          {/* Divider between Main and Sub chart */}
          <line
            x1={padding.left}
            y1={mainHeight}
            x2={chartWidth - padding.right}
            y2={mainHeight}
            stroke="#1e293b"
            strokeWidth="1.5"
          />

          {/* SUB-CHART SECTION (Height: 90px) */}
          <g transform={`translate(0, ${mainHeight + 5})`}>
            {/* 1. Volume Sub-chart */}
            {subChart === 'volume' && (
              <g>
                <text x={padding.left + 5} y={15} fill="#64748b" fontSize="10" fontFamily="monospace">
                  Volume (20 SMA)
                </text>
                {visibleCandles.map((c, i) => {
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const barH = (c.volume / maxVolume) * (subHeight - 25);
                  const isGreen = c.close >= c.open;
                  return (
                    <rect
                      key={`vol-${i}`}
                      x={x - candleBodyWidth / 2}
                      y={subHeight - 15 - barH}
                      width={candleBodyWidth}
                      height={Math.max(1, barH)}
                      fill={isGreen ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'}
                    />
                  );
                })}
              </g>
            )}

            {/* 2. RSI Sub-chart */}
            {subChart === 'rsi' && (
              <g>
                <text x={padding.left + 5} y={15} fill="#64748b" fontSize="10" fontFamily="monospace">
                  RSI (14) - Wilder
                </text>
                {/* 70/30 Bands */}
                <line
                  x1={padding.left}
                  y1={subHeight * 0.3}
                  x2={chartWidth - padding.right}
                  y2={subHeight * 0.3}
                  stroke="#ef4444"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <line
                  x1={padding.left}
                  y1={subHeight * 0.7}
                  x2={chartWidth - padding.right}
                  y2={subHeight * 0.7}
                  stroke="#10b981"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <polyline
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  points={visibleCandles
                    .map((_, i) => {
                      const val = rsi[i];
                      if (val === undefined) return null;
                      const x = padding.left + i * candleSpacing + candleSpacing / 2;
                      const y = subHeight - (val / 100) * (subHeight - 20) - 10;
                      return `${x},${y}`;
                    })
                    .filter(Boolean)
                    .join(' ')}
                />
                <text
                  x={chartWidth - padding.right + 6}
                  y={subHeight * 0.3 + 3}
                  fill="#ef4444"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  70
                </text>
                <text
                  x={chartWidth - padding.right + 6}
                  y={subHeight * 0.7 + 3}
                  fill="#10b981"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  30
                </text>
              </g>
            )}

            {/* 3. MACD Sub-chart */}
            {subChart === 'macd' && (
              <g>
                <text x={padding.left + 5} y={15} fill="#64748b" fontSize="10" fontFamily="monospace">
                  MACD (12, 26, 9)
                </text>
                {/* Zero line */}
                <line
                  x1={padding.left}
                  y1={subHeight / 2}
                  x2={chartWidth - padding.right}
                  y2={subHeight / 2}
                  stroke="#334155"
                  strokeWidth="1"
                />
                {visibleCandles.map((_, i) => {
                  const hist = macdData.histogram[i];
                  if (hist === undefined) return null;
                  const x = padding.left + i * candleSpacing + candleSpacing / 2;
                  const zeroY = subHeight / 2;
                  const barH = Math.min(30, Math.abs(hist) * 4);
                  const isPos = hist >= 0;
                  return (
                    <rect
                      key={`hist-${i}`}
                      x={x - candleBodyWidth / 2}
                      y={isPos ? zeroY - barH : zeroY}
                      width={candleBodyWidth}
                      height={Math.max(1, barH)}
                      fill={isPos ? '#10b981' : '#ef4444'}
                    />
                  );
                })}
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};

