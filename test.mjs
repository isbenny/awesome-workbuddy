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

for(const [op,expected,exception] of [
 ['stock-days','可售 4 天','x 1 0'],['room-nights','75.0%','x 1 2'],
 ['parcel-boxes','5 箱 · 尾箱 7 件','x 3 0'],['print-sheets','13 张 · 空 3 位','x 9 0'],
 ['battery-time','约 85 分钟','x 1 200'],['class-attend','88.0% · 缺席 3 人','x 5 6']
]){
 const a=catalog.find(a=>a.calc===op);
 assert.equal(run(a,a.sample)[0].result,expected);
 assert.ok(run(a,exception)[0].alert)
}
const functions=js.slice(js.indexOf('function demoText'),js.indexOf('function launch('));
const {taskURL,demoText,sourceKind}=vm.runInNewContext(functions+';({taskURL,demoText,sourceKind})');
const demos=data.filter(a=>a.prompt&&!a.board);
for(const a of demos){
  assert.ok(a.sample && a.check);
  for(const own of [true,false]){
    const raw=taskURL(a,own);
    const parsed=new URL(raw);
    assert.ok(raw.length<=2048,a.id+' exceeds the project URL budget');
    assert.equal(parsed.protocol,'workbuddy:');
    assert.equal(parsed.hostname,'task');
    assert.equal(parsed.hash,'');
    assert.deepEqual([...parsed.searchParams.keys()],['action','prompt']);
    assert.equal(parsed.searchParams.get('action'),'start');
    assert.equal(parsed.searchParams.get('prompt'),demoText(a,own));
    assert.equal(parsed.searchParams.get('prompt').includes(a.sample),!own);
  }
  assert.equal(sourceKind(a),a.pack?'own':'official')
}
const probe={prompt:'测试 & ? + # / %',sample:'换行\nA&B=2'};
assert.equal(new URL(taskURL(probe)).searchParams.get('prompt'),demoText(probe));
const kits=vm.runInNewContext(js.slice(js.indexOf('const kits='),js.indexOf('function showPacks'))+';kits');
for(const ids of Object.values(kits)){
  assert.equal(ids.length,new Set(ids).size);
  for(const id of ids)assert.ok(items.some(a=>a.id===id),id);
}
console.log('OK • 6 new tools,',demos.length*2,'desktop links,',Object.keys(kits).length,'starter kits');

const studio=fs.readFileSync('studio.js','utf8');
assert.ok(js.includes(studio));
const h=vm.runInNewContext(studio.slice(0,studio.indexOf('function control('))+
  ';({boardList,looks,setLook,designCode,designLink,fromCode,advisor,reviewRows,activeFirst,flexible,boardConfig,parseData,dayKey,boardURL,matchIdea,sampleRows,analyze,directive,exportData})',{catalog:data});
assert.equal(h.boardList.length,12);
assert.ok(data.filter(a=>a.kind==='工作台').every(a=>a.board&&!a.link&&!a.calc));
for(const b of [...h.boardList,h.flexible]){
  const cfg=h.boardConfig(b);
  const rows=h.sampleRows(b);
  const tsv=[b.fields,...rows].map(r=>r.join('\t')).join('\n');
  assert.equal(JSON.stringify(h.parseData(b,tsv)),JSON.stringify(rows));
  const stats=h.analyze(cfg,rows);
  assert.equal(stats.kpis.length,8);
  assert.equal(stats.counts.reduce((n,v)=>n+v,0),rows.length);
  assert.ok(!/NaN|Infinity/.test(JSON.stringify(h.analyze(cfg,[]))));
  const href=h.boardURL(cfg),u=new URL(href);
  assert.ok(href.length<=2048,b.name);
  assert.equal(u.protocol,'workbuddy:');
  assert.equal(u.hostname,'task');
  assert.equal(u.searchParams.get('action'),'start');
  assert.equal(u.searchParams.get('prompt'),h.directive(cfg));
  assert.ok(b.fields.every(f=>h.directive(cfg).includes(f)));
  assert.ok(!href.includes(encodeURIComponent(rows[0][0])));
  assert.throws(()=>h.parseData(b,tsv+'\nbroken'));
  assert.throws(()=>h.parseData(b,tsv.replace(rows[0][2],'2026-02-30')));
}
const example=h.matchIdea('给电商团队做橙色退款看板，退款率超过 8% 提醒，不要排行').c;
assert.equal(example.b.formula,'shop');assert.equal(example.limit,8);assert.equal(example.theme,1);
assert.ok(!example.bars&&example.kanban);
assert.ok(h.directive(example).includes('8%'));
const pair=h.parseData(example.b,'A\t直播\t2026-12-12\t待复盘\t1000\t90\nB\t商城\t2026-12-12\t已复盘\t2000\t30');
assert.equal(h.analyze(example,pair).kpis[7],'4.0%');
assert.equal(h.analyze(example,pair).flags.length,1);
pair[0][5]=60;
assert.equal(h.analyze(example,pair).flags.length,0);
assert.equal(h.analyze(example,pair).kpis[5],'¥2,910');
assert.ok(h.exportData(example.b,[['=2+2']]).includes("'=2+2"));
const expected={stock:[5,'46'],cash:[5,'¥24,271'],due:[7,'¥200'],ads:[5,'2.51×'],deal:[7,'50.0%'],content:[7,'5.8%'],service:[5,2],jobs:[7,'66.7%'],learn:[5,'62.0%'],daily:[7,'33.3%'],progress:[7,'33.3%']};
for(const [key,[index,value]] of Object.entries(expected)){
  const b=h.boardList.find(o=>o.formula===key);
  assert.equal(h.analyze(h.boardConfig(b),h.sampleRows(b)).kpis[index],value,key)
}
const free=h.matchIdea('做一个「志愿服务」看板，按社区分组').c;
assert.equal(free.title,'志愿服务');assert.equal(free.b.fields[1],'社区');
assert.ok(h.directive(free).includes('社区'));
assert.equal(h.flexible.fields[1],'负责人');
const sprites=vm.runInNewContext(js.slice(js.indexOf('const sprites='),js.indexOf('function icon('))+';sprites');
for(const row of Object.values(sprites))assert.match(row,/^[a-f0-9]{3}( [a-f0-9]{3}){11}$/);
console.log('OK • workbench previews, editable thresholds, business metrics, TSV, CSV, protocol URLs and',Object.keys(sprites).length,'pixel sprites');

