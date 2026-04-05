const AuthService = require('../services/AuthService');
const validate = require('../middleware/validate');
const { registerValidation, loginValidation } = require('../validators/authValidators');

const AuthController = {
    register: [
        registerValidation,
        validate,
        async (req, res, next) => {
            try {
                const user = await AuthService.register(req.body);
                res.status(201).json({ success: true, data: user });
            } catch (err) {
                next(err);
            }
        }
    ],
    
    login: [
        loginValidation,
        validate,
        async (req, res, next) => {
            try {
                const result = await AuthService.login(req.body.email, req.body.password);
                res.json({ success: true, data: result });
            } catch (err) {
                next(err);
            }
        }
    ]
};

module.exports = AuthController;