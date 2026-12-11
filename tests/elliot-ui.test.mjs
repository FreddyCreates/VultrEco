import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../apps/web/static/elliot.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../apps/web/static/elliot.html',import.meta.url),'utf8');
test('script parses and references existing elements',()=>{
  new vm.Script(source);
  const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for(const match of source.matchAll(/\$\('([^']+)'\)/g)) assert.ok(ids.has(match[1]),'missing '+match[1]);
  assert.match(html,/src="\/static\/elliot\.js"/);
});
const context=vm.createContext({profile:{max_steps:2,capabilities:['python','artifact','inference']}});
const planSource=source.slice(source.indexOf('function validatePlan('),source.indexOf('function reviewPlan('));
vm.runInContext(planSource,context);
const run=x=>{context.input=x;return JSON.parse(JSON.stringify(vm.runInContext('validatePlan(input)',context)))};
test('exact reviewed code and mandatory approval are preserved',()=>{
 const x={title:'Check data',steps:[{kind:'python',title:'Calculate',code:'print(2+2)'},{kind:'artifact',title:'Save',content:'{{last.output}}'}]};
 assert.deepEqual(run(x),{...x,approval_required:true});
});
test('reject capability escalation, hidden fields, non-string values, empty code and excessive steps',()=>{
 const base={kind:'python',title:'Calculate',code:'print(2+2)'};
 for(const steps of [[{...base,kind:'browser'}],[{...base,secret:'x'}],[{...base,name:42}],[{...base,code:''}],[base,base,base]])assert.throws(()=>run({title:'Check data',steps}));
});
test('operator token is not stored by the frontend',()=>{
 assert.doesNotMatch(source,/localStorage|sessionStorage|document\.cookie/);
 assert.match(source,/redirect:'error'/);
});
