import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { Search, TrendingUp, TrendingDown, Star, Sparkles } from 'lucide-react';

export const WatchlistSidebar: React.FC = () => {
  const { stocks, selectedSymbol, setSelectedSymbol } = useTrading();
  const [query, setQuery] = useState('');

  const filtered = stocks.filter(
    s =>
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.sector.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full lg:w-72 bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl flex flex-col shrink-0 h-[720px]">
      {/* Header */}
      <div className="p-3.5 bg-[#090d18] border-b border-market-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>NSE Universe Watchlist</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">{filtered.length} Equities</span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
          <input
            type="text"
            placeholder="Search NSE stock..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-[#10162a] border border-market-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
          />
        </div>
      </div>

      {/* Stock List */}
      <div className="overflow-y-auto divide-y divide-market-border/40 flex-1 no-scrollbar">
        {filtered.map(stock => {
          const isSelected = stock.symbol === selectedSymbol;
          const isPos = stock.change >= 0;

          return (
            <button
              key={stock.symbol}
              onClick={() => setSelectedSymbol(stock.symbol)}
              className={`w-full p-3 text-left transition-all flex items-center justify-between group ${
                isSelected
                  ? 'bg-sky-500/15 border-l-4 border-l-sky-400 text-white'
                  : 'hover:bg-slate-800/40 text-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-xs text-slate-100 font-mono">{stock.symbol}</span>
                  <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-400">
                    {stock.exchange}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 truncate max-w-[130px] font-sans">
                  {stock.name}
                </div>
              </div>

              <div className="text-right font-mono">
                <div className="text-xs font-bold text-slate-100">
                  ₹{stock.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
                <div
                  className={`text-[10px] font-semibold flex items-center justify-end space-x-0.5 ${
                    isPos ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isPos ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  <span>
                    {isPos ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

