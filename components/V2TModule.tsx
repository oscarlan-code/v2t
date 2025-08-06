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
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-md">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-center mb-2">Voice to Text</h1>
            <p className="text-blue-100 text-center text-sm">Speak naturally in any language</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Language Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Select Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Recording Button */}
            <div className="mb-8">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  isRecording 
                    ? 'bg-red-500 text-white shadow-lg shadow-red-200 hover:bg-red-600' 
                    : 'bg-blue-500 text-white shadow-lg shadow-blue-200 hover:bg-blue-600'
                }`}
              >
                {isRecording ? (
                  <div className="flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full mr-3 animate-pulse"></div>
                    <span>Recording...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                    </svg>
                    <span>Start Recording</span>
                  </div>
                )}
              </button>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">{error}</span>
                </div>
              </div>
            )}

            {/* Debug Display */}
            {showDebug && debug && (
              <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-xl">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">{debug}</span>
                </div>
              </div>
            )}

            {/* Results */}
            {(transcript || translation) && (
              <div className="space-y-6">
                {transcript && (
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-3">Original Text</h2>
                    <textarea
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                      placeholder="Your voice will appear here..."
                      className="w-full h-24 p-4 bg-white border border-gray-200 rounded-lg text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    />
                  </div>
                )}

                {translation && (
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-3">English Translation</h2>
                    <textarea
                      value={translation}
                      onChange={(e) => setTranslation(e.target.value)}
                      placeholder="English translation will appear here..."
                      className="w-full h-24 p-4 bg-white border border-gray-200 rounded-lg text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 