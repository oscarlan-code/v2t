# V2T - Multi-Language Voice-to-Text Module

A modern, standalone voice-to-text module with real-time transcription and translation support for multiple languages. Built with Next.js, TypeScript, and OpenAI's Whisper API.

## 🌟 Features

### 🎤 Voice Recording
- **Real-time audio capture** with MediaRecorder API
- **High-quality audio processing** with WebM format
- **Automatic microphone access** with user permission handling

### 🌍 Multi-Language Support
- **Auto Language Detection** - Automatically detects spoken language
- **11 Supported Languages:**
  - English (en)
  - Chinese (zh) - Mandarin/Cantonese
  - Thai (th)
  - Vietnamese (vi)
  - Indonesian (id) - Bahasa Indonesia
  - Malay (ms) - Bahasa Melayu
  - Filipino (tl) - Tagalog
  - Khmer (km) - Cambodian
  - Lao (lo)
  - Burmese (my) - Myanmar
  - Auto Detect (auto)

### 🔄 Translation
- **Real-time English translation** for all supported languages
- **Side-by-side display** of original text and translation
- **High-quality translations** using GPT-4

### 🎨 Modern UI
- **Clean, responsive design** with Tailwind CSS
- **macOS-style interface** with smooth animations
- **Debug information** for development and troubleshooting
- **Error handling** with user-friendly messages

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- OpenAI API key

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd v2t
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Create .env file
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

## 📖 Usage

### Basic Usage
1. **Select Language** - Choose your preferred language or use "Auto Detect"
2. **Start Recording** - Click the "Start Recording" button
3. **Speak** - Talk into your microphone
4. **Stop Recording** - Click "Stop Recording" when done
5. **View Results** - See original text and English translation

### Language Selection
- **Auto Detect**: Automatically identifies the spoken language
- **Specific Language**: Choose a language for better accuracy
- **English**: For English speakers (no translation needed)

## 🔧 API Reference

### Transcription Endpoint

**POST** `/api/v2t/transcribe`

Transcribes audio and optionally translates to English.

#### Request Body
```json
{
  "audio_data": "base64_encoded_audio_string",
  "language": "en" // or "auto", "zh", "th", "vi", etc.
}
```

#### Response
```json
{
  "text": "Original transcribed text",
  "translation": "English translation",
  "confidence": 1.0,
  "language": "detected_language",
  "duration": 0
}
```

#### Example Usage
```javascript
const response = await fetch('/api/v2t/transcribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    audio_data: base64AudioData,
    language: 'auto'
  })
});

const result = await response.json();
console.log(result.text); // Original text
console.log(result.translation); // English translation
```

## 🏗️ Architecture

### Frontend Components
- **Main Page** (`app/page.tsx`) - Voice recording interface
- **Layout** (`app/layout.tsx`) - Global layout and metadata

### Backend API
- **Transcription Route** (`app/api/v2t/transcribe/route.ts`) - Handles audio processing

### Key Technologies
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **OpenAI Whisper** - Speech-to-text transcription
- **OpenAI GPT-4** - Text translation
- **MediaRecorder API** - Browser audio recording

## 🔌 Integration

### As a Standalone Module
This can be easily integrated into other projects as a voice-to-text component.

#### 1. Copy Core Files
```bash
# Copy these files to your project
app/page.tsx
app/api/v2t/transcribe/route.ts
app/layout.tsx
```

#### 2. Install Dependencies
```bash
npm install next react react-dom typescript
npm install -D tailwindcss postcss autoprefixer
```

#### 3. Configure Environment
```bash
# Add to your .env
OPENAI_API_KEY=your_api_key_here
```

#### 4. Use as Component
```jsx
import V2TModule from './components/V2TModule';

function App() {
  return (
    <div>
      <h1>My App</h1>
      <V2TModule />
    </div>
  );
}
```

### API Integration
Use the transcription API in any application:

```javascript
// Example: Node.js integration
const axios = require('axios');

async function transcribeAudio(audioBuffer, language = 'auto') {
  const response = await axios.post('http://localhost:3000/api/v2t/transcribe', {
    audio_data: audioBuffer.toString('base64'),
    language: language
  });
  
  return response.data;
}
```

## 🛠️ Development

### Project Structure
```
v2t/
├── app/
│   ├── api/v2t/transcribe/
│   │   └── route.ts          # Transcription API
│   ├── layout.tsx            # Global layout
│   └── page.tsx              # Main interface
├── components/               # React components
├── lib/                     # Utility functions
├── types/                   # TypeScript definitions
├── .env                     # Environment variables
├── package.json             # Dependencies
└── README.md               # This file
```

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Environment Variables
```bash
OPENAI_API_KEY=sk-...    # Required: OpenAI API key
```

## 🎯 Use Cases

### Business Applications
- **International Meetings** - Real-time translation
- **Customer Support** - Multi-language assistance
- **Documentation** - Voice-to-text for reports
- **Accessibility** - Speech input for users

### Personal Use
- **Language Learning** - Practice speaking with translation
- **Travel** - Communication in foreign languages
- **Note Taking** - Voice-to-text for notes
- **Accessibility** - Voice input for mobility

### Developer Integration
- **Chat Applications** - Voice input for messaging
- **Form Input** - Voice-to-text for forms
- **Search** - Voice search functionality
- **Content Creation** - Voice-to-text for writing

## 🔒 Security & Privacy

### Data Handling
- **No audio storage** - Audio is processed in memory only
- **Secure API calls** - All communication via HTTPS
- **API key protection** - Keys stored in environment variables
- **User consent** - Microphone access requires user permission

### Best Practices
- **HTTPS only** - All production deployments should use HTTPS
- **API key rotation** - Regularly rotate OpenAI API keys
- **Rate limiting** - Implement rate limiting for production use
- **Error handling** - Comprehensive error handling and logging

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
- **Netlify** - Static site deployment
- **Railway** - Full-stack deployment
- **Docker** - Containerized deployment

### Environment Setup
```bash
# Set environment variables in your deployment platform
OPENAI_API_KEY=your_production_api_key
```

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style
- **TypeScript** - Use TypeScript for all new code
- **ESLint** - Follow ESLint rules
- **Prettier** - Use Prettier for formatting
- **Comments** - Add comments for complex logic

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

### Common Issues

#### Microphone Access Denied
- **Solution**: Check browser permissions and allow microphone access
- **Debug**: Look for "Microphone access denied" error

#### Transcription Fails
- **Solution**: Verify OpenAI API key is correct
- **Debug**: Check browser console for API errors

#### Translation Not Working
- **Solution**: Ensure GPT-4 API access is enabled
- **Debug**: Check API response for translation errors

### Getting Help
- **Issues**: Create an issue on GitHub
- **Documentation**: Check this README
- **API Docs**: OpenAI API documentation

## 🔮 Future Enhancements

### Planned Features
- **Real-time streaming** - Live transcription
- **Custom models** - Support for custom Whisper models
- **Offline support** - Client-side processing
- **More languages** - Additional language support
- **Voice commands** - Speech-to-command functionality

### Roadmap
- **Q1 2024**: Real-time streaming
- **Q2 2024**: Offline support
- **Q3 2024**: Custom models
- **Q4 2024**: Voice commands

---

**Built with ❤️ using Next.js, TypeScript, and OpenAI APIs** 