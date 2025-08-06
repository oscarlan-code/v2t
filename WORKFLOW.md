# V2T Module Workflow

## 🔄 **Complete Workflow Overview**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Input    │    │  Audio Capture  │    │   API Process   │    │   Output Display │
│                 │    │                 │    │                 │    │                 │
│ 1. Select Lang  │───▶│ 2. Start Record │───▶│ 3. Send to API  │───▶│ 4. Show Results │
│ 2. Click Record │    │ 3. Capture Audio│    │ 4. Transcribe   │    │ 5. Display Text │
│ 3. Speak        │    │ 4. Stop Record  │    │ 5. Translate    │    │ 6. Show Translation│
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 **Detailed Step-by-Step Workflow**

### **Phase 1: User Interface Setup**
```
┌─────────────────────────────────────────────────────────────────┐
│                    V2T Module Interface                        │
├─────────────────────────────────────────────────────────────────┤
│ 1. Language Selection Dropdown                                 │
│    ├── Auto Detect                                            │
│    ├── English (en)                                           │
│    ├── Chinese (zh)                                           │
│    ├── Thai (th)                                              │
│    ├── Vietnamese (vi)                                        │
│    ├── Indonesian (id)                                        │
│    ├── Malay (ms)                                             │
│    ├── Filipino (tl)                                          │
│    ├── Khmer (km)                                             │
│    ├── Lao (lo)                                               │
│    └── Burmese (my)                                           │
│                                                                 │
│ 2. Recording Button                                           │
│    ├── "Start Recording" (Blue)                               │
│    └── "Stop Recording" (Red)                                 │
│                                                                 │
│ 3. Output Areas                                               │
│    ├── Original Text (Left)                                   │
│    └── English Translation (Right)                            │
└─────────────────────────────────────────────────────────────────┘
```

### **Phase 2: Audio Recording Process**
```
┌─────────────────────────────────────────────────────────────────┐
│                    Audio Recording Flow                        │
├─────────────────────────────────────────────────────────────────┤
│ 1. User clicks "Start Recording"                              │
│    ↓                                                          │
│ 2. Request microphone access                                   │
│    ├── navigator.mediaDevices.getUserMedia({ audio: true })   │
│    └── Handle permission denial                               │
│    ↓                                                          │
│ 3. Initialize MediaRecorder                                   │
│    ├── Create MediaRecorder instance                          │
│    ├── Set up event handlers                                  │
│    └── Start recording                                        │
│    ↓                                                          │
│ 4. Capture audio chunks                                       │
│    ├── ondataavailable event                                  │
│    ├── Collect audio chunks                                   │
│    └── Update debug info                                      │
│    ↓                                                          │
│ 5. User clicks "Stop Recording"                               │
│    ↓                                                          │
│ 6. Process recorded audio                                     │
│    ├── Stop MediaRecorder                                     │
│    ├── Create audio blob                                      │
│    ├── Convert to base64                                      │
│    └── Stop microphone stream                                 │
└─────────────────────────────────────────────────────────────────┘
```

### **Phase 3: API Processing**
```
┌─────────────────────────────────────────────────────────────────┐
│                    API Processing Flow                         │
├─────────────────────────────────────────────────────────────────┤
│ 1. Prepare API Request                                        │
│    ├── Base64 audio data                                      │
│    ├── Selected language                                      │
│    └── JSON payload                                           │
│    ↓                                                          │
│ 2. Send to Transcription API                                  │
│    ├── POST /api/v2t/transcribe                              │
│    ├── OpenAI Whisper API                                     │
│    └── Get original text                                      │
│    ↓                                                          │
│ 3. Translation Process (if needed)                            │
│    ├── Check if language ≠ English                            │
│    ├── Send to GPT-4 for translation                          │
│    └── Get English translation                                │
│    ↓                                                          │
│ 4. Return Results                                             │
│    ├── Original text                                          │
│    ├── English translation                                    │
│    ├── Confidence score                                       │
│    └── Language info                                          │
└─────────────────────────────────────────────────────────────────┘
```

