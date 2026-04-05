const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/UserModel');
const config = require('../../config');

const AuthService = {
    async register(data) {
        const existing = UserModel.findByEmail(data.email);
        if (existing) throw new Error('Email already registered');
        
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const result = UserModel.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role || 'user'
        });
        
        return { id: result.lastInsertRowid, name: data.name, email: data.email };
    },
    
    async login(email, password) {
        const user = UserModel.findByEmail(email);
        if (!user) throw new Error('Invalid credentials');
        
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) throw new Error('Invalid credentials');
        
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            config.jwt.secret,
            { expiresIn: config.jwt.expiresIn }
        );
        
        return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
    },
    
    verifyToken(token) {
        return jwt.verify(token, config.jwt.secret);
    }
};

module.exports = AuthService;