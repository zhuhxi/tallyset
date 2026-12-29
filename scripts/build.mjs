// Puts the site in dist/: the app plus home-screen icons, offline support and a request to keep local storage
import fs from 'fs';import vm from 'vm';import {fileURLToPath} from 'url';
const at=f=>fileURLToPath(new URL('../'+f,import.meta.url)),head=`<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><meta name="theme-color" content="#2c6a58">
<script>navigator.serviceWorker?.register('sw.js').catch(console.error);navigator.storage?.persist?.().catch(()=>{})</script>
</head>`;
fs.rmSync(at('dist'),{recursive:true,force:true});for(const d of['web','www'])fs.cpSync(at(d),at('dist'),{recursive:true});
const s=fs.readFileSync(at('dist/index.html'),'utf8');if(s.split('</head>').length!=2)throw Error('expected one </head>');
for(const m of s.matchAll(/<script>([^]*?)<\/script>/g))new vm.Script(m[1]); // a syntax error stops here, before the slow tests
fs.writeFileSync(at('dist/index.html'),s.replace('</head>',()=>head));console.log('built dist/');
