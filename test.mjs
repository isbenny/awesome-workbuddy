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
