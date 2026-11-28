# NULLVEIL AI v3.0

Local web interface, adapted to Solana. No real AI inference, API keys, dependencies or payments.

## Start (Windows / macOS / Linux)

Install Node.js 22 LTS (Node 18+ also supported). Extract the ZIP, open a terminal in `nullveil-v3`, then run:

```sh
npm test
npm start
```

Open http://localhost:3000. Set `PORT` to override the port for hosting. The Node server binds to 0.0.0.0. No npm install is required.

## Configuration

Edit `public/config.js` to configure the official token. `mint` is the Solana token mint and is displayed in full in the header. `pumpfunUrl` accepts the full official HTTPS Pump.fun coin URL and is used by both Pump.fun and Chart; if empty, the coin URL is derived from the mint. Solscan is always derived from the mint. `x`, `telegram`, `github` are optional HTTPS social links. Do not enter a private key or seed phrase. Without a mint the interface shows a pending contract. The chart remains illustrative even after configuring a mint. Phantom connection is optional; it requests only the public key. No signature, transaction, custody, staking or payouts are implemented.

## Features and architecture

- `public/index.html`: responsive landing, local chat, models, inspector, privacy, token, chart, credits, ledger, proof, roadmap and FAQ.
- `public/style.css`: gradient glass panels, lighting, dimensional stage and responsive styling.
- `public/avatar.svg`: original high-resolution scalable illustration with a 3D-rendered aesthetic (not a WebGL mesh). `logo.svg`: separate brand mark.
- `public/flight.js`: a single floating companion travels between nine alternating desktop docking positions, fades and blurs in transit, reverses on upward scroll and respects reduced-motion settings. Anchors are measured again after resizing/content changes.
- `public/app.js`: local rule-based simulated chat with typing effect, model directory, request preview, usage export, optional wallet, synthetic chart, credit calculator, FAQ.
- `server.mjs`: minimal static server. `test.mjs`: built-in Node tests.

Chat text is in page memory only. Reload clears chat and session records. Model names are labels for local response styles, not actual inference providers. The chart, credit calculation and proposed fees are illustrative; no real rewards are recorded. The hosting server still receives ordinary HTTP requests for assets.

## Tests performed

Node static route and no remote inference tests; JavaScript syntax checks. Chromium tests using inlined local assets (direct localhost navigation was blocked by the test environment): chat, search, inspector, credit calculation, FAQ, single floating avatar, mobile viewport width, scroll transition. Real Phantom connection not tested; requires the extension and user approval.
