const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Documentation',
            version: '1.0.0',
            description: 'REST API with Swagger documentation'
        },
        servers: [{ url: 'http://localhost:3006', description: 'Development server' }]
    },
    apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);