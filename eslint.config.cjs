const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  { ignores: ["reports/**", "coverage/**", "cypress/{downloads,screenshots,videos}/**"] },
  js.configs.recommended,
  {
    files: ["*.cjs", "cypress.config.js", "scripts/**/*.js", "cypress/support/e2e.js"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
  {
    files: ["cypress/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.mocha,
        cy: "readonly",
        Cypress: "readonly",
        expect: "readonly",
      },
    },
  },
];
