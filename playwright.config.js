// @ts-check
// playwright.config.js

import { defineConfig, devices } from '@playwright/test';
// ✅ FIXED PATH: The constants file is in the helpers directory relative to the config file
// @ts-ignore
import { AUTH_FILE, ENV_URLS, ENV } from './WSGTests/helpers/constants.js';

export default defineConfig({
  testDir: './WSGTests',
  
  // Global timeout
  timeout: 60000,
  
  // Test execution settings
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 1, // Sequential execution
  
  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'results.json' }],
  ],

  // Global settings for all projects
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
  },

  // Project configurations
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});


// ============================================
// 📖 USAGE COMMANDS (NOW SIMPLIFIED!)
// ============================================
/*

# Run ALL tests (setup + guest + authenticated)
npx playwright test

# Run your authenticated tests (now the default)
npx playwright test WSGTests/Login/LGN-04.spec.js
# OR:
npx playwright test WSGTests/Dashboard/

# Run specific folder with authentication (default)
npx playwright test WSGTests/Dashboard 

# Run only Login tests (guest mode)
npx playwright test --project=chromium-guest

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test WSGTests/Login/LGN-04.spec.js --debug

*/