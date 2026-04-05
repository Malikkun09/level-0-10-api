const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/hello', (req, res) => {
    res.json({ 
        message: 'Hello World!',
        status: 'success'
    });
});

app.get('/', (req, res) => {
    res.json({
        name: 'Hello World API',
        version: '1.0.0',
        endpoints: ['/hello']
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});