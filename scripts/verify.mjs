import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const paths = ['index','download/index','server/index','vault-security/index','workflows/index','changelog/index','docs/index','docs/getting-started/index','docs/security/index','docs/contributing/index'];
for (const path of paths) {
  const html = await readFile(new URL('../dist/' + path + '.html', import.meta.url),'utf8');
  if (!html.includes('Shellumi') || !html.includes('<title>')) throw Error('Missing branding or title: ' + path);
  for (const match of html.matchAll(/href="(\/[a-zA-Z0-9/_-]+\/)"/g)) {
    await readFile(new URL('../dist' + match[1] + 'index.html', import.meta.url));
  }
}
console.log('Verified ' + paths.length + ' built pages and their internal directory links.');

const home = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
for (const marker of ['id="topology"', 'id="vstage"', 'Work vault', 'Lab vault', 'Personal vault', 'Conceptual demo', 'id="term"', 'id="dlOther"', '07 / Discovery', 'id="features"', 'id="cmdk"', 'id="download"', 'id="donate"', 'href="/download/"', 'href="/docs/"', 'href="/css/style.css"', 'src="/js/main.js"', 'donations are not enabled'.toLowerCase()]) {
  if (!home.toLowerCase().includes(marker.toLowerCase())) throw Error('Missing new homepage element: ' + marker);
}
const designCss = await readFile(new URL('../dist/css/style.css', import.meta.url), 'utf8');
const designJs = await readFile(new URL('../dist/js/main.js', import.meta.url), 'utf8');
for (const marker of ['prefers-reduced-motion:reduce', '.no-motion .gallery__pin']) {
  if (!designCss.includes(marker)) throw Error('Missing motion safeguard: ' + marker);
}
for (const marker of ["'no-motion'", "if (!hasGSAP || reduce)", "import('/home-download.js')", "if (!selected.addr) return", "COINS.filter(c => c.addr)"]) {
  if (!designJs.includes(marker)) throw Error('Missing homepage interaction safeguard: ' + marker);
}
if (/addr:\s*['"][^'"]+['"]/.test(designJs)) throw Error('Unapproved donation wallet address');
if (!home.includes('id="donCopy" type="button" disabled') || home.includes('assets/gallery/') || home.includes('assets/icons/')) throw Error('Unsafe donation or unresolved archive asset paths');
console.log('Verified redesign markup, local assets, reduced-motion fallback, downloads routing and disabled donations (static checks).');

const assets = JSON.parse(await readFile(new URL('../public/icons/manifest.json', import.meta.url),'utf8'));
for (const [name, info] of Object.entries(assets)) {
  const file = await readFile(new URL('../dist/icons/' + name + '.png', import.meta.url));
  const expected = name === 'shellumi_logo' ? 256 : 128;
  if (file.subarray(0,8).toString('hex') !== '89504e470d0a1a0a' || file.readUInt32BE(16) !== expected || file.readUInt32BE(20) !== expected) throw Error('Incorrect PNG dimensions: ' + name);
  const sha = createHash('sha1').update('blob ' + file.length + '\0').update(file).digest('hex');
  if (sha !== info.sha) throw Error('Icon differs from upstream: ' + name);
}
for (const [page, names] of [['index',[]],['download/index',['os_macos','os_linux','os_windows']],['server/index',['server_sync','vaults','server']]]) {
  const html = await readFile(new URL('../dist/' + page + '.html',import.meta.url),'utf8');
  for (const name of ['shellumi_logo', ...names]) if (!html.includes('/icons/' + name + '.png')) throw Error('Missing local icon ' + name + ' on ' + page);
}
const docLogo = await readFile(new URL('../src/assets/shellumi_logo.png',import.meta.url));
const publicLogo = await readFile(new URL('../dist/icons/shellumi_logo.png',import.meta.url));
if (!docLogo.equals(publicLogo)) throw Error('Documentation logo differs');
console.log('Verified original icon bytes, dimensions, local references, and motion markup.');

// Gallery is enabled only when the full sanitized asset set is present.
const galleryNames = ["current-overview","current-hosts","current-identities","current-terminal","current-sftp","current-rdp","current-vnc","current-cloud-discovery","current-self-hosted-discovery","current-aws","current-azure","current-digitalocean","current-vcenter","current-proxmox","current-jumpserver","current-cisco-cdp","current-multiple-vaults","current-google-drive","current-ssh-keys","current-known-hosts","current-workspaces","current-snippets","current-tunnels","current-recordings","current-recording-playback","current-legacy-ssh-monitoring","current-settings","current-app-themes","current-terminal-themes"];
const galleryAssets = await Promise.all(galleryNames.map(name => readFile(new URL('../dist/gallery/' + name + '.webp', import.meta.url)).catch(error => { if (error.code === 'ENOENT') return null; throw error; })));
if (galleryAssets.every(Boolean)) {
  if (!home.includes('id="gallery"') || !home.includes('id="gTrack"') || !home.includes('href="#gallery"')) throw Error('Gallery navigation or track missing');
  for (const [index, bytes] of galleryAssets.entries()) {
    const name = galleryNames[index];
    if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid WebP: ' + name);
    if (!home.includes('/gallery/' + name + '.webp')) throw Error('Missing gallery image: ' + name);
  }
  console.log('Verified all 29 screenshot assets and gallery markup.');
} else if (home.includes('id="gallery"') || home.includes('href="#gallery"')) {
  throw Error('Incomplete gallery must remain hidden');
} else {
  console.log('Gallery awaiting complete sanitized screenshot asset upload.');
}

