module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/acceptance_tests/Selenium/**/*.js'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/Pages/'
  ],
  testTimeout: 60000,
  verbose: true
};

