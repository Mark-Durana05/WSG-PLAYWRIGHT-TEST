// WSGTests/helpers/rateLimiter.js

/**
 * Rate Limiter Helper
 * Tracks last request time per email to avoid hitting API rate limits
 */

const lastRequestTime = {};

/**
 * Wait for rate limit cooldown before making request
 * @param {string} email - Email being used for the request
 * @param {number} cooldownSeconds - Cooldown period in seconds (default: 65)
 */
export async function waitForRateLimit(email, cooldownSeconds = 65) {
    const now = Date.now();
    const lastTime = lastRequestTime[email] || 0;
    const timeSinceLastRequest = (now - lastTime) / 1000; // Convert to seconds
    
    if (timeSinceLastRequest < cooldownSeconds) {
        const waitTime = Math.ceil((cooldownSeconds - timeSinceLastRequest) * 1000);
        const waitSeconds = Math.ceil(waitTime / 1000);
        
        console.log(`⏳ Rate limit protection: Waiting ${waitSeconds}s before next request for ${email}`);
        console.log(`   Last request was ${Math.floor(timeSinceLastRequest)}s ago, cooldown is ${cooldownSeconds}s`);
        
        await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    
    // Record this request time
    lastRequestTime[email] = Date.now();
    console.log(`✓ Request allowed for ${email}`);
}

/**
 * Reset rate limiter tracking (useful for cleanup or testing)
 */
export function resetRateLimiter() {
    Object.keys(lastRequestTime).forEach(key => delete lastRequestTime[key]);
    console.log('✓ Rate limiter reset');
}

/**
 * Check if email is currently rate limited (without waiting)
 * @param {string} email 
 * @param {number} cooldownSeconds 
 * @returns {boolean} true if rate limited
 */
export function isRateLimited(email, cooldownSeconds = 65) {
    const now = Date.now();
    const lastTime = lastRequestTime[email] || 0;
    const timeSinceLastRequest = (now - lastTime) / 1000;
    
    return timeSinceLastRequest < cooldownSeconds;
}

/**
 * Get time remaining until rate limit expires
 * @param {string} email 
 * @param {number} cooldownSeconds 
 * @returns {number} seconds remaining (0 if not rate limited)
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