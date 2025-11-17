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
        name: 'setup',
        use: { ...devices['Desktop Chrome'] },
        testMatch: /.*\.setup\.ts/,
      },
      {
        name: 'behind-login',
        use: {
          ...devices['Desktop Chrome'],
          storageState: '.auth/login.json',
        },
        dependencies: ['setup'],
        testIgnore: [
          '**/Forgot_Password/**', 
          '**/RBAC/**'
        ],
      },
      {
        name: 'public',
        use: {
          ...devices['Desktop Chrome'],
          storageState: undefined,
        },
        testMatch: [
          '**/Forgot_Password/**', 
          '**/RBAC/**'
        ],
      },
    ],
  // projects: [
  //   // ========================================
  //   // 1. SETUP PROJECT - Runs authentication ONCE
  //   // ========================================
  //   {
  //     name: 'setup',
  //     testMatch: '**/auth.setup.js',
  //   },

  //   // ========================================
  //   // 2. GUEST TESTS - No authentication
  //   // Runs for files ONLY in the Login directory
  //   // ========================================
  //   {
  //     name: 'chromium-guest',
  //     testMatch: '**/Login/LGN-00.spec.js', // Target only the unauthenticated test files if needed
  //     use: {
  //       ...devices['Desktop Chrome'],
  //       // Explicitly clear storageState for guest/unauthenticated tests
  //       storageState: { cookies: [], origins: [] }, 
  //     },
  //   },
    
  //   // ========================================
  //   // 3. AUTHENTICATED TESTS (DEFAULT)
  //   // Runs for all tests *except* the ones matched by other projects
  //   // ========================================
  //   {
  //     name: 'chromium-authenticated',
  //     testMatch: [
  //       '**/*.spec.js',
  //       '!**/Login/LGN-00.spec.js', // Exclude the dedicated guest test
  //       '!**/auth.setup.js',        // Exclude setup file itself
  //     ],
  //     // THIS IS THE KEY: Apply the storageState globally to this project
  //     use: {
  //       ...devices['Desktop Chrome'],
  //       storageState: AUTH_FILE, // Uses the file created by 'setup'
  //     },
  //     dependencies: ['setup'], // Runs setup test exactly once before this project starts
  //   },
    
    // The rest of the commented out projects remain, but I've ensured the authenticated
    // project above is set as the catch-all.
    
    // {
    //   name: 'firefox-authenticated',
    //   testMatch: [
    //     '**/*.spec.js',
    //     '!**/Login/**/*.spec.js',
    //     '!**/helpers/**/*.spec.js',
    //   ],
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     storageState: AUTH_FILE,
    //   },
    //   dependencies: ['setup'],
    // },

    // {
    //   name: 'mobile-authenticated',
    //   testMatch: [
    //     '**/*.spec.js',
    //     '!**/Login/**/*.spec.js',
    //     '!**/helpers/**/*.spec.js',
    //   ],
    //   use: {
    //     ...devices['iPhone 13'],
    //     storageState: AUTH_FILE,
    //   },
    //   dependencies: ['setup'],
    // },
  // ],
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