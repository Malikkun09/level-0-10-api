const Redis = require('ioredis');

const redis = new Redis({ lazyConnect: true });

redis.on('error', () => console.log('Redis not connected (cache disabled)'));

const cache = {
    async get(key) {
        try { return await redis.get(key); } catch { return null; }
    },
    async set(key, value, ttl = 300) {
        try { await redis.setex(key, ttl, value); } catch {}
    },
    async del(key) {
        try { await redis.del(key); } catch {}
    },
    async connect() {
        try { await redis.connect(); } catch {}
    }
};

module.exports = cache;