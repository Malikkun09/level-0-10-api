module.exports = {
    port: process.env.PORT || 3005,
    jwt: {
        secret: process.env.JWT_SECRET || 'super-secret-key',
        expiresIn: '24h'
    }
};