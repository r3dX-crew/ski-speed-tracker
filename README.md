# Ski speed

A GPS boat speedometer for water-skiing on the Goukou river at Stilbaai. Plain HTML, CSS and JavaScript: no build step, no dependencies, works offline once opened.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (markup, styles and script in one file) |
| `sw.js` | Service worker: caches the page and fonts so it opens without signal |
| `manifest.webmanifest` | Lets the phone add it to the home screen as an app |
| `icon.svg` | Home-screen icon |
| `vercel.json` | Vercel headers (no caching of `sw.js` and `index.html`, so updates arrive) |

## Deploy on GitHub + Vercel

1. Create a new, empty repository on GitHub (for example `ski-speed`).
2. Unzip this folder, then from inside it:
   ```sh
   git init
   git add .
   git commit -m "Ski speed"
   git branch -M main
   git remote add origin https://github.com/<your-user>/ski-speed.git
   git push -u origin main
   ```
3. On vercel.com: Add New → Project → import the repository. Framework preset: **Other**. Leave the build command and output directory empty (the root is served as-is). Deploy.
4. Open the `https://....vercel.app` address on the phone, allow Location, and use the browser's "Add to Home Screen". GPS and the compass need HTTPS, which Vercel provides. Keep the phone's own orientation lock off: the app follows the phone, sideways or upright.

Every push to `main` redeploys automatically.

## Notes

- Two locked views: the speedo and the river map. Swipe sideways (or use the arrow keys on a laptop) to switch.
- Settings → Low power turns off the glow, birds and moving water and halves the drawing rate, for a phone that runs hot in the sun.
- Adding `?test=1` to the address shows a speed slider in place of GPS, for checking the dial indoors. It is not linked from the app.

- Tide, wind, and water and air temperature come from Open-Meteo in the browser; no keys needed.
- Settings (units, target speed, bands, locked view) are kept in the phone's local storage only.
- To force an update on a phone that already has the app: reload twice, or clear site data.
