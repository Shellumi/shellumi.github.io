import selector from '../data/downloads.mjs?raw';
import releases from '../data/releases.json';
export const prerender = true;
export function GET() {
  return new Response(selector + '\nexport const snapshot = ' + JSON.stringify(releases.client) + ';\n', {headers:{'Content-Type':'text/javascript; charset=utf-8'}});
}
