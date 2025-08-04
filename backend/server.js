const app = require('./app');
const { initializeDatabase } = require('./config/database');

const PORT = process.env.PORT || 5000;

// Initialize SAP HANA Database
initializeDatabase()
  .then((connected) => {
    if (connected !== false) {
      console.log('✅ SAP HANA database initialized successfully');
    }
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 FairPay Backend Server running on port ${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`💾 Database: SAP HANA`);
    });
  })
  .catch((error) => {
    console.error('❌ Server startup failed:', error);
    // In development, continue without database
    if (process.env.NODE_ENV === 'development') {
      console.log('⚠️ Starting server without database for development...');
      app.listen(PORT, () => {
        console.log(`🚀 FairPay Backend Server running on port ${PORT} (No Database)`);
        console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      });
    } else {
      process.exit(1);
    }
  });

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
}); 