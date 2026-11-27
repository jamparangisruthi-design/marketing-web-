import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { OrderSide, OrderType, ProductType } from '../types/market';
import {
  ArrowUpRight,
  ArrowDownRight,
  Info,
  ChevronDown,
  ChevronUp,
  Layers,
  CheckCircle2,
} from 'lucide-react';

export const OrderForm: React.FC = () => {
  const { selectedStock, cashBalance, placeOrder } = useTrading();

  const [side, setSide] = useState<OrderSide>('BUY');
  const [product, setProduct] = useState<ProductType>('CNC'); // Delivery default
  const [orderType, setOrderType] = useState<OrderType>('MARKET');
  const [qty, setQty] = useState<number>(selectedStock.lotSize || 100);
  const [limitPrice, setLimitPrice] = useState<number>(selectedStock.currentPrice);
  const [triggerPrice, setTriggerPrice] = useState<number>(
    Number((selectedStock.currentPrice * 0.98).toFixed(2))
  );
  const [showCharges, setShowCharges] = useState(false);

  const price = orderType === 'LIMIT' || orderType === 'SL' ? limitPrice : selectedStock.currentPrice;
  const totalAmount = price * qty;

  // Indian Statutory Charges
  const brokerage = Math.min(20, totalAmount * 0.0003);
  const stt = product === 'CNC' ? totalAmount * 0.001 : totalAmount * 0.00025;
  const turnover = totalAmount * 0.0000345;
  const gst = (brokerage + turnover) * 0.18;
  const sebi = (totalAmount / 10000000) * 10;
  const stampDuty = side === 'BUY' ? totalAmount * 0.00015 : 0;
  const totalCharges = Number((brokerage + stt + turnover + gst + sebi + stampDuty).toFixed(2));
  const totalRequired = side === 'BUY' ? totalAmount + totalCharges : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    placeOrder({
      symbol: selectedStock.symbol,
      side,
      type: orderType,
      product,
      qty,
      price: orderType === 'LIMIT' || orderType === 'SL' ? limitPrice : undefined,
      triggerPrice: orderType === 'SL' || orderType === 'SL_M' ? triggerPrice : undefined,
    });
  };

  // Simulated 5-level Order Depth for Indian Market
  const spread = 0.10;
  const bids = [
    { price: selectedStock.currentPrice - spread * 0.5, orders: 12, qty: 1540 },
    { price: selectedStock.currentPrice - spread * 1.5, orders: 24, qty: 3200 },
    { price: selectedStock.currentPrice - spread * 2.5, orders: 8, qty: 850 },
    { price: selectedStock.currentPrice - spread * 3.5, orders: 19, qty: 4100 },
    { price: selectedStock.currentPrice - spread * 4.5, orders: 31, qty: 6900 },
  ];
  const asks = [
    { price: selectedStock.currentPrice + spread * 0.5, orders: 15, qty: 1820 },
    { price: selectedStock.currentPrice + spread * 1.5, orders: 28, qty: 2950 },
    { price: selectedStock.currentPrice + spread * 2.5, orders: 11, qty: 1200 },
    { price: selectedStock.currentPrice + spread * 3.5, orders: 22, qty: 3600 },
    { price: selectedStock.currentPrice + spread * 4.5, orders: 40, qty: 8100 },
  ];

  return (
    <div className="w-full bg-[#0c101e] border border-market-border rounded-2xl overflow-hidden shadow-xl flex flex-col">
      {/* Side Selector: BUY / SELL Tabs */}
      <div className="grid grid-cols-2 p-1.5 bg-[#090d18] border-b border-market-border">
        <button
          onClick={() => setSide('BUY')}
          className={`py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
            side === 'BUY'
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>BUY {selectedStock.symbol}</span>
        </button>

        <button
          onClick={() => setSide('SELL')}
          className={`py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
            side === 'SELL'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ArrowDownRight className="w-3.5 h-3.5" />
          <span>SELL {selectedStock.symbol}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Product Type: Intraday (MIS) vs Delivery (CNC) */}
        <div className="flex items-center justify-between bg-[#10162a] p-1 rounded-xl border border-market-border text-xs">
          <button
            type="button"
            onClick={() => setProduct('CNC')}
            className={`flex-1 py-1.5 rounded-lg font-semibold transition-all ${
              product === 'CNC'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Delivery (CNC)
          </button>
          <button
            type="button"
            onClick={() => setProduct('MIS')}
            className={`flex-1 py-1.5 rounded-lg font-semibold transition-all ${
              product === 'MIS'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Intraday (MIS)
          </button>
        </div>

        {/* Order Type Buttons */}
        <div className="grid grid-cols-4 gap-1 bg-[#10162a] p-1 rounded-xl border border-market-border text-[11px] font-mono">
          {(['MARKET', 'LIMIT', 'SL', 'SL_M'] as const).map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setOrderType(type)}
              className={`py-1.5 rounded font-bold transition-all ${
                orderType === type
                  ? 'bg-slate-800 text-sky-300 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Quantity Input */}
        <div>
          <div className="flex justify-between items-center text-xs text-slate-300 mb-1">
            <span>Quantity (Shares)</span>
            <span className="text-[10px] text-slate-400 font-mono">Lot Size: {selectedStock.lotSize}</span>
          </div>
          <div className="relative">
            <input
              type="number"
              min="1"
              value={qty}
              onChange={e => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-[#10162a] border border-market-border rounded-xl px-3 py-2 text-slate-100 font-mono text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Quick Lot Buttons */}
          <div className="flex items-center space-x-1.5 mt-2">
            {[25, 50, 100, 250, 500].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setQty(val)}
                className="flex-1 py-1 text-[10px] font-mono rounded bg-slate-800/60 hover:bg-slate-700 text-slate-300 border border-market-border/60 transition-colors"
              >
                +{val}
              </button>
            ))}
          </div>
        </div>

        {/* Price Inputs if Limit or SL */}
        {(orderType === 'LIMIT' || orderType === 'SL') && (
          <div>
            <label className="block text-xs text-slate-300 mb-1">Limit Price (₹)</label>
            <input
              type="number"
              step="0.05"
              value={limitPrice}
              onChange={e => setLimitPrice(parseFloat(e.target.value) || selectedStock.currentPrice)}
              className="w-full bg-[#10162a] border border-market-border rounded-xl px-3 py-2 text-slate-100 font-mono text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
        )}

        {(orderType === 'SL' || orderType === 'SL_M') && (
          <div>
            <label className="block text-xs text-slate-300 mb-1">Trigger Price (₹)</label>
            <input
              type="number"
              step="0.05"
              value={triggerPrice}
              onChange={e => setTriggerPrice(parseFloat(e.target.value) || selectedStock.currentPrice)}
              className="w-full bg-[#10162a] border border-market-border rounded-xl px-3 py-2 text-slate-100 font-mono text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
        )}

        {/* Margin & Funds Calculation Summary */}
        <div className="bg-[#090d18] border border-market-border/80 p-3 rounded-xl space-y-1.5 text-xs font-mono">
          <div className="flex justify-between text-slate-400">
            <span>Order Value</span>
            <span className="text-slate-200">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="flex justify-between text-slate-400">
            <span
              className="flex items-center space-x-1 cursor-pointer hover:text-sky-400"
              onClick={() => setShowCharges(!showCharges)}
            >
              <span>Statutory Charges & Taxes</span>
              {showCharges ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </span>
            <span className="text-slate-300">₹{totalCharges.toFixed(2)}</span>
          </div>

          {/* Collapsible Charges Breakdown */}
          {showCharges && (
            <div className="pt-2 pb-1 space-y-1 border-t border-market-border/60 text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Brokerage:</span>
                <span>₹{brokerage.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>STT / CTT (NSE):</span>
                <span>₹{stt.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Exchange Turnover Fee:</span>
                <span>₹{turnover.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18% on fees):</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Stamp Duty (0.015%):</span>
                <span>₹{stampDuty.toFixed(2)}</span>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-market-border flex justify-between font-bold text-slate-100">
            <span>Required Margin</span>
            <span className="text-sky-400">
              ₹{totalRequired.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between text-[11px] text-slate-400">
            <span>Available Balance:</span>
            <span className="text-emerald-400 font-bold">
              ₹{cashBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>

        {/* Execute Button */}
        <button
          type="submit"
          className={`w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-lg ${
            side === 'BUY'
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
              : 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/20'
          }`}
        >
          {side} {qty} {selectedStock.symbol} ({product})
        </button>
      </form>

      {/* Mini Market Depth Preview (5 Levels) */}
      <div className="p-3 bg-[#090d18] border-t border-market-border text-[11px] space-y-2">
        <div className="flex items-center justify-between text-slate-400 font-semibold uppercase text-[10px]">
          <span>Market Depth (NSE)</span>
          <span>Bids vs Asks</span>
        </div>

        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          {/* Bid side */}
          <div className="space-y-0.5">
            <div className="flex justify-between text-slate-500 pb-0.5 border-b border-market-border/60">
              <span>Orders</span>
              <span>Qty</span>
              <span>Bid Price</span>
            </div>
            {bids.map((b, i) => (
              <div key={i} className="flex justify-between text-emerald-400/90">
                <span className="text-slate-400">{b.orders}</span>
                <span>{b.qty}</span>
                <span className="font-bold">₹{b.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Ask side */}
          <div className="space-y-0.5">
            <div className="flex justify-between text-slate-500 pb-0.5 border-b border-market-border/60">
              <span>Ask Price</span>
              <span>Qty</span>
              <span>Orders</span>
            </div>
            {asks.map((a, i) => (
              <div key={i} className="flex justify-between text-rose-400/90">
                <span className="font-bold">₹{a.price.toFixed(2)}</span>
                <span>{a.qty}</span>
                <span className="text-slate-400">{a.orders}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

