'use client';

import { useState, useRef } from 'react';

const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect' },
  { code: 'en', name: 'English' },
  { code: 'zh', name: 'Chinese' },
  { code: 'th', name: 'Thai' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'id', name: 'Indonesian' },
  { code: 'ms', name: 'Malay' },
  { code: 'tl', name: 'Filipino' },
  { code: 'km', name: 'Khmer' },
  { code: 'lo', name: 'Lao' },
  { code: 'my', name: 'Burmese' }
];

interface V2TModuleProps {
  apiEndpoint?: string;
  showDebug?: boolean;
  className?: string;
  onTranscription?: (text: string, translation: string) => void;
  onError?: (error: string) => void;
}

export default function V2TModule({
  apiEndpoint = '/api/v2t/transcribe',
  showDebug = false,
  className = '',
  onTranscription,
  onError
}: V2TModuleProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translation, setTranslation] = useState('');
  const [error, setError] = useState('');
  const [debug, setDebug] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('auto');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startRecording = async () => {
    try {
      setError('');
      if (showDebug) setDebug('Requesting microphone access...');
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      if (showDebug) setDebug('Microphone access granted, creating recorder...');
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
          if (showDebug) setDebug(`Received audio chunk: ${e.data.size} bytes`);
        }
      };

      mediaRecorder.onstop = async () => {
        if (showDebug) setDebug(`Recording stopped. Total chunks: ${chunks.length}`);
        const blob = new Blob(chunks, { type: 'audio/webm' });
        if (showDebug) setDebug(`Audio blob size: ${blob.size} bytes`);
        
        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = (reader.result as string).split(',')[1];
          if (showDebug) setDebug(`Sending ${base64.length} characters to API...`);
          
          try {
            const response = await fetch(apiEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                audio_data: base64, 
                language: selectedLanguage === 'auto' ? 'auto' : selectedLanguage 
              }),
            });

            if (!response.ok) {
              const errorText = await response.text();
              throw new Error(`API Error: ${errorText}`);
            }
            
            const data = await response.json();
            setTranscript(data.text);
            setTranslation(data.translation || '');
            if (showDebug) setDebug('Transcription successful!');
            
            // Call callback if provided
            if (onTranscription) {
              onTranscription(data.text, data.translation || '');
            }
          } catch (err) {
            const errorMessage = `Transcription failed: ${err instanceof Error ? err.message : 'Unknown error'}`;
            setError(errorMessage);
            if (showDebug) setDebug(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
            if (onError) {
              onError(errorMessage);
            }
          }
        };
        reader.readAsDataURL(blob);
        
        // Stop all tracks
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      if (showDebug) setDebug('Recording started...');
    } catch (err) {
      const errorMessage = 'Microphone access denied';
      setError(errorMessage);
      if (showDebug) setDebug(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      if (onError) {
        onError(errorMessage);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (showDebug) setDebug('Stopping recording...');
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gray-100 p-8 ${className}`}>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Multi-Language Voice to Text</h1>
        
        <div className="bg-white rounded-lg p-6 mb-4">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Language:
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-full py-4 px-6 rounded-lg font-medium ${
              isRecording 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {showDebug && debug && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4 text-sm">
            Debug: {debug}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-3">Original Text</h2>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your voice will appear here..."
              className="w-full h-32 p-3 border border-gray-300 rounded resize-none"
            />
          </div>

          <div className="bg-white rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-3">English Translation</h2>
            <textarea
              value={translation}
              onChange={(e) => setTranslation(e.target.value)}
              placeholder="English translation will appear here..."
              className="w-full h-32 p-3 border border-gray-300 rounded resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
} 