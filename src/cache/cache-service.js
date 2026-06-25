import redis from './redis.js';

const TTL = 60 * 60; // 1 jam dalam detik

const cacheService = {
  set: async (key, value) => {
    await redis.set(key, JSON.stringify(value), 'EX', TTL);
  },

  get: async (key) => {
    const data = await redis.get(key);
    if (!data) return null;
    return JSON.parse(data);
  },

  delete: async (key) => {
    await redis.del(key);
  },

  deletePattern: async (pattern) => {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  },
};

export default cacheService;
