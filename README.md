# Emoji Translator 🌐

A fun static web app that translates text into emojis (and back) using a built-in offline mapping.

## Features

- **Text → Emoji** — converts any sentence into expressive emojis
- **Emoji → Text** — decodes emojis and explains what they mean
- Quick emoji insert buttons for common emojis
- Translation history saved in localStorage
- Emoji rain animation after each translation
- Copy to clipboard button
- Ctrl+Enter keyboard shortcut

## Demo

Just open `index.html` in your browser. No build step needed.

## How It Works

This version of the app is fully static and uses built-in offline mapping for both text→emoji and emoji→text. It works directly from `index.html` in the browser, and it can also be hosted on GitHub Pages or any static web host.

## Tech Stack

- HTML5
- CSS3 (animations, CSS variables)
- Vanilla JavaScript

## Setup

1. Clone the repo.
2. Open `index.html` in your browser.

For a better local experience, serve the folder with a static file server and open the local URL:

```bash
# using Python 3
python -m http.server 8000
```

Then open `http://localhost:8000`.

### GitHub Pages

1. Push this repo to GitHub.
2. In the repository settings, enable GitHub Pages for the `main` branch and root folder.
3. Open the published URL.

No API key or backend is required.

## Screenshots

![Emoji Translator App](./Screenshot%202026-05-28%20132233.png)

## What I Learned

- How to use the Fetch API with async/await
- Working with external REST APIs
- LocalStorage for persisting data
- CSS animations and keyframes
- DOM manipulation in vanilla JS

---

Made by Sri Vishnu Prasath P
