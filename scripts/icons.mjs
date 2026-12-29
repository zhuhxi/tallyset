// Draws web/icon-*.png from the strokes of 正 in www/index.html: node scripts/icons.mjs
import {chromium} from 'playwright-core';import fs from 'fs';import {fileURLToPath} from 'url';
const at=f=>fileURLToPath(new URL('../'+f,import.meta.url)),x=fs.readFileSync(at('www/index.html'),'utf8').match(/const ST=\[(.*?)\]/)[1];
const d=[...x.matchAll(/'([^']+)'/g)].map(m=>`<path d="${m[1]}"/>`).join('');
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const n of[192,512]){const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent(`<body style="margin:0"><svg width="${n}" height="${n}" viewBox="18 18 72 72" style="display:block;background:#2c6a58"><g transform="translate(30 29.6) scale(.8)" stroke="#F4F6EE" stroke-width="6" stroke-linecap="round" fill="none">${d}</g></svg>`);await p.screenshot({path:at(`web/icon-${n}.png`)})}
await b.close();
