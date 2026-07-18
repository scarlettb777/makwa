# Little Brown Bear Forest Adventure

A lightweight offline PWA built with plain HTML, CSS, and JavaScript. Hold the on-screen direction buttons, use the arrow keys, or press A/D to help the bear find all three fireflies. The bear uses a true four-frame quadruped walk cycle with alternating front and hind leg poses.

## Run it

Service workers require a secure web origin. Upload this folder to any HTTPS static host (including GitHub Pages), or test it locally with a small web server rather than opening `index.html` directly as a `file://` URL.

For example, from this folder:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080` once while online. After the first successful load, the installed game works offline.

## Install on iPhone or iPad

Open the hosted game in Safari, tap **Share**, choose **Add to Home Screen**, and launch it from the new icon. The layout, controls, and JavaScript avoid features that would exclude iOS 12.

## Files

- `index.html` — game screen and accessible controls
- `game.css` — responsive watercolor presentation and animations
- `game.js` — movement, frame-by-frame walking, keyboard/touch input, scoring, and install handling
- `sw.js` — offline cache
- `manifest.webmanifest` — PWA metadata and icons
- `assets/` — watercolor forest and four transparent walk-cycle frames
