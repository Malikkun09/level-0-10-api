module.exports = {
    port: process.env.PORT || 3008,
    jwt: { secret: process.env.JWT_SECRET || 'secret', expiresIn: '24h' },
    upload: { dir: './uploads', maxSize: 5 * 1024 * 1024 }
};