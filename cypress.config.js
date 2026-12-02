const { defineConfig } = require("cypress");
const { plugin: filterSpecs } = require("@cypress/grep/plugin");
const { writeSummary } = require("./scripts/cypress-summary");

module.exports = defineConfig({
  retries: 2,
  expose: {
    grepFilterSpecs: true,
    grepOmitFiltered: true,
  },
  reporter: "junit",
  reporterOptions: {
    mochaFile: "reports/junit/results-[hash].xml",
  },
  e2e: {
    baseUrl: "https://demoqa.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      filterSpecs(config);
      on("after:run", (results) => writeSummary(results, config.projectRoot, process.env.CI_TEST_SUITE));
      on("task", {
        logStep(message) {
          console.log(message);
          return null;
        },
      });
      return config;
    },
  },
});
