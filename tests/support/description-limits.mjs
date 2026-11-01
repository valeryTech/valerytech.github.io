import { readFileSync } from 'node:fs';

const params = readFileSync(new URL('../../config/_default/params.toml', import.meta.url), 'utf8');
const section = params.match(/^\s*\[seo\.description\.length\]\n([\s\S]*?)(?=^\s*\[|(?![\s\S]))/m)?.[1] ?? '';

function limit(name) {
  const value = Number(section.match(new RegExp(`^\\s*${name}\\s*=\\s*(\\d+)`, 'm'))?.[1]);
  if (!value) throw new Error(`Missing seo.description.length.${name} in config/_default/params.toml`);
  return value;
}

export const minDescription = limit('min');
export const maxDescription = limit('max');
