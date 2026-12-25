const app = require('../server.js');
const { connectDB } = require('../database.js');

let connecting;
module.exports = async (req, res) => {
    try {
        // Share concurrent cold starts, but allow a retry after a failure.
        connecting ??= connectDB().finally(() => { connecting = null; });
        await connecting;
    } catch (err) {
        console.error('Database connection failed', err.name, err.code);
        res.statusCode = 503;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        return res.end(JSON.stringify({ error: 'Database unavailable. Please try again shortly.' }));
    }
    return app(req, res);
};
