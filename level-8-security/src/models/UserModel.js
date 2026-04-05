const db = require('./database');
module.exports = {
    findByEmail: (email) => db.prepare('SELECT * FROM users WHERE email = ?').get(email),
    create: (data) => db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(data.name, data.email, data.password),
    findAll: () => db.prepare('SELECT id, name, email FROM users').all(),
    findById: (id) => db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(id)
};