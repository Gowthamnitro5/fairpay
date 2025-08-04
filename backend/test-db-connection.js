require('dotenv').config();
const { testConnection } = require('./config/database');

async function testDatabaseConnection() {
  console.log('🔍 Testing SAP HANA database connection...');
  console.log('📋 Configuration:');
  console.log(`   Host: ${process.env.SAP_HANA_HOST || 'Not set'}`);
  console.log(`   Port: ${process.env.SAP_HANA_PORT || 'Not set'}`);
  console.log(`   User: ${process.env.SAP_HANA_USER || 'Not set'}`);
  console.log(`   Database: ${process.env.SAP_HANA_DATABASE || 'Not set'}`);
  console.log('');

  try {
    const isConnected = await testConnection();
    
    if (isConnected) {
      console.log('🎉 SUCCESS: SAP HANA connection established!');
      console.log('✅ Your SAP HANA database is ready to use.');
    } else {
      console.log('❌ FAILED: Could not connect to SAP HANA database.');
      console.log('💡 Please check your connection details in the .env file.');
    }
  } catch (error) {
    console.error('❌ CONNECTION ERROR:', error.message);
    console.log('');
    console.log('🔧 Troubleshooting steps:');
    console.log('1. Verify your SAP HANA server is running');
    console.log('2. Check your connection details in .env file');
    console.log('3. Ensure your user has proper permissions');
    console.log('4. Verify network connectivity to SAP HANA server');
  }

  process.exit(0);
}

// Run the test
testDatabaseConnection();
