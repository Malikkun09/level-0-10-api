const express = require('express');
const router = express.Router();
const AuthMiddleware = require('../middleware/authMiddleware');

const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

router.get('/', AuthMiddleware.authenticate, (req, res) => {
    res.json({ success: true, data: users, user: req.user });
});

router.get('/:id', AuthMiddleware.authenticate, (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
});

module.exports = router;