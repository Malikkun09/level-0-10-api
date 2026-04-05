const AuthService = require('../services/AuthService');

const AuthController = {
    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            if (!name || !email || !password) {
                return res.status(400).json({ success: false, message: 'All fields required' });
            }
            const user = await AuthService.register(req.body);
            res.status(201).json({ success: true, data: user });
        } catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    },
    
    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ success: false, message: 'Email and password required' });
            }
            const result = await AuthService.login(email, password);
            res.json({ success: true, data: result });
        } catch (err) {
            res.status(401).json({ success: false, message: err.message });
        }
    }
};

module.exports = AuthController;