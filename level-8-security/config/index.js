module.exports = {
    port: process.env.PORT || 3007,
    jwt: { secret: process.env.JWT_SECRET || 'secret', expiresIn: '24h' },
    rateLimit: { windowMs: 15 * 60 * 1000, max: 100 },
    cors: { origin: process.env.CORS_ORIGIN || '*' }
};