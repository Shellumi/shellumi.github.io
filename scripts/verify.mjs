import { readFile } from 'node:fs/promises';
const paths = ['index','download/index','server/index','changelog/index','docs/index','docs/getting-started/index','docs/security/index','docs/contributing/index'];
for (const path of paths) {
  const html = await readFile(new URL('../dist/' + path + '.html', import.meta.url),'utf8');
  if (!html.includes('Shellumi') || !html.includes('<title>')) throw Error('Missing branding or title: ' + path);
  for (const match of html.matchAll(/href="(\/[a-zA-Z0-9/_-]+\/)"/g)) {
    await readFile(new URL('../dist' + match[1] + 'index.html', import.meta.url));
  }
}
console.log('Verified ' + paths.length + ' built pages and their internal directory links.');
