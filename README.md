# AINORX web (React + Vite)

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/

Deploy: push to GitHub, then Cloudflare Pages -> build command `npm run build`, output directory `dist`.

## Live data
The home page map loads the CISA Known Exploited Vulnerabilities catalog (CC0 / public domain) from the official
CISA GitHub mirror on every visit. If the request fails it shows a small offline sample and labels it so.
Real-time attack telemetry (which country attacks which) is proprietary; add a licensed feed through a backend API if the client needs it.

## Placeholders to replace with client content
Services, products, articles, research and careers texts live in `src/data/content.js` (English, Tamil, Arabic).
