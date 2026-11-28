type Json = { [k: string]: Json } | string | number | boolean | null | Json[];

/** Липсващ ключ в езика → стойността от bg. */
export function mergeMessages<T extends Record<string, unknown>>(base: T, over: Record<string, unknown>): T {
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    if (v && typeof v === "object" && !Array.isArray(v) && b && typeof b === "object" && !Array.isArray(b)) {
      out[k] = mergeMessages(b as Record<string, unknown>, v as Record<string, unknown>);
    } else if (v !== undefined && v !== "") {
      out[k] = v as Json;
    }
  }
  return out as T;
}
