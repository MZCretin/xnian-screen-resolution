# Screen Resolution

Read your screen size, browser viewport, aspect ratio and device pixel ratio. Compare CSS dimensions with an estimate of the scaled pixel grid.

**[Try the live online demo](https://xnian.app/tests/screen-resolution/?utm_source=github&utm_medium=referral&utm_campaign=screen_resolution)**

## Run locally

Download this repository, extract it, and serve its directory with Python 3.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. Keep all repository files together. The application is ready to use without a build step. A current browser is required. Camera and microphone tools require browser permission and a secure origin such as localhost or HTTPS. Video features depend on browser codec support and available memory.

## Source

- index.html contains the English interface.
- app.js contains the readable application logic and bundled dependencies.
- styles.css contains the responsive styling.

## Privacy

Files are processed on your device. The standalone tool contains no analytics or upload endpoint. Demo links open XNian Studio with GitHub referral parameters.

## How to read your screen size

1. **Check the screen reading.** The first pair is the width and height reported by your browser in CSS pixels. Compare it with your display settings.
2. **Resize the window.** The viewport shows the area available to the page. Compare it with the screen to see how much room the window and toolbars occupy.

## Frequently asked questions

### Is the estimate my native resolution?

It multiplies the screen dimensions by the device pixel ratio. Zoom, operating system scaling and privacy settings can change the result. Check the monitor specifications for the native mode.

### Which monitor am I measuring?

Move the browser fully onto the intended display. If the numbers do not change, reload the page there.

## License

MIT © 2026 MZCretin. See [LICENSE](LICENSE).
