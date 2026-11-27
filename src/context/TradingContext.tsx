import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  Stock,
  MarketIndex,
  Candle,
  Order,
  Position,
  OrderType,
  OrderSide,
  ProductType,
  BrokerIntegration,
  Exchange,
} from '../types/market';
import {
  INDIAN_INDICES,
  INDIAN_STOCKS,
  generateStockCandles,
  INDIAN_MARKET_NEWS,
} from '../data/indianMarketData';

export interface ToastNotification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: string;
}

interface TradingContextType {
  stocks: Stock[];
  indices: MarketIndex[];
  selectedSymbol: string;
  setSelectedSymbol: (symbol: string) => void;
  selectedStock: Stock;
  candles: Candle[];
  timeframe: string;
  setTimeframe: (tf: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Paper Trading & Portfolio
  cashBalance: number;
  positions: Position[];
  orders: Order[];
  totalPortfolioValue: number;
  totalUnrealizedPnL: number;
  totalDayPnL: number;
  placeOrder: (orderParams: {
    symbol: string;
    side: OrderSide;
    type: OrderType;
    product: ProductType;
    qty: number;
    price?: number;
    triggerPrice?: number;
    exchange?: Exchange;
  }) => { success: boolean; message: string };
  closePosition: (symbol: string) => void;
  resetPaperWallet: () => void;

  // Live Exchange Telemetry
  isLiveMode: boolean;
  toggleLiveMode: () => void;
  lastLiveSyncTime: string | null;

  // Simulator Controls
  isSimulatorActive: boolean;
  toggleSimulator: () => void;
  simulatorSpeed: number;
  setSimulatorSpeed: (speed: number) => void;

  // Brokers
  brokers: BrokerIntegration[];
  updateBrokerConnection: (brokerName: string, connected: boolean, apiKey?: string, userId?: string) => void;

  // Notifications
  notifications: ToastNotification[];
  dismissNotification: (id: string) => void;
}

const INITIAL_CAPITAL = 1000000; // ₹10,00,000 INR

const TradingContext = createContext<TradingContextType | undefined>(undefined);

export const TradingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stocks, setStocks] = useState<Stock[]>(INDIAN_STOCKS);
  const [indices, setIndices] = useState<MarketIndex[]>(INDIAN_INDICES);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('RELIANCE');
  const [timeframe, setTimeframe] = useState<string>('1D');
  const [activeTab, setActiveTab] = useState<string>('terminal');

  const [cashBalance, setCashBalance] = useState<number>(INITIAL_CAPITAL);
  const [positions, setPositions] = useState<Position[]>([
    {
      symbol: 'RELIANCE',
      exchange: 'NSE',
      product: 'CNC',
      side: 'LONG',
      qty: 100,
      buyAvgPrice: 2920.00,
      currentPrice: 2984.50,
      investedValue: 292000,
      currentValue: 298450,
      unrealizedPnL: 6450,
      unrealizedPnLPercent: 2.21,
      dayPnL: 3215,
      dayPnLPercent: 1.09,
    },
    {
      symbol: 'HDFCBANK',
      exchange: 'NSE',
      product: 'CNC',
      side: 'LONG',
      qty: 150,
      buyAvgPrice: 1650.00,
      currentPrice: 1682.40,
      investedValue: 247500,
      currentValue: 252360,
      unrealizedPnL: 4860,
      unrealizedPnLPercent: 1.96,
      dayPnL: 2340,
      dayPnLPercent: 0.94,
    },
  ]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-98214',
      symbol: 'RELIANCE',
      side: 'BUY',
      type: 'MARKET',
      product: 'CNC',
      qty: 100,
      price: 2920.00,
      status: 'COMPLETE',
      timestamp: 'Today 09:35 AM',
      filledQty: 100,
      avgExecutionPrice: 2920.00,
      exchange: 'NSE',
      charges: {
        brokerage: 20,
        stt: 292,
        turnoverCharges: 10.07,
        gst: 5.41,
        sebiCharges: 2.92,
        stampDuty: 43.8,
        totalCharges: 374.20,
      },
    },
  ]);

  // Live Exchange Telemetry State
  const [isLiveMode, setIsLiveMode] = useState<boolean>(true);
  const [lastLiveSyncTime, setLastLiveSyncTime] = useState<string | null>(null);

  // Simulator state
  const [isSimulatorActive, setIsSimulatorActive] = useState<boolean>(false);
  const [simulatorSpeed, setSimulatorSpeed] = useState<number>(1);

  // Broker states
  const [brokers, setBrokers] = useState<BrokerIntegration[]>([
    {
      name: 'Zerodha Kite',
      connected: true,
      apiKey: 'kite_live_920485a73e',
      userId: 'DV5918',
      statusText: 'Active Session (Tokens Valid)',
      liveBalance: 1000000,
      autoSync: true,
    },
    {
      name: 'Upstox Developer',
      connected: false,
      apiKey: '',
      userId: 'UP_39104',
      statusText: 'Disconnected',
      autoSync: false,
    },
    {
      name: 'Angel One SmartAPI',
      connected: false,
      apiKey: '',
      userId: 'AO_7781',
      statusText: 'Disconnected',
      autoSync: false,
    },
    {
      name: 'Groww API',
      connected: false,
      apiKey: '',
      userId: 'GW_5502',
      statusText: 'Disconnected',
      autoSync: false,
    },
  ]);

  // Notification toasts
  const [notifications, setNotifications] = useState<ToastNotification[]>([
    {
      id: 'notif-1',
      type: 'info',
      title: 'Market Intelligence Ready',
      message: 'STOCK AI 360 initialized with live NSE feeds, AI momentum engine and ₹10,00,000 paper trading funds.',
      timestamp: 'Just now',
    },
  ]);

  const addNotification = useCallback((type: ToastNotification['type'], title: string, message: string) => {
    const id = `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setNotifications(prev => [
      { id, type, title, message, timestamp: 'Just now' },
      ...prev.slice(0, 9),
    ]);
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Selected Stock
  const selectedStock = useMemo(() => {
    return stocks.find(s => s.symbol === selectedSymbol) || stocks[0];
  }, [stocks, selectedSymbol]);

  // Candle history cache
  const [candleMap, setCandleMap] = useState<Record<string, Candle[]>>({});

  // 1. REAL LIVE NSE QUOTES POLLING
  useEffect(() => {
    if (!isLiveMode) return;

    const fetchLive = async () => {
      try {
        const res = await fetch('/api/live/quotes');
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const liveMap = new Map(json.data.map((q: any) => [q.symbol, q]));

          setStocks(prev =>
            prev.map(stock => {
              const live: any = liveMap.get(stock.symbol);
              if (!live) return stock;
              return {
                ...stock,
                currentPrice: live.currentPrice,
                change: live.change,
                changePercent: live.changePercent,
                high: Math.max(stock.high, live.high),
                low: Math.min(stock.low, live.low),
                previousClose: live.previousClose,
                volume: live.volume || stock.volume,
              };
            })
          );

          setIndices(prev =>
            prev.map(idx => {
              const live: any = liveMap.get(idx.symbol);
              if (!live) return idx;
              return {
                ...idx,
                value: live.currentPrice,
                change: live.change,
                changePercent: live.changePercent,
                high: Math.max(idx.high, live.high),
                low: Math.min(idx.low, live.low),
              };
            })
          );

          setLastLiveSyncTime(
            new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })
          );
        }
      } catch (err) {
        // Fallback to offline / mock smoothly
      }
    };

    fetchLive();
    const interval = setInterval(fetchLive, 10000);
    return () => clearInterval(interval);
  }, [isLiveMode]);

  // 2. REAL LIVE CANDLESTICK HISTORY FETCH
  useEffect(() => {
    if (!isLiveMode) {
      if (!candleMap[selectedSymbol]) {
        const generated = generateStockCandles(selectedSymbol, 140);
        setCandleMap(prev => ({ ...prev, [selectedSymbol]: generated }));
      }
      return;
    }

    const fetchLiveCandles = async () => {
      try {
        const res = await fetch(`/api/live/history?symbol=${encodeURIComponent(selectedSymbol)}&range=6mo&interval=1d`);
        if (!res.ok) throw new Error('API failed');
        const json = await res.json();
        if (json.success && Array.isArray(json.candles) && json.candles.length > 0) {
          setCandleMap(prev => ({ ...prev, [selectedSymbol]: json.candles }));
          return;
        }
      } catch (err) {
        // Fallback to deterministic generator if network fails
        if (!candleMap[selectedSymbol]) {
          const generated = generateStockCandles(selectedSymbol, 140);
          setCandleMap(prev => ({ ...prev, [selectedSymbol]: generated }));
        }
      }
    };

    fetchLiveCandles();
  }, [selectedSymbol, isLiveMode]);

  const toggleLiveMode = useCallback(() => {
    setIsLiveMode(prev => {
      const next = !prev;
      if (next) {
        setIsSimulatorActive(false);
      }
      return next;
    });
  }, []);

  const candles = useMemo(() => {
    return candleMap[selectedSymbol] || generateStockCandles(selectedSymbol, 140);
  }, [candleMap, selectedSymbol]);

  // Live Market Simulation Tick Loop
  useEffect(() => {
    if (!isSimulatorActive) return;

    const intervalTime = Math.max(800, Math.floor(2200 / simulatorSpeed));

    const interval = setInterval(() => {
      // Pick a random subset of stocks to update tick prices realistically
      setStocks(prevStocks => {
        return prevStocks.map(stock => {
          // 40% probability of tick update per interval
          if (Math.random() > 0.45) return stock;

          const changeFraction = (Math.random() - 0.49) * 0.0022; // micro tick ~ +/- 0.1%
          const newPrice = Number((stock.currentPrice * (1 + changeFraction)).toFixed(2));
          const tickDiff = Number((newPrice - stock.previousClose).toFixed(2));
          const newChangePercent = Number(((tickDiff / stock.previousClose) * 100).toFixed(2));
          const newHigh = Math.max(stock.high, newPrice);
          const newLow = Math.min(stock.low, newPrice);
          const newVolume = stock.volume + Math.floor(Math.random() * 850 + 50);

          return {
            ...stock,
            currentPrice: newPrice,
            change: tickDiff,
            changePercent: newChangePercent,
            high: newHigh,
            low: newLow,
            volume: newVolume,
          };
        });
      });

      // Update Indices
      setIndices(prevIndices => {
        return prevIndices.map(idx => {
          if (Math.random() > 0.5) return idx;
          const delta = (Math.random() - 0.48) * (idx.value * 0.0006);
          const newVal = Number((idx.value + delta).toFixed(2));
          const newChange = Number((idx.change + delta).toFixed(2));
          const newChangePct = Number(((newChange / (idx.value - idx.change)) * 100).toFixed(2));
          return {
            ...idx,
            value: newVal,
            change: newChange,
            changePercent: newChangePct,
            high: Math.max(idx.high, newVal),
            low: Math.min(idx.low, newVal),
          };
        });
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isSimulatorActive, simulatorSpeed]);

  // Keep active positions Mark-To-Market updated with latest stock price
  useEffect(() => {
    setPositions(prevPositions => {
      return prevPositions.map(pos => {
        const stock = stocks.find(s => s.symbol === pos.symbol);
        if (!stock) return pos;

        const currentPrice = stock.currentPrice;
        const currentValue = currentPrice * pos.qty;
        const investedValue = pos.buyAvgPrice * pos.qty;
        const unrealizedPnL = currentValue - investedValue;
        const unrealizedPnLPercent = Number(((unrealizedPnL / investedValue) * 100).toFixed(2));
        const dayPnL = stock.change * pos.qty;
        const dayPnLPercent = stock.changePercent;

        return {
          ...pos,
          currentPrice,
          currentValue: Number(currentValue.toFixed(2)),
          unrealizedPnL: Number(unrealizedPnL.toFixed(2)),
          unrealizedPnLPercent,
          dayPnL: Number(dayPnL.toFixed(2)),
          dayPnLPercent,
        };
      });
    });
  }, [stocks]);

  // Total Portfolio Metrics
  const totalPositionsValue = useMemo(() => {
    return positions.reduce((acc, pos) => acc + pos.currentValue, 0);
  }, [positions]);

  const totalPortfolioValue = useMemo(() => {
    return cashBalance + totalPositionsValue;
  }, [cashBalance, totalPositionsValue]);

  const totalUnrealizedPnL = useMemo(() => {
    return positions.reduce((acc, pos) => acc + pos.unrealizedPnL, 0);
  }, [positions]);

  const totalDayPnL = useMemo(() => {
    return positions.reduce((acc, pos) => acc + pos.dayPnL, 0);
  }, [positions]);

  // Order Placement
  const placeOrder = useCallback(
    (orderParams: {
      symbol: string;
      side: OrderSide;
      type: OrderType;
      product: ProductType;
      qty: number;
      price?: number;
      triggerPrice?: number;
      exchange?: Exchange;
    }) => {
      const stock = stocks.find(s => s.symbol === orderParams.symbol);
      if (!stock) return { success: false, message: 'Stock not found' };

      const executionPrice = orderParams.type === 'LIMIT' && orderParams.price ? orderParams.price : stock.currentPrice;
      const totalAmount = executionPrice * orderParams.qty;

      // Realistic Indian Broker Charges Calculation
      const brokerage = Math.min(20, totalAmount * 0.0003); // ₹20 flat or 0.03%
      const stt = orderParams.product === 'CNC' ? totalAmount * 0.001 : totalAmount * 0.00025; // Delivery 0.1%, Intraday 0.025%
      const turnoverCharges = totalAmount * 0.0000345;
      const gst = (brokerage + turnoverCharges) * 0.18;
      const sebiCharges = (totalAmount / 10000000) * 10; // ₹10 per crore
      const stampDuty = orderParams.side === 'BUY' ? totalAmount * 0.00015 : 0; // 0.015% on buy
      const totalCharges = Number((brokerage + stt + turnoverCharges + gst + sebiCharges + stampDuty).toFixed(2));

      if (orderParams.side === 'BUY') {
        const requiredFunds = totalAmount + totalCharges;
        if (cashBalance < requiredFunds) {
          addNotification('error', 'Insufficient Funds', `Required: ₹${requiredFunds.toLocaleString('en-IN')}, Available: ₹${cashBalance.toLocaleString('en-IN')}`);
          return { success: false, message: 'Insufficient virtual cash balance' };
        }

        // Deduct cash
        setCashBalance(prev => prev - requiredFunds);

        // Update positions
        setPositions(prev => {
          const existing = prev.find(p => p.symbol === orderParams.symbol && p.product === orderParams.product);
          if (existing) {
            const newQty = existing.qty + orderParams.qty;
            const newTotalInvested = existing.buyAvgPrice * existing.qty + executionPrice * orderParams.qty;
            const newAvgPrice = newTotalInvested / newQty;
            const curVal = newQty * stock.currentPrice;
            const unPnL = curVal - newTotalInvested;

            return prev.map(p =>
              p === existing
                ? {
                    ...p,
                    qty: newQty,
                    buyAvgPrice: Number(newAvgPrice.toFixed(2)),
                    investedValue: Number(newTotalInvested.toFixed(2)),
                    currentValue: Number(curVal.toFixed(2)),
                    unrealizedPnL: Number(unPnL.toFixed(2)),
                    unrealizedPnLPercent: Number(((unPnL / newTotalInvested) * 100).toFixed(2)),
                  }
                : p
            );
          } else {
            const investedVal = totalAmount;
            const curVal = totalAmount;
            return [
              ...prev,
              {
                symbol: orderParams.symbol,
                exchange: orderParams.exchange || stock.exchange,
                product: orderParams.product,
                side: 'LONG',
                qty: orderParams.qty,
                buyAvgPrice: Number(executionPrice.toFixed(2)),
                currentPrice: stock.currentPrice,
                investedValue: Number(investedVal.toFixed(2)),
                currentValue: Number(curVal.toFixed(2)),
                unrealizedPnL: 0,
                unrealizedPnLPercent: 0,
                dayPnL: 0,
                dayPnLPercent: 0,
              },
            ];
          }
        });

        // Add to Order Book
        const newOrder: Order = {
          id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
          symbol: orderParams.symbol,
          side: 'BUY',
          type: orderParams.type,
          product: orderParams.product,
          qty: orderParams.qty,
          price: executionPrice,
          triggerPrice: orderParams.triggerPrice,
          status: 'COMPLETE',
          timestamp: 'Just now',
          filledQty: orderParams.qty,
          avgExecutionPrice: executionPrice,
          exchange: orderParams.exchange || stock.exchange,
          charges: {
            brokerage: Number(brokerage.toFixed(2)),
            stt: Number(stt.toFixed(2)),
            turnoverCharges: Number(turnoverCharges.toFixed(2)),
            gst: Number(gst.toFixed(2)),
            sebiCharges: Number(sebiCharges.toFixed(2)),
            stampDuty: Number(stampDuty.toFixed(2)),
            totalCharges,
          },
        };

        setOrders(prev => [newOrder, ...prev]);
        addNotification(
          'success',
          'Order Executed',
          `Bought ${orderParams.qty} shares of ${orderParams.symbol} @ ₹${executionPrice.toFixed(2)}`
        );
        return { success: true, message: 'Order executed successfully' };
      } else {
        // SELL side
        const existing = positions.find(p => p.symbol === orderParams.symbol && p.product === orderParams.product);
        if (!existing || existing.qty < orderParams.qty) {
          addNotification('error', 'Holdings Insufficient', `You hold ${existing?.qty || 0} shares of ${orderParams.symbol}`);
          return { success: false, message: 'Not enough shares in holdings to sell' };
        }

        const proceed = totalAmount - totalCharges;
        setCashBalance(prev => prev + proceed);

        setPositions(prev => {
          if (existing.qty === orderParams.qty) {
            return prev.filter(p => p !== existing);
          } else {
            const remQty = existing.qty - orderParams.qty;
            const newInvested = existing.buyAvgPrice * remQty;
            const curVal = remQty * stock.currentPrice;
            const unPnL = curVal - newInvested;

            return prev.map(p =>
              p === existing
                ? {
                    ...p,
                    qty: remQty,
                    investedValue: Number(newInvested.toFixed(2)),
                    currentValue: Number(curVal.toFixed(2)),
                    unrealizedPnL: Number(unPnL.toFixed(2)),
                    unrealizedPnLPercent: Number(((unPnL / newInvested) * 100).toFixed(2)),
                  }
                : p
            );
          }
        });

        const newOrder: Order = {
          id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
          symbol: orderParams.symbol,
          side: 'SELL',
          type: orderParams.type,
          product: orderParams.product,
          qty: orderParams.qty,
          price: executionPrice,
          triggerPrice: orderParams.triggerPrice,
          status: 'COMPLETE',
          timestamp: 'Just now',
          filledQty: orderParams.qty,
          avgExecutionPrice: executionPrice,
          exchange: orderParams.exchange || stock.exchange,
          charges: {
            brokerage: Number(brokerage.toFixed(2)),
            stt: Number(stt.toFixed(2)),
            turnoverCharges: Number(turnoverCharges.toFixed(2)),
            gst: Number(gst.toFixed(2)),
            sebiCharges: Number(sebiCharges.toFixed(2)),
            stampDuty: 0,
            totalCharges,
          },
        };

        setOrders(prev => [newOrder, ...prev]);
        addNotification(
          'success',
          'Position Squared Off',
          `Sold ${orderParams.qty} shares of ${orderParams.symbol} @ ₹${executionPrice.toFixed(2)}`
        );
        return { success: true, message: 'Position exited successfully' };
      }
    },
    [stocks, cashBalance, positions, addNotification]
  );

  const closePosition = useCallback(
    (symbol: string) => {
      const pos = positions.find(p => p.symbol === symbol);
      if (!pos) return;
      placeOrder({
        symbol: pos.symbol,
        side: 'SELL',
        type: 'MARKET',
        product: pos.product,
        qty: pos.qty,
        exchange: pos.exchange,
      });
    },
    [positions, placeOrder]
  );

  const resetPaperWallet = useCallback(() => {
    setCashBalance(INITIAL_CAPITAL);
    setPositions([]);
    setOrders([]);
    addNotification('info', 'Wallet Reset', 'Paper Trading portfolio has been reset to ₹10,00,000 INR.');
  }, [addNotification]);

  const toggleSimulator = useCallback(() => {
    setIsSimulatorActive(prev => !prev);
  }, []);

  const updateBrokerConnection = useCallback((brokerName: string, connected: boolean, apiKey?: string, userId?: string) => {
    setBrokers(prev =>
      prev.map(b =>
        b.name === brokerName
          ? {
              ...b,
              connected,
              apiKey: apiKey !== undefined ? apiKey : b.apiKey,
              userId: userId !== undefined ? userId : b.userId,
              statusText: connected ? 'Authenticated & Active' : 'Disconnected',
            }
          : b
      )
    );
  }, []);

  return (
    <TradingContext.Provider
      value={{
        stocks,
        indices,
        selectedSymbol,
        setSelectedSymbol,
        selectedStock,
        candles,
        timeframe,
        setTimeframe,
        activeTab,
        setActiveTab,
        cashBalance,
        positions,
        orders,
        totalPortfolioValue,
        totalUnrealizedPnL,
        totalDayPnL,
        placeOrder,
        closePosition,
        resetPaperWallet,
        isLiveMode,
        toggleLiveMode,
        lastLiveSyncTime,
        isSimulatorActive,
        toggleSimulator,
        simulatorSpeed,
        setSimulatorSpeed,
        brokers,
        updateBrokerConnection,
        notifications,
        dismissNotification,
      }}
    >
      {children}
    </TradingContext.Provider>
  );
};

export const useTrading = () => {
  const context = useContext(TradingContext);
  if (!context) {
    throw new Error('useTrading must be used within a TradingProvider');
  }
  return context;
};

