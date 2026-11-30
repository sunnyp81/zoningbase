// Common zone codes that appear in several covered cities with different meanings.
export const CODE_FAMILIES = ['r1', 'r2', 'r3', 'r4', 'c1', 'c2', 'm1'] as const;
export type CodeFamily = (typeof CODE_FAMILIES)[number];

export const normalise = (code: string) => code.toLowerCase().replace(/-/g, '');

export function familyOf(code: string): CodeFamily | null {
  const n = normalise(code);
  return (CODE_FAMILIES as readonly string[]).includes(n) ? (n as CodeFamily) : null;
}

export const FAMILY_LABEL: Record<CodeFamily, string> = {
  r1: 'residential',
  r2: 'residential',
  r3: 'residential',
  r4: 'residential',
  c1: 'commercial',
  c2: 'commercial',
  m1: 'manufacturing or industrial',
};
