import sources from '../data/official-sources.json';

export interface OfficialSource {
  code_label: string;
  code_url: string;
  map_label: string;
  map_url: string;
}

// Links were opened in a browser on this date and showed the city and its zoning code or map.
export const SOURCES_CHECKED = '30 November 2026';

export function getOfficialSource(state: string, county: string, city: string): OfficialSource | null {
  const row = (sources as any[]).find((s) => s.state === state && s.county === county && s.city === city);
  if (!row || (!row.code_url && !row.map_url)) return null;
  return {
    code_label: row.code_label || '',
    code_url: row.code_url || '',
    map_label: row.map_label || 'Official zoning map',
    map_url: row.map_url || '',
  };
}
