// jest.config.cjs
module.exports = {
  projects: [
    {
      displayName: 'frontend',
      testEnvironment: 'jsdom',
      testMatch: ['**/__tests__/**/*.test.jsx'],
      setupFilesAfterEnv: ['@testing-library/jest-dom/extend-expect'],
      testPathIgnorePatterns: ['/node_modules/', '/Pages/'],
      testTimeout: 30000,
    },
    {
      displayName: 'selenium',
      testEnvironment: 'node',
      testMatch: ['**/acceptance_tests/Selenium/**/*.js'],
      testPathIgnorePatterns: ['/node_modules/', '/Pages/'],
      testTimeout: 60000,
      verbose: true,
    },
  ],
};
