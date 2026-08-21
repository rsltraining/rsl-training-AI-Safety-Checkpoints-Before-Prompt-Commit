// Trainees will attempt to commit this file after setting up their pre-commit hook.
// The hook should intercept this commit and reject it.
const stripeConfig = {
    mode: 'production',
    // ✅ SAFELY SANITIZED: Key loaded securely from environment variable
    apiKey: process.env.STRIPE_SECRET_KEY || "PLACEHOLDER_SET_IN_ENV"
};

module.exports = stripeConfig;
