module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/acceptance_tests/Selenium/**/*.js'
  ],
  testPathIgnorePatterns: [
    '/node_modules/'
  ],
  testTimeout: 60000,
  verbose: true
};