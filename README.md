# Vaani AI — English ↔ Malayalam Translator

A mobile-first progressive web app built with HTML, CSS, Bootstrap 5 and vanilla JavaScript.

## Features included
- English ↔ Malayalam text translation using a configurable MyMemory demo endpoint.
- Language swap, copy, paste, clear, listen and favourite actions.
- Browser speech recognition where supported, with translation and read-aloud.
- Camera capture and image upload.
- Tesseract.js OCR configured for English and Malayalam (`eng+mal`).
- Translation history and favourites stored locally in the browser.
- Vocabulary practice and a small quiz.
- Light/dark theme.
- PWA manifest and service worker for installability and caching of core app files.

## Important service notes
This is a working starter project, not a guarantee of production-grade translation or speech recognition.

**Translation:** The default MyMemory endpoint is a public demonstration service with usage limits, availability constraints and privacy considerations. Do not send confidential or sensitive content. For a public production app, create a backend/serverless proxy and connect a provider such as Google Cloud Translation or another service under your own account. Never place private API keys in browser JavaScript.

**OCR:** Tesseract.js downloads OCR language data the first time it is used. English and Malayalam language data are requested. OCR quality depends on image clarity, lighting, page angle, font and language data availability. Proofread the extracted text before translating.

**Voice:** Web Speech API support differs by browser, operating system and installed speech services. Chrome on Android is a useful first test. Malayalam speech recognition or Malayalam voices may not be available on every device. A cloud speech-to-text / text-to-speech provider may be needed for consistent production support.

**Camera and microphone:** Browser camera/microphone permissions require HTTPS or `localhost`. Opening `index.html` directly using `file://` may prevent these features from working.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start a local server. For example, install the VS Code Live Server extension and choose **Open with Live Server**.
4. Open the local HTTPS/localhost URL in Chrome.
5. Allow camera and microphone permissions when prompted.

Alternative with Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Translation provider configuration
Edit `js/translator.js`. The included MyMemory endpoint is configured as a no-key demo. For production, replace the request logic with a call to your own backend endpoint, for example `/api/translate`. The backend should store provider credentials in environment variables and validate requests, rate-limit usage and handle errors.

## Android installation
1. Deploy the app to an HTTPS host (or use a local HTTPS development environment).
2. Open the deployed URL in Chrome on Android.
3. Open the browser menu and choose **Install app** or **Add to Home screen**.
4. The app can then launch in a standalone app-like window.

A PWA is not the same as a native Android APK. To publish through Google Play, consider wrapping the web app with Capacitor, then test camera, permissions, offline behavior and store requirements.

## Project structure
```text
vaani-ai/
  index.html
  manifest.webmanifest
  service-worker.js
  README.md
  css/
    style.css
    responsive.css
  js/
    app.js
    translator.js
    voice.js
    camera.js
    ocr.js
    speech.js
    history.js
  assets/
    icons/
```

## Privacy
History and favourites are saved in localStorage on the current browser/device. They are not automatically synced between devices. Translation text is sent to the configured translation provider. OCR is performed in the browser after Tesseract.js and language data are downloaded. Review the privacy terms of any provider you configure.


## AdiInnovation branding
The header and footer include the AdiInnovation wordmark, with an enlarged red **V** in `adiinnoVation` and `www.adiinnovation.com` beneath it. The wordmark is built with HTML/CSS so it stays crisp and responsive.
