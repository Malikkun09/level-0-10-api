const AuthService = require('../services/AuthService');

const AuthMiddleware = {
    authenticate(req, res, next) {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'No token provided' });
        }
        
        try {
            const token = authHeader.split(' ')[1];
            const decoded = AuthService.verifyToken(token);
            req.user = decoded;
            next();
        } catch (err) {
            res.status(401).json({ success: false, message: 'Invalid token' });
        }
    },
    
    authorize(...roles) {
        return (req, res, next) => {
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({ success: false, message: 'Access denied' });
            }
            next();
        };
    }
};

module.exports = AuthMiddleware;