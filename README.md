# STOCK AI 360
### India Stock Market & AI-Powered Algorithmic Trading Intelligence Platform

> **"Understand the Market. Analyze with AI. Trade with Intelligence."**

---

## 📌 Overview

**STOCK AI 360** is a production-grade, full-stack quantitative trading intelligence web platform built exclusively for the **Indian Stock Market (NSE / BSE)**. It provides real-time market data simulation, institutional-grade technical indicators, multi-factor AI price prediction, algorithmic strategy backtesting, virtual paper trading with realistic statutory Indian transaction charges, NSE F&O derivatives analytics, and broker gateway integration.

---

## 🚀 Key Modules & Architecture

### 1. 📈 Trading Terminal & Live Market Simulator
- **Indian Market Coverage**: Real-time ticker feeds for **NIFTY 50, NIFTY BANK, SENSEX, NIFTY IT, INDIA VIX, and NIFTY AUTO**.
- **Interactive Candlestick + Volume Chart**:
  - Overlays: **EMA 20, EMA 50, EMA 200, Bollinger Bands (20, 2), Supertrend (10, 3)**.
  - Sub-charts: **RSI (14) with 70/30 thresholds, MACD (12, 26, 9) with histogram, Volume with 20 SMA**.
  - **AI Forecast Cone**: Dynamic on-chart visual projection displaying multi-horizon target trajectory and stop-loss boundaries.
  - Crosshair HUD tracking Open, High, Low, Close, Volume, and Date.
- **5-Level Market Depth**: Real-time bid/ask order book depth with simulated institutional order queues.

### 2. 🧠 AI Intelligence 360 Engine
- **Multi-Factor Confluence Scoring**: Combines Trend Momentum (35%), Oscillator Divergence (25%), News Sentiment (20%), Volume Accumulation (15%), and Volatility (5%).
- **Multi-Horizon Price Forecasting**:
  - **1-Day Horizon** (Intraday / BTST)
  - **5-Day Horizon** (Weekly Swing)
  - **1-Month Horizon** (Monthly Institutional Trend)
- **Target & Risk-to-Reward Calculator**: Automatically derives Target 1, Target 2, and Stop Loss anchored to Average True Range (ATR) and swing support/resistance levels.
- **Institutional AI Synthesis**: Narrative analysis explaining technical catalysts, liquidity sweeps, and key risk vectors.

### 3. 🔬 Quantitative Strategy & Backtest Lab
- **Pre-Built Algorithmic Strategies**:
  1. **EMA Golden Cross (50/200)** — Trend-following institutional moving average confluence.
  2. **RSI Mean Reversion (14)** — Extreme exhaustion reversal model.
  3. **Supertrend Momentum (10, 3)** — Dynamic ATR-based trailing stop strategy.
  4. **MACD Zero-Lag Confluence** — Momentum breakout model.
- **Interactive Tuning**: Adjust fast/slow periods, RSI thresholds, trailing stop-loss %, take-profit %, and backtest capital.
- **Performance Analytics**:
  - Total Return vs. NIFTY Benchmark
  - Annualized Sharpe Ratio (calibrated against 6.5% Indian 10Y G-Sec yield)
  - Sortino Ratio (downside risk)
  - Maximum Drawdown %
  - Win Rate % & Profit Factor
  - Full execution trade log with entry/exit timestamps, shares, and P&L.

### 4. ⚡ NSE F&O Options Chain & Derivatives Intelligence
- **NIFTY 50 & BANK NIFTY Options Chain**:
  - Strike-by-strike Call OI, Put OI, Change in OI, IV %, Option Greeks (**Delta**), and Call/Put LTP.
  - **Put-Call Ratio (PCR)** real-time indicator with bullish/bearish market sentiment bias.
  - **Max Pain Strike** calculation (institutional expiration magnetic equilibrium).
  - Open Interest visual distribution bars across strikes.
- **FII / DII Institutional Net Flow Tracker**:
  - Daily Cash Market gross buy, gross sell, and net figures in ₹ Crores.
- **Sectoral Heatmap**:
  - Indian sector breadth (Private Banks, Auto, Oil & Gas, IT, FMCG, Pharma) with market cap and top movers.

### 5. 💼 Virtual Paper Trading & Risk Management
- **₹10,00,000 INR Starting Virtual Capital**.
- **Execution Engine**: Supports Market, Limit, Stop-Loss (SL), and Stop-Loss Market (SL-M) orders across **Delivery (CNC)** and **Intraday (MIS)**.
- **Statutory Indian Regulatory Fee Simulation**:
  - Securities Transaction Tax (STT) (0.1% delivery, 0.025% intraday)
  - Brokerage (₹20 flat or 0.03%)
  - Exchange Turnover Charges (0.00345%)
  - GST (18% on fees)
  - SEBI Regulatory Fees (₹10/crore)
  - Stamp Duty (0.015% on buys)
- **Live Mark-To-Market (MTM)**: Continuous real-time portfolio valuation with 1-click square-off.
- **CSV Export**: 1-click export of active positions and executed order logs.

### 6. 🔍 Indian Market Screener
- Scan equities across sectors (Banking, IT, Auto, Energy, FMCG, Pharma, Infrastructure, Conglomerate).
- Filter by Technical Signals: Bullish Momentum, Oversold Rebound, High Volume Surge, Mega Caps.
- 52-Week High/Low range indicators and valuation metrics (P/E, Market Cap in Crores).

### 7. 📰 Financial News & Sentiment Wire
- Indian financial news wire with sentiment scoring (-1.0 to +1.0) and impact ratings (High / Medium / Low).
- Direct transmission linking to affected NSE stocks with 1-click "Trade Catalyst" routing.

### 8. 🛡️ Institutional Risk Suite & Broker Hub
- **Value at Risk (VaR)**: 95% and 99% 1-day portfolio VaR.
- **Portfolio Beta**: Sensitivity tracking relative to NIFTY 50.
- **Sector Concentration Guard**: Alerts when exposure exceeds 35% risk threshold.
- **Broker Integration**: Connect simulated API sessions for **Zerodha Kite Connect, Upstox Developer API, Angel One SmartAPI, and Groww API**.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite 5
- **Quantitative Engine**: Custom high-precision financial algorithms (RSI, EMA, SMA, MACD, Bollinger, Supertrend, ATR, VWAP, Option Greeks & PCR)

---

## 💻 Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or build & preview
npm run build
npm run preview -- --port 3000
```

Access the application in your browser at:
`http://localhost:3000/`
