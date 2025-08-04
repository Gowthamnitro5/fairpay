require('dotenv').config();
const { sequelize, initializeDatabase } = require('./config/database');
const User = require('./models/User');

async function setupDatabase() {
  console.log('🔧 Setting up SAP HANA database...');
  console.log('');

  try {
    // Initialize database connection
    console.log('1️⃣ Connecting to SAP HANA...');
    const isConnected = await initializeDatabase();
    
    if (!isConnected) {
      console.log('❌ Failed to connect to database');
      process.exit(1);
    }

    // Force sync all models (this will drop and recreate tables)
    console.log('2️⃣ Creating database tables...');
    await sequelize.sync({ force: true });
    
    console.log('3️⃣ Database tables created successfully!');
    console.log('');
    console.log('📋 Created tables:');
    console.log('   ✅ users - User accounts and profiles');
    console.log('');
    
    // Test creating a sample user
    console.log('4️⃣ Testing user creation...');
    const testUser = await User.create({
      name: 'Test User',
      phoneNumber: '+919876543210',
      email: 'test@fairpay.com',
      skills: ['Construction', 'Plumbing'],
      location: {
        city: 'Mumbai',
        state: 'Maharashtra',
        coordinates: {
          latitude: 19.0760,
          longitude: 72.8777
        }
      }
    });

    console.log('✅ Test user created successfully!');
    console.log(`   ID: ${testUser.id}`);
    console.log(`   Name: ${testUser.name}`);
    console.log(`   Phone: ${testUser.phoneNumber}`);
    console.log(`   Referral Code: ${testUser.referralCode}`);
    console.log('');

    // Clean up test user
    await testUser.destroy();
    console.log('🧹 Test user cleaned up');
    
    console.log('');
    console.log('🎉 Database setup completed successfully!');
    console.log('✅ Your SAP HANA database is ready for the FairPay application.');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.log('');
    console.log('🔧 Common issues:');
    console.log('1. SAP HANA server not accessible');
    console.log('2. Invalid credentials in .env file');
    console.log('3. Database permissions insufficient');
    console.log('4. Network connectivity issues');
  }

  process.exit(0);
}

// Run the setup
setupDatabase();
