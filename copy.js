function deepCopy(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);

  let copy;
  if (value instanceof Date) copy = new Date(value.getTime());
  else if (value instanceof Map) copy = new Map();
  else if (value instanceof Set) copy = new Set();
  else if (Array.isArray(value)) copy = [];
  else copy = Object.create(Object.getPrototypeOf(value));

  Object.setPrototypeOf(copy, Object.getPrototypeOf(value));
  seen.set(value, copy);
  if (value instanceof Map) {
    for (const [key, item] of value) copy.set(deepCopy(key, seen), deepCopy(item, seen));
  }
  if (value instanceof Set) {
    for (const item of value) copy.add(deepCopy(item, seen));
  }
  for (const key of Reflect.ownKeys(value)) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if ('value' in descriptor) descriptor.value = deepCopy(descriptor.value, seen);
    Object.defineProperty(copy, key, descriptor);
  }
  return copy;
}

