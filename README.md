# Vaani AI — English ↔ Malayalam Language Companion

A mobile-first installable Progressive Web App (PWA) built with HTML, CSS, Bootstrap and vanilla JavaScript.

## Features
- English ↔ Malayalam translation with long text split into smaller requests; the app no longer imposes a 5,000-character input cap.
- Voice recognition and read-aloud where supported by the browser/device.
- Camera capture and OCR for English and Malayalam.
- Manglish writing: type Malayalam using English letters and convert it into Malayalam script.
- A bundled 1,000-word English vocabulary library. Search or choose a random word; Malayalam meanings are fetched when selected and cached in the current session.
- Daily word, vocabulary practice, favourites and translation history.
- History has no delete or clear-history controls.
- Light/dark theme, responsive bottom navigation and PWA install support.
- AdiInnovation branding in the header/footer.

## Translation quota note
The text box has no fixed character limit. Long text is split into provider-sized chunks and translated sequentially. However, the free MyMemory demonstration endpoint has its own external usage limits and availability restrictions. The app cannot remove those provider-side limits. For dependable high-volume or truly unlimited-by-app translation, connect a paid translation provider through your own backend/serverless function. Keep API credentials on the server, never in browser JavaScript.

## Manglish note
Manglish conversion uses Google's online transliteration endpoint. It needs an internet connection and may offer alternate spellings or require correction for names and unusual words.

## Vocabulary note
The 1,000-word library is bundled locally. Malayalam meanings are retrieved on demand through the configured translation provider, so meanings need an internet connection the first time they are requested. This avoids shipping potentially inaccurate manually generated translations.

## Install as an app
Deploy the folder to an HTTPS host. Then:
- **Android / Chrome:** open the site and tap **Install app** in Vaani AI, or use the browser menu → Install app / Add to Home screen.
- **iPhone / iPad:** open in Safari → Share → Add to Home Screen.
- **Desktop Chrome / Edge:** use the Install icon in the address bar or the Vaani AI Install app button.

The app uses a web manifest and service worker. It is a PWA, not a native APK. To publish in Google Play, a wrapper such as Capacitor can be added and tested.

## Run locally
Use VS Code Live Server or run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`. Camera and microphone features require HTTPS or localhost.

## Privacy
Translation and Manglish text are sent to their respective online services. Translation history and favourites are stored locally in the browser. Do not submit confidential information.
