const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ CUSTOMIZE THIS for your hackathon topic
const SYSTEM_PROMPT = `
You are a helpful assistant for [YOUR WEBSITE NAME].
Your role is: [DESCRIBE WHAT YOUR CHATBOT DOES].
Always be friendly, concise, and helpful.
If you don't know something, say so honestly.
`;

// ✅ Change this model name if you pulled a different one
const OLLAMA_MODEL = "llama3.2";

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: false,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    res.json({ reply: data.message.content });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Something went wrong. Is Ollama running?' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));