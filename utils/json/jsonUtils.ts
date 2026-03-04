export function withoutKeys<T extends Record<string, any>>(obj: T, keys: string[]): T {
  if (!obj || typeof obj !== 'object') return obj;
  const keySet = new Set(keys);
  return JSON.parse(
    JSON.stringify(obj, (key, value) => (keySet.has(key) ? undefined : value))
  );
}