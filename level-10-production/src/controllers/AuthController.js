const AuthService = require('../services/AuthService');
const { body } = require('express-validator');
const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    next();
};

module.exports = {
    register: [
        body('name').isLength({ min: 2 }),
        body('email').isEmail(),
        body('password').isLength({ min: 6 }),
        validate,
        async (req, res, next) => {
            try {
                const user = await AuthService.register(req.body);
                res.status(201).json({ success: true, data: user });
            } catch (err) { res.status(400).json({ success: false, message: err.message }); }
        }
    ],
    login: [
        body('email').isEmail(),
        body('password').notEmpty(),
        validate,
        async (req, res, next) => {
            try {
                const result = await AuthService.login(req.body.email, req.body.password);
                res.json({ success: true, data: result });
            } catch (err) { res.status(400).json({ success: false, message: err.message }); }
        }
    ]
};