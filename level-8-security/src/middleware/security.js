const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const config = require('../../config');

const securityMiddleware = [
    helmet(),
    cors({ origin: config.cors.origin, credentials: true }),
    rateLimit({
        windowMs: config.rateLimit.windowMs,
        max: config.rateLimit.max,
        message: { success: false, message: 'Too many requests' }
    })
];

module.exports = securityMiddleware;