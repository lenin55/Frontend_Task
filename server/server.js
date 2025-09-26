require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // React app URL
  credentials: true
}));
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// OpenAI API endpoint for generating suggestions
app.post('/api/generate-suggestion', async (req, res) => {
  try {
    const { prompt, currentValue } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    console.log('Received request for AI suggestion:', { prompt: prompt.substring(0, 50) + '...' });

    const systemPrompt = `You are an AI assistant helping people write descriptions for social support applications. 
    Provide helpful, empathetic, and professional text that accurately describes their situation as them. 
    Keep responses concise but detailed enough to be useful for their application as them.
    Write in first person and be respectful of their circumstances.`;

    const userPrompt = currentValue 
      ? `${prompt} Here's what I have so far: "${currentValue}". Please improve or expand on this.`
      : prompt;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const suggestion = completion.choices[0]?.message?.content?.trim();
    
    if (!suggestion) {
      throw new Error('No suggestion generated');
    }

    console.log('Successfully generated AI suggestion');
    res.json({ suggestion });

  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    
    // Provide specific error messages
    let errorMessage = 'Failed to generate AI suggestion';
    let statusCode = 500;

    if (error.status === 401) {
      errorMessage = 'Invalid API key';
      statusCode = 401;
    } else if (error.status === 429) {
      errorMessage = 'Rate limit exceeded or quota exhausted';
      statusCode = 429;
    } else if (error.status >= 500) {
      errorMessage = 'OpenAI service temporarily unavailable';
      statusCode = 503;
    }

    res.status(statusCode).json({ 
      error: errorMessage,
      details: error.message 
    });
  }
});

// Test OpenAI connection endpoint
app.get('/api/test-openai', async (req, res) => {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: 'Say "API connection successful"' }],
      max_tokens: 10,
    });

    res.json({ 
      success: true, 
      message: completion.choices[0]?.message?.content 
    });
  } catch (error) {
    console.error('OpenAI test failed:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🤖 OpenAI test: http://localhost:${PORT}/api/test-openai`);
});