### **Phase 4: Display Results**
```
┌─────────────────────────────────────────────────────────────────┐
│                    Results Display                             │
├─────────────────────────────────────────────────────────────────┤
│ 1. Update UI State                                            │
│    ├── Set transcript text                                    │
│    ├── Set translation text                                   │
│    └── Clear any errors                                       │
│    ↓                                                          │
│ 2. Display in Text Areas                                      │
│    ├── Original Text (Left)                                   │
│    │   └── Editable textarea                                  │
│    └── English Translation (Right)                            │
│        └── Editable textarea                                  │
│    ↓                                                          │
│ 3. User Interaction                                           │
│    ├── Edit text if needed                                    │
│    ├── Copy to clipboard                                      │
│    └── Start new recording                                    │
└─────────────────────────────────────────────────────────────────┘
```

## 🔧 **Technical Implementation Details**

### **Frontend Components**
```typescript
// Main Component Structure
V2TModule
├── LanguageSelector (Dropdown)
├── RecordingButton (Start/Stop)
├── ErrorDisplay (if errors)
├── DebugInfo (optional)
└── ResultsDisplay
    ├── OriginalTextArea
    └── TranslationTextArea
```

### **Backend API Flow**
```typescript
// API Route: /api/v2t/transcribe
1. Receive POST request with audio_data and language
2. Convert base64 to audio buffer
3. Send to OpenAI Whisper API
4. Get transcription result
5. If language ≠ English, send to GPT-4 for translation
6. Return JSON response with text and translation
```

### **Data Flow**
```
User Input → Audio Capture → Base64 Encoding → API Request → 
OpenAI Whisper → Transcription → GPT-4 Translation → 
Response Processing → UI Update → Display Results
```

## 🎯 **User Experience Workflow**

### **For End Users:**
1. **Open the application** - Navigate to the V2T interface
2. **Select language** - Choose from dropdown or use "Auto Detect"
3. **Start recording** - Click the blue "Start Recording" button
4. **Speak clearly** - Talk into your microphone
5. **Stop recording** - Click the red "Stop Recording" button
6. **View results** - See original text and English translation
7. **Edit if needed** - Modify text in the textareas
8. **Repeat** - Start a new recording or change language

### **For Developers:**
1. **Clone repository** - `git clone https://github.com/oscarlan-code/v2t.git`
2. **Install dependencies** - `npm install`
3. **Set environment** - Add OpenAI API key to `.env`
4. **Start development** - `npm run dev`
5. **Test functionality** - Use the interface to test recording
6. **Deploy** - Follow DEPLOYMENT.md guide

## 🔄 **Error Handling Workflow**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Error Occurs  │    │  Error Handler  │    │   User Display  │
│                 │    │                 │    │                 │
│ • API failure   │───▶│ • Catch error   │───▶│ • Show message  │
│ • No microphone │    │ • Log details   │    │ • Clear state   │
│ • Network issue │    │ • Set error msg │    │ • Allow retry   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📊 **Performance Workflow**

### **Optimization Points:**
1. **Audio compression** - WebM format for smaller files
2. **Chunked processing** - Handle large audio files
3. **Caching** - Cache API responses when possible
4. **Error recovery** - Graceful handling of failures
5. **User feedback** - Real-time status updates

### **Monitoring Points:**
1. **Recording quality** - Audio chunk sizes
2. **API response times** - Transcription and translation speed
3. **Error rates** - Failed requests and user errors
4. **User engagement** - Recording duration and frequency

## 🚀 **Deployment Workflow**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Development   │    │   Staging       │    │   Production    │
│                 │    │                 │    │                 │
│ • Local testing │───▶│ • Vercel deploy │───▶│ • Live URL      │
│ • Code changes  │    │ • Environment   │    │ • Monitoring    │
│ • Git commits   │    │ • API testing   │    │ • Analytics     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

This workflow ensures a smooth, reliable voice-to-text experience with proper error handling and user feedback at every step. 