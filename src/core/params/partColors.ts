/**
 * Single-part colour picks, kept in one text setting as "cap-0=pink;legend-1=yellow".
 *
 * Shared by the parts list, which writes them, and a generator, which applies
 * them. A plain string so the picks ride along with everything a setting
 * already does: undo, the permalink, saved templates.
 */
export function parsePicks(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  for (const pair of String(raw ?? '').split(';')) {
    const [id, v] = pair.split('=');
    if (id && v) out[id] = v;
  }
  return out;
}

/** The picks with `id` set to `value`, or cleared when `value` is null. */
export function setPick(raw: unknown, id: string, value: string | null): string {
  const map = parsePicks(raw);
  if (value) map[id] = value;
  else delete map[id];
  return Object.entries(map)
    .map(([k, v]) => `${k}=${v}`)
    .join(';');
}
