const db = require('./database');

const UserModel = {
    findByEmail(email) {
        return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    },
    findById(id) {
        return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    },
    findAll() {
        return db.prepare('SELECT id, name, email, created_at FROM users').all();
    },
    create(data) {
        const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
        return stmt.run(data.name, data.email, data.password);
    }
};

module.exports = UserModel;