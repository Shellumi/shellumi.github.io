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

const home = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
for (const marker of ['matrix-field', 'gateway-diagram', 'gateway-title', 'gateway-description', 'Work vault', 'Lab vault', 'Personal vault', 'motion-toggle', 'data-motion="off"', 'ILLUSTRATIVE']) {
  if (!home.includes(marker)) throw Error('Missing accessible hero visual: ' + marker);
}
const motionCss = await readFile(new URL('../src/styles/hero-motion.css', import.meta.url), 'utf8');
for (const marker of ['prefers-reduced-motion:reduce', 'animation-play-state:paused', 'data-in-view="false"', '@keyframes matrix-drift', '@keyframes gateway-packet']) {
  if (!motionCss.includes(marker)) throw Error('Missing motion safeguard: ' + marker);
}
console.log('Verified hero topology markup and motion safeguard declarations (static checks, not browser tests).');
