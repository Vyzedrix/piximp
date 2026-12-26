# Piximp Faction War leaderboard (free, no signups)
- Host page free: GitHub Pages / Cloudflare Pages.
- Tiny API free: Cloudflare Workers + KV (free tier).
  - POST /api/submit : verify Rogue Seal signature, reject reused code id, add wins to faction total.
  - GET /api/totals : {Guardians:n, Rogue:n}
- Anonymous: code carries faction/wins/losses/title/gen only. No accounts, no names.
- Homepage bar updates constantly; basement bettors welcome.
