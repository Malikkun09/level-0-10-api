module.exports = {
    port: process.env.PORT || 3004,
    jwt: {
        secret: process.env.JWT_SECRET || 'super-secret-key-change-in-production',
        expiresIn: '24h'
    }
};