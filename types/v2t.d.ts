export interface V2TConfig {
  apiUrl?: string;
  apiKey?: string;
  language?: string;
  autoStart?: boolean;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
  sampleRate?: number;
  audioBitsPerSecond?: number;
  chunkSize?: number;
  autoStopTimeout?: number;
}

export interface V2TState {
  isRecording: boolean;
  isTranscribing: boolean;
  isSupported: boolean;
  error: string | null;
  transcript: string;
  interimTranscript: string;
  audioBlob: Blob | null;
  duration: number;
}

export interface V2TEvent {
  type: 'start' | 'stop' | 'transcript' | 'error' | 'transcribing';
  data?: any;
}

export interface V2TTranscript {
  text: string;
  confidence?: number;
  isFinal: boolean;
  timestamp: number;
}

export interface V2TResponse {
  text: string;
  confidence?: number;
  language?: string;
  duration?: number;
}

export interface V2THook {
  state: V2TState;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  reset: () => void;
  setConfig: (config: Partial<V2TConfig>) => void;
  onEvent: (callback: (event: V2TEvent) => void) => void;
} 