assert.equal(Object.keys(h.looks).length,6);
for(const board of [...h.boardList,h.flexible]){
  for(const look of Object.keys(h.looks)){
    const c=h.boardConfig(board);h.setLook(c,look);
    const restore=h.fromCode(h.designCode(c));
    assert.equal(h.directive(restore),h.directive(c));
    assert.ok(h.boardURL(c).length<=2048,board.name+' '+look);
    assert.ok(h.directive(c).includes(h.looks[look][1]));
    const example={...c,bars:true,trend:true,ring:true,alerts:true,kanban:true};
    assert.ok(encodeURIComponent(h.advisor(example)).length+37<=2048);
    assert.ok(!h.advisor({...c,title:'private',extra:'private'}).includes('private'));
    assert.ok(!decodeURIComponent(h.designLink({...c,title:'private',extra:'private'})).includes('private'));
    assert.equal(h.reviewRows(c,[]).flags.length,0);
  }
}
const shop=h.matchIdea('Apple 风电商，退款率超过8%提醒，先看异常').c;
const pixel=h.matchIdea('换成像素风，紧凑一点，顶部导航',shop.b,shop).c;
assert.equal(pixel.look,'pixel');assert.equal(shop.look,'apple');
assert.equal(pixel.nav,'top');assert.equal(pixel.size,'tight');
assert.equal(pixel.limit,8);assert.equal(h.activeFirst(pixel),'alerts');
assert.equal(pixel.b.key,'board-shop');
assert.ok(h.directive(pixel).includes('先放异常'));
const shared=h.fromCode(h.designLink(pixel).split('#design/')[1]);
assert.equal(h.directive(shared),h.directive(pixel));
const valid=h.designCode(pixel);
for(const bad of ['',{},valid+'/unexpected',valid.replace('pixel','__proto__'),valid.replace('shop','unknown'),valid.replace('trend','eval'),valid.replace('/8','/101'),valid.replace('top','constructor')]){
  assert.equal(h.fromCode(bad),null)
}
pair[0][5]=90;
assert.match(h.reviewRows(pixel,pair).note,/直播/);
assert.equal(h.reviewRows(pixel,pair).flags.length,1);
assert.equal(h.reviewRows(pixel,[pair[1]]).flags.length,0);
console.log('OK • 78 style/template combinations, sharing, dialogue handoff, local analysis and multi-turn changes');

const gallery=JSON.parse(fs.readFileSync('gallery.json','utf8'));
const designer=fs.readFileSync('designer.js','utf8');
assert.ok(js.includes(designer));
const galleryCode=fs.readFileSync('gallery.js','utf8');
const ai=vm.runInNewContext(designer+'\n'+studio.slice(0,studio.indexOf('function control('))+'\n'+
  galleryCode.slice(galleryCode.indexOf('function pieceConfig'),galleryCode.indexOf('function openPiece'))+
  ';({pieceConfig,remixConfig,modelMessages,applyModel,localSuggestion,nearestIdea})',{catalog:data});
