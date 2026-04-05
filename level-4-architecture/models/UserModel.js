const db = require('./database');

const UserModel = {
    findAll() {
        return db.prepare('SELECT * FROM users').all();
    },
    findById(id) {
        return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    },
    create(data) {
        const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
        return stmt.run(data.name, data.email);
    },
    update(id, data) {
        const stmt = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?');
        return stmt.run(data.name, data.email, id);
    },
    delete(id) {
        return db.prepare('DELETE FROM users WHERE id = ?').run(id);
    }
};

module.exports = UserModel;