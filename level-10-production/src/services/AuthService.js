const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/UserModel');
const config = require('../../config');

module.exports = {
    async register(data) {
        if (UserModel.findByEmail(data.email)) throw new Error('Email registered');
        const hashed = await bcrypt.hash(data.password, 10);
        const result = UserModel.create({ name: data.name, email: data.email, password: hashed });
        return { id: result.lastInsertRowid, name: data.name, email: data.email };
    },
    async login(email, password) {
        const user = UserModel.findByEmail(email);
        if (!user || !await bcrypt.compare(password, user.password)) throw new Error('Invalid credentials');
        if (!config.jwt.secret) throw new Error('JWT_SECRET not configured');
        const token = jwt.sign({ id: user.id, email: user.email }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
        return { token, user: { id: user.id, name: user.name, email: user.email } };
    }
};