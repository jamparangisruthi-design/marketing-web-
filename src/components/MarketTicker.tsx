import React from 'react';
import { useTrading } from '../context/TradingContext';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export const MarketTicker: React.FC = () => {
  const { indices, setSelectedSymbol } = useTrading();

  return (
    <div className="w-full bg-[#080c16] border-b border-market-border/60 py-1.5 px-4 overflow-x-auto no-scrollbar flex items-center justify-between text-xs">
      <div className="flex items-center space-x-6 shrink-0">
        <div className="flex items-center space-x-1.5 text-slate-400 font-semibold uppercase tracking-wider text-[10px] pr-2 border-r border-market-border">
          <Activity className="w-3.5 h-3.5 text-market-accent animate-pulse" />
          <span>MARKETS (NSE/BSE)</span>
        </div>

        {indices.map(idx => {
          const isPositive = idx.change >= 0;
          return (
            <div
              key={idx.symbol}
              className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => {
                if (idx.symbol === 'BANK NIFTY') setSelectedSymbol('HDFCBANK');
                else if (idx.symbol === 'NIFTY IT') setSelectedSymbol('TCS');
                else setSelectedSymbol('RELIANCE');
              }}
              title={`Click to view top component for ${idx.symbol}`}
            >
              <span className="font-bold text-slate-200">{idx.symbol}</span>
              <span className="font-mono text-slate-100 font-medium">
                {idx.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span
                className={`flex items-center font-mono font-medium ${
                  isPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-3 h-3 mr-0.5 inline" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-0.5 inline" />
                )}
                {isPositive ? '+' : ''}
                {idx.change.toFixed(2)} ({isPositive ? '+' : ''}
                {idx.changePercent.toFixed(2)}%)
              </span>
            </div>
          );
        })}
      </div>

      <div className="hidden lg:flex items-center space-x-4 pl-4 border-l border-market-border text-slate-400 text-[11px] shrink-0">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot"></span>
          <span className="text-emerald-400 font-medium">NSE/BSE LIVE</span>
        </div>
        <span>IST 09:15 - 15:30</span>
      </div>
    </div>
  );
};

