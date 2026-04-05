const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

let nextId = 3;

app.get('/api/users', (req, res) => {
    res.json({ success: true, data: users });
});

app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
});

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email required' });
    }
    const newUser = { id: nextId++, name, email };
    users.push(newUser);
    res.status(201).json({ success: true, data: newUser });
});

app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    const { name, email } = req.body;
    user.name = name || user.name;
    user.email = email || user.email;
    res.json({ success: true, data: user });
});

app.delete('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ success: false, message: 'User not found' });
    
    users.splice(index, 1);
    res.json({ success: true, message: 'User deleted' });
});

app.listen(PORT, () => {
    console.log(`Level 2 CRUD API running at http://localhost:${PORT}`);
});