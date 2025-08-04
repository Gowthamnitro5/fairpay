const mockAuth = (req, res, next) => {
  // Bypass real authentication and user creation
  console.log('🚧 Bypassing authentication for development');
  req.user = {
    id: 'mock-user-id',
    name: 'Mock User',
    phoneNumber: '+1234567890',
    isAuthenticated: true
  };
  next();
};

module.exports = mockAuth;
