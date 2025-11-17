export const ENV_URLS = {
  //playground: '',
  //dev: '',
  staging: 'https://d28hbaebvkopun.cloudfront.net',
  //prod: 'https://portal.....com',
};


// Prefer TEST_ENV, fallback to ENV, then 'dev'
export const ENV = process.env.TEST_ENV || process.env.ENV || 'staging';
export const ADMIN_EMAIL = 'admin@jlabs.team';
export const ADMIN_PASSWORD = '123456';
export const AUTH_FILE = 'playwright/.auth/user.json';
export const AUTH_DIR = AUTH_FILE.substring(0, AUTH_FILE.lastIndexOf('/'));

export const TEST_ACCOUNTS = {
    FP_PRIMARY: 'wsgadminplaywright@mailnesia.com',
    FP_SECONDARY: 'wsgadminplaywright2@mailnesia.com',
    FP_TERTIARY: 'wsgadminplaywright3@mailnesia.com',
};
