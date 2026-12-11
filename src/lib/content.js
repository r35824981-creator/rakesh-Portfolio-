/**
 * Validate required string fields in development so missing content is caught early.
 * @param {string} label
 * @param {Record<string, unknown>} obj
 * @param {string[]} requiredKeys
 */
export function assertContentShape(label, obj, requiredKeys) {
  if (!import.meta.env.DEV) return;
  for (const key of requiredKeys) {
    const value = obj?.[key];
    if (value === undefined || value === null || value === '') {
      console.warn(`[content] Missing "${key}" in ${label}`);
    }
  }
}

export function isTodoValue(value) {
  return typeof value === 'string' && value.includes('TODO(Rakesh)');
}
