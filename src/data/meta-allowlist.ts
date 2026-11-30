// Zone pages whose production meta rendered "N/A" or text in a numeric slot, top 20 by Search Console
// impressions 31 Oct to 27 Nov 2026. Capped at 20 by the bulk meta rewrite guard; others keep the old string.
export const META_ALLOWLIST = new Set<string>([
  '/california/los-angeles-county/los-angeles/zoning/r2/',
  '/texas/bexar-county/san-antonio/zoning/r-4/',
  '/florida/duval-county/jacksonville/zoning/rr-acre/',
  '/california/los-angeles-county/los-angeles/zoning/m1/',
  '/california/los-angeles-county/los-angeles/zoning/c2/',
  '/california/los-angeles-county/los-angeles/zoning/cm/',
  '/california/santa-clara-county/san-jose/zoning/r-1/',
  '/california/los-angeles-county/los-angeles/zoning/r1/',
  '/california/los-angeles-county/los-angeles/zoning/r5/',
  '/california/sacramento-county/sacramento/zoning/r-1/',
  '/florida/duval-county/jacksonville/zoning/ccg-1/',
  '/california/los-angeles-county/los-angeles/zoning/r4/',
  '/california/san-diego-county/san-diego/zoning/rs-1-1/',
  '/florida/pinellas-county/st-petersburg/zoning/nt-1/',
  '/florida/hillsborough-county/tampa/zoning/cg/',
  '/california/sacramento-county/sacramento/zoning/c-2/',
  '/texas/tarrant-county/fort-worth/zoning/a-5/',
  '/california/santa-clara-county/san-jose/zoning/r-m/',
  '/california/los-angeles-county/los-angeles/zoning/m2/',
  '/california/los-angeles-county/los-angeles/zoning/r3/',
]);
