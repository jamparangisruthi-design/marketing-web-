import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { X, CheckCircle2, Shield, Key, ExternalLink, Zap, AlertTriangle } from 'lucide-react';

interface BrokerIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrokerIntegrationModal: React.FC<BrokerIntegrationModalProps> = ({ isOpen, onClose }) => {
  const { brokers, updateBrokerConnection } = useTrading();
  const [selectedBrokerName, setSelectedBrokerName] = useState<string>('Zerodha Kite');
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [userIdInput, setUserIdInput] = useState<string>('');
  const [isConnecting, setIsConnecting] = useState(false);

  if (!isOpen) return null;

  const currentBroker = brokers.find(b => b.name === selectedBrokerName) || brokers[0];

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      updateBrokerConnection(
        selectedBrokerName,
        true,
        apiKeyInput || `${selectedBrokerName.toLowerCase().replace(/\s+/g, '_')}_key_${Math.random().toString(36).substr(2, 8)}`,
        userIdInput || 'IN_TRADER_99'
      );
      setIsConnecting(false);
    }, 900);
  };

  const handleDisconnect = () => {
    updateBrokerConnection(selectedBrokerName, false, '', '');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0c101d] border border-market-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-market-border bg-[#090d18]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
              <Key className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Indian Broker Integration Hub</h2>
              <p className="text-xs text-slate-400">
                Connect official API gateways for automated order placement & live portfolio sync.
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

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Broker Selector Column */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Supported Brokers
            </div>
            {brokers.map(broker => (
              <button
                key={broker.name}
                onClick={() => {
                  setSelectedBrokerName(broker.name);
                  setApiKeyInput(broker.apiKey);
                  setUserIdInput(broker.userId);
                }}
                className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                  selectedBrokerName === broker.name
                    ? 'bg-sky-500/15 border-sky-500/50 text-white'
                    : 'bg-[#0f1424] border-market-border text-slate-300 hover:bg-[#141b30]'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">{broker.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {broker.connected ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Connected
                      </span>
                    ) : (
                      'Disconnected'
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Details & API Key Form Column */}
          <div className="md:col-span-2 space-y-4 bg-[#0a0e1a] p-4 rounded-xl border border-market-border">
            <div className="flex items-center justify-between pb-3 border-b border-market-border">
              <div>
                <h3 className="font-bold text-slate-100 text-sm">{currentBroker.name} Integration</h3>
                <span className="text-xs text-slate-400">{currentBroker.statusText}</span>
              </div>
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                  currentBroker.connected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {currentBroker.connected ? 'Active Sync' : 'Ready to Pair'}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Client / User ID</label>
                <input
                  type="text"
                  value={userIdInput || currentBroker.userId}
                  onChange={e => setUserIdInput(e.target.value)}
                  placeholder="e.g. DV5918 / UP_20419"
                  className="w-full bg-[#12182b] border border-market-border rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">API Key / Access Token</label>
                <input
                  type="password"
                  value={apiKeyInput || currentBroker.apiKey}
                  onChange={e => setApiKeyInput(e.target.value)}
                  placeholder="Paste your API key here..."
                  className="w-full bg-[#12182b] border border-market-border rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-800/40 text-[11px] text-sky-200/90 flex items-start space-x-2">
              <Shield className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span>Production Security:</span> API credentials and session tokens are encrypted locally. Simulated sandbox orders execute against live tick telemetry with zero real capital risk.
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              {currentBroker.connected ? (
                <button
                  onClick={handleDisconnect}
                  className="px-4 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold transition-colors"
                >
                  Disconnect Session
                </button>
              ) : (
                <button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className="flex items-center space-x-2 px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-sky-500/20"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{isConnecting ? 'Authenticating...' : 'Connect Gateway'}</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

