import React from 'react';
import { TradingProvider, useTrading } from './context/TradingContext';
import { Navbar } from './components/Navbar';
import { MarketTicker } from './components/MarketTicker';
import { WatchlistSidebar } from './components/WatchlistSidebar';
import { StockChart } from './components/StockChart';
import { AIPredictionPanel } from './components/AIPredictionPanel';
import { OrderForm } from './components/OrderForm';
import { StrategyBacktester } from './components/StrategyBacktester';
import { OptionsChainPanel } from './components/OptionsChainPanel';
import { MarketScreener } from './components/MarketScreener';
import { PortfolioPanel } from './components/PortfolioPanel';
import { FinancialNewsAI } from './components/FinancialNewsAI';
import { ToastContainer } from './components/ToastContainer';

const MainContent: React.FC = () => {
  const { activeTab } = useTrading();

  return (
    <main className="flex-1 w-full max-w-[1920px] mx-auto p-2 sm:p-4">
      {activeTab === 'terminal' && (
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Watchlist */}
          <WatchlistSidebar />

          {/* Center Chart & AI Forecast */}
          <div className="flex-1 flex flex-col space-y-4 min-w-0">
            <StockChart />
            <AIPredictionPanel isStandalone={false} />
          </div>

          {/* Right Order Execution Form & Depth */}
          <div className="w-full lg:w-80 shrink-0">
            <OrderForm />
          </div>
        </div>
      )}

      {activeTab === 'ai-intelligence' && (
        <div className="space-y-4">
          <AIPredictionPanel isStandalone={true} />
        </div>
      )}

      {activeTab === 'backtester' && <StrategyBacktester />}

      {activeTab === 'options' && <OptionsChainPanel />}

      {activeTab === 'screener' && <MarketScreener />}

      {activeTab === 'portfolio' && <PortfolioPanel />}

      {activeTab === 'news' && <FinancialNewsAI />}
    </main>
  );
};

export function App() {
  return (
    <TradingProvider>
      <div className="min-h-screen bg-[#06080e] text-slate-100 flex flex-col font-sans">
        <MarketTicker />
        <Navbar />
        <MainContent />
        <ToastContainer />
      </div>
    </TradingProvider>
  );
}

export default App;

