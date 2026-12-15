import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
const require = createRequire(import.meta.url);
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:4173/public-demos/');
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'];
async function htmlFiles(dir, prefix = '') {
  const out = [];
  for (const entry of await readdir(dir, {withFileTypes:true})) {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) out.push(...await htmlFiles(join(dir,entry.name),rel+'/'));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(rel);
  }
  return out.sort();
}
const files = await htmlFiles('docs');
const paths = new Set(files.map(f=>new URL(f,base).pathname));
const targets = new Map();
for (const f of files) {
  const path = new URL(f,base).pathname;
  targets.set(path,path);
  if (f.endsWith('index.html')) targets.set(path.slice(0,-'index.html'.length),path);
}
const ids = new Map(), pending = [], errors = [];
const fail = (file, message) => errors.push(file + ': ' + message);
function semanticFinding(demo, file, width, message) {
  console.log(file, width, demo ? 'demo finding (informational):' : 'portal finding:', message);
  if (!demo) fail(file, message + ' at ' + width);
}
// Runs inside Chromium. This is a minimum visibility check, not a visual audit.
function inspectDocument() {
  const main = document.querySelector('main');
  const rect = main?.getBoundingClientRect();
  return {
    title: document.title.trim(), lang: document.documentElement.lang.trim(),
    main: document.querySelectorAll('main').length,
    visibleMain: !!(main?.checkVisibility({opacityProperty:true,visibilityProperty:true}) && rect.width > 0 && rect.height > 0),
    ids: [...document.querySelectorAll('[id]')].map(e=>e.id),
    hrefs: [...document.querySelectorAll('a[href],link[href],script[src],img[src]')].map(e=>e.href||e.src),
    overflow: document.documentElement.scrollWidth>innerWidth+1
  };
}
const browser = await chromium.launch();
try {
  // Tiny regression check for the reviewed false-positive visibility cases.
  const probe = await browser.newPage();
  try {
    for (const [style, expected] of [['',true],['visibility:hidden',false],['opacity:0',false],['display:none',false]]) {
      await probe.setContent('<main style="' + style + '">Test</main>');
      if ((await probe.evaluate(inspectDocument)).visibleMain !== expected) throw Error('visibility regression: ' + style);
    }
    await probe.setContent('<div style="opacity:0"><main>Test</main></div>');
    if ((await probe.evaluate(inspectDocument)).visibleMain) throw Error('ancestor opacity regression');
    console.log('Visibility regression checks passed.');
  } finally { await probe.close(); }
  for (const file of files) {
    const demo = /^demos\/.+\/v[0-9]+\//.test(file);
    const url = new URL(file.endsWith('index.html') ? file.slice(0,-10) : file,base);
    for (const width of [1280,320]) {
      const page = await browser.newPage({viewport:{width,height:900}});
      const resourceErrors = [];
      page.on('pageerror', e => resourceErrors.push(String(e)));
      page.on('requestfailed', r => resourceErrors.push(r.url() + ': ' + r.failure()?.errorText));
      page.on('response', r => {if(r.status()>=400) resourceErrors.push(r.status()+' '+r.url());});
      await page.route('**/*', route => {
        if (new URL(route.request().url()).origin === base.origin) return route.continue();
        resourceErrors.push('Unexpected external request: '+route.request().url());
        return route.abort();
      });
      try {
        const response = await page.goto(url.href,{waitUntil:'load'});
        if (!response?.ok() || new URL(page.url()).pathname !== url.pathname) throw Error('unexpected document response');
        const info = await page.evaluate(inspectDocument);
        if (!info.title || !info.lang || info.main!==1 || !info.visibleMain) semanticFinding(demo,file,width,'missing title/lang/one visible main');
        if (new Set(info.ids).size!==info.ids.length) semanticFinding(demo,file,width,'duplicate IDs');
        if(width===1280){
          ids.set(new URL(file,base).pathname,new Set(info.ids));
          for(const href of info.hrefs) pending.push({file,href});
          if(!demo){
            await page.keyboard.press('Tab');
            const href=await page.evaluate(()=>document.activeElement?.getAttribute('href'));
            if(href!=='#main') fail(file,'first Tab is not skip link');
            else {
              await page.keyboard.press('Enter');
              if(await page.evaluate(()=>document.activeElement?.id)!=='main') fail(file,'skip link did not focus main');
            }
          }
        }
        if(info.overflow){console.log(file,width,'horizontal overflow');if(!demo)fail(file,'portal overflow at '+width);}
        await page.addScriptTag({content:axeSource});
        const result=await page.evaluate(async tags=>await window.axe.run({runOnly:{type:'tag',values:tags}}),tags);
        console.log(file,width,'axe violations:',result.violations.map(v=>v.id).join(',')||'none','incomplete:',result.incomplete.map(v=>v.id).join(',')||'none');
        if(!demo && result.violations.length)fail(file,'portal axe violations at '+width);
        for(const e of resourceErrors)fail(file,e);
      } catch(e){fail(file,String(e));}
      finally{await page.close();}
    }
  }
  for(const {file,href} of pending){
    const target=new URL(href);
    if(target.origin!==base.origin)continue; // external navigation not checked
    if(!target.pathname.startsWith(base.pathname)){fail(file,'link outside project prefix: '+href);continue;}
    const html=targets.get(target.pathname);
    if(html){
      if(target.hash && !ids.get(html)?.has(decodeURIComponent(target.hash.slice(1))))fail(file,'broken fragment: '+href);
    }else{
      const response=await fetch(target);
      if(!response.ok || response.headers.get('content-type')?.includes('text/html'))fail(file,'missing local target: '+href);
    }
  }
}finally{await browser.close();}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log('Portal checks passed; demo semantic and axe findings informational, manual/AT tests not covered.');
