const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const morgan = require('morgan');
const config = require('../config');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: config.cors.origin, credentials: true }));
app.use(compression());
app.use(express.json({ limit: '10kb' }));
app.use(rateLimit({ windowMs: config.rateLimit.windowMs, max: config.rateLimit.max, message: { success: false, message: 'Too many requests' } }));
app.use(morgan(config.logging));

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));
app.get('/api/version', (req, res) => res.json({ version: '1.0.0', env: config.env }));
app.use('/api/auth', authRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

module.exports = app;