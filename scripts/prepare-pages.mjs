import {cpSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
assert.ok(existsSync('dist/index.html'),'Run npm run build first');
cpSync(resolve('dist'),resolve('docs'),{recursive:true,force:true});
cpSync(resolve('public'),resolve('docs'),{recursive:true,force:true});
console.log('Prepared docs/ for GitHub Pages; older hashed assets retained');
