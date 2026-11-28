// Public token configuration. Never put private keys or API secrets here.
window.VEIL = {
  // Official Solana token mint (public contract address).
  mint: "CRppwnv8jq9mF271QrGb6Zng4NCMZ2Muw5hTydBWpump",
  // Paste the complete official Pump.fun coin URL here.
  // Used by both Pump.fun and Chart. Empty: derive the link from mint.
  pumpfunUrl: 'https://pump.fun/coin/CRppwnv8jq9mF271QrGb6Zng4NCMZ2Muw5hTydBWpump?highlight_callout=f19c6052-b9f0-467b-b554-a8cfe43acdaf',
  x: "",
  telegram: "",
  github: "",
  symbol: "VEIL",
  network: "Solana mainnet-beta"
};

// Resolve token destinations once from the same configuration.
window.resolveVeilLinks = function resolveVeilLinks(config) {
  const mint = String(config.mint || '').trim();
  const validMint = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint);
  const configured = String(config.pumpfunUrl || '').trim();
  const validPump = /^https:\/\/(?:www\.)?pump\.fun(?:\/[^\s\\]*)?$/i.test(configured);
  const pump = configured
    ? (validPump ? configured : '')
    : (validMint ? 'https://pump.fun/coin/' + encodeURIComponent(mint) : '');
  return {
    mint: validMint ? mint : '',
    pumpfun: pump,
    chart: pump,
    solscan: validMint ? 'https://solscan.io/token/' + encodeURIComponent(mint) : ''
  };
};
