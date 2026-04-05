const db = require('./database');
const UserModel = {
    findByEmail: (email) => db.prepare('SELECT * FROM users WHERE email = ?').get(email),
    create: (data) => db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(data.name, data.email, data.password)
};
module.exports = UserModel;