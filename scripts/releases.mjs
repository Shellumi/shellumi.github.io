import { writeFile } from 'node:fs/promises';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Shellumi-website' };
if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
async function get(repo) {
  const response = await fetch('https://api.github.com/repos/MJKhaani/' + repo + '/releases?per_page=10', { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error(repo + ': ' + response.status);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw Error('Invalid release response');
  const prefix = 'https://github.com/MJKhaani/' + repo + '/releases/';
  return rows.filter(r => !r.draft && typeof r.html_url === 'string' && r.html_url.startsWith(prefix)).map(r => ({
    tag: String(r.tag_name), url:r.html_url, prerelease:Boolean(r.prerelease), publishedAt:String(r.published_at || ''),
    assets: (r.assets || []).filter(a => typeof a.browser_download_url === 'string' && a.browser_download_url.startsWith(prefix + 'download/') && Number.isFinite(a.size)).map(a => ({name:String(a.name),url:a.browser_download_url,size:a.size,digest:typeof a.digest === 'string' && /^sha256:[a-f0-9]{64}$/i.test(a.digest) ? a.digest : null}))
  }));
}
try {
  const [client, server] = await Promise.all([get('Shellumi'), get('Shellumi-Server')]);
  await writeFile(new URL('../src/data/releases.json', import.meta.url), JSON.stringify({updatedAt:new Date().toISOString(),client,server},null,2)+'\n');
} catch (error) {
  console.warn('Release metadata unavailable; retaining bundled fallback:', error.message);
}
