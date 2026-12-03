// Shared by build-time fetching, browser refresh and tests. No browser globals.
export const releaseURL = 'https://github.com/MJKhaani/Shellumi/releases';
export const apiURL = repo => 'https://api.github.com/repos/MJKhaani/' + repo + '/releases?per_page=100';
const semver = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z.-]+)?$/;
function version(tag) { return semver.exec(tag); }
function compare(a,b) {
  const x=version(a.tag), y=version(b.tag);
  if(x && y) {
    for(let i=1;i<=3;i++) { const n=Number(x[i])-Number(y[i]); if(n)return n; }
    if(!x[4] && y[4])return 1;
    if(x[4] && !y[4])return -1;
    if(x[4] && y[4]) {
      const p=x[4].split('.'), q=y[4].split('.');
      for(let i=0;i<Math.max(p.length,q.length);i++){
        if(p[i]===undefined)return -1;
        if(q[i]===undefined)return 1;
        if(p[i]===q[i])continue;
        const pn=/^\d+$/.test(p[i]),qn=/^\d+$/.test(q[i]);
        return pn&&qn?Number(p[i])-Number(q[i]):pn?-1:qn?1:p[i]<q[i]?-1:1;
      }
    }
  } else if(x || y) return x?1:-1;
  return (Date.parse(a.publishedAt)||0)-(Date.parse(b.publishedAt)||0);
}
export function normalizeReleases(rows, repo='Shellumi') {
  if(!Array.isArray(rows))throw Error('Invalid release response');
  const prefix='https://github.com/MJKhaani/'+repo+'/releases/';
  return rows.filter(r=>r && !r.draft && typeof r.tag_name==='string' && typeof r.html_url==='string' && r.html_url.startsWith(prefix+'tag/')).map(r=>({
    tag:r.tag_name,url:r.html_url,prerelease:Boolean(r.prerelease),publishedAt:String(r.published_at||''),
    assets:(Array.isArray(r.assets)?r.assets:[]).filter(a=>a && typeof a.name==='string' && /^[A-Za-z0-9._-]+$/.test(a.name) && typeof a.browser_download_url==='string' && a.browser_download_url===prefix+'download/'+encodeURIComponent(r.tag_name)+'/'+encodeURIComponent(a.name) && Number.isFinite(a.size) && a.size>0 && (!a.state||a.state==='uploaded')).map(a=>({name:a.name,url:a.browser_download_url,size:a.size,digest:typeof a.digest==='string'&&/^sha256:[a-f0-9]{64}$/i.test(a.digest)?a.digest:null}))
  })).sort((a,b)=>compare(b,a));
}
export const platforms=[
  {id:'macos',label:'macOS',icon:'os_macos',targets:[{arch:'arm64',label:'Apple Silicon (M-series)'},{arch:'x86_64',label:'Intel (64-bit)'}]},
  {id:'windows',label:'Windows',icon:'os_windows',targets:[{arch:'x86_64',label:'Intel / AMD (64-bit)'},{arch:'arm64',label:'ARM64'}]},
  {id:'linux',label:'Linux',icon:'os_linux',targets:[{arch:'x86_64',label:'Intel / AMD (64-bit)'},{arch:'arm64',label:'ARM64'}]}
];
export function latestBuild(releases,os,arch) {
  const aliases=arch==='x86_64'?'(?:x86_64|amd64|x64)':'(?:arm64|aarch64)';
  const pkg=os==='macos'?new RegExp('^shellumi-[a-z0-9.+-]+-macos-'+aliases+'\\.dmg$','i'):os==='windows'?new RegExp('^shellumi-[a-z0-9.+-]+-windows-'+aliases+'\\.zip$','i'):new RegExp('^shellumi_[a-z0-9.+-]+_'+aliases+'\\.deb$','i');
  const raw=new RegExp('^shellumi-app-'+os+'-'+aliases+(os==='windows'?'\\.exe':'')+'$','i');
  const cli=new RegExp('^shellumi-cli-'+os+'-'+aliases+(os==='windows'?'\\.exe':'')+'$','i');
  for(const r of [...releases].sort((a,b)=>compare(b,a))){
    const packageAsset=r.assets.find(a=>pkg.test(a.name)), app=r.assets.find(a=>raw.test(a.name));
    if(!packageAsset&&!app)continue;
    return {release:r,primary:packageAsset||app,packageAsset:packageAsset||null,app:app||null,cli:r.assets.find(a=>cli.test(a.name))||null,checksums:r.assets.find(a=>a.name==='SHA256SUMS.txt')||null};
  }
  return null;
}
export function detectPlatform(nav) {
  const ua=String(nav?.userAgent||''), platform=String(nav?.userAgentData?.platform||nav?.platform||'');
  if(/Android|iPhone|iPad|iPod|CrOS|Windows Phone/i.test(ua+' '+platform)||(/Mac/i.test(platform)&&nav?.maxTouchPoints>1))return {os:null,arch:null};
  const os=/Win/i.test(platform)||/Windows NT/i.test(ua)?'windows':/Mac/i.test(platform)||/Macintosh/i.test(ua)?'macos':/Linux/i.test(platform+' '+ua)?'linux':null;
  // macOS's Intel UA token and MacIntel platform are also used on Apple Silicon.
  const arch=os==='macos'?null:/WOW64/i.test(ua)?null:/aarch64|arm64/i.test(platform+' '+ua)?'arm64':/x86_64|amd64|Win64; x64/i.test(platform+' '+ua)?'x86_64':null;
  return {os,arch:os?arch:null};
}
export async function detectDevice(nav) {
  const result=detectPlatform(nav);
  if(!result.os||!nav?.userAgentData?.getHighEntropyValues)return result;
  try {
    const hints=await nav.userAgentData.getHighEntropyValues(['architecture','bitness','wow64']);
    const arch=hints.bitness==='64'?(hints.architecture==='arm'?'arm64':hints.architecture==='x86'&&!hints.wow64?'x86_64':null):null;
    return {...result,arch};
  } catch {return result;}
}
export const sizeLabel = a => (a.size/1048576).toFixed(1)+' MiB';
export function installCommand(os,build) {
  if(!build)return '';
  const name=build.primary.name;
  if(os==='linux')return build.packageAsset?'sudo apt install ./'+name:'chmod +x ./'+name+'\n./'+name;
  if(os==='macos'&&!build.packageAsset)return 'chmod +x ./'+name+'\n./'+name;
  return '';
}
export function checksumCommand(os,build){
  if(!build)return '';
  const n=build.primary.name;
  return os==='windows'?'Get-FileHash .\\'+n+' -Algorithm SHA256':(os==='macos'?'shasum -a 256 ':'sha256sum ')+n;
}
