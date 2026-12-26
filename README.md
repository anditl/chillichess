# Blundr

Blundr is a simple, installable chess web app. It includes opponent search, private invite-code games, a computer opponent, puzzles, PGN analysis, local profiles, ratings, and game export.

## Open and install

Publish the complete folder over HTTPS. On supported browsers, choose **Install app** to add Blundr to a phone or computer. On iPhone or iPad, open Blundr in Safari, tap **Share**, then **Add to Home Screen**. You can use Blundr in the browser without installing it.

The app shell is cached after the first visit. Online games and opponent search still need an internet connection. The engine and puzzle data are cached after they are first used.

## Publish

Upload the folder containing `index.html` to a static HTTPS host such as Netlify or GitHub Pages. Keep the files together and make sure `index.html` is at the published root.

`config.js` uses the unique app ID `blundr-static-v1`. All Blundr players must use the same published version and app ID. Opponent search uses public Nostr relays, and moves are sent over WebRTC. Connection quality depends on the relays and the players’ networks. Any TURN credentials in `config.js` are visible to visitors; do not put private, long-lived credentials there.

Connect a custom domain through your hosting provider’s domain settings. This project has no old CNAME mapping.

## Licenses

Open `licenses.html` on the site or read `THIRD_PARTY_NOTICES.md`. Full license texts are in `LICENSE` and `licenses/`. The Lichess puzzle data is CC0. Chess sounds are generated in the browser; Blundr contains no Chess.com audio files.

## Project files

- `index.html`, `style.css`, `config.js` — page, layout, and settings
- `app.js` — the published app
- `src/` and `build.mjs` — JavaScript source and build script
- `manifest.webmanifest`, `pwa.js`, `sw.js`, `icons/` — app installation and cache
- `licenses.html`, `LICENSE`, `licenses/` — license information

Profiles and ratings are stored in each player’s browser. There are no central accounts or database.