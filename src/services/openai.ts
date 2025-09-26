import axios from 'axios';

// Backend server URL
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5001';

// Check if we should use backend
const USE_BACKEND = process.env.REACT_APP_USE_BACKEND !== 'false';

export const generateAISuggestion = async (prompt: string, currentValue?: string): Promise<string> => {
  if (!USE_BACKEND) {
    throw new Error('Backend is required for OpenAI API calls');
  }

  try {
    console.log('Making request to OpenAI via backend server...');

    const response = await axios.post(`${BACKEND_URL}/api/generate-suggestion`, {
      prompt,
      currentValue
    }, {
      timeout: 30000, // 30 second timeout for real API calls
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('OpenAI response received via backend:', response.data);
    return response.data.suggestion || 'Unable to generate suggestion';

  } catch (error: any) {
    console.error('OpenAI API Error:', error);

    // Handle different types of errors with specific messages
    if (error.response) {
      const { status, data } = error.response;
      console.error('API Error Response:', data);

      if (status === 429) {
        throw new Error('OpenAI rate limit exceeded. Please add a payment method to your OpenAI account or try again later.');
      } else if (status === 401) {
        throw new Error('Invalid OpenAI API key. Please check your API key configuration.');
      } else if (status === 403) {
        throw new Error('OpenAI API access forbidden. Please verify your account and billing setup.');
      } else if (status >= 500) {
        throw new Error('OpenAI service temporarily unavailable. Please try again in a moment.');
      } else {
        throw new Error(`OpenAI API error: ${data.error || 'Unknown error'}`);
      }
    } else if (error.request) {
      throw new Error('Cannot connect to backend server. Please ensure the backend is running on port 5001.');
    } else {
      throw new Error('Failed to generate AI suggestion. Please try again.');
    }
  }
};