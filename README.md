# BrainScore™

Cognitive credit system: train your brain, track your score, chat with Brainly. Day‑1 launch ready for web (PC), iOS, and Android.

## Features

- **Dashboard** — Live BrainScore index, cognitive battery, fatigue, focus intel
- **Games** — Reaction Pulse, Memory Flash, Logic Snap, Color Match, Sequence Tap, Word Scramble
- **Gauntlet** — Timed trivia, 3 strikes, 50+ questions
- **Brainly** — AI companion chat (advice, roasts, motivation, score talk)
- **BrainScore Plus** — $2.99/month: unlimited history, CSV export, extra games, more

## Launch checklist

### 1. Stripe (Payments)

1. Create a [Stripe](https://stripe.com) account.
2. In Dashboard: **Products** → Create product “BrainScore Plus”, add price **$2.99/month** recurring.
3. **Payment Links** → Create link for that price. Set **Success URL** to:  
   `https://yourdomain.com/index.html?plus=success`  
   (Use your real domain; for local testing use a tunnel like ngrok or your deployed URL.)
4. In `index.html`, find `STRIPE_PLUS_PAYMENT_LINK` and replace the placeholder with your Payment Link URL (e.g. `https://buy.stripe.com/...`).
5. For production, verify subscriptions server-side (e.g. Stripe webhooks + your backend) and set Plus status from your API instead of only `?plus=success`.

### 2. PWA (Install on phones / desktop)

- **Icons:** Add `icon-192.png` and `icon-512.png` (or update `manifest.json` to your paths). Without them, “Add to Home Screen” may still work with a default icon.
- **HTTPS:** Required for service worker and install prompt. Use your host’s SSL or a tunnel for testing.
- **Scope:** App is built to run at site root or in a subfolder; `manifest.json` and `sw.js` use `./` paths.

### 3. Deploy

- Upload the repo (at least `index.html`, `manifest.json`, `sw.js`, and icons if used) to any static host: Netlify, Vercel, GitHub Pages, S3, etc.
- Set the correct **Success URL** in Stripe to your live URL (e.g. `https://yoursite.com/index.html?plus=success`).

### 4. iOS / Android

- **Web:** Open the site in Safari (iOS) or Chrome (Android). Use “Add to Home Screen” for an app-like experience. The app is responsive and touch-friendly.
- **Native wrapper (optional):** Use [Capacitor](https://capacitorjs.com) or similar to wrap the same web app and publish to App Store / Play Store.

## Demo mode

If `STRIPE_PLUS_PAYMENT_LINK` is left as the placeholder (`test_xxx`), clicking “Subscribe with card” activates Plus locally (no redirect). Replace with a real Stripe link for real payments.

## Files

- `index.html` — Single-page app (HTML, CSS, JS)
- `manifest.json` — PWA manifest
- `sw.js` — Service worker (offline shell)
- `icon-192.png` / `icon-512.png` — Optional PWA icons

## Disclaimer

BrainScore is a cognitive training and gaming prototype, not a medical or clinical tool. Use for demos, interviews, and product use only.
