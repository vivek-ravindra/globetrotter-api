import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600 }); // Cache for 1 hour

export const getFromCache = (key: string) => {
  return cache.get(key);
};

export const setCache = (key: string, data: any) => {
  cache.set(key, data);
};
