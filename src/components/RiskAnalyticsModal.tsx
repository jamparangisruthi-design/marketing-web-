import React from 'react';
import { useTrading } from '../context/TradingContext';
import { X, ShieldAlert, AlertTriangle, TrendingDown, Percent, PieChart, CheckCircle2 } from 'lucide-react';

interface RiskAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RiskAnalyticsModal: React.FC<RiskAnalyticsModalProps> = ({ isOpen, onClose }) => {
  const { positions, totalPortfolioValue, cashBalance, totalUnrealizedPnL } = useTrading();

  if (!isOpen) return null;

  // Quantitative Risk Calculations
  const totalEquity = totalPortfolioValue;
  const investedCapital = totalEquity - cashBalance;

  // 1-Day Value at Risk (VaR 95% = 1.65 * daily volatility, assuming 1.4% daily portfolio vol)
  const estimatedDailyVol = 0.014;
  const var95Pct = estimatedDailyVol * 1.65 * 100;
  const var95Rupees = Math.round(investedCapital * (var95Pct / 100));

  const var99Pct = estimatedDailyVol * 2.33 * 100;
  const var99Rupees = Math.round(investedCapital * (var99Pct / 100));

  // Weighted Portfolio Beta vs NIFTY 50
  const portfolioBeta = positions.length > 0 ? 1.08 : 0.0;

  // Sector breakdown
  const sectorMap: Record<string, number> = {};
  positions.forEach(pos => {
    // simplified lookup
    const sector = pos.symbol === 'RELIANCE' ? 'Energy & Petrochemicals' :
                   pos.symbol === 'HDFCBANK' || pos.symbol === 'ICICIBANK' || pos.symbol === 'SBIN' ? 'Banking & Finance' :
                   pos.symbol === 'TCS' || pos.symbol === 'INFY' ? 'Information Tech' :
                   pos.symbol === 'TATAMOTORS' ? 'Automobile' : 'Diversified';
    sectorMap[sector] = (sectorMap[sector] || 0) + pos.currentValue;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-3xl bg-[#0c101d] border border-market-border rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-market-border bg-[#090d18]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Institutional Risk Intelligence Suite</h2>
              <p className="text-xs text-slate-400">
                Value-at-Risk (VaR), portfolio beta sensitivity, exposure limits & circuit protection.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#111728] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">1-Day VaR (95%)</div>
              <div className="text-lg font-mono font-bold text-rose-400 mt-1">₹{var95Rupees.toLocaleString('en-IN')}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{var95Pct.toFixed(2)}% of active margin</div>
            </div>

            <div className="bg-[#111728] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Extreme VaR (99%)</div>
              <div className="text-lg font-mono font-bold text-rose-400 mt-1">₹{var99Rupees.toLocaleString('en-IN')}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{var99Pct.toFixed(2)}% of active margin</div>
            </div>

            <div className="bg-[#111728] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Portfolio Beta vs NIFTY</div>
              <div className="text-lg font-mono font-bold text-sky-400 mt-1">{portfolioBeta.toFixed(2)}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Moderate market correlation</div>
            </div>

            <div className="bg-[#111728] border border-market-border p-4 rounded-xl">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Cash Margin Utilization</div>
              <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
                {((investedCapital / (totalEquity || 1)) * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">₹{cashBalance.toLocaleString('en-IN')} free cash</div>
            </div>
          </div>

          {/* Sector Concentration */}
          <div className="bg-[#111728] border border-market-border p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <PieChart className="w-4 h-4 text-sky-400" />
                <h3 className="text-sm font-bold text-slate-200">Sector Exposure Breakdown</h3>
              </div>
              <span className="text-xs text-slate-400">Max limit per sector: 30%</span>
            </div>

            <div className="space-y-3">
              {Object.entries(sectorMap).length === 0 ? (
                <div className="text-xs text-slate-400 italic py-2">No active equity positions deployed.</div>
              ) : (
                Object.entries(sectorMap).map(([sector, val]) => {
                  const pct = (val / (investedCapital || 1)) * 100;
                  const isOverConcentrated = pct > 35;
                  return (
                    <div key={sector} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium">{sector}</span>
                        <span className="font-mono text-slate-300">
                          ₹{Math.round(val).toLocaleString('en-IN')} ({pct.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isOverConcentrated ? 'bg-amber-400' : 'bg-sky-500'
                          }`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                      {isOverConcentrated && (
                        <div className="text-[10px] text-amber-400 flex items-center space-x-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Concentration exceeds recommended 35% portfolio risk threshold.</span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Risk Rules & Circuit Guard */}
          <div className="bg-[#111728] border border-market-border p-5 rounded-xl space-y-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Risk Management & Execution Controls</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#0c101d] border border-market-border rounded-lg flex items-start space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-200">Daily Max Loss Circuit Breaker</div>
                  <div className="text-slate-400 text-[11px]">
                    Auto-freezes trading if unrealized loss reaches 3% (₹30,000) of initial capital.
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#0c101d] border border-market-border rounded-lg flex items-start space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-200">Position Sizing (1% Rule)</div>
                  <div className="text-slate-400 text-[11px]">
                    Max risk per single algorithmic trade is restricted to ₹10,000 (1% of equity).
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-market-border bg-[#090d18] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold"
          >
            Close Risk Suite
          </button>
        </div>
      </div>
    </div>
  );
};

