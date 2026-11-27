import React, { useState, useMemo } from 'react';
import { useTrading } from '../context/TradingContext';
import { Stock } from '../types/market';
import {
  Search,
  Filter,
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  Sparkles,
  BarChart2,
  ExternalLink,
} from 'lucide-react';

export const MarketScreener: React.FC = () => {
  const { stocks, setSelectedSymbol, setActiveTab } = useTrading();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [filterSignal, setFilterSignal] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'marketCap' | 'changePercent' | 'currentPrice' | 'pe'>('marketCap');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Sectors list
  const sectors = useMemo(() => {
    const list = Array.from(new Set(stocks.map(s => s.sector)));
    return ['ALL', ...list];
  }, [stocks]);

  const filteredStocks = useMemo(() => {
    return stocks
      .filter(s => {
        const matchesSearch =
          s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSector = selectedSector === 'ALL' || s.sector === selectedSector;

        let matchesSignal = true;
        if (filterSignal === 'BULLISH') matchesSignal = s.changePercent > 0.8;
        else if (filterSignal === 'BEARISH') matchesSignal = s.changePercent < -0.3;
        else if (filterSignal === 'HIGH_VOL') matchesSignal = s.volume > 5000000;
        else if (filterSignal === 'LARGE_CAP') matchesSignal = s.marketCap > 500000;

        return matchesSearch && matchesSector && matchesSignal;
      })
      .sort((a, b) => {
        const valA = a[sortBy];
        const valB = b[sortBy];
        return sortOrder === 'desc' ? valB - valA : valA - valB;
      });
  }, [stocks, searchQuery, selectedSector, filterSignal, sortBy, sortOrder]);

  const handleSelectStock = (symbol: string) => {
    setSelectedSymbol(symbol);
    setActiveTab('terminal');
  };

  return (
    <div className="w-full max-w-[1920px] mx-auto p-4 md:p-6 space-y-5 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
              <Search className="w-5 h-5 text-sky-400" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-100">Indian Market Screener (NSE / BSE)</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time scanner across NIFTY 50 & broad market equities with quantitative filters and valuation ratios.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Reliance, TCS, HDFC..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-[#10162a] border border-market-border rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c101e] border border-market-border p-4 rounded-xl text-xs">
        {/* Sector Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-400 font-medium">Sector:</span>
          <select
            value={selectedSector}
            onChange={e => setSelectedSector(e.target.value)}
            className="bg-[#10162a] border border-market-border text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-500"
          >
            {sectors.map(sec => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>

        {/* Quant Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-400 font-medium">AI Filter:</span>
          <select
            value={filterSignal}
            onChange={e => setFilterSignal(e.target.value)}
            className="bg-[#10162a] border border-market-border text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-500"
          >
            <option value="ALL">All Equities</option>
            <option value="BULLISH">Bullish Momentum (+0.8%)</option>
            <option value="BEARISH">Pullback / Dip Candidates</option>
            <option value="HIGH_VOL">High Liquidity (&gt;5M Vol)</option>
            <option value="LARGE_CAP">Mega Caps (&gt;₹5 Lakh Cr)</option>
          </select>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-2">
          <span className="text-slate-400 font-medium">Sort By:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="bg-[#10162a] border border-market-border text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-500"
          >
            <option value="marketCap">Market Cap</option>
            <option value="changePercent">Day Change %</option>
            <option value="currentPrice">Price (₹)</option>
            <option value="pe">P/E Ratio</option>
          </select>
          <button
            onClick={() => setSortOrder(prev => (prev === 'desc' ? 'asc' : 'desc'))}
            className="p-1.5 bg-[#10162a] border border-market-border rounded-lg text-slate-300 hover:text-white"
            title="Toggle sort order"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Screener Table */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#090d18] text-slate-400 border-b border-market-border uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Symbol / Company</th>
                <th className="py-3 px-4">Sector</th>
                <th className="py-3 px-4 text-right">LTP (₹)</th>
                <th className="py-3 px-4 text-right">Day Chg %</th>
                <th className="py-3 px-4 text-center">52W Range</th>
                <th className="py-3 px-4 text-right">Volume</th>
                <th className="py-3 px-4 text-right">MCap (₹ Cr)</th>
                <th className="py-3 px-4 text-right">P/E</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-market-border/60">
              {filteredStocks.map(stock => {
                const isPos = stock.change >= 0;
                const rangeProgress =
                  ((stock.currentPrice - stock.low52W) / (stock.high52W - stock.low52W || 1)) * 100;

                return (
                  <tr
                    key={stock.symbol}
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                    onClick={() => handleSelectStock(stock.symbol)}
                  >
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-100 flex items-center space-x-1.5">
                        <span>{stock.symbol}</span>
                        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-slate-800 text-sky-400">
                          {stock.exchange}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-sans">{stock.name}</div>
                    </td>

                    <td className="py-3 px-4 text-slate-300 font-sans">{stock.sector}</td>

                    <td className="py-3 px-4 text-right text-slate-100 font-bold">
                      ₹{stock.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>

                    <td className={`py-3 px-4 text-right font-bold ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                      <div className="flex items-center justify-end space-x-0.5">
                        {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>
                          {isPos ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    </td>

                    {/* 52W Range Visualizer */}
                    <td className="py-3 px-4 text-center w-36">
                      <div className="flex justify-between text-[9px] text-slate-500 mb-0.5">
                        <span>₹{stock.low52W}</span>
                        <span>₹{stock.high52W}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 rounded-full"
                          style={{ width: `${Math.min(100, Math.max(0, rangeProgress))}%` }}
                        />
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right text-slate-300">
                      {(stock.volume / 100000).toFixed(1)}L
                    </td>

                    <td className="py-3 px-4 text-right text-slate-200">
                      ₹{(stock.marketCap / 1000).toFixed(1)}k Cr
                    </td>

                    <td className="py-3 px-4 text-right text-slate-300">{stock.pe}</td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          handleSelectStock(stock.symbol);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-[11px] font-semibold flex items-center space-x-1 mx-auto"
                      >
                        <BarChart2 className="w-3 h-3" />
                        <span>Terminal</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

