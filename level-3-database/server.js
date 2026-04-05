const express = require('express');
const app = express();
const db = require('./database');

app.use(express.json());

app.get('/api/users', (req, res) => {
    const users = db.prepare('SELECT * FROM users').all();
    res.json({ success: true, data: users });
});

app.get('/api/users/:id', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
});

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ success: false, message: 'Name and email required' });
    
    try {
        const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
        const result = stmt.run(name, email);
        res.status(201).json({ success: true, data: { id: result.lastInsertRowid, name, email } });
    } catch (err) {
        res.status(400).json({ success: false, message: 'Email already exists' });
    }
});

app.put('/api/users/:id', (req, res) => {
    const { name, email } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const stmt = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?');
    stmt.run(name || user.name, email || user.email, req.params.id);
    res.json({ success: true, data: { ...user, name: name || user.name, email: email || user.email } });
});

app.delete('/api/users/:id', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: 'User deleted' });
});

const PORT = 3002;
app.listen(PORT, () => console.log(`Level 3 DB API running at http://localhost:${PORT}`));