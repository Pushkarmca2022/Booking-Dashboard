const { build } = require('./app');
const config = require('./config');

const app = build({ logger: true });

const start = async () => {
    try {
        await app.listen({ port: config.port });
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

start();
