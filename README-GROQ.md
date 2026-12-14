# CareerAI — Groq AI setup

## Requirements
- Node.js 18 or newer
- A Groq API key from https://console.groq.com/keys

## Setup
1. Open this folder in VS Code.
2. Open `.env` in the project root.
3. Paste your key after `GROQ_API_KEY=`. Do not put the key in React files or share it publicly.
4. In the VS Code terminal, run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the Vite URL printed in the terminal (normally http://localhost:5173). The API server runs on port 5000.

## AI features connected to Groq
- Resume analysis: extracts text from PDF, DOCX, and TXT files, then sends the extracted text to Groq.
- Interview question generation: requests a fresh set of questions from Groq when a session starts.
- Interview evaluation: scores each response for technical correctness (40%), relevance (25%), clarity (20%), and examples (15%). Empty answers receive zero. The old word-count-based scoring fallback has been removed.

## Troubleshooting
- If the server says `GROQ_API_KEY is not configured`, check `.env` and restart `npm run dev`.
- If Groq returns an authentication or model error, verify the key is active and the model name in `.env` is available to your Groq account.
- If a PDF is scanned/image-only, text extraction may fail; use an OCR/text-enabled PDF or DOCX/TXT.
- Keep `.env` private. Do not commit it to GitHub.
