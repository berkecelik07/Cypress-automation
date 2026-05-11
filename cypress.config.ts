import { defineConfig } from 'cypress';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';
import * as dotenv from 'dotenv';

dotenv.config();

const ENVIRONMENT = process.env.NODE_ENV ?? 'development';

const baseUrlByEnv: Record<string, string> = {
  development: process.env.DEV_BASE_URL ?? 'https://practicetestautomation.com',
  staging: process.env.STAGING_BASE_URL ?? 'https://practicetestautomation.com',
  production: process.env.PROD_BASE_URL ?? 'https://practicetestautomation.com',
};

async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    }),
  );

  config.env = {
    ...config.env,
    NODE_ENV: ENVIRONMENT,
    DEFAULT_USERNAME: process.env.DEFAULT_USERNAME ?? 'student',
    DEFAULT_PASSWORD: process.env.DEFAULT_PASSWORD ?? 'Password123',
  };

  return config;
}

export default defineConfig({
  projectId: 'cypress-automation-framework',
  e2e: {
    baseUrl: baseUrlByEnv[ENVIRONMENT],
    specPattern: 'cypress/e2e/features/**/*.feature',
    supportFile: 'cypress/support/e2e.ts',
    setupNodeEvents,
    experimentalRunAllSpecs: true,
    experimentalMemoryManagement: true,
  },
  viewportWidth: 1440,
  viewportHeight: 900,
  defaultCommandTimeout: 10000,
  requestTimeout: 15000,
  responseTimeout: 15000,
  pageLoadTimeout: 30000,
  retries: {
    runMode: 2,
    openMode: 0,
  },
  video: true,
  videoCompression: 32,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'cypress/reports/screenshots',
  videosFolder: 'cypress/reports/videos',
  trashAssetsBeforeRuns: true,
  watchForFileChanges: false,
  chromeWebSecurity: false,
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/html',
    charts: true,
    reportPageTitle: 'Cypress Automation Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: false,
    html: true,
    json: true,
  },
});
