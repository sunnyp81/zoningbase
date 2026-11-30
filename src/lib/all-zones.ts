export type ZoneRow = {
  state: string; abbreviation: string; city: string; zone_code: string; zone_name: string;
  max_height_ft: unknown; far: unknown; min_lot_size_sqft: unknown;
  setback_front_ft: unknown; setback_rear_ft: unknown; setback_side_ft: unknown;
  uses: number; path: string;
};

export async function allZones(db: D1Database): Promise<ZoneRow[]> {
  const r = await db
    .prepare(
      `SELECT s.name AS state, s.abbreviation, ci.name AS city, z.zone_code, z.zone_name,
              z.max_height_ft, z.far, z.min_lot_size_sqft, z.setback_front_ft, z.setback_rear_ft, z.setback_side_ft,
              (SELECT COUNT(*) FROM zone_permitted_uses zpu WHERE zpu.zone_id = z.id) AS uses,
              '/' || s.slug || '/' || co.slug || '/' || ci.slug || '/zoning/' || z.zone_code_slug || '/' AS path
       FROM zones z
       JOIN cities ci ON z.city_id = ci.id
       JOIN counties co ON ci.county_id = co.id
       JOIN states s ON co.state_id = s.id
       ORDER BY s.name, ci.name, z.zone_code`
    )
    .all<ZoneRow>();
  return r.results;
}

export const asNum = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
