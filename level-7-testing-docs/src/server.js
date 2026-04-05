const app = require('./app');
const config = require('../config');

const PORT = config.port;
app.listen(PORT, () => console.log(`Level 7 Docs API running at http://localhost:${PORT}/api-docs`));