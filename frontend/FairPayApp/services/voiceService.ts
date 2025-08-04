import * as Speech from 'expo-speech';
import Voice from 'react-native-voice';
import { Audio } from 'expo-av';

export interface VoiceRecognitionResult {
  text: string;
  confidence: number;
}

export interface VoiceConfig {
  language: string;
  rate: number;
  pitch: number;
}

class VoiceService {
  private isListening = false;
  private recording: Audio.Recording | null = null;

  constructor() {
    this.initializeVoice();
  }

  private async initializeVoice() {
    try {
      Voice.onSpeechStart = this.onSpeechStart;
      Voice.onSpeechRecognized = this.onSpeechRecognized;
      Voice.onSpeechEnd = this.onSpeechEnd;
      Voice.onSpeechError = this.onSpeechError;
      Voice.onSpeechResults = this.onSpeechResults;
      Voice.onSpeechPartialResults = this.onSpeechPartialResults;
    } catch (error) {
      console.error('Voice service initialization error:', error);
    }
  }

// AI enhancements
  async handleVoiceCommand(command: string): Promise<void> {
    try {
      switch (command.toLowerCase()) {
        case 'find jobs':
          // Trigger job search UI
          break;
        case 'help with kyc':
          // Assist user with KYC verification process
          break;
        case 'check balance':
          // Provide wallet balance
          const balance = 1500; // Mocked value
          await this.speak(`Your wallet balance is ${balance} rupees`);
          break;
        case 'raise complaint':
          // Initiate complaint process
          break;
        default:
          await this.speak("I'm sorry, I didn't understand that command.");
      }
    } catch (error) {
      console.error('Voice command handling error:', error);
    }
  }

  // Text-to-Speech using Expo Speech
  async speak(text: string, config: Partial<VoiceConfig> = {}): Promise<void> {
    try {
      const speechConfig = {
        language: config.language || 'en-IN',
        rate: config.rate || 0.8,
        pitch: config.pitch || 1.0,
        ...config
      };

      await Speech.speak(text, speechConfig);
    } catch (error) {
      console.error('TTS Error:', error);
      throw new Error('Failed to speak text');
    }
  }

  // Stop current speech
  async stopSpeaking(): Promise<void> {
    try {
      await Speech.stop();
    } catch (error) {
      console.error('Stop speech error:', error);
    }
  }

  // Start listening for voice input
  async startListening(language = 'en-IN'): Promise<void> {
    try {
      if (this.isListening) {
        await this.stopListening();
      }

      // Request permissions
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Audio permission not granted');
      }

      this.isListening = true;
      await Voice.start(language);
    } catch (error) {
      console.error('Start listening error:', error);
      this.isListening = false;
      throw new Error('Failed to start voice recognition');
    }
  }

  // Stop listening
  async stopListening(): Promise<void> {
    try {
      this.isListening = false;
      await Voice.stop();
    } catch (error) {
      console.error('Stop listening error:', error);
    }
  }

  // Record voice for contract consent
  async startRecording(): Promise<void> {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Audio permission not granted');
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      this.recording = new Audio.Recording();
      await this.recording.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
      await this.recording.startAsync();
    } catch (error) {
      console.error('Recording start error:', error);
      throw new Error('Failed to start recording');
    }
  }

  async stopRecording(): Promise<string | null> {
    try {
      if (!this.recording) {
        return null;
      }

      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.recording = null;
      return uri;
    } catch (error) {
      console.error('Recording stop error:', error);
      return null;
    }
  }

  // Convert audio to text using Whisper API (backend integration)
  async transcribeAudio(audioUri: string): Promise<VoiceRecognitionResult> {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: audioUri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      } as any);

      const response = await fetch('/api/voice/transcribe', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.ok) {
        throw new Error('Transcription failed');
      }

      const result = await response.json();
      return {
        text: result.text,
        confidence: result.confidence || 1.0
      };
    } catch (error) {
      console.error('Transcription error:', error);
      throw new Error('Failed to transcribe audio');
    }
  }

  // Synthesize speech using ElevenLabs API (backend integration)
  async synthesizeSpeech(text: string, language = 'en-IN'): Promise<string> {
    try {
      const response = await fetch('/api/voice/synthesize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, language }),
      });

      if (!response.ok) {
        throw new Error('Speech synthesis failed');
      }

      const result = await response.json();
      return result.audioUrl;
    } catch (error) {
      console.error('Speech synthesis error:', error);
      throw new Error('Failed to synthesize speech');
    }
  }

  // Voice event handlers
  private onSpeechStart = (e: any) => {
    console.log('Speech started:', e);
  };

  private onSpeechRecognized = (e: any) => {
    console.log('Speech recognized:', e);
  };

  private onSpeechEnd = (e: any) => {
    console.log('Speech ended:', e);
    this.isListening = false;
  };

  private onSpeechError = (e: any) => {
    console.error('Speech error:', e);
    this.isListening = false;
  };

  private onSpeechResults = (e: any) => {
    console.log('Speech results:', e);
  };

  private onSpeechPartialResults = (e: any) => {
    console.log('Speech partial results:', e);
  };

  // Utility methods
  getLanguageOptions(): Array<{ code: string; name: string; nativeName: string }> {
    return [
      { code: 'en-IN', name: 'English (India)', nativeName: 'English' },
      { code: 'hi-IN', name: 'Hindi', nativeName: 'हिंदी' },
      { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்' },
      { code: 'te-IN', name: 'Telugu', nativeName: 'తెలుగు' },
      { code: 'bn-IN', name: 'Bengali', nativeName: 'বাংলা' },
      { code: 'mr-IN', name: 'Marathi', nativeName: 'मराठी' },
      { code: 'gu-IN', name: 'Gujarati', nativeName: 'ગુજરાતી' },
      { code: 'kn-IN', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
      { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം' },
      { code: 'pa-IN', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' }
    ];
  }

  isCurrentlyListening(): boolean {
    return this.isListening;
  }

  isCurrentlyRecording(): boolean {
    return this.recording !== null;
  }

  // Cleanup method
  async cleanup(): Promise<void> {
    try {
      await this.stopSpeaking();
      await this.stopListening();
      if (this.recording) {
        await this.stopRecording();
      }
      Voice.destroy();
    } catch (error) {
      console.error('Voice service cleanup error:', error);
    }
  }
}

export default new VoiceService();
