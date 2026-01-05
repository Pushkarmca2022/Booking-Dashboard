const fastify = require('fastify');
const cors = require('@fastify/cors');
const swagger = require('@fastify/swagger');
const swaggerUi = require('@fastify/swagger-ui');
const db = require('./plugins/db');
const bookingRoutes = require('./routes/bookings');

const build = (opts = {}) => {
    const app = fastify({
        ...opts,
        ajv: {
            customOptions: {
                removeAdditional: 'all',
                coerceTypes: true,
                useDefaults: true,
                keywords: ['example']
            }
        }
    });

    // Register Plugins
    app.register(cors, {
        origin: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    });

    // Swagger Configuration
    app.register(swagger, {
        swagger: {
            info: {
                title: 'Booking Dashboard API',
                description: 'API for Booking Dashboard',
                version: '0.1.0'
            },
            host: 'localhost:3001',
            schemes: ['http'],
            consumes: ['application/json'],
            produces: ['application/json'],
            tags: [
                { name: 'Bookings', description: 'Booking related end-points' }
            ]
        }
    });

    app.register(swaggerUi, {
        routePrefix: '/docs',
        uiConfig: {
            docExpansion: 'full',
            deepLinking: false
        }
    });

    app.register(db);

    // Register Routes
    app.register(bookingRoutes);

    return app;
};

module.exports = { build };
