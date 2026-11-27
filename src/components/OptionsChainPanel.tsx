import React, { useState, useMemo } from 'react';
import { useTrading } from '../context/TradingContext';
import { generateOptionChain, FII_DII_FLOWS, SECTOR_HEATMAP } from '../data/indianMarketData';
import {
  Layers,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart2,
  DollarSign,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  ShieldAlert,
} from 'lucide-react';

export const OptionsChainPanel: React.FC = () => {
  const { indices, stocks, setSelectedSymbol, setActiveTab } = useTrading();

  const [selectedUnderlying, setSelectedUnderlying] = useState<'NIFTY 50' | 'BANK NIFTY'>('NIFTY 50');
  const [activeSubTab, setActiveSubTab] = useState<'options' | 'fii-dii' | 'heatmap'>('options');

  const spotPrice = useMemo(() => {
    const idx = indices.find(i => i.symbol === selectedUnderlying);
    return idx ? idx.value : 24850;
  }, [indices, selectedUnderlying]);

  const chainData = useMemo(() => {
    return generateOptionChain(selectedUnderlying, spotPrice);
  }, [selectedUnderlying, spotPrice]);

  const maxCallOI = Math.max(...chainData.strikes.map(s => s.callOI));
  const maxPutOI = Math.max(...chainData.strikes.map(s => s.putOI));

  const isPCRBullish = chainData.pcr >= 1.0;

  return (
    <div className="w-full max-w-[1920px] mx-auto p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <Layers className="w-5 h-5 text-cyan-400" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-100">F&O Options Chain & Institutional Flows</h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              NSE DERIVATIVES INTELLIGENCE
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time Strike-by-Strike Open Interest (OI), Option Greeks (Delta, IV), Put-Call Ratio (PCR) & FII/DII net flows.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center space-x-1.5 bg-[#10162a] p-1 rounded-xl border border-market-border text-xs">
          <button
            onClick={() => setActiveSubTab('options')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeSubTab === 'options'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Options Chain
          </button>
          <button
            onClick={() => setActiveSubTab('fii-dii')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeSubTab === 'fii-dii'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            FII / DII Net Flows
          </button>
          <button
            onClick={() => setActiveSubTab('heatmap')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeSubTab === 'heatmap'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sector Heatmap
          </button>
        </div>
      </div>

      {/* 1. OPTIONS CHAIN VIEW */}
      {activeSubTab === 'options' && (
        <div className="space-y-5">
          {/* Top Bar: Underlying Selector & Macro Option Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Underlying Index</div>
                <div className="text-lg font-mono font-extrabold text-slate-100 mt-0.5">{selectedUnderlying}</div>
                <div className="text-[11px] font-mono text-cyan-400">Spot: ₹{spotPrice.toFixed(2)}</div>
              </div>
              <div className="flex flex-col space-y-1">
                {(['NIFTY 50', 'BANK NIFTY'] as const).map(sym => (
                  <button
                    key={sym}
                    onClick={() => setSelectedUnderlying(sym)}
                    className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-all ${
                      selectedUnderlying === sym
                        ? 'bg-cyan-500 text-slate-950 shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Put-Call Ratio (PCR)</div>
              <div className={`text-xl font-mono font-extrabold mt-0.5 ${isPCRBullish ? 'text-emerald-400' : 'text-rose-400'}`}>
                {chainData.pcr}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {isPCRBullish ? 'Bullish bias (>1.0)' : 'Bearish / Resistance bias (<1.0)'}
              </div>
            </div>

            <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Max Pain Strike</div>
              <div className="text-xl font-mono font-extrabold text-amber-400 mt-0.5">
                ₹{chainData.maxPainStrike.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Institutional Expiry Equilibrium</div>
            </div>

            <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Open Interest</div>
              <div className="text-sm font-mono font-bold text-slate-200 mt-1 flex justify-between">
                <span className="text-emerald-400">Puts: {(chainData.totalPutOI / 100000).toFixed(1)}L</span>
                <span className="text-rose-400">Calls: {(chainData.totalCallOI / 100000).toFixed(1)}L</span>
              </div>
              <div className="w-full bg-rose-500/30 h-2 rounded-full overflow-hidden mt-1.5 flex">
                <div
                  className="bg-emerald-500 h-full transition-all"
                  style={{ width: `${(chainData.totalPutOI / (chainData.totalPutOI + chainData.totalCallOI)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Options Chain Grid */}
          <div className="bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-center text-xs font-mono">
                {/* Master Headers */}
                <thead className="bg-[#080c16] text-slate-400 border-b border-market-border uppercase text-[10px]">
                  <tr>
                    <th colSpan={5} className="py-2.5 px-3 bg-emerald-950/20 text-emerald-400 border-r border-market-border">
                      CALLS (CE)
                    </th>
                    <th className="py-2.5 px-4 bg-slate-900 text-sky-300 font-bold">
                      STRIKE
                    </th>
                    <th colSpan={5} className="py-2.5 px-3 bg-rose-950/20 text-rose-400 border-l border-market-border">
                      PUTS (PE)
                    </th>
                  </tr>
                  <tr className="border-t border-market-border/60 text-[9px] text-slate-500">
                    <th className="py-2 px-3 text-right">OI (Contracts)</th>
                    <th className="py-2 px-3 text-right">Chg OI</th>
                    <th className="py-2 px-3 text-right">IV (%)</th>
                    <th className="py-2 px-3 text-right">Delta</th>
                    <th className="py-2 px-3 text-right border-r border-market-border text-emerald-400">LTP (₹)</th>
                    <th className="py-2 px-4 bg-slate-900 text-slate-200">Price</th>
                    <th className="py-2 px-3 text-left border-l border-market-border text-rose-400">LTP (₹)</th>
                    <th className="py-2 px-3 text-left">Delta</th>
                    <th className="py-2 px-3 text-left">IV (%)</th>
                    <th className="py-2 px-3 text-left">Chg OI</th>
                    <th className="py-2 px-3 text-left">OI (Contracts)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-market-border/50">
                  {chainData.strikes.map(strike => {
                    const isATM = strike.strikePrice === chainData.maxPainStrike;
                    const isITMCall = strike.strikePrice < spotPrice;
                    const isITMPut = strike.strikePrice > spotPrice;

                    const callOIPct = (strike.callOI / maxCallOI) * 100;
                    const putOIPct = (strike.putOI / maxPutOI) * 100;

                    return (
                      <tr
                        key={strike.strikePrice}
                        className={`transition-colors ${
                          isATM
                            ? 'bg-sky-500/10 font-bold border-y-2 border-sky-500/50'
                            : 'hover:bg-slate-800/30'
                        }`}
                      >
                        {/* CALLS */}
                        <td className={`py-2 px-3 text-right relative ${isITMCall ? 'bg-emerald-950/10' : ''}`}>
                          <div
                            className="absolute right-0 top-0 bottom-0 bg-emerald-500/10 -z-0"
                            style={{ width: `${callOIPct}%` }}
                          />
                          <span className="relative z-10 text-slate-300">{strike.callOI.toLocaleString('en-IN')}</span>
                        </td>
                        <td className={`py-2 px-3 text-right font-medium ${isITMCall ? 'bg-emerald-950/10' : ''} ${strike.callChangeOI >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {strike.callChangeOI >= 0 ? '+' : ''}{strike.callChangeOI.toLocaleString('en-IN')}
                        </td>
                        <td className={`py-2 px-3 text-right text-slate-400 ${isITMCall ? 'bg-emerald-950/10' : ''}`}>
                          {strike.callIV}%
                        </td>
                        <td className={`py-2 px-3 text-right text-slate-300 ${isITMCall ? 'bg-emerald-950/10' : ''}`}>
                          {strike.callDelta}
                        </td>
                        <td className={`py-2 px-3 text-right font-bold text-emerald-400 border-r border-market-border ${isITMCall ? 'bg-emerald-950/15' : ''}`}>
                          ₹{strike.callLTP.toFixed(2)}
                        </td>

                        {/* STRIKE PRICE */}
                        <td className={`py-2 px-4 font-extrabold ${isATM ? 'text-sky-300 bg-sky-950/40' : 'text-slate-100 bg-slate-900/80'}`}>
                          <div className="flex items-center justify-center space-x-1">
                            <span>₹{strike.strikePrice}</span>
                            {isATM && (
                              <span className="text-[9px] px-1 py-0.2 rounded bg-sky-500 text-slate-950 font-black">
                                ATM
                              </span>
                            )}
                          </div>
                        </td>

                        {/* PUTS */}
                        <td className={`py-2 px-3 text-left font-bold text-rose-400 border-l border-market-border ${isITMPut ? 'bg-rose-950/15' : ''}`}>
                          ₹{strike.putLTP.toFixed(2)}
                        </td>
                        <td className={`py-2 px-3 text-left text-slate-300 ${isITMPut ? 'bg-rose-950/10' : ''}`}>
                          {strike.putDelta}
                        </td>
                        <td className={`py-2 px-3 text-left text-slate-400 ${isITMPut ? 'bg-rose-950/10' : ''}`}>
                          {strike.putIV}%
                        </td>
                        <td className={`py-2 px-3 text-left font-medium ${isITMPut ? 'bg-rose-950/10' : ''} ${strike.putChangeOI >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {strike.putChangeOI >= 0 ? '+' : ''}{strike.putChangeOI.toLocaleString('en-IN')}
                        </td>
                        <td className={`py-2 px-3 text-left relative ${isITMPut ? 'bg-rose-950/10' : ''}`}>
                          <div
                            className="absolute left-0 top-0 bottom-0 bg-rose-500/10 -z-0"
                            style={{ width: `${putOIPct}%` }}
                          />
                          <span className="relative z-10 text-slate-300">{strike.putOI.toLocaleString('en-IN')}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. FII / DII INSTITUTIONAL FLOWS VIEW */}
      {activeSubTab === 'fii-dii' && (
        <div className="space-y-5">
          <div className="bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-100">FII & DII Cash Market Daily Net Activity</h2>
                <p className="text-xs text-slate-400">
                  Data in ₹ Crores. Foreign Institutional Investors (FII) vs Domestic Institutional Investors (DII)
                </p>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Net Cumulative Inflow: +₹10,580 Cr (5D)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#090d18] text-slate-400 border-b border-market-border uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4 text-right">FII Buy (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">FII Sell (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">FII Net (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">DII Buy (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">DII Sell (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">DII Net (₹ Cr)</th>
                    <th className="py-3 px-4 text-right">Total Net (₹ Cr)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-market-border/60">
                  {FII_DII_FLOWS.map((row, idx) => {
                    const isFiiPos = row.fiiNet >= 0;
                    const isDiiPos = row.diiNet >= 0;
                    const isTotalPos = row.totalNet >= 0;

                    return (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 text-slate-200 font-bold">{row.date}</td>
                        <td className="py-3 px-4 text-right text-slate-300">₹{row.fiiCashBuy.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-4 text-right text-slate-300">₹{row.fiiCashSell.toLocaleString('en-IN')}</td>
                        <td className={`py-3 px-4 text-right font-bold ${isFiiPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isFiiPos ? '+' : ''}₹{row.fiiNet.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-300">₹{row.diiCashBuy.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-4 text-right text-slate-300">₹{row.diiCashSell.toLocaleString('en-IN')}</td>
                        <td className={`py-3 px-4 text-right font-bold ${isDiiPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isDiiPos ? '+' : ''}₹{row.diiNet.toLocaleString('en-IN')}
                        </td>
                        <td className={`py-3 px-4 text-right font-black ${isTotalPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isTotalPos ? '+' : ''}₹{row.totalNet.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. SECTOR HEATMAP VIEW */}
      {activeSubTab === 'heatmap' && (
        <div className="space-y-5">
          <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-100">Indian Sectoral Market Performance Heatmap</h2>
              <p className="text-xs text-slate-400">
                Sector momentum, advance-decline breadth and key market cap distribution
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SECTOR_HEATMAP.map(item => {
                const isPos = item.changePercent >= 0;
                return (
                  <div
                    key={item.sector}
                    className={`p-4 rounded-xl border transition-all ${
                      isPos
                        ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500/60'
                        : 'bg-rose-950/20 border-rose-500/30 hover:border-rose-500/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-200 text-sm">{item.sector}</span>
                      <span
                        className={`flex items-center font-mono font-bold text-xs ${
                          isPos ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isPos ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
                        {isPos ? '+' : ''}{item.changePercent}%
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 mt-2 flex justify-between">
                      <span>MCap: ₹{(item.mcapCr / 1000).toFixed(0)}k Cr</span>
                      <span>{item.breadth}</span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-market-border/40 text-[11px] text-slate-300">
                      Top Mover: <strong className={isPos ? 'text-emerald-300' : 'text-rose-300'}>{item.topStock}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

