import type { APIRoute } from 'astro';
import { getDB } from '../../lib/db';
import { allZones, asNum } from '../../lib/all-zones';

const esc = (v: unknown) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const GET: APIRoute = async ({ locals }) => {
  const rows = await allZones(getDB(locals));
  const head = ['state', 'city', 'zone_code', 'zone_name', 'max_height_ft', 'far', 'min_lot_size_sqft', 'setback_front_ft', 'setback_rear_ft', 'setback_side_ft', 'permitted_uses_listed', 'url'];
  const lines = [head.join(',')];
  for (const r of rows) {
    lines.push([
      r.state, r.city, r.zone_code, r.zone_name,
      asNum(r.max_height_ft), asNum(r.far), asNum(r.min_lot_size_sqft),
      asNum(r.setback_front_ft), asNum(r.setback_rear_ft), asNum(r.setback_side_ft),
      r.uses, `https://zoningbase.com${r.path}`,
    ].map(esc).join(','));
  }
  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'inline; filename="zoningbase-zoning-standards.csv"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
