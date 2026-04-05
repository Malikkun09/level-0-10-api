const authRoutes = require('./authRoutes');
const securityMiddleware = require('../middleware/security');

module.exports = (app) => {
    securityMiddleware.forEach(m => app.use(m));
    app.use('/api/auth', authRoutes);
};