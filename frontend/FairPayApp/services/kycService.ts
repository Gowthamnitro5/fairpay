import { api } from './api';

export interface KYCDocument {
  type: 'aadhaar' | 'pan' | 'driving-license' | 'passport';
  documentNumber: string;
  documentUrl?: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  uploadedAt: Date;
  verifiedAt?: Date;
}

export interface DigiLockerResponse {
  success: boolean;
  data?: {
    name: string;
    dateOfBirth: string;
    gender: string;
    address: {
      care_of: string;
      building: string;
      street: string;
      landmark: string;
      locality: string;
      vtc: string;
      subdivision: string;
      district: string;
      state: string;
      country: string;
      pincode: string;
    };
    phone: string;
    email: string;
    photo: string;
  };
  error?: string;
}

export interface KYCStatus {
  status: 'not_started' | 'in_progress' | 'completed' | 'rejected';
  documents: KYCDocument[];
  completionPercentage: number;
  rejectionReason?: string;
}

class KYCService {
  private readonly digiLockerSandboxUrl = 'https://api.digitallocker.gov.in/sandbox';

  // Initialize DigiLocker authentication flow
  async initiateDigiLockerAuth(): Promise<string> {
    try {
      const response = await api.post('/kyc/digilocker/init', {});
      
      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to initialize DigiLocker');
      }

      return response.data.authUrl;
    } catch (error) {
      console.error('DigiLocker auth initialization error:', error);
      throw new Error('Failed to start DigiLocker verification');
    }
  }

  // Verify DigiLocker callback and fetch Aadhaar details
  async verifyDigiLockerCallback(authCode: string): Promise<DigiLockerResponse> {
    try {
      const response = await api.post('/kyc/digilocker/verify', {
        authCode
      });

      if (!response.data.success) {
        throw new Error(response.data.error || 'DigiLocker verification failed');
      }

      return response.data;
    } catch (error) {
      console.error('DigiLocker verification error:', error);
      throw new Error('Failed to verify with DigiLocker');
    }
  }

  // Upload document manually (fallback if DigiLocker fails)
  async uploadDocument(documentType: KYCDocument['type'], documentFile: any): Promise<KYCDocument> {
    try {
      const formData = new FormData();
      formData.append('document', documentFile);
      formData.append('type', documentType);

      const response = await api.post('/kyc/upload-document', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.error || 'Document upload failed');
      }

      return response.data.document;
    } catch (error) {
      console.error('Document upload error:', error);
      throw new Error('Failed to upload document');
    }
  }

  // Get current KYC status
  async getKYCStatus(): Promise<KYCStatus> {
    try {
      const response = await api.get('/kyc/status');
      
      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to fetch KYC status');
      }

      return response.data.kycStatus;
    } catch (error) {
      console.error('KYC status fetch error:', error);
      throw new Error('Failed to get KYC status');
    }
  }

  // Submit KYC for verification
  async submitKYC(): Promise<boolean> {
    try {
      const response = await api.post('/kyc/submit', {});
      
      if (!response.data.success) {
        throw new Error(response.data.error || 'KYC submission failed');
      }

      return true;
    } catch (error) {
      console.error('KYC submission error:', error);
      throw new Error('Failed to submit KYC');
    }
  }

  // Validate document format before upload
  validateDocument(file: any, type: KYCDocument['type']): { isValid: boolean; error?: string } {
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { isValid: false, error: 'File size should be less than 5MB' };
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return { isValid: false, error: 'Only JPEG, PNG, and PDF files are allowed' };
    }

    // Type-specific validations
    switch (type) {
      case 'aadhaar':
        // Aadhaar specific validations
        break;
      case 'pan':
        // PAN specific validations
        break;
      case 'driving-license':
        // Driving license specific validations
        break;
      case 'passport':
        // Passport specific validations
        break;
    }

    return { isValid: true };
  }

  // Get required documents based on user preferences
  getRequiredDocuments(): Array<{ type: KYCDocument['type']; name: string; description: string; required: boolean }> {
    return [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card',
        description: 'Government issued identity proof with 12-digit unique number',
        required: true
      },
      {
        type: 'pan',
        name: 'PAN Card',
        description: 'Permanent Account Number for tax identification',
        required: false
      },
      {
        type: 'driving-license',
        name: 'Driving License',
        description: 'Valid driving license issued by RTO',
        required: false
      },
      {
        type: 'passport',
        name: 'Passport',
        description: 'Valid Indian passport',
        required: false
      }
    ];
  }

  // Calculate KYC completion percentage
  calculateCompletionPercentage(documents: KYCDocument[]): number {
    const requiredDocs = this.getRequiredDocuments().filter(doc => doc.required);
    const verifiedRequiredDocs = documents.filter(doc => 
      doc.verificationStatus === 'verified' && 
      requiredDocs.some(req => req.type === doc.type)
    );

    if (requiredDocs.length === 0) return 0;
    
    const basePercentage = (verifiedRequiredDocs.length / requiredDocs.length) * 80; // 80% for required docs
    
    const optionalDocs = this.getRequiredDocuments().filter(doc => !doc.required);
    const verifiedOptionalDocs = documents.filter(doc => 
      doc.verificationStatus === 'verified' && 
      optionalDocs.some(opt => opt.type === doc.type)
    );
    
    const bonusPercentage = Math.min(20, (verifiedOptionalDocs.length / optionalDocs.length) * 20); // 20% for optional docs
    
    return Math.round(basePercentage + bonusPercentage);
  }

  // Get KYC help text in multiple languages
  getKYCHelpText(language = 'en'): string {
    const helpTexts = {
      'en': 'KYC (Know Your Customer) verification helps us confirm your identity and comply with regulations. This ensures a safe platform for all users.',
      'hi': 'केवाईसी (अपने ग्राहक को जानें) सत्यापन हमें आपकी पहचान की पुष्टि करने और नियमों का अनुपालन करने में मदद करता है। यह सभी उपयोगकर्ताओं के लिए एक सुरक्षित मंच सुनिश्चित करता है।',
      'ta': 'KYC (உங்கள் வாடிக்கையாளரை அறிந்து கொள்ளுங்கள்) சரிபார்ப்பு உங்கள் அடையாளத்தை உறுதிப்படுத்தவும் விதிமுறைகளுக்கு இணங்கவும் எங்களுக்கு உதவுகிறது। இது அனைத்து பயனர்களுக்கும் பாதுகாப்பான தளத்தை உறுதி செய்கிறது।',
      'te': 'KYC (మీ కస్టమర్‌ను తెలుసుకోండి) వెరిఫికేషన్ మీ గుర్తింపును నిర్ధారించడానికి మరియు నిబంధనలను పాటించడానికి మాకు సహాయపడుతుంది. ఇది అన్ని వినియోగదారులకు సురక్షితమైన వేదికను నిర్ధారిస్తుంది।'
    };

    return helpTexts[language as keyof typeof helpTexts] || helpTexts['en'];
  }

  // Format document display name
  formatDocumentName(type: KYCDocument['type'], language = 'en'): string {
    const names = {
      'en': {
        'aadhaar': 'Aadhaar Card',
        'pan': 'PAN Card',
        'driving-license': 'Driving License',
        'passport': 'Passport'
      },
      'hi': {
        'aadhaar': 'आधार कार्ड',
        'pan': 'पैन कार्ड',
        'driving-license': 'ड्राइविंग लाइसेंस',
        'passport': 'पासपोर्ट'
      }
    };

    return names[language as keyof typeof names]?.[type] || names['en'][type];
  }

  // Check if KYC is mandatory for certain actions
  isKYCRequired(action: 'job_application' | 'payment_withdrawal' | 'high_value_job'): boolean {
    const requirements = {
      'job_application': false,
      'payment_withdrawal': true,
      'high_value_job': true // Jobs above ₹10,000
    };

    return requirements[action] || false;
  }
}

export default new KYCService();
