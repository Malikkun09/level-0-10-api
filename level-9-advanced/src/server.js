const http = require('http');
const express = require('express');
const postRoutes = require('./routes/postRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const { initSocket } = require('./services/socketService');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/posts', postRoutes);
app.use('/api/upload', uploadRoutes);
app.use(errorHandler);

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 3008;
server.listen(PORT, () => console.log(`Level 9 Advanced API running at http://localhost:${PORT}`));