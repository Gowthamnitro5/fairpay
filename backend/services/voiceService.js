const axios = require('axios');
const fs = require('fs');
const path = require('path');

const promisify = require('util').promisify;

// Whisper STT using OpenAI
const transcribeAudio = async (audioFilePath, language = 'en') => {
  try {
    const whisperApiKey = process.env.OPENAI_API_KEY;
    if (!whisperApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    // Check if file exists
    if (!fs.existsSync(audioFilePath)) {
      throw new Error('Audio file not found');
    }

    const formData = new FormData();
    formData.append('file', fs.createReadStream(audioFilePath));
    formData.append('model', 'whisper-1');
    formData.append('language', language);
    formData.append('response_format', 'json');
    formData.append('temperature', '0');

    const response = await axios.post('https://api.openai.com/v1/audio/transcriptions', formData, {
      headers: {
        'Authorization': `Bearer ${whisperApiKey}`,
        ...formData.getHeaders()
      },
      timeout: 30000
    });

    return {
      success: true,
      text: response.data.text,
      confidence: 1.0,
      language: response.data.language || language
    };
  } catch (error) {
    console.error('Whisper transcription error:', error);
    if (error.response?.status === 401) {
      throw new Error('Invalid OpenAI API key');
    } else if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Transcription timeout. Please try with a shorter audio file.');
    }
    throw new Error('Failed to transcribe audio: ' + (error.message || 'Unknown error'));
  }
};

module.exports = { transcribeAudio }; // Simplified export for focus on STT

// Add other services accordingly or as needed.

// Mock TTS (Text-to-Speech) service
const synthesizeSpeech = async (text, language = 'en-IN', voice = 'en-IN-Standard-A') => {
  try {
    // In a real implementation, you would use Google Text-to-Speech API
    // For now, we'll return a mock audio URL
    
    const mockAudioUrls = {
      'en-IN': 'https://example.com/audio/contract-en.mp3',
      'hi-IN': 'https://example.com/audio/contract-hi.mp3',
      'ta-IN': 'https://example.com/audio/contract-ta.mp3'
    };

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    return {
      success: true,
      audioUrl: mockAudioUrls[language] || mockAudioUrls['en-IN'],
      duration: Math.floor(text.length * 0.1) + 2, // Rough estimate
      language,
      voice
    };
  } catch (error) {
    console.error('TTS Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Process voice consent for contracts
const processVoiceConsent = async (audioFile, contractId) => {
  try {
    // Transcribe the audio
    const transcriptionResult = await transcribeAudio(audioFile);
    
    if (!transcriptionResult.success) {
      return {
        success: false,
        error: 'Failed to transcribe audio'
      };
    }

    // Check if the transcription contains consent keywords
    const consentKeywords = [
      'accept', 'agree', 'consent', 'yes', 'okay', 'fine',
      'स्वीकार', 'हाँ', 'ठीक', 'मंजूर',
      'ஏற்கிறேன்', 'ஆம்', 'சரி', 'ஒப்புக்கொள்கிறேன்'
    ];

    const transcription = transcriptionResult.transcription.toLowerCase();
    const hasConsent = consentKeywords.some(keyword => 
      transcription.includes(keyword.toLowerCase())
    );

    return {
      success: true,
      hasConsent,
      transcription: transcriptionResult.transcription,
      confidence: transcriptionResult.confidence,
      language: transcriptionResult.language,
      contractId
    };
  } catch (error) {
    console.error('Voice consent processing error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Process voice application
const processVoiceApplication = async (audioFile, jobId, userId) => {
  try {
    // Transcribe the audio
    const transcriptionResult = await transcribeAudio(audioFile);
    
    if (!transcriptionResult.success) {
      return {
        success: false,
        error: 'Failed to transcribe audio'
      };
    }

    // Extract key information from transcription
    const transcription = transcriptionResult.transcription.toLowerCase();
    
    // Mock extraction of application details
    const applicationDetails = {
      experience: transcription.includes('experience') || transcription.includes('अनुभव') || transcription.includes('அனுபவம்'),
      availability: transcription.includes('available') || transcription.includes('उपलब्ध') || transcription.includes('கிடைக்கும்'),
      salary: transcription.includes('salary') || transcription.includes('वेतन') || transcription.includes('ஊதியம்'),
      skills: extractSkills(transcription),
      motivation: transcription.includes('interested') || transcription.includes('रुचि') || transcription.includes('ஆர்வம்')
    };

    return {
      success: true,
      transcription: transcriptionResult.transcription,
      confidence: transcriptionResult.confidence,
      language: transcriptionResult.language,
      applicationDetails,
      jobId,
      userId
    };
  } catch (error) {
    console.error('Voice application processing error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Extract skills from transcription
const extractSkills = (transcription) => {
  const skillKeywords = {
    'cooking': ['cooking', 'chef', 'kitchen', 'food', 'cook'],
    'cleaning': ['cleaning', 'housekeeping', 'maid', 'clean'],
    'driving': ['driving', 'driver', 'vehicle', 'car'],
    'construction': ['construction', 'building', 'labour', 'worker'],
    'gardening': ['gardening', 'garden', 'plants', 'farming'],
    'electrician': ['electrician', 'electrical', 'wiring', 'repair'],
    'plumber': ['plumber', 'plumbing', 'pipe', 'water'],
    'painting': ['painting', 'painter', 'color', 'wall']
  };

  const foundSkills = [];
  
  for (const [skill, keywords] of Object.entries(skillKeywords)) {
    if (keywords.some(keyword => transcription.includes(keyword))) {
      foundSkills.push(skill);
    }
  }

  return foundSkills;
};

// Generate contract audio
const generateContractAudio = async (contractText, language = 'en-IN') => {
  try {
    // In a real implementation, you would use TTS to generate audio
    // For now, we'll return a mock audio URL
    
    const mockContractAudio = {
      'en-IN': 'https://example.com/audio/contract-terms-en.mp3',
      'hi-IN': 'https://example.com/audio/contract-terms-hi.mp3',
      'ta-IN': 'https://example.com/audio/contract-terms-ta.mp3'
    };

    return {
      success: true,
      audioUrl: mockContractAudio[language] || mockContractAudio['en-IN'],
      duration: Math.floor(contractText.length * 0.08) + 5, // Rough estimate
      language
    };
  } catch (error) {
    console.error('Contract audio generation error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Validate audio file
const validateAudioFile = (file) => {
  const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!allowedTypes.includes(file.mimetype)) {
    return {
      valid: false,
      error: 'Invalid audio file type. Only MP3, WAV, and OGG files are allowed.'
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'Audio file too large. Maximum size is 10MB.'
    };
  }

  return {
    valid: true
  };
};

module.exports = {
  transcribeAudio,
  synthesizeSpeech,
  processVoiceConsent,
  processVoiceApplication,
  generateContractAudio,
  validateAudioFile
}; 