import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import {
  TrendingUp,
  Brain,
  Cpu,
  Layers,
  Wallet,
  ShieldAlert,
  Newspaper,
  Play,
  Pause,
  RotateCcw,
  Link2,
  ChevronDown,
  BarChart3,
  SlidersHorizontal,
} from 'lucide-react';
import { BrokerIntegrationModal } from './BrokerIntegrationModal';
import { RiskAnalyticsModal } from './RiskAnalyticsModal';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    cashBalance,
    totalPortfolioValue,
    totalUnrealizedPnL,
    isLiveMode,
    toggleLiveMode,
    lastLiveSyncTime,
    isSimulatorActive,
    toggleSimulator,
    simulatorSpeed,
    setSimulatorSpeed,
    resetPaperWallet,
    brokers,
  } = useTrading();

  const [isBrokerModalOpen, setIsBrokerModalOpen] = useState(false);
  const [isRiskModalOpen, setIsRiskModalOpen] = useState(false);
  const [speedDropdownOpen, setSpeedDropdownOpen] = useState(false);

  const connectedBroker = brokers.find(b => b.connected);
  const isPnLPositive = totalUnrealizedPnL >= 0;

  return (
    <>
      <header className="w-full bg-[#090d18] border-b border-market-border/80 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-[1920px] mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo & Tagline */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('terminal')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-[#070a12] rounded-[10px] flex items-center justify-center">
                <Brain className="w-5 h-5 text-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-sky-300 bg-clip-text text-transparent">
                  STOCK AI 360
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
                  INDIA NSE/BSE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block">
                Understand the Market. Analyze with AI. Trade with Intelligence.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden xl:flex items-center space-x-1 bg-[#0d1222] p-1 rounded-xl border border-market-border">
            <button
              onClick={() => setActiveTab('terminal')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'terminal'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Trading Terminal</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-intelligence')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'ai-intelligence'
                  ? 'bg-gradient-to-r from-purple-500/20 to-sky-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>AI Intelligence 360</span>
            </button>

            <button
              onClick={() => setActiveTab('backtester')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'backtester'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Algo Backtester</span>
            </button>

            <button
              onClick={() => setActiveTab('options')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'options'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Options & Derivatives</span>
            </button>

            <button
              onClick={() => setActiveTab('screener')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'screener'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Market Screener</span>
            </button>

            <button
              onClick={() => setActiveTab('portfolio')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'portfolio'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>Portfolio & Orders</span>
            </button>

            <button
              onClick={() => setActiveTab('news')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'news'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>News Sentiment</span>
            </button>
          </nav>

          {/* Right Controls: Simulator, Wallet & Broker */}
          <div className="flex items-center space-x-3">
            {/* Live Exchange Feed / Simulator Toggle */}
            <div className="flex items-center bg-[#0d1222] border border-market-border rounded-xl p-1 text-xs">
              <button
                onClick={toggleLiveMode}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg font-bold text-[11px] transition-all ${
                  isLiveMode
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title={isLiveMode ? `Connected to live NSE feed (Synced ${lastLiveSyncTime || 'now'})` : 'Click to enable Live NSE Feed'}
              >
                <span className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-emerald-400 animate-pulse-dot' : 'bg-slate-500'}`} />
                <span>{isLiveMode ? 'LIVE NSE FEED' : 'SIMULATOR'}</span>
              </button>

              {!isLiveMode && (
                <div className="flex items-center pl-1 border-l border-market-border ml-1">
                  <button
                    onClick={toggleSimulator}
                    title={isSimulatorActive ? 'Pause Sim' : 'Play Sim'}
                    className={`p-1 rounded font-medium ${
                      isSimulatorActive ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {isSimulatorActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setSpeedDropdownOpen(!speedDropdownOpen)}
                      className="px-1.5 py-0.5 text-[10px] font-mono text-slate-300 flex items-center"
                    >
                      <span>{simulatorSpeed}x</span>
                    </button>
                    {speedDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-20 bg-[#121829] border border-market-border rounded-lg shadow-xl py-1 z-50 text-xs">
                        {[1, 2, 5, 10].map(s => (
                          <button
                            key={s}
                            onClick={() => {
                              setSimulatorSpeed(s);
                              setSpeedDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3 py-1 font-mono hover:bg-slate-800 ${
                              simulatorSpeed === s ? 'text-sky-400 font-bold' : 'text-slate-300'
                            }`}
                          >
                            {s}x
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Paper Trading Balance Chip */}
            <div
              onClick={() => setActiveTab('portfolio')}
              className="hidden sm:flex items-center space-x-2.5 bg-[#0f1424] hover:bg-[#141b30] border border-market-border px-3 py-1.5 rounded-xl cursor-pointer transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Wallet className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Virtual Capital</div>
                <div className="font-mono text-xs font-bold text-slate-100 flex items-center space-x-1.5">
                  <span>₹{totalPortfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  <span
                    className={`text-[10px] font-medium ${
                      isPnLPositive ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    ({isPnLPositive ? '+' : ''}₹{totalUnrealizedPnL.toLocaleString('en-IN')})
                  </span>
                </div>
              </div>
            </div>

            {/* Risk Suite Button */}
            <button
              onClick={() => setIsRiskModalOpen(true)}
              className="p-2 rounded-xl bg-[#0d1222] hover:bg-slate-800/60 border border-market-border text-slate-300 hover:text-white transition-colors"
              title="Portfolio Risk Analytics (VaR & Beta)"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
            </button>

            {/* Broker Sync Button */}
            <button
              onClick={() => setIsBrokerModalOpen(true)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                connectedBroker
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-slate-800/40 border-market-border text-slate-400 hover:text-slate-200'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {connectedBroker ? connectedBroker.name : 'Connect Broker'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="xl:hidden flex items-center space-x-1 px-4 py-2 overflow-x-auto no-scrollbar border-t border-market-border/60 bg-[#070a12]">
          {[
            { id: 'terminal', label: 'Terminal', icon: BarChart3 },
            { id: 'ai-intelligence', label: 'AI 360', icon: Cpu },
            { id: 'options', label: 'Options F&O', icon: Layers },
            { id: 'backtester', label: 'Backtester', icon: SlidersHorizontal },
            { id: 'screener', label: 'Screener', icon: Layers },
            { id: 'portfolio', label: 'Portfolio', icon: Wallet },
            { id: 'news', label: 'News', icon: Newspaper },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Modals */}
      <BrokerIntegrationModal isOpen={isBrokerModalOpen} onClose={() => setIsBrokerModalOpen(false)} />
      <RiskAnalyticsModal isOpen={isRiskModalOpen} onClose={() => setIsRiskModalOpen(false)} />
    </>
  );
};

