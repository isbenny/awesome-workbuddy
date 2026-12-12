import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const page=fs.readFileSync('index.html','utf8');
const js=page.split('<script>')[1].split('</script>')[0];
new vm.Script(js);
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'));
const run=vm.runInNewContext(js.slice(js.indexOf('function amount('),js.indexOf('function workbench('))+';calculate');
for(const [i,part] of ['降价 30.00','短收 3','逾期 1 天','4.00 倍','剩余 2 小时','待收 319.70'].entries()){
  const a=catalog[i],rows=run(a,a.sample);
  assert.equal(rows.length,4);assert.equal(rows[0].result,part);
  assert.equal(rows[0].n,2);
  assert.equal(run(a,'001\t1\t2\n1\t2\t1')[0].id,'001');
  assert.ok(run(a,'001 1 2\n001 2 3').every(r=>r.result==='重复编号'));
  for(const line of ['x 3 -','x 3 zz','x 0 2.555','x -1 4','x\t\t0','\t1\t0','x 1 2 3'])assert.ok(run(a,line)[0].alert);
}
assert.equal(run(catalog[3],'x 1 0')[0].result,'不可计算 · 零投放');
assert.equal(run(catalog[0],'x 1.10 1.30')[0].result,'涨价 0.20');
assert.equal(run(catalog[5],'x 0.00 0')[0].result,'结清');
assert.equal(run(catalog[4],'x 24 24')[0].result,'已到期');
assert.equal(run(catalog[2],'x 2 2')[0].result,'今日跟进');
console.log('OK • six calculators, numeric edge cases, duplicates and TSV');
for(const [op,expected,exception] of [
 ['pace','5:00 / 公里','x 0 1'],['reading','每天 15 页','x 1 0'],
 ['trip','剩余 60.00','x 90 100'],['quiz','80.0% · 错 4 题','x 6 5'],
 ['clips','30 秒','x 1 0'],['kitchen','320 克','x 10 0']
]){
 const a=catalog.find(a=>a.calc===op);
 assert.equal(run(a,a.sample)[0].result,expected);
 assert.ok(run(a,exception)[0].alert)
}
const data=JSON.parse(js.slice(js.indexOf('const catalog=')+14,js.indexOf(';\nconst $=')));
const items=data.filter(x=>x.pack);
const writeSkills=vm.runInNewContext(js.slice(js.indexOf('async function writeSkills'),js.indexOf('function installControls'))+';writeSkills');
const store=new Map();
function absent(){const e=Error();e.name='NotFoundError';throw e}
const folder={name:'skills',async getDirectoryHandle(name,opt){
  if(!store.has(name)){if(!opt?.create)absent();store.set(name,null)}
  return {async getFileHandle(f,o){
    assert.equal(f,'SKILL.md');
    if(!o?.create&&store.get(name)===null)absent();
    return {async getFile(){return {size:store.get(name)?.length||0,text:async()=>store.get(name)}},
      async createWritable(){return {write:async text=>store.set(name,text),close:async()=>{}}}}
  }}
}};
assert.equal(items.length,new Set(items.map(x=>x.pack.name)).size);
assert.ok(items.length>0);
await assert.rejects(writeSkills({name:'Downloads'},items));
await assert.rejects(writeSkills(folder,[{pack:{name:'../invalid',body:''}}]));
assert.ok((await writeSkills(folder,items)).every(x=>x.startsWith('已写入')));
assert.equal(store.size,items.length);
for(const a of items)assert.equal(store.get(a.pack.name),a.pack.body);
store.set(items[0].pack.name,'keep');
assert.ok((await writeSkills(folder,items)).every(x=>x.startsWith('同名跳过')));
assert.equal(store.get(items[0].pack.name),'keep');
assert.ok((await writeSkills({name:'skills',getDirectoryHandle:async()=>{throw Error()}},items))[0].startsWith('未完成'));
console.log('OK • additional tools and simulated folder imports',items.length);
