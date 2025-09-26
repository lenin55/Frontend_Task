# Social Support Portal

A modern, responsive, multilingual (English/Arabic) government social support application with AI-powered writing assistance. Built with React and Node.js backend for secure OpenAI integration.

## ✨ Features

- **🧙‍♂️ Multi-step Form Wizard**: 3-step application process with animated progress tracking
- **🤖 AI Writing Assistance**: Secure OpenAI GPT-3.5-turbo integration via backend server
- **🌍 Multilingual Support**: English and Arabic (RTL) with react-i18next
- **📱 Responsive Design**: Modern UI that works on mobile, tablet, and desktop
- **♿ Accessibility**: WCAG compliant with ARIA roles and keyboard navigation
- **💾 Auto-Save**: Automatic progress saving with localStorage
- **✅ Form Validation**: Comprehensive validation with react-hook-form
- **🎨 Modern UI**: Professional government portal design with gradients and animations
- **🔒 Secure Architecture**: Backend server handles API keys securely

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI) v5
- **Form Handling**: React Hook Form
- **State Management**: React Context API
- **Internationalization**: react-i18next
- **HTTP Client**: Axios
- **Routing**: React Router DOM

### Backend
- **Runtime**: Node.js with Express
- **AI Integration**: OpenAI SDK v4
- **CORS**: Enabled for frontend communication
- **Environment**: dotenv for configuration

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or yarn
- **OpenAI API Key** (get from [platform.openai.com](https://platform.openai.com/api-keys))

### Installation & Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd social-support-portal
```

#### 2. Frontend Setup
```bash
# Install frontend dependencies
npm install

# Configure frontend environment
cp .env.example .env
# Edit .env file if needed (default values should work)
```

#### 3. Backend Setup
```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Configure backend environment
cp .env.example .env
# Edit .env file and add your OpenAI API key:
# OPENAI_API_KEY=your_actual_api_key_here
```

#### 4. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend App:**
```bash
# From project root
npm start
```

#### 5. Access the Application
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5001](http://localhost:5001)
- **Health Check**: [http://localhost:5001/health](http://localhost:5001/health)

## Form Structure

### Step 1: Personal Information
- Name, National ID, Date of Birth, Gender
- Address, City, State, Country
- Phone, Email

### Step 2: Family & Financial Info
- Marital Status, Number of Dependents
- Employment Status, Monthly Income
- Housing Status

### Step 3: Situation Descriptions (with AI Assistance)
- Current Financial Situation
- Employment Circumstances  
- Reason for Applying

## 🤖 AI Integration

The application features secure AI integration through a dedicated backend server:

### Architecture
- **Frontend**: Sends requests to backend server (no API keys exposed)
- **Backend**: Handles OpenAI API calls securely with server-side API key
- **AI Model**: GPT-3.5-turbo for generating contextual suggestions

### User Experience
1. **Click "Help Me Write"** button next to textarea fields in Step 3
2. **AI generates suggestions** based on the field context and any existing content
3. **Review & Edit** suggestions in a modern modal dialog
4. **Accept or Discard** - seamlessly integrate or try again
5. **Fallback Support** - Intelligent mock responses if API is unavailable

### API Endpoints
- `POST /api/generate-suggestion` - Generate AI writing suggestions
- `GET /api/test-openai` - Test OpenAI connection
- `GET /health` - Server health check

## Language Support

- **English**: Default language
- **Arabic**: Full RTL support with proper text direction
- Language toggle in the header
- All UI elements and validation messages are translated

## Accessibility Features

- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- High contrast support
- Focus management

## Local Storage

The application automatically saves form progress to localStorage, allowing users to:
- Continue their application after closing the browser
- Recover data after accidental page refresh
- Complete the form across multiple sessions

## 📁 Project Structure

```
social-support-portal/
├── public/                 # Static assets
│   └── index.html         # HTML template
├── src/                   # Frontend source code
│   ├── components/        # React components
│   │   ├── steps/        # Form step components
│   │   ├── Header.tsx    # App header with language toggle
│   │   ├── ProgressBar.tsx # Step progress indicator
│   │   └── ...
│   ├── context/          # React Context for state management
│   ├── i18n/            # Internationalization
│   │   ├── locales/     # Translation files (en.json, ar.json)
│   │   └── config.ts    # i18n configuration
│   ├── services/        # API services
│   │   ├── api.ts       # Form submission service
│   │   └── openai.ts    # Backend communication
│   └── ...
├── server/               # Backend server
│   ├── server.js        # Express server with OpenAI integration
│   ├── package.json     # Server dependencies
│   └── .env            # Server environment variables
├── .env                 # Frontend environment variables
└── package.json        # Frontend dependencies
```

## 🎯 Form Flow & Progress Tracking

### Step 1: Personal Information (0% → 33.33%)
- Name, National ID, Date of Birth, Gender
- Address, City, State, Country
- Phone, Email

### Step 2: Family & Financial Info (33.33% → 66.66%)
- Marital Status, Number of Dependents
- Employment Status, Monthly Income
- Housing Status

### Step 3: Situation Descriptions (66.66% → 100%)
- **Current Financial Situation** 🤖 *AI Assisted*
- **Employment Circumstances** 🤖 *AI Assisted*
- **Reason for Applying** 🤖 *AI Assisted*

## 🛡️ Security & Production

### ✅ Security Features Implemented
- **API Key Protection**: OpenAI key stored securely on backend
- **CORS Configuration**: Proper cross-origin request handling
- **Input Validation**: Comprehensive form validation
- **Error Handling**: Graceful error handling with fallbacks

### 🚀 Production Deployment
- **Frontend**: Deploy to Vercel, Netlify, or similar
- **Backend**: Deploy to Railway, Render, or similar
- **Environment Variables**: Configure for production
- **Monitoring**: Add logging and error tracking

## 📜 Available Scripts

### Frontend
- `npm start` - Development server (localhost:3000)
- `npm build` - Production build
- `npm test` - Run tests

### Backend
- `npm start` - Production server
- `npm run dev` - Development server with nodemon

## 🌟 Key Features Showcase

### Modern UI/UX
- **Gradient Design**: Professional government portal appearance
- **Smooth Animations**: Fade transitions and hover effects
- **Progress Visualization**: Linear progress bar with step indicators
- **Responsive Layout**: Mobile-first design with breakpoint optimization

### Accessibility & Internationalization
- **RTL Support**: Complete right-to-left layout for Arabic
- **WCAG Compliance**: Screen reader support and keyboard navigation
- **Language Toggle**: Seamless switching between English and Arabic
- **Mobile Responsive**: AI chip hidden on mobile for better UX

### Advanced Form Features
- **Auto-Save**: Progress saved to localStorage automatically
- **Smart Validation**: Real-time validation with helpful error messages
- **Step Navigation**: Forward/backward navigation with data persistence
- **Completion Tracking**: Visual progress from 0% to 100% completed

## 🔧 Development

### Adding New Languages
1. Create new translation file in `src/i18n/locales/`
2. Add language option to Header component
3. Update i18n configuration

### Extending AI Features
1. Add new prompts in `AIAssistanceButton` component
2. Update backend endpoints if needed
3. Test with different field types

### Customizing UI Theme
- Modify theme in `src/index.tsx`
- Update color palette and typography
- Adjust component styling in Material-UI theme

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OpenAI** for GPT-3.5-turbo API
- **Material-UI** for the component library
- **React Hook Form** for form management
- **react-i18next** for internationalization

---

**Built with ❤️ for government social services**