for (const [route, markers] of [['server',['in-memory','WebSocket','enrollment','DEPLOYMENT.md']],['vault-security',['Argon2id','AES-256-GCM','X25519','known-limitations.md']],['workflows',['Google Drive','Company A','Company B','Company C','enrollment','manual sync']]]) {
  const html = await readFile(new URL('../dist/'+route+'/index.html',import.meta.url),'utf8');
  for (const marker of markers) if (!html.includes(marker)) throw Error('Missing architecture page marker: '+route+' '+marker);
  if (!home.includes('href="/'+route+'/"')) throw Error('Missing homepage link: '+route);
}
console.log('Verified architecture pages, cross-links and alpha limitations.');

const download = await readFile(new URL('../dist/download/index.html',import.meta.url),'utf8');
for (const marker of ['data-platform-choice="macos"','data-platform-choice="windows"','data-platform-choice="linux"','data-build="macos/arm64"','data-build="macos/x86_64"','data-build="windows/x86_64"','data-build="linux/x86_64"','data-check-command','data-install','id="release-status"']) if(!download.includes(marker))throw Error('Missing download markup: '+marker);
console.log('Verified platform download markup and no-JS fallback structure.');

if (home.includes('id="termIn"') || home.includes('mock__split')) throw Error('Simulated terminal or feature mockup remains');
const homepageDownloads = await readFile(new URL('../dist/home-download.js',import.meta.url),'utf8');
if (!homepageDownloads.includes('export const snapshot =') || !homepageDownloads.includes('function latestBuild')) throw Error('Missing shared homepage release selector');
for (const match of home.matchAll(/src="(\/gallery\/[a-z0-9-]+\.webp)"/g)) await readFile(new URL('../dist'+match[1],import.meta.url));
console.log('Verified real screenshot references, discovery tab and shared homepage download module.');

if (home.includes('class="chrome"') || home.includes('shellumi — dashboard</span>')) throw Error("Duplicate decorative dashboard window chrome");

for (const example of ["shellumi-cli --help","shellumi-cli doctor --json","shellumi-cli demo.db list","shellumi-cli demo.db quick-connect ops@demo.example"]) if (!designJs.includes(example)) throw Error("Missing real CLI example: "+example);
if (designJs.includes("rdp connect win-01") || designJs.includes("vault unlock work")) throw Error("Invented CLI syntax in hero ticker");

for(const name of ["overview","terminal","sftp","rdp","hosts","google-drive","cloud-discovery","workspaces"]) if(!home.includes("/gallery/current-"+name+".webp"))throw Error("Missing current capability image: "+name);
if(!home.includes('class="mock real-panel real-panel--info real-panel--vault"')||!home.includes('src="/icons/vaults.png"')) throw Error("Missing original vault icon");
if(home.includes('class="sr-only">Run shellumi-cli')||home.includes('/gallery/dashboard.webp')||home.includes('/gallery/terminal-splits.webp'))throw Error("Obsolete homepage asset or ticker content");

if (designJs.includes('containerAnimation: gTween')) throw Error('Gallery screenshot parallax can clip image content');

if (designJs.includes("classList.add('is-hidden')") || designCss.includes('.nav.is-hidden')) throw Error('Navigation must stay visible while scrolling');
for (const marker of ['id="dlPlatforms"','id="dlReleaseGhost"','Browse for other releases']) if (!home.includes(marker)) throw Error('Missing download interface: '+marker);
if (!designJs.includes('ghost.textContent = version ? version[1].padStart') || !designJs.includes('if (p.id === device.os) continue;') || !designJs.includes('other.href = LINKS.releases')) throw Error('Missing dynamic release watermark or alternative platform cards');

for(const marker of ['id="gPrev"','id="gNext"','data-lenis-prevent-horizontal']) if(!home.includes(marker))throw Error('Missing native gallery navigation: '+marker);

if(!designJs.includes('galleryTrack.scrollLeft = fraction * galleryRange') || !designCss.includes('.gallery--scroll .gallery__pin{position:sticky') || !designCss.includes('grid-template-rows:auto auto auto') || !designCss.includes('gallery__track::-webkit-scrollbar{display:none}'))throw Error('Missing vertical-to-horizontal gallery or viewport constraints');
if(designJs.includes("addEventListener('wheel'") || designJs.includes('trigger: galleryPin'))throw Error('Gallery must not hijack wheel input or use ScrollTrigger pinning');

if (!designCss.includes('aspect-ratio:16/10') || !designCss.includes('object-fit:cover;object-position:center center') || !designJs.includes('Math.min(780, galleryTrack.clientWidth * .60, available * 1.6)')) throw Error('Gallery must use a unified large centered crop');
if (!designCss.includes('padding:88px 0 max(40px,calc(env(safe-area-inset-bottom) + 24px))') || !designCss.includes('align-content:center')) throw Error('Gallery controls need viewport clearance');

const galleryMarkup = home.slice(home.indexOf('id="gTrack"'), home.indexOf('class="gallery__ui"'));
if ((galleryMarkup.match(/loading="eager"/g)||[]).length !== 29 || galleryMarkup.includes('loading="lazy"')) throw Error('Gallery images must load before horizontal scrolling');
if (!designCss.includes('position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover') || !home.includes('Standalone startup: independent of GSAP') || !designCss.includes('.loader--opening .loader__half--t') || !home.includes('requestAnimationFrame(frame)')) throw Error('Missing deterministic gallery sizing or independent startup animation');
