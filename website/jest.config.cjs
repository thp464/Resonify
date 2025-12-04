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
      extensionsToTreatAsEsm: [".jsx"],
      transformIgnorePatterns: [
        "node_modules/(?!(d3|d3-array|d3-scale|d3-shape|d3-selection|d3-axis|d3-format|d3-time|d3-time-format|d3-color|d3-interpolate|internmap|delaunator|robust-predicates)/)"
      ]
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