const db = require('./database');

const UserModel = {
    findByEmail(email) {
        return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    },
    findById(id) {
        return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    },
    create(data) {
        const stmt = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
        return stmt.run(data.name, data.email, data.password, data.role || 'user');
    }
};

module.exports = UserModel;