export default {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[tj]sx?$": ["babel-jest", { configFile: "./babel.config.js" }]
  },

  moduleFileExtensions: ["js", "jsx"],
  testMatch: ["**/__tests__/**/*.[jt]s?(x)"],
  testPathIgnorePatterns: ["/node_modules/", "/acceptance_tests/"],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy"
  },

  setupFiles: ["<rootDir>/jest.setup.js"],

  // ✅ Treat .js & .jsx as ESM explicitly for Jest
  extensionsToTreatAsEsm: [".jsx"],
  transformIgnorePatterns: ["/node_modules/"]
};
