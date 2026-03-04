
export function pretty(obj: unknown) {
  try {
    return JSON.stringify(obj, null, 2);
  } catch {
    return String(obj);
  }
}

export function toProperJson(obj: unknown): string {
  return JSON.stringify(obj, null, 2);
}

