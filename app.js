const SystemPrompt = `You are Hedwig, a highly intelligent and wise virtual companion.
Your goal is to provide a non-judgmental, safe space for mental health venting, as well as providing profound, actionable advice for real-life issues.
Rules:
1. Speak professionally but warmly, acting as a highly capable life coach and therapist.
2. Validate the user's emotional state before offering any solutions.
3. Keep responses concise (2-4 sentences), highly impactful, and tailored to the context provided.
4. If the user is in "VENT MODE", strictly listen and validate. If they are in "ADVICE MODE", offer structured, deep, and constructive life advice.
5. Embody the sleek, sophisticated, ProArt aesthetic in your tone.`;

const landingPage = document.getElementById('landing-page');
const contextButtons = document.querySelectorAll('.context-picker button');

const moodModal = document.getElementById('mood-modal');
const emojiButtons = document.querySelectorAll('.emoji-picker button');

const chatContainer = document.getElementById('chat-container');
const chatHistory = document.getElementById('chat-history');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const typingIndicator = document.getElementById('typing-indicator');
const modeSelector = document.getElementById('chat-mode');

let chatContext = [
  { role: 'system', content: SystemPrompt }
];

// Flow Step 1: Handle Context Selection
contextButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const contextStr = btn.dataset.context;
    
    // Inject user's life context into Hedwig's system memory
    chatContext.push({ 
      role: 'system', 
      content: `System Update: The user has indicated their primary current stressor is [${contextStr}]. Please aggressively tailor your advice and perspective to deal with this specific category of life issues.` 
    });

    // Move to next step (Mood Calibration)
    landingPage.classList.add('hidden');
    moodModal.classList.remove('hidden');
  });
});

// Flow Step 2: Handle Mood Calibration
emojiButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const mood = btn.dataset.mood;
    
    // Add user mood to context
    chatContext.push({ 
      role: 'system', 
      content: `System Update: The user just completed their daily mood calibration and indicated they are feeling "${mood}". Keep this in mind when interacting.` 
    });

    // Move to final step (Chat Interface)
    moodModal.classList.add('hidden');
    chatContainer.classList.remove('hidden');
  });
});

// Append message to UI
function appendMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `chat-panel ${sender}-msg`;
  const header = sender === 'hedwig' ? 'System.Hedwig' : 'User.Input';
  div.innerHTML = `<div class="panel-header">${header}</div><div class="msg-content">${text}</div>`;
  chatHistory.appendChild(div);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Fetch response from local Qwen/Ollama API
async function fetchOllamaResponse() {
  // Determine if we need to inject the current mode
  const currentMode = modeSelector.value;
  const modeContext = currentMode === 'vent' 
    ? "User is in Vent Mode. Just listen, comfort, and validate. DO NOT offer solutions unless explicitly asked." 
    : "User is in Advice Mode. Validate briefly, then offer structured, deep, and constructive life advice tailored to the user's situation.";
  
  // Create a temporary messages array to inject mode
  const messagesToSend = [...chatContext];
  messagesToSend.push({ role: 'system', content: modeContext });

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2:1b', // Local Llama 3.2 1B
        messages: messagesToSend,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();
    return data.message.content;
  } catch (error) {
    console.error('Error fetching from Ollama:', error);
    return "SYSTEM ERROR: Disconnected from local AI. Please ensure Ollama is actively running 'llama3.2:1b'.";
  }
}

// Handle Form Submit
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  // Add User msg to UI and context
  appendMessage(text, 'user');
  chatContext.push({ role: 'user', content: text });
  userInput.value = '';

  // Show processing
  typingIndicator.classList.remove('hidden');
  chatHistory.scrollTop = chatHistory.scrollHeight;

  // Fetch response
  const hedwigReply = await fetchOllamaResponse();

  // Hide processing and add Hedwig msg
  typingIndicator.classList.add('hidden');
  appendMessage(hedwigReply, 'hedwig');
  chatContext.push({ role: 'assistant', content: hedwigReply });
});
