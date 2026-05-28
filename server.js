const express = require('express');
let fetchImpl = globalThis.fetch || null;
try {
  if (!fetchImpl) fetchImpl = require('node-fetch');
} catch (e) {
  // node-fetch not installed; we'll surface helpful error later if needed
}
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || '';
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

const wordToEmoji = {
  love: '❤️',
  pizza: '🍕',
  beach: '🏖️',
  party: '🎉',
  fire: '🔥',
  money: '💰',
  music: '🎵',
  travel: '✈️',
  movie: '🎬',
  coffee: '☕',
  happy: '😀',
  sad: '😢',
  cool: '😎',
  ok: '👍',
  home: '🏠',
  food: '🍽️',
  cat: '🐱',
  dog: '🐶',
  sleep: '😴'
};

const emojiToPhrase = {
  '😀': 'happy',
  '❤️': 'in love',
  '🍕': 'pizza',
  '🏖️': 'at the beach',
  '🎉': 'celebrating',
  '🔥': 'excited',
  '💰': 'money',
  '🎵': 'music',
  '✈️': 'traveling',
  '🎬': 'watching a movie',
  '☕': 'drinking coffee',
  '😢': 'feeling sad',
  '😎': 'feeling cool',
  '👍': 'giving a thumbs up',
  '🏠': 'at home',
  '🍽️': 'eating',
  '🐱': 'a cat',
  '🐶': 'a dog',
  '😴': 'sleepy'
};

function simpleTextToEmoji(text) {
  const normalized = text.toLowerCase().replace(/[^\w\s]/g, ' ');
  const words = normalized.split(/\s+/).filter(Boolean);
  const emojis = words.map(word => wordToEmoji[word] || '').filter(Boolean);
  return emojis.length ? [...new Set(emojis)].join(' ') : '🙂';
}

function simpleEmojiToText(input) {
  const chars = [...input.matchAll(/(\p{Extended_Pictographic})/gu)].map(m => m[0]);
  const phrases = chars.map(emoji => emojiToPhrase[emoji] || emoji);
  if (!phrases.length) {
    return 'Could not decode these emojis. Try simpler emoji combinations.';
  }
  return `It looks like ${phrases.slice(0, 6).join(', ')}.`;
}

function extractQuotedText(prompt, label) {
  const regex = new RegExp(`${label}:\\s*"([^"]*)"`, 'i');
  const match = prompt.match(regex);
  return match ? match[1] : prompt;
}

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/translate', async (req, res) => {
  const payload = req.body;

  if (!payload || !payload.model || !payload.messages) {
    return res.status(400).json({ error: 'Missing required request body fields.' });
  }

  const prompt = payload.messages[0]?.content || '';

  // If no ANTHROPIC key present, use local fallback logic
  if (!ANTHROPIC_API_KEY) {
    const userText = extractQuotedText(prompt, 'Text');
    const userEmojis = extractQuotedText(prompt, 'Emojis');
    const result = prompt.includes('Translate this text')
      ? simpleTextToEmoji(userText)
      : simpleEmojiToText(userEmojis);

    return res.json({ content: [{ text: result }] });
  }

  // Ensure fetch implementation exists
  if (!fetchImpl) {
    return res.status(500).json({ error: 'Server fetch not available. Install node-fetch or use Node 18+.' });
  }

  try {
    const apiResponse = await fetchImpl(ANTHROPIC_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ANTHROPIC_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const data = await apiResponse.json();
    return res.status(apiResponse.ok ? 200 : apiResponse.status).json(data);
  } catch (error) {
    console.error('Anthropic proxy error:', error);
    return res.status(502).json({ error: 'Unable to reach Anthropic API.' });
  }
});

app.listen(PORT, () => {
  console.log(`Emoji Translator server running at http://localhost:${PORT}`);
  if (!ANTHROPIC_API_KEY) {
    console.log('No ANTHROPIC_API_KEY found. Local fallback translation is enabled.');
  }
});
