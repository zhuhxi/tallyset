// Builds, then runs both browser suites at the same time; fails if either fails
import {spawn} from 'child_process';import {fileURLToPath} from 'url';import './build.mjs';
const run=f=>new Promise(r=>spawn(process.execPath,[fileURLToPath(new URL('../tests/'+f,import.meta.url))],{stdio:'inherit'}).on('exit',c=>r(c??1)));
process.exitCode=Math.max(...await Promise.all(['app.test.mjs','pages.test.mjs'].map(run)));
