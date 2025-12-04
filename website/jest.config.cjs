module.exports = {
  projects: [
    {
      displayName: "frontend",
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
      extensionsToTreatAsEsm: [".jsx", ".js"],
      transformIgnorePatterns: ["/node_modules/(?!(d3|d3-array|d3-scale|internmap)/)"]
    },
    {
      displayName: "selenium",
      testEnvironment: "jsdom",
      setupFiles: ["<rootDir>/jest.setup.js"],
      testMatch: ["**/acceptance_tests/Selenium/Tests/**/*.js"],
      testPathIgnorePatterns: ["/node_modules/"]
    }
  ]
};