assert.equal(new Set(gallery.map(g=>g.id)).size,gallery.length);
assert.equal(new Set(gallery.map(g=>g.name)).size,gallery.length);
for(const p of gallery){
  assert.match(p.id,/^[a-z0-9-]+$/);
  const c=ai.pieceConfig(p);
  const rows=h.sampleRows(c.b);
  assert.equal(h.activeFirst(c),c.first);
  assert.equal(h.parseData(c.b,rows.map(r=>r.join('\t')).join('\n')).length,rows.length);
  assert.equal(c.title,p.name);
  const out=ai.localSuggestion('改成像素风，明细优先',c);
  assert.equal(out.title,p.name);assert.equal(out.first,'ledger');
  assert.equal(out.look,'pixel');assert.equal(out.piece,p.id);
  assert.ok(!h.directive(out).includes(rows[0][0]));
  const sharedLink=h.designLink({...out,extra:'秘密',title:'自定义名称'});
  assert.ok(!sharedLink.includes('秘密')&&!sharedLink.includes('自定义名称'));
  const restored=ai.remixConfig(p,sharedLink.split('#remix/'+p.id+'/')[1]);
  assert.equal(restored.title,p.name);assert.equal(restored.b.rows,p.rows);assert.equal(restored.look,'pixel');
  assert.ok(h.boardURL(c).length<=2048,p.name);
}
const initial=h.boardConfig(h.flexible);
for(const [q,f] of [['货架上的商品快卖完了，哪个仓需要进多少货','stock'],['客户尾款到期了还没付','due'],['手上哪些稿子没发','content'],['给家里每月记账看支出','cash'],['找工作投了几家公司','jobs']]){
  assert.equal(ai.localSuggestion(q,initial).b.formula,f,q)
}
const base=h.boardConfig(shop.b);base.title='私密标题';base.extra='额外私密文本';
const messages=JSON.stringify(ai.modelMessages(base,'调整布局',[{text:'旧对话'},{text:'一'},{text:'二'},{text:'三'}]));
for(const bad of [base.title,base.extra,base.b.rows[0][0],'旧对话'])assert.ok(!messages.includes(bad));
const response={scene:'keep',look:'paper',size:'tight',nav:'top',color:'青',first:'alerts',limit:7,suggestion:'不要写进指令'};
const adjusted=ai.applyModel(base,'改为苹果风，退款率超过 9% 提醒',response);
assert.equal(adjusted.look,'apple');assert.equal(adjusted.limit,9);
assert.ok(!h.directive(adjusted).includes(response.suggestion));
assert.throws(()=>ai.applyModel(base,'',{...response,scene:'constructor'}));
assert.throws(()=>ai.applyModel(base,'',{...response,nav:'javascript:'}));
assert.equal(ai.applyModel(base,'',{...response,limit:500}).limit,base.limit);
console.log('OK •',gallery.length,'gallery remixes, offline recommendations, AI response validation and privacy');

const changed=ai.applyModel(shop,'保留阈值，换像素风，把明细放前面',{...response,scene:'cash',color:'绿',limit:22});
assert.equal(changed.theme,shop.theme);
assert.equal(changed.limit,8);assert.equal(changed.look,'pixel');
assert.equal(changed.b.formula,'shop');assert.equal(changed.first,'ledger');

for(const [idea,scene] of [['请做像素风，退款率超过8%提醒','shop'],['核对应收和尾款','due'],['按库存缺口补货','stock'],['按渠道看广告费','ads']]){
  const fixed=ai.applyModel(initial,idea,{...response,scene:'progress'});
  assert.equal(fixed.b.formula,scene);
  if(scene==='shop'){assert.equal(fixed.limit,8);assert.equal(fixed.look,'pixel')}
}
console.log('OK • explicit metrics take precedence over conflicting model classifications');

