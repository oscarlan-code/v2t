import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { audio_data, language = 'auto' } = body;

    if (!audio_data) {
      return NextResponse.json(
        { error: 'Audio data is required' },
        { status: 400 }
      );
    }

    // Convert base64 to buffer
    const audioBuffer = Buffer.from(audio_data, 'base64');

    // First, transcribe the audio
    const transcriptionResponse = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: (() => {
        const formData = new FormData();
        formData.append('file', new Blob([audioBuffer], { type: 'audio/webm' }), 'audio.webm');
        formData.append('model', 'whisper-1');
        if (language !== 'auto') {
          formData.append('language', language);
        }
        return formData;
      })(),
    });

    if (!transcriptionResponse.ok) {
      const errorData = await transcriptionResponse.json();
      console.error('OpenAI Transcription Error:', errorData);
      return NextResponse.json(
        { error: errorData.error?.message || 'Transcription failed' },
        { status: transcriptionResponse.status }
      );
    }

    const transcriptionData = await transcriptionResponse.json();
    const originalText = transcriptionData.text;

    // If the original text is not in English, translate it
    let translation = '';
    if (language !== 'en' && originalText.trim()) {
      try {
        const translationResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4',
            messages: [
              {
                role: 'system',
                content: 'You are a professional translator. Translate the given text to English. Only provide the translation, no explanations or additional text.'
              },
              {
                role: 'user',
                content: `Translate this text to English: "${originalText}"`
              }
            ],
            max_tokens: 500,
            temperature: 0.3,
          }),
        });

        if (translationResponse.ok) {
          const translationData = await translationResponse.json();
          translation = translationData.choices[0]?.message?.content?.trim() || '';
        }
      } catch (translationError) {
        console.error('Translation error:', translationError);
        // Continue without translation if it fails
      }
    }

    return NextResponse.json({
      text: originalText,
      translation: translation,
      confidence: 1.0,
      language: language === 'auto' ? 'auto-detected' : language,
      duration: 0,
    });

  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
} 