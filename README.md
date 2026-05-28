# Emoji Translator 🌐

A fun web app that translates text into emojis (and back) using the Claude AI API.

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

This version of the app is fully static-friendly: it uses a built-in offline translation fallback for both text→emoji and emoji→text. That means it works on GitHub Pages and other static hosts without a backend.

If you want richer AI translations, you can still run the optional local server with an Anthropic key.

## Tech Stack

- HTML5
- CSS3 (animations, CSS variables)
- Vanilla JavaScript (async/await, fetch API)
- Claude AI API (claude-sonnet-4-20250514)

## Setup

1. Clone the repo
2. Install dependencies:

```bash
npm install
```

3. Start the local server:

- macOS / Linux:

```bash
ANTHROPIC_API_KEY=your_key_here npm start
```

- Windows (PowerShell):

```powershell
$env:ANTHROPIC_API_KEY='your_key_here'; npm start
```

If you don't set `ANTHROPIC_API_KEY`, the server will run with a local offline fallback for translations.

When deployed as a static site (for example on GitHub Pages), the app also uses the built-in offline fallback instead of calling `/api/translate`.

Open `http://localhost:3000` in your browser to use the app.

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
