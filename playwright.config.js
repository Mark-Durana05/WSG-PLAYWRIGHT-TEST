// @ts-check
// playwright.config.js

import { defineConfig, devices } from '@playwright/test';
// ✅ FIXED PATH: The constants file is in the helpers directory relative to the config file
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
    ['html', { open: 'never' }]
  ],

  // Global settings for all projects
  use: {
    baseURL: ENV_URLS[ENV], 
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
  },

  // Project configurations
  projects: [
    // ========================================
    // 1. SETUP PROJECT - Runs authentication ONCE
    // 
    // FIX: Adding 'workers: 1' ensures the storage file is written safely.
    // NOTE: This project is only run when explicitly called by 'dependencies: ["setup"]'
    // ========================================
    {
      name: 'setup',
      testMatch: '**/auth.setup.js',
      workers: 1, // Ensure single execution for state saving
      // Adding testDir: './' ensures the file is found relative to config, 
      // but it might still be found by the global testDir. The dependency chain should be sufficient.
    },

    // ========================================
    // 2. GUEST TESTS - No authentication (Login folder only)
    // ========================================
    {
      name: 'chromium-guest',
      testMatch: '**/Login/**/*.spec.js',
      use: {
        ...devices['Desktop Chrome'],
        // No storageState - runs as guest user
      },
    },

    // ========================================
    // 3. AUTHENTICATED TESTS - All other tests automatically authenticated
    // ========================================
    {
      name: 'chromium-authenticated',
      // Test match logic:
      // 1. Match all .spec.js files
      // 2. EXCLUDE Login folder (handled by chromium-guest)
      // 3. EXCLUDE helpers folder (setup/manual save scripts)
      testMatch: [
        '**/*.spec.js',
        '!**/Login/**/*.spec.js',     
        '!**/helpers/**/*.spec.js',   
      ],
      use: {
        ...devices['Desktop Chrome'],
        storageState: AUTH_FILE, // ✅ This is the key for authentication
      },
      dependencies: ['setup'], // Runs setup test exactly once before this project starts
    },

    // ========================================
    // OPTIONAL: Uncomment for other browsers
    // Note: If you uncomment these, each one will add another run of the 'setup' test.
    // ========================================
    
    // Firefox - Guest (Login tests)
    // {
    //   name: 'firefox-guest',
    //   testMatch: '**/Login/**/*.spec.js',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // Firefox - Authenticated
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

    // Mobile Safari - Authenticated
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
  ],
});

// ============================================
// 📖 USAGE COMMANDS
// ============================================
/*

# Run ALL tests (setup + guest + authenticated)
npx playwright test

# Run only Login tests (guest mode - no auth)
npx playwright test --project=chromium-guest

# Run only authenticated tests
npx playwright test --project=chromium-authenticated

# Run specific folder with authentication
npx playwright test WSGTests/Dashboard --project=chromium-authenticated

# Run specific test file
npx playwright test WSGTests/Login/LGN-01.spec.js

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug

# Run in UI mode (interactive)
npx playwright test --ui

# Re-run only the authentication setup
npx playwright test --project=setup

# Run with specific workers
npx playwright test --workers=1

# Generate HTML report
npx playwright show-report

*/
