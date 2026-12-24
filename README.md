# TradeFlash Flow Client (tradeflow.lol)

**Live site:** https://www.tradeflow.lol  
**Platform:** Vercel (Expo web export)  
**Vercel project:** manoj-kandlikars-projects/tradeflow

## What it is
Expo/React Native web app — real-time options flow & unusual activity. Tabs: Options T&S, Equity T&S, Sweeps, Blocks, Chains, Watchlist.

## Related backend repos
- `mankan1/tradeflashflow` — WebSocket backend server (Railway: 3bba5ecc, service tradeflashflow)
- `mankan1/tradeflash` — data proxy server (Railway: 3bba5ecc, service tradeflash)

## Key file
- `src/AppTabs.tsx` — tab navigator; web-only backlinks footer added here

## Backlinks
Persistent footer bar (Platform.OS === 'web') linking to [winstockoptions.com](https://winstockoptions.com).
