// 上线前检查 dist/：放在子目录里能打开、断网能打开、记录还在、有新版会换上。由 npm test 调用
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import assert from 'assert';
const D=decodeURI(new URL('../dist/',import.meta.url).pathname),ty={html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'};let mark='';
const sv=http.createServer((q,r)=>{let f=q.url.split('?')[0].replace('/tallyset/','')||'index.html';if(!fs.existsSync(D+f)){r.writeHead(404);return r.end()}r.setHeader('content-type',ty[f.split('.').pop()]||'text/plain');let s=fs.readFileSync(D+f);if(f=='index.html')s=s.toString().replace('<title>画正字健身','<title>画正字健身'+mark);r.end(s)}).listen(0);
const U='http://localhost:'+sv.address().port+'/tallyset/',b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
try{const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(U);await p.evaluate(()=>navigator.serviceWorker.ready);await p.click('.week [data-i="1"]');await p.click('[data-a=set][data-k=hspu]');
 const cdp=await c.newCDPSession(p),m=await cdp.send('Page.getAppManifest');assert.equal(m.errors.length,0);assert.deepEqual((await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.filter(e=>e.errorId!='in-incognito'),[]);
 mark='新';await p.reload();assert.equal(await p.title(),'画正字健身新');
 sv.closeAllConnections();await new Promise(r=>sv.close(r));await p.reload();assert.equal(await p.title(),'画正字健身新');assert.equal(await p.evaluate(()=>JSON.parse(localStorage['zhengzi-fit-v1']).draft.sets.hspu.length),1);
 await p.goto(U+'index.html');assert.match(await p.textContent('h1'),/练/);assert.deepEqual(err,[]);console.log('网页版检查通过：能装到桌面，断网能开，记录还在，新版能换上')
}finally{await b.close();sv.close()}
