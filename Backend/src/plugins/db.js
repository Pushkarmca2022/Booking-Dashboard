const fp = require('fastify-plugin');
const mongoose = require('mongoose');
const config = require('../config');

const dbConnector = async (fastify, options) => {
    try {
        const conn = await mongoose.connect(config.mongoUri);
        fastify.log.info(`MongoDB Connected: ${conn.connection.host}`);

        fastify.addHook('onClose', async (instance) => {
            await mongoose.connection.close();
            fastify.log.info('MongoDB connection closed');
        });

    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

module.exports = fp(dbConnector);
