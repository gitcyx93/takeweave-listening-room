# Takeweave Listening Room

[简体中文](README.md) · English · [日本語](README.ja.md)

A standalone listening room with fifteen original sample files in five groups: device recording, Takeweave output and a studio reference. Compare tracks with a waveform, playback controls and a blind test. You can also select a local file or record in the browser to analyse it locally. The interface supports Chinese, English and Japanese.

**This is a listening and recording-analysis frontend, not the Takeweave restoration model, Mac app or inference service.** The browser does not perform restoration. Microphone recording requires permission and localhost or HTTPS.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
# Open http://localhost:4321/
npm run build
npm run preview
```

Deploy the complete `dist/` directory on a static host. Set `PUBLIC_SITE_URL` to the deployment origin if you need canonical URLs. Keep the bundled `/audio/takeweave/` assets; a single downloaded HTML file cannot play the samples on its own.

The language dictionary lives in `src/components/takeweave/i18n.ts`. Audio and licensing are unchanged; see the [original README](README.md) for migration provenance and scope.
