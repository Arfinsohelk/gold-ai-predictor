
/**
 * GOLD AI PREDICTOR v0.3
 * Technical Indicators Engine
 * RSI, MACD, EMA, ATR
 */

function calculateEMA(prices, period) {
  if (!Array.isArray(prices) || prices.length < period) return null;

  const multiplier = 2 / (period + 1);
  let ema = prices.slice(0, period)
    .reduce((sum, price) => sum + price, 0) / period;

  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema;
  }

  return ema;
}

function calculateRSI(prices, period = 14) {
  if (!Array.isArray(prices) || prices.length <= period) return null;

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  for (let i = period + 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    avgGain = (avgGain * (period - 1) + Math.max(change, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-change, 0)) / period;
  }

  if (avgLoss === 0) return avgGain === 0 ? 50 : 100;

  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function calculateMACD(prices) {
  if (!Array.isArray(prices) || prices.length < 35) return null;

  const fast = [];
  const slow = [];

  for (let i = 0; i < prices.length; i++) {
    fast.push(calculateEMA(prices.slice(0, i + 1), 12));
    slow.push(calculateEMA(prices.slice(0, i + 1), 26));
  }

  const macdLine = fast.map((v, i) =>
    v === null || slow[i] === null ? null : v - slow[i]
  );

  const valid = macdLine.filter(v => v !== null);
  const signal = calculateEMA(valid, 9);

  return {
    macd: macdLine[macdLine.length - 1],
    signal,
    histogram: signal === null ? null :
      macdLine[macdLine.length - 1] - signal
  };
}

function calculateATR(candles, period = 14) {
  if (!Array.isArray(candles) || candles.length <= period) return null;

  const ranges = [];

  for (let i = 1; i < candles.length; i++) {
    const current = candles[i];
    const previous = candles[i - 1];

    ranges.push(Math.max(
      current.high - current.low,
      Math.abs(current.high - previous.close),
      Math.abs(current.low - previous.close)
    ));
  }

  let atr = ranges.slice(0, period)
    .reduce((sum, value) => sum + value, 0) / period;

  for (let i = period; i < ranges.length; i++) {
    atr = (atr * (period - 1) + ranges[i]) / period;
  }

  return atr;
}

window.GoldIndicators = {
  calculateEMA,
  calculateRSI,
  calculateMACD,
  calculateATR
};
