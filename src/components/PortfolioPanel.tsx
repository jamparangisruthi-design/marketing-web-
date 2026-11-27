import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  RotateCcw,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  XCircle,
  Download,
} from 'lucide-react';

export const PortfolioPanel: React.FC = () => {
  const {
    cashBalance,
    positions,
    orders,
    totalPortfolioValue,
    totalUnrealizedPnL,
    totalDayPnL,
    closePosition,
    resetPaperWallet,
    setSelectedSymbol,
    setActiveTab,
  } = useTrading();

  const [portfolioTab, setPortfolioTab] = useState<'positions' | 'orders'>('positions');

  const exportToCSV = () => {
    if (portfolioTab === 'positions') {
      const headers = ['Symbol,Exchange,Product,Qty,BuyAvg,LTP,Invested,Current,UnrealizedPnL,UnrealizedPnLPct'];
      const rows = positions.map(p => `${p.symbol},${p.exchange},${p.product},${p.qty},${p.buyAvgPrice},${p.currentPrice},${p.investedValue},${p.currentValue},${p.unrealizedPnL},${p.unrealizedPnLPercent}`);
      const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `StockAI360_Positions_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const headers = ['OrderID,Timestamp,Symbol,Side,Type,Product,Qty,AvgPrice,Charges,Status'];
      const rows = orders.map(o => `${o.id},"${o.timestamp}",${o.symbol},${o.side},${o.type},${o.product},${o.qty},${o.avgExecutionPrice},${o.charges.totalCharges},${o.status}`);
      const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `StockAI360_Orders_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const investedValue = totalPortfolioValue - cashBalance;
  const totalReturnPercent = Number(
    (((totalPortfolioValue - 1000000) / 1000000) * 100).toFixed(2)
  );
  const isPositiveReturn = totalPortfolioValue >= 1000000;
  const isPositivePnL = totalUnrealizedPnL >= 0;
  const isPositiveDayPnL = totalDayPnL >= 0;

  return (
    <div className="w-full max-w-[1920px] mx-auto p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Top Banner: Equity & Paper Trading Summary */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-100">Paper Trading Portfolio & Order Book</h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              VIRTUAL CAPITAL ₹10,00,000 INR
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time mark-to-market positions, live P&L tracking, regulatory cost accounting & order execution logs.
          </p>
        </div>

        <button
          onClick={resetPaperWallet}
          className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-market-border text-xs font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Portfolio (₹10L)</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
          <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Portfolio Value</div>
          <div className="text-xl font-mono font-extrabold text-slate-100 mt-1">
            ₹{totalPortfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className={`text-[10px] font-mono mt-0.5 font-bold ${isPositiveReturn ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositiveReturn ? '+' : ''}{totalReturnPercent}% Overall
          </div>
        </div>

        <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
          <div className="text-[11px] text-slate-400 uppercase font-semibold">Free Cash Margin</div>
          <div className="text-xl font-mono font-extrabold text-emerald-400 mt-1">
            ₹{cashBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Available for orders</div>
        </div>

        <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
          <div className="text-[11px] text-slate-400 uppercase font-semibold">Invested Value</div>
          <div className="text-xl font-mono font-extrabold text-sky-400 mt-1">
            ₹{investedValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">{positions.length} active holdings</div>
        </div>

        <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
          <div className="text-[11px] text-slate-400 uppercase font-semibold">Unrealized MTM P&L</div>
          <div className={`text-xl font-mono font-extrabold mt-1 ${isPositivePnL ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositivePnL ? '+' : ''}₹{totalUnrealizedPnL.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Live open positions</div>
        </div>

        <div className="bg-[#0c101e] border border-market-border p-4 rounded-xl">
          <div className="text-[11px] text-slate-400 uppercase font-semibold">Today's P&L</div>
          <div className={`text-xl font-mono font-extrabold mt-1 ${isPositiveDayPnL ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositiveDayPnL ? '+' : ''}₹{totalDayPnL.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Intraday change</div>
        </div>
      </div>

      {/* Tabs: Positions vs Orders */}
      <div className="bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl">
        <div className="flex items-center justify-between p-3 bg-[#090d18] border-b border-market-border">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPortfolioTab('positions')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                portfolioTab === 'positions'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Active Positions ({positions.length})
            </button>

            <button
              onClick={() => setPortfolioTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                portfolioTab === 'orders'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Order Book ({orders.length})
            </button>
          </div>

          <button
            onClick={exportToCSV}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-market-border text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export {portfolioTab === 'positions' ? 'Positions' : 'Orders'} (CSV)</span>
          </button>
        </div>

        {/* 1. Active Positions Table */}
        {portfolioTab === 'positions' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#090d18] text-slate-400 border-b border-market-border uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Instrument</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4 text-right">Buy Avg</th>
                  <th className="py-3 px-4 text-right">LTP (₹)</th>
                  <th className="py-3 px-4 text-right">Invested (₹)</th>
                  <th className="py-3 px-4 text-right">Current (₹)</th>
                  <th className="py-3 px-4 text-right">Unrealized P&L</th>
                  <th className="py-3 px-4 text-right">Day P&L</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-market-border/60">
                {positions.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-8 text-center text-slate-400 italic font-sans">
                      No active holdings. Use the Trading Terminal or AI Intelligence page to deploy positions.
                    </td>
                  </tr>
                ) : (
                  positions.map(pos => {
                    const isProfit = pos.unrealizedPnL >= 0;
                    const isDayProfit = pos.dayPnL >= 0;

                    return (
                      <tr key={pos.symbol} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4">
                          <button
                            onClick={() => {
                              setSelectedSymbol(pos.symbol);
                              setActiveTab('terminal');
                            }}
                            className="font-bold text-sky-400 hover:underline flex items-center space-x-1"
                          >
                            <span>{pos.symbol}</span>
                            <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-400">
                              {pos.exchange}
                            </span>
                          </button>
                        </td>

                        <td className="py-3 px-4 text-slate-300 font-semibold">{pos.product}</td>

                        <td className="py-3 px-4 text-right text-slate-100 font-bold">{pos.qty}</td>

                        <td className="py-3 px-4 text-right text-slate-300">₹{pos.buyAvgPrice.toFixed(2)}</td>

                        <td className="py-3 px-4 text-right text-slate-100 font-bold">
                          ₹{pos.currentPrice.toFixed(2)}
                        </td>

                        <td className="py-3 px-4 text-right text-slate-300">
                          ₹{pos.investedValue.toLocaleString('en-IN')}
                        </td>

                        <td className="py-3 px-4 text-right text-slate-100 font-bold">
                          ₹{pos.currentValue.toLocaleString('en-IN')}
                        </td>

                        <td className={`py-3 px-4 text-right font-bold ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isProfit ? '+' : ''}₹{pos.unrealizedPnL.toLocaleString('en-IN')} ({isProfit ? '+' : ''}
                          {pos.unrealizedPnLPercent}%)
                        </td>

                        <td className={`py-3 px-4 text-right font-medium ${isDayProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isDayProfit ? '+' : ''}₹{pos.dayPnL.toLocaleString('en-IN')}
                        </td>

                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => closePosition(pos.symbol)}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-[11px] font-semibold transition-colors"
                          >
                            Square Off
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* 2. Order Book Table */}
        {portfolioTab === 'orders' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#090d18] text-slate-400 border-b border-market-border uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Instrument</th>
                  <th className="py-3 px-4">Side</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4 text-right">Execution Price</th>
                  <th className="py-3 px-4 text-right">Statutory Charges</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-market-border/60">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-8 text-center text-slate-400 italic font-sans">
                      No orders placed today.
                    </td>
                  </tr>
                ) : (
                  orders.map(ord => (
                    <tr key={ord.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 text-slate-300 font-bold">{ord.id}</td>
                      <td className="py-3 px-4 text-slate-400">{ord.timestamp}</td>
                      <td className="py-3 px-4 font-bold text-slate-200">{ord.symbol}</td>
                      <td className="py-3 px-4 font-bold">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] ${
                            ord.side === 'BUY'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {ord.side}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-300">{ord.type}</td>
                      <td className="py-3 px-4 text-slate-300">{ord.product}</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-100">{ord.qty}</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-100">
                        ₹{ord.avgExecutionPrice.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-400">
                        ₹{ord.charges.totalCharges.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{ord.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

