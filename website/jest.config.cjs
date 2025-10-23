module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/acceptance_tests/Selenium/**/*.js'
  ],
  testPathIgnorePatterns: [
    '/node_modules/'
  ],
  transform: {},  // Disable transformation
  extensionsToTreatAsEsm: ['.js'],  // Treat .js as ES modules
  testTimeout: 60000,
  verbose: true
};