# Social Support Portal - Backend Server

This backend server handles OpenAI API calls securely for the Social Support Portal React application.

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Environment Configuration
The `.env` file is already configured with your OpenAI API key. Make sure it contains:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

### 3. Start the Server
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

### 4. Test the Server
Once running, you can test the endpoints:

- **Health Check**: http://localhost:5000/health
- **OpenAI Test**: http://localhost:5000/api/test-openai

## API Endpoints

### POST /api/generate-suggestion
Generates AI suggestions for form fields.

**Request Body:**
```json
{
  "prompt": "Help me describe my financial situation",
  "currentValue": "Optional existing text"
}
```

**Response:**
```json
{
  "suggestion": "Generated AI text suggestion"
}
```

### GET /api/test-openai
Tests the OpenAI API connection.

**Response:**
```json
{
  "success": true,
  "message": "API connection successful"
}
```

## Running Both Frontend and Backend

1. **Terminal 1 - Backend Server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Terminal 2 - React App:**
   ```bash
   cd ..  # Back to project root
   npm start
   ```

The React app will automatically use the backend server for AI suggestions instead of direct OpenAI calls.

## Benefits of This Setup

✅ **Security**: API key is kept on the server, not exposed in browser  
✅ **CORS Handling**: Proper cross-origin request handling  
✅ **Error Handling**: Better error management and fallbacks  
✅ **Rate Limiting**: Server can implement rate limiting if needed  
✅ **Monitoring**: Server logs all API usage for monitoring  

## Troubleshooting

- **Port 5000 in use**: Change PORT in `.env` file
- **CORS errors**: Check the origin setting in `server.js`
- **OpenAI errors**: Check your API key and account status