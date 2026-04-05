module.exports = {
    port: process.env.PORT || 3006,
    jwt: { secret: process.env.JWT_SECRET || 'secret', expiresIn: '24h' }
};