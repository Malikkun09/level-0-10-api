const db = require('./database');

module.exports = {
    findAll(page = 1, limit = 10) {
        const offset = (page - 1) * limit;
        const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC LIMIT ? OFFSET ?').all(limit, offset);
        const total = db.prepare('SELECT COUNT(*) as count FROM posts').get().count;
        return { data: posts, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
    },
    create(data) {
        const result = db.prepare('INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)').run(data.user_id, data.title, data.content);
        return { id: result.lastInsertRowid, ...data };
    }
};