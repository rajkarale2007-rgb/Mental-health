# Hedwig AI - Intelligent Mental Health Companion 🦉

A sleek, premium, professional-grade mental health and life advice web application. The frontend is heavily inspired by the sophisticated dark-mode aesthetic of Asus ProArt, and the backend is powered securely and entirely locally using your own machine and **Llama 3.2 (1B)**.

## Features
- **Contextual Awareness**: Choose between *Academic Stress*, *Personal Relationships*, or *General Overload* before initializing to seamlessly inject context into the AI.
- **Daily Mood Calibration**: A quick intercept to log your current emotional state for a tailored response.
- **Vent & Advice Modes**: The UI features an active mode toggle telling the AI to either simply validate and listen, or provide deep, actionable life coaching.
- **100% Local Privacy**: Your thoughts and chats never leave your machine. The frontend pulls directly from local background inference.

## Tech Stack
- HTML5
- Vanilla CSS (`Inter` & `Montserrat` typography)
- Vanilla JavaScript
- API Integration: Native `fetch` handling local LLM endpoints

## How to Run It Locally

Since this app prioritizes 100% local privacy, the AI runs entirely on your own local hardware. 

1. Install [Ollama](https://ollama.com/) (An open-source tool to run LLMs locally).
2. Open a terminal and start the Llama 3.2 (1B) model in the background:
   ```bash
   ollama run llama3.2:1b
   ```
3. Open a second terminal, navigate to this project, and start a local web server (needed to bypass browser CORS restrictions when talking to localhost APIs):
   ```bash
   # If you have Python installed:
   python -m http.server 8000
   ```
4. Open your browser and navigate to `http://localhost:8000` to begin calibrating with Hedwig.

## Using a Different AI Model

This application is designed to be highly modular. By default, it uses `llama3.2:1b`, but it will natively work with **any model** available on Ollama! 

To switch to a different model:
1. Download running your desired model in Ollama (e.g., `ollama run mistral` or `ollama run qwen`).
2. Open `app.js` in a text editor.
3. Locate the `fetchOllamaResponse()` function (around line 63).
4. Change the `model:` string to match your new model:
   ```javascript
   model: 'mistral', // Change this to any model you have downloaded!
   ```
5. Refresh the page, and Hedwig will now be powered by your new model.
