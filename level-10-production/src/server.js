const app = require('./app');
const config = require('../config');

const PORT = config.port;
app.listen(PORT, () => {
    console.log(`Production API running on port ${PORT}`);
    console.log(`Environment: ${config.env}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
});