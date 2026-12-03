import { readFile, writeFile } from 'node:fs/promises';
import { apiURL, normalizeReleases } from '../src/data/downloads.mjs';
const file = new URL('../src/data/releases.json', import.meta.url);
const fallback = JSON.parse(await readFile(file,'utf8'));
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Shellumi-website' };
if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
async function get(repo, key) {
  try {
    const response = await fetch(apiURL(repo), { headers, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw Error(repo + ': ' + response.status);
    return {rows:normalizeReleases(await response.json(),repo),updated:true};
  } catch(error) {
    console.warn(repo + ' metadata unavailable; retaining bundled fallback:',error.message);
    return {rows:fallback[key],updated:false};
  }
}
const [client,server]=await Promise.all([get('Shellumi','client'),get('Shellumi-Server','server')]);
await writeFile(file,JSON.stringify({updatedAt:client.updated?new Date().toISOString():fallback.updatedAt,client:client.rows,server:server.rows},null,2)+'\n');
