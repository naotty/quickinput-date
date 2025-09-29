module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: ['*.js', '!jest.config.js', '!biome.json'],
  coverageDirectory: 'coverage'
};
