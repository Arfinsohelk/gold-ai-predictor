# Gold AI Predictor — Starter 0.1.0

A free, bilingual (Bangla/English) educational XAU/USD dashboard starter.

## Included
- Responsive mobile-first dashboard
- TradingView XAU/USD chart widget (requires internet)
- Bangla/English toggle
- PWA manifest and basic service worker
- Clear educational-use disclaimer

## Important limitations
- This is not an AI prediction engine yet.
- It does not generate Buy/Sell signals.
- The TradingView widget is a third-party embed; availability, symbol access, and delays depend on the provider.
- Do not enter API keys in frontend files. Any future paid/private data API must be called through a backend.

## Publish free with GitHub Pages (Android browser)
1. Sign in at https://github.com/
2. Create a new public repository named `gold-ai-predictor`.
3. Upload `index.html`, `manifest.json`, and `sw.js` from this ZIP to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. The site URL will appear in the Pages section.
8. Open the URL in Chrome on Android. Use Chrome menu → **Add to Home screen** (or Install app, if shown).

## Next development steps
1. Add a trusted market-data source and backend proxy.
2. Calculate technical indicators from timestamped OHLC data.
3. Add walk-forward backtesting and baseline comparisons.
4. Only then train and evaluate ML models.

Never describe model confidence as guaranteed accuracy. Keep a timestamp, data source, and evaluation window with every reported metric.
