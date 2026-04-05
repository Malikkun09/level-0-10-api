const UserService = require('../services/UserService');

const UserController = {
    async getAll(req, res) {
        try {
            const users = UserService.getAllUsers();
            res.json({ success: true, data: users });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },
    async getById(req, res) {
        try {
            const user = UserService.getUserById(req.params.id);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });
            res.json({ success: true, data: user });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },
    async create(req, res) {
        try {
            const result = UserService.createUser(req.body);
            res.status(201).json({ success: true, data: { id: result.lastInsertRowid, ...req.body } });
        } catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    },
    async update(req, res) {
        try {
            UserService.updateUser(req.params.id, req.body);
            const user = UserService.getUserById(req.params.id);
            res.json({ success: true, data: user });
        } catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    },
    async delete(req, res) {
        try {
            UserService.deleteUser(req.params.id);
            res.json({ success: true, message: 'User deleted' });
        } catch (err) {
            res.status(404).json({ success: false, message: err.message });
        }
    }
};

module.exports = UserController;