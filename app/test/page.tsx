'use client';

import { useState, useEffect } from 'react';

export default function TestPage() {
  const [status, setStatus] = useState<string>('Checking...');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const testMicrophone = async () => {
      try {
        setStatus('Testing microphone access...');
        
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setStatus('getUserMedia not supported');
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setStatus('Microphone access granted! ✅');
        
        // Stop the stream
        stream.getTracks().forEach(track => track.stop());
        
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(errorMessage);
        setStatus('Microphone access failed ❌');
      }
    };

    testMicrophone();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Microphone Test</h1>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700">Status:</p>
            <p className="text-lg">{status}</p>
          </div>
          
          {error && (
            <div>
              <p className="text-sm font-medium text-gray-700">Error:</p>
              <p className="text-red-600">{error}</p>
            </div>
          )}
          
          <div>
            <p className="text-sm font-medium text-gray-700">User Agent:</p>
            <p className="text-xs text-gray-500 break-all">
              {typeof window !== 'undefined' ? navigator.userAgent : 'Loading...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 