const express = require('express');
const routes = require('./routes');
const { errorHandler } = require('./middleware/errorHandler');
const cache = require('./services/cacheService');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
routes(app);
app.use(errorHandler);

cache.connect();

const PORT = process.env.PORT || 3007;
app.listen(PORT, () => console.log(`Level 8 Security API running at http://localhost:${PORT}`));