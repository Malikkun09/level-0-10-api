const UserModel = require('../models/UserModel');

const UserService = {
    getAllUsers() {
        return UserModel.findAll();
    },
    getUserById(id) {
        return UserModel.findById(id);
    },
    createUser(data) {
        if (!data.name || !data.email) {
            throw new Error('Name and email are required');
        }
        return UserModel.create(data);
    },
    updateUser(id, data) {
        const user = UserModel.findById(id);
        if (!user) throw new Error('User not found');
        return UserModel.update(id, { name: data.name || user.name, email: data.email || user.email });
    },
    deleteUser(id) {
        const user = UserModel.findById(id);
        if (!user) throw new Error('User not found');
        return UserModel.delete(id);
    }
};

module.exports = UserService;