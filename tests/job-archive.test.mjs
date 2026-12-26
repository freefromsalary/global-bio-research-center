import test from 'node:test';import assert from 'node:assert/strict';import {mkdtempSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {execFileSync} from 'node:child_process';
test('jobs appear once per company and listing, including retries and tracking links',t=>{
 const cwd=mkdtempSync(join(tmpdir(),'bio-jobs-'));
 mkdirSync(join(cwd,'work'));
 const run=(slot,items)=>{
  const name='2026-12-26-'+slot+'.json';
  writeFileSync(join(cwd,'work',name),JSON.stringify({items,coverage:[],window:{}}));
  execFileSync(process.execPath,[resolve('scripts/build-archive.mjs'),'2026-12-26',slot],{cwd});
  return JSON.parse(readFileSync(join(cwd,'public/data',name),'utf8')).items.map(i=>i.title).sort();
 };
 const job=(company,id,url,title)=>({kind:'job',section:'social',company,job:{id},sources:[{url:'https://example.org/'+url}],title,event_key:title,content_hash:title});
 const first=job('A','1','jobs?id=1','first');
 assert.deepEqual(run('AM',[first,job('A','1','other','duplicate')]),['first']);
 assert.deepEqual(run('AM',[job('a','1','other','renamed')]),['first']);
 assert.deepEqual(run('PM',[job('A','1','new-url','new title'),job('A','','jobs?utm_source=x&id=1','tracked'),job('B','1','b','other company'),job('A','2','jobs?id=2','another role')]),['another role','other company']);
});
