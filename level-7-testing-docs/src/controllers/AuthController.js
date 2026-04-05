const AuthService = require('../services/AuthService');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

const AuthController = {
    register: [
        body('name').isLength({ min: 2 }).withMessage('Name required'),
        body('email').isEmail().withMessage('Invalid email'),
        body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
        validate,
        async (req, res, next) => {
            try {
                const user = await AuthService.register(req.body);
                res.status(201).json({ success: true, data: user });
            } catch (err) { next(err); }
        }
    ],
    login: [
        body('email').isEmail(), body('password').notEmpty(),
        validate,
        async (req, res, next) => {
            try {
                const result = await AuthService.login(req.body.email, req.body.password);
                res.json({ success: true, data: result });
            } catch (err) { next(err); }
        }
    ]
};
module.exports = AuthController;