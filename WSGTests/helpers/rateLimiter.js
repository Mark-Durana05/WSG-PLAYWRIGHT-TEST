// WSGTests/helpers/rateLimiter.js

/**
 * Rate Limiter Helper
 * Tracks last request time per email to avoid hitting API rate limits
 */

import fs from 'fs';
import path from 'path';

const RATE_LIMIT_FILE = path.join(process.cwd(), '.rate-limit-state.json');

function loadRateLimitState() {
  if (fs.existsSync(RATE_LIMIT_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(RATE_LIMIT_FILE, 'utf-8'));
    } catch {
      return {};
    }
  }
  return {};
}

function saveRateLimitState(state) {
  fs.writeFileSync(RATE_LIMIT_FILE, JSON.stringify(state, null, 2));
}

let lastRequestTime = loadRateLimitState();

/**
 * Wait for rate limit cooldown before making request
 * @param {string} email - Email being used for the request
 * @param {number} cooldownSeconds - Cooldown period in seconds (default: 65)
 */
export async function waitForRateLimit(email, cooldownSeconds = 65) {
  const now = Date.now();
  const lastTime = lastRequestTime[email] || 0;
  const timeSinceLastRequest = (now - lastTime) / 1000;

  if (timeSinceLastRequest < cooldownSeconds) {
    const waitTime = Math.ceil((cooldownSeconds - timeSinceLastRequest) * 1000);
    const waitSeconds = Math.ceil(waitTime / 1000);

    console.log(
      `⏳ Rate limit protection: Waiting ${waitSeconds}s before next request for ${email}`
    );
    console.log(
      `   Last request was ${Math.floor(timeSinceLastRequest)}s ago, cooldown is ${cooldownSeconds}s`
    );

    await new Promise((resolve) => setTimeout(resolve, waitTime));
  }

  // Record this request time and save to file
  lastRequestTime[email] = Date.now();
  saveRateLimitState(lastRequestTime);
  console.log(`✓ Request allowed for ${email}`);
}

/**
 * Reset rate limiter tracking
 */
export function resetRateLimiter() {
  lastRequestTime = {};
  if (fs.existsSync(RATE_LIMIT_FILE)) {
    fs.unlinkSync(RATE_LIMIT_FILE);
  }
  console.log('✓ Rate limiter reset');
}

/**
 * Check if email is currently rate limited
 */
export function isRateLimited(email, cooldownSeconds = 65) {
  const now = Date.now();
  const lastTime = lastRequestTime[email] || 0;
  const timeSinceLastRequest = (now - lastTime) / 1000;

  return timeSinceLastRequest < cooldownSeconds;
}

/**
 * Get time remaining until rate limit expires
 */
export function getRateLimitRemaining(email, cooldownSeconds = 65) {
  const now = Date.now();
  const lastTime = lastRequestTime[email] || 0;
  const timeSinceLastRequest = (now - lastTime) / 1000;

  if (timeSinceLastRequest >= cooldownSeconds) {
    return 0;
  }

  return Math.ceil(cooldownSeconds - timeSinceLastRequest);
}