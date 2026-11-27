import React, { useState, useMemo, useEffect } from 'react';
import { useTrading } from '../context/TradingContext';
import { INDIAN_MARKET_NEWS } from '../data/indianMarketData';
import { MarketNews } from '../types/market';
import {
  Newspaper,
  TrendingUp,
  TrendingDown,
  Sparkles,
  ExternalLink,
  Filter,
  Flame,
  ArrowUpRight,
} from 'lucide-react';

export const FinancialNewsAI: React.FC = () => {
  const { setSelectedSymbol, setActiveTab } = useTrading();
  const [sentimentFilter, setSentimentFilter] = useState<'ALL' | 'BULLISH' | 'BEARISH' | 'NEUTRAL'>('ALL');
  const [newsList, setNewsList] = useState<MarketNews[]>(INDIAN_MARKET_NEWS);

  useEffect(() => {
    fetch('/api/live/news')
      .then(r => r.json())
      .then(data => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setNewsList(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredNews = useMemo(() => {
    if (sentimentFilter === 'ALL') return newsList;
    return newsList.filter(n => n.sentiment === sentimentFilter);
  }, [sentimentFilter, newsList]);

  const bullishCount = newsList.filter(n => n.sentiment === 'BULLISH').length;
  const bearishCount = newsList.filter(n => n.sentiment === 'BEARISH').length;
  const neutralCount = newsList.filter(n => n.sentiment === 'NEUTRAL').length;

  return (
    <div className="w-full max-w-[1920px] mx-auto p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Newspaper className="w-5 h-5 text-purple-400" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-100">AI Financial News & Sentiment Wire</h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/30">
              INDIAN MACRO & SECTOR CUES
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time sentiment scoring from Reserve Bank of India (RBI) MPC announcements, corporate earnings & FII/DII net flows.
          </p>
        </div>

        {/* Sentiment Score Pills */}
        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setSentimentFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
              sentimentFilter === 'ALL'
                ? 'bg-sky-500 text-slate-950 font-bold'
                : 'bg-[#10162a] text-slate-400 hover:text-white border border-market-border'
            }`}
          >
            All Stories ({INDIAN_MARKET_NEWS.length})
          </button>
          <button
            onClick={() => setSentimentFilter('BULLISH')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
              sentimentFilter === 'BULLISH'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'bg-[#10162a] text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10'
            }`}
          >
            Bullish ({bullishCount})
          </button>
          <button
            onClick={() => setSentimentFilter('BEARISH')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
              sentimentFilter === 'BEARISH'
                ? 'bg-rose-500 text-white font-bold'
                : 'bg-[#10162a] text-rose-400 border border-rose-500/30 hover:bg-rose-500/10'
            }`}
          >
            Bearish ({bearishCount})
          </button>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNews.map(item => {
          const isBull = item.sentiment === 'BULLISH';
          const isBear = item.sentiment === 'BEARISH';

          return (
            <div
              key={item.id}
              className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all space-y-4"
            >
              <div className="space-y-3">
                {/* Meta header */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sky-400">{item.source}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{item.timeAgo}</span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        isBull
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : isBear
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {item.sentiment} ({(item.score * 100).toFixed(0)}%)
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300">
                      {item.impact} IMPACT
                    </span>
                  </div>
                </div>

                {/* Headline */}
                <h2 className="text-sm font-bold text-slate-100 leading-snug">{item.title}</h2>

                {/* AI Summary */}
                <div className="p-3 bg-[#080c16] rounded-xl border border-market-border/60 text-xs text-slate-300 flex items-start space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{item.summary}</p>
                </div>
              </div>

              {/* Linked Tickers & Trade CTA */}
              <div className="pt-2 border-t border-market-border flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-1.5 flex-wrap">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Affected:</span>
                  {item.relatedSymbols.map(sym => (
                    <button
                      key={sym}
                      onClick={() => {
                        setSelectedSymbol(sym === 'BANK NIFTY' ? 'HDFCBANK' : sym === 'NIFTY 50' ? 'RELIANCE' : sym);
                        setActiveTab('terminal');
                      }}
                      className="px-2 py-0.5 rounded bg-[#10162a] hover:bg-sky-500/20 text-sky-300 border border-market-border hover:border-sky-500/40 text-[10px] font-mono font-bold transition-all"
                    >
                      {sym}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    const firstStock = item.relatedSymbols[0] || 'RELIANCE';
                    setSelectedSymbol(firstStock === 'BANK NIFTY' ? 'HDFCBANK' : firstStock === 'NIFTY 50' ? 'RELIANCE' : firstStock);
                    setActiveTab('terminal');
                  }}
                  className="flex items-center space-x-1 text-xs text-sky-400 hover:text-sky-300 font-semibold"
                >
                  <span>Trade Catalyst</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