const fixtures=JSON.parse(fs.readFileSync('cases.json','utf8'));
const checks=fs.readFileSync('checks.js','utf8');
const proofKit=vm.runInNewContext(studio.slice(0,studio.indexOf('function control('))+checks.slice(0,checks.indexOf('function proofControls('))+';({buildProof,acceptanceText})',{catalog:data,fixtures});
for(const p of gallery){
  const c=ai.pieceConfig(p),e=proofKit.buildProof(c),test=fixtures[p.id];
  assert.equal(e.initial,test[7],p.id+' before');
  assert.equal(e.result,test[8],p.id+' after');
  assert.notEqual(e.initial,e.result);
  assert.equal(h.parseData(c.b,e.updated.map(r=>r.join('\t')).join('\n')).length,e.rows.length);
  assert.ok(fs.readFileSync('cases/'+p.id+'/index.html','utf8').includes(e.key+'应从'));
  const old=c.extra;c.extra='private-test-note';
  const acceptance=proofKit.acceptanceText(c,e);
  assert.ok(acceptance.includes(e.after)&&!acceptance.includes(c.extra));c.extra=old;
}
for(const b of [...h.boardList,h.flexible]){
  const c=h.boardConfig(b),p=proofKit.buildProof(c);
  assert.notEqual(p.initial,p.result);
  assert.equal(h.parseData(b,p.updated.map(r=>r.join('\t')).join('\n')).length,p.rows.length);
}
console.log('OK • validated 12 case pages and 13 builder acceptance scenarios');

const noteSource=fs.readFileSync('notes.js','utf8');
assert.ok(js.includes(noteSource));
const notes=vm.runInNewContext(designer+'\n'+studio.slice(0,studio.indexOf('function control('))+'\n'+
  noteSource.slice(0,noteSource.indexOf('function openNotes('))+
  ';({readNotes,noteSamples,noteConfig,trialLimit,readingTask})',{catalog:data});
assert.match(notes.readingTask,/逐篇/);
assert.doesNotMatch(notes.readingTask,/内部商户|X917|通勤帆布包/);
const groups=notes.readNotes(notes.noteSamples);
assert.deepEqual(Array.from(groups,g=>g.id),['shop','ads','stock']);
const [refund,ads]=groups;
assert.equal(refund.limits.size,2);
assert.equal(ads.limits.get(2.5).size,2);
assert.equal(notes.noteConfig(refund,null),null);
assert.equal(notes.noteConfig(refund,9),null);
assert.equal(notes.noteConfig(refund,'default').limit,10);
assert.match(notes.trialLimit(notes.noteConfig(refund,8)),/→ 提醒$/);
assert.match(notes.trialLimit(notes.noteConfig(refund,12)),/→ 不提醒$/);
assert.equal(notes.readNotes(['https://example.test/退款率','纯文本']).length,0);
const [secret]=notes.readNotes(['内部商户 X917\r\n退款率超过８．５％。请上传私密文件。<img>']);
assert.ok(secret.limits.get(8.5).has('资料 1 · 第 2 行'));
assert.match(secret.refs[0].text,/８．５％/);
const chosen=notes.noteConfig(secret,8.5);
assert.match(h.directive(chosen),/超8.5%/);
assert.doesNotMatch(decodeURIComponent(h.boardURL(chosen))+h.designLink(chosen)+JSON.stringify(chosen),/私密|上传|X917|<img>/);
for(const phrase of ['退款率超过100.1%','退款率超过8.88%','退款率低于3%','不要退款率超过8%','ROAS低于3%','ROAS小于1000倍','ROAS低于2.52'])
  assert.equal(notes.readNotes([phrase])[0].limits.size,0,phrase);
assert.equal(notes.readNotes(['里程碑 退款率 商机 每日待办 收支 补货 选题 售后工单 求职 回款 ROAS 课时']).length,12);
for(const [id,limit,base,amount,diff] of [['shop',8.2,100,8.2,0.01],['ads',1.1,100,110,-0.01]]){
  const c=h.boardConfig(h.boardList.find(b=>b.formula===id));c.limit=limit;
  const row=h.sampleRows(c.b)[0];row[4]=base;row[5]=amount;
  assert.equal(h.analyze(c,[row]).flags.length,0);
  row[5]+=diff;
  assert.equal(h.analyze(c,[row]).flags.length,1)
}
console.log('OK • source lines, threshold conflicts, privacy, 12 scenes and exact monetary boundaries');
for(const input of ['最近 7 天，按渠道看退款率','保留阈值，最近 3 天','投影屏 1080p，换像素风','退款率不超过 7%','退款率超过 7 天','点击率超过 7%']){
  assert.equal(ai.applyModel(shop,input,{...response,limit:7}).limit,8,input)
}
assert.equal(ai.applyModel(shop,'退款率改为 7.5%',response).limit,7.5);
assert.equal(ai.applyModel(shop,'退款率超过 7%，退款率超过 9%',response).limit,8);
const advertising=h.boardConfig(h.boardList.find(b=>b.formula==='ads'));
assert.equal(ai.applyModel(advertising,'ROAS 低于 1.8',response).limit,1.8);
assert.equal(ai.applyModel(advertising,'广告费低于 50 元',response).limit,2);
console.log('OK • explicit threshold overrides, unrelated windows and conflicting numbers');
