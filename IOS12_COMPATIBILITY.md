# iPhone 5s / iOS 12.5.x compatibility build

This build keeps the same artwork, full-screen canvas, title composition, map, HUD, dialogs, music, saves, and controller layout while supporting the legacy WebKit engine in iOS 12.5.7 and iOS 12.5.8.

## Compatibility work included

- Removed JavaScript syntax that iOS 12 cannot parse, including optional chaining and nullish coalescing.
- Added local polyfills for `Object.fromEntries`, `Promise.allSettled`, `Element.append`, `Element.replaceChildren`, and older DOM collection iteration.
- Added Touch Events for the D-pad and A/B/MENU controls because iOS 12 does not provide Pointer Events.
- Added a live `window.innerHeight`/`window.innerWidth` viewport lock to avoid legacy `100vh` and orientation-resize errors.
- Added fallbacks for `inset`, `clamp()`, `min()`, `max()`, dynamic viewport units, Grid `gap`, intrinsic widths, alignment keywords, and prefixed backdrop filtering.
- Prevented page zoom, text callouts, selection, drag behavior, and gameplay scrolling.
- Updated the offline cache to `little-bear-words-home-v13-ios12` so older cached files are replaced.

## Install on iPhone 5s

1. Host the extracted `game` folder over HTTPS.
2. Open the site in Safari while online and wait until the Tatawaw Teachings loading screen finishes.
3. Tap **Share → Add to Home Screen**.
4. Launch the Home Screen app once while online so every world, sprite atlas, font, and script is cached.
5. The app can then be launched offline.

When replacing an older hosted build, open the site in Safari once and reload it before launching the Home Screen version. This lets the v13 service worker replace the previous cache.

## Validation completed

The build was exercised at the iPhone 5s CSS viewport sizes of 568×320 landscape and 320×568 portrait. The boot screen completed, the title screen filled the viewport, the journey map opened, an arena launched, gameplay rendered, legacy touch movement changed the canvas, and the legacy MENU touch action opened the pause screen without runtime errors.
