const bcrypt = require('bcryptjs');
const { executeQuery } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// User Model for SAP HANA
class User {
  constructor(data = {}) {
    this.id = data.id || uuidv4();
    this.name = data.name;
    this.phoneNumber = data.phoneNumber;
    this.email = data.email;
    this.googleId = data.googleId;
    this.photoUrl = data.photoUrl;
    this.language = data.language || 'en';
    this.skills = data.skills || [];
    this.jobPreferences = data.jobPreferences || [];
    this.availability = data.availability || 'flexible';
    this.experience = data.experience || 'beginner';
    this.education = data.education || 'none';
    this.location = data.location;
    this.isVerified = data.isVerified || false;
    this.kycStatus = data.kycStatus || 'pending';
    this.kycDocuments = data.kycDocuments || [];
    this.walletBalance = data.walletBalance || 0.00;
    this.bankDetails = data.bankDetails;
    this.referralCode = data.referralCode || generateReferralCode();
    this.referredBy = data.referredBy;
    this.referralEarnings = data.referralEarnings || 0.00;
    this.notificationPreferences = data.notificationPreferences || {
      email: true,
      sms: true,
      push: true
    };
    this.voiceLanguage = data.voiceLanguage || 'en-IN';
    this.voiceEnabled = data.voiceEnabled !== undefined ? data.voiceEnabled : true;
    this.lastActive = data.lastActive || new Date();
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.deletedAt = data.deletedAt;
  }

  // Save user to database
  async save() {
    try {
      this.updatedAt = new Date();
      
      const sql = `
        UPSERT users 
        VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )
        WHERE id = ?
      `;
      
      const params = [
        this.id,
        this.name,
        this.phoneNumber,
        this.email,
        this.googleId,
        this.photoUrl,
        this.language,
        JSON.stringify(this.skills),
        JSON.stringify(this.jobPreferences),
        this.availability,
        this.experience,
        this.education,
        JSON.stringify(this.location),
        this.isVerified,
        this.kycStatus,
        JSON.stringify(this.kycDocuments),
        this.walletBalance,
        JSON.stringify(this.bankDetails),
        this.referralCode,
        this.referredBy,
        this.referralEarnings,
        JSON.stringify(this.notificationPreferences),
        this.voiceLanguage,
        this.voiceEnabled,
        this.lastActive,
        this.createdAt,
        this.updatedAt,
        this.deletedAt,
        this.id
      ];
      
      await executeQuery(sql, params);
      return this;
    } catch (error) {
      throw new Error(`Failed to save user: ${error.message}`);
    }
  }

  // Create new user
  static async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  // Find user by ID
  static async findById(id) {
    try {
      const sql = 'SELECT * FROM users WHERE id = ? AND deleted_at IS NULL';
      const result = await executeQuery(sql, [id]);
      
      if (result && result.length > 0) {
        return User.fromDatabaseRow(result[0]);
      }
      return null;
    } catch (error) {
      throw new Error(`Failed to find user by ID: ${error.message}`);
    }
  }

  // Find user by phone number
  static async findByPhone(phoneNumber) {
    try {
      const sql = 'SELECT * FROM users WHERE phone_number = ? AND deleted_at IS NULL';
      const result = await executeQuery(sql, [phoneNumber]);
      
      if (result && result.length > 0) {
        return User.fromDatabaseRow(result[0]);
      }
      return null;
    } catch (error) {
      throw new Error(`Failed to find user by phone: ${error.message}`);
    }
  }

  // Find user by referral code
  static async findByReferralCode(referralCode) {
    try {
      const sql = 'SELECT * FROM users WHERE referral_code = ? AND deleted_at IS NULL';
      const result = await executeQuery(sql, [referralCode]);
      
      if (result && result.length > 0) {
        return User.fromDatabaseRow(result[0]);
      }
      return null;
    } catch (error) {
      throw new Error(`Failed to find user by referral code: ${error.message}`);
    }
  }

  // Convert database row to User instance
  static fromDatabaseRow(row) {
    return new User({
      id: row.ID,
      name: row.NAME,
      phoneNumber: row.PHONE_NUMBER,
      email: row.EMAIL,
      googleId: row.GOOGLE_ID,
      photoUrl: row.PHOTO_URL,
      language: row.LANGUAGE,
      skills: row.SKILLS ? JSON.parse(row.SKILLS) : [],
      jobPreferences: row.JOB_PREFERENCES ? JSON.parse(row.JOB_PREFERENCES) : [],
      availability: row.AVAILABILITY,
      experience: row.EXPERIENCE,
      education: row.EDUCATION,
      location: row.LOCATION ? JSON.parse(row.LOCATION) : null,
      isVerified: row.IS_VERIFIED,
      kycStatus: row.KYC_STATUS,
      kycDocuments: row.KYC_DOCUMENTS ? JSON.parse(row.KYC_DOCUMENTS) : [],
      walletBalance: parseFloat(row.WALLET_BALANCE),
      bankDetails: row.BANK_DETAILS ? JSON.parse(row.BANK_DETAILS) : null,
      referralCode: row.REFERRAL_CODE,
      referredBy: row.REFERRED_BY,
      referralEarnings: parseFloat(row.REFERRAL_EARNINGS),
      notificationPreferences: row.NOTIFICATION_PREFERENCES ? JSON.parse(row.NOTIFICATION_PREFERENCES) : { email: true, sms: true, push: true },
      voiceLanguage: row.VOICE_LANGUAGE,
      voiceEnabled: row.VOICE_ENABLED,
      lastActive: row.LAST_ACTIVE,
      createdAt: row.CREATED_AT,
      updatedAt: row.UPDATED_AT,
      deletedAt: row.DELETED_AT
    });
  }
}

// Virtual for full name
User.prototype.getFullName = function() {
  return this.name;
};

// Virtual for profile completion percentage
User.prototype.getProfileCompletion = function() {
  let completed = 0;
  let total = 0;

  // Basic info
  total += 3;
  if (this.name) completed++;
  if (this.phoneNumber) completed++;
  if (this.email) completed++;

  // Profile details
  total += 4;
  if (this.skills && this.skills.length > 0) completed++;
  if (this.jobPreferences && this.jobPreferences.length > 0) completed++;
  if (this.location && this.location.city) completed++;
  if (this.experience) completed++;

  // KYC
  total += 1;
  if (this.kycStatus === 'approved') completed++;

  return Math.round((completed / total) * 100);
};

// Instance methods
User.prototype.updateLastActive = async function() {
  this.lastActive = new Date();
  return await this.save();
};

User.prototype.addToWallet = async function(amount) {
  this.walletBalance = parseFloat(this.walletBalance) + parseFloat(amount);
  return await this.save();
};

User.prototype.deductFromWallet = async function(amount) {
  if (parseFloat(this.walletBalance) >= parseFloat(amount)) {
    this.walletBalance = parseFloat(this.walletBalance) - parseFloat(amount);
    return await this.save();
  }
  throw new Error('Insufficient wallet balance');
};

// Helper function to generate referral code
function generateReferralCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'FP';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

module.exports = User;
