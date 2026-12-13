// Static, offline-capable workbench designer. No sample edits go in the protocol URL.
const schemes=[
 ['靛蓝','#335fc4','#192e59','蓝色|深蓝|靛蓝'],
 ['橙红','#c7472c','#522539','红色|橙色|橙红|暖色'],
 ['湖蓝','#087ea9','#14395d','湖蓝|天蓝|青色'],
 ['松石','#0a786e','#103e46','松石|绿色|墨绿'],
 ['紫罗兰','#7148bd','#332951','紫色|紫罗兰'],
 ['琥珀','#af600f','#473433','黄色|金色|琥珀']
];
const boardList=catalog.filter(a=>a.board).map(a=>a.board);
const flexible={key:'builder',name:'自定义工作台',formula:'custom',theme:0,fields:['事项','负责人','截止日','阶段','目标量','完成量'],states:['待处理','进行中','已完成'],action:'核对差额并跟进',rule:'总达成率=完成量合计/目标合计，到期未达标提醒。',
 rows:[['事项 A','一组',-1,1,120,100],['事项 B','二组',3,0,90,0],['事项 C','三组',1,2,60,60],['事项 D','一组',4,1,50,15]]};
const modules={bars:'分组排行',trend:'按日统计',ring:'状态分布',alerts:'异常清单',kanban:'看板'};
const diagramColors=['#7188af','#e8a14b','#55b49b','#9a80e4'];
const dayKey=(offset=0)=>{
  const d=new Date();d.setDate(d.getDate()+Number(offset));
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
};
function sampleRows(b){
  return b.rows.map(([name,group,offset,stage,x,y])=>[name,group,dayKey(offset),b.states[stage],Number(x),Number(y)])
}
// The same design settings drive the live preview, the public recipe and the desktop prompt.
const looks={
  apple:['Apple 轻透','浅灰底、圆角白卡、磨砂导航','apple|苹果|轻透|毛玻璃|液态玻璃|ios|macos'],
  pixel:['像素街机','像素城市、直角硬阴影、点阵图标','像素|街机|8bit|pixel'],
  bento:['Bento 拼贴','彩色大圆角拼贴、主指标放大','bento|便当|拼贴|拼图'],
  night:['深色控制台','深色底、亮色图表、等宽数字','暗色|深色|夜间|暗黑|控制台|黑色|dark'],
  paper:['纸感手账','米白纸纹、衬线标题、细分隔线','纸感|报纸|手账|手帐|杂志|复古|paper'],
  classic:['经典商务','简洁白卡、渐变横幅','经典|商务|传统|classic']
};
const navTypes={side:'左侧栏',top:'顶栏',none:'无导航'};
const sizes={roomy:'舒展',normal:'标准',tight:'紧凑'};
const priorities={graphs:'图表',alerts:'异常',kanban:'看板',ledger:'明细'};
const defaultLooks={progress:'apple',shop:'bento',daily:'pixel',cash:'classic',deal:'apple',stock:'night',content:'pixel',service:'classic',jobs:'paper',due:'classic',ads:'night',learn:'paper',custom:'apple'};
function setLook(c,look){
  c.look=look;c.nav=['apple','paper','bento'].includes(look)?'top':'side';
  c.size=look==='night'?'tight':look==='apple'?'roomy':'normal'
}
function focusPanel(c,key){
  c.first=key;
  if(key==='graphs'&&!c.bars&&!c.ring&&!c.trend)c.trend=true;
  if(key==='alerts'||key==='kanban')c[key]=true
}
function activeFirst(c){
  if(c.first==='ledger'||c.first==='graphs'&&(c.trend||c.ring||c.bars)||c[c.first])return c.first;
  return c.trend||c.ring||c.bars?'graphs':c.alerts?'alerts':c.kanban?'kanban':'ledger'
}
function styleRequest(c){
  return looks[c.look][1]+'，'+schemes[c.theme][0]+schemes[c.theme][1]+'，'+navTypes[c.nav]+'，'+sizes[c.size]+'，指标后先放'+priorities[activeFirst(c)]
}
// A public code accepts only enumerated options and a bounded number, never free text or trial rows.
function designCode(c){
  return ['WB1',c.b.formula,c.look,c.theme,c.nav,c.size,activeFirst(c),Object.keys(modules).filter(k=>c[k]).join('+')||'off',c.limit].join('/')
}
function fromCode(code){
  if(typeof code!=='string'||code.length>150) return null;
  const [v,id,look,theme,nav,size,first,mods,limit,...rest]=code.trim().split('/');
  const b=[...boardList,flexible].find(x=>x.formula===id);
  if(rest.length||v!=='WB1'||!b||!Object.hasOwn(looks,look)||!Object.hasOwn(navTypes,nav)||!Object.hasOwn(sizes,size)||!Object.hasOwn(priorities,first)||!/^[0-5]$/.test(theme)||!/^\d{1,3}(?:\.\d)?$/.test(limit)||+limit>(id==='shop'?100:999))return null;
  const enabled=mods==='off'?[]:mods.split('+');
  if(enabled.some(k=>!Object.hasOwn(modules,k)))return null;
  const c=Object.assign(boardConfig(b),{look,theme:+theme,nav,size,first,limit:+limit});
  for(const k of Object.keys(modules))c[k]=enabled.includes(k);
  return c
}
function designLink(c){
  return 'https://isbenny.github.io/awesome-workbuddy/#'+(c.piece?'remix/'+c.piece+'/':'design/')+designCode(c)
}
function advisor(c){
  return '工作台顾问，逐轮问用途、使用人、决策难点，给建议，最后单独一行返回调整后的方案码。不读文件不联网。当前 '+designCode(c)+'。格式 WB1/场景/风格/色号/导航/密度/首区/模块/阈值。场景 progress项目 shop电商 daily日程 cash财务 deal销售 stock库存 content内容 service售后 jobs求职 due回款 ads广告 learn教学 custom自定。风格 apple pixel bento night paper classic。0蓝1橙2青3绿4紫5金。导航 side top none。密度 roomy normal tight。首区 graphs alerts kanban ledger。模块 bars排行 trend趋势 ring分布 alerts提醒 kanban看板，用+连接，包含首区所需模块。阈值填退款率百分数或ROAS倍数，其他填2。'
}
function boardConfig(b){
  const c={first:'graphs',b:{...b,fields:[...b.fields]},title:b.name,theme:b.theme,limit:b.formula==='shop'?10:2,extra:'',
    bars:!['shop','ads','cash','content'].includes(b.formula),trend:['shop','ads','cash','content'].includes(b.formula),ring:true,alerts:true,kanban:['progress','daily','jobs','service','content','deal'].includes(b.formula)}
  setLook(c,defaultLooks[b.formula]);return c
}
// A model-supplied number, date, or window size is not a threshold.
function explicitLimits(text,formula){
  const values=new Set(),q=text.toLowerCase().normalize('NFKC');
  if(!['shop','ads'].includes(formula)||/(保留|不改|保持|别动|不要改)(原来)?的?(退款率|roas)?阈值/.test(q))return values;
  const shop=formula==='shop';
  const pattern=shop?
    /(?:退款率\s*[,、]?\s*(?:超过|高于|大于|>|改为|改成|设为|调到)|阈值\s*(?:改为|设为|改成|调到)?|超过|高于|大于|>)\s*(\d{1,3}(?:\.\d)?)\s*%/g:
    /(?:roas\s*[,、]?\s*(?:低于|小于|<|改为|改成|设为|调到)|阈值\s*(?:改为|设为|改成|调到)?|低于|小于|<)\s*(\d{1,3}(?:\.\d)?)(?![\d.])\s*(倍)?/g;
  for(const m of q.matchAll(pattern)){
    if(/(?:不要|不|取消|不可|不能)\s*$/.test(q.slice(0,m.index)))continue;
    if(!/^(退款率|roas|阈值)/.test(m[0])&&!/(?:^|[,、。;])\s*$/.test(q.slice(0,m.index)))continue;
    if(!shop&&!m[2]&&(!/^(roas|阈值)/.test(m[0])||/^[%元天件笔万千]/.test(q.slice(m.index+m[0].length).trim())))continue;
    if(+m[1]<=(shop?100:999))values.add(+m[1])
  }
  return values
}
function matchIdea(idea,current,previous,forced){
  const q=idea.toLowerCase().trim().replace(/不要(?:像素风?|苹果风?|apple风?|深色|暗色|纸感|拼贴|商务)/g,'');
  const scores=boardList.map(b=>[b,b.keywords.reduce((n,w)=>n+(q.includes(w.toLowerCase())?w.length:0),0)]);
  scores.sort((a,b)=>b[1]-a[1]);
  const [b,score]=scores[0];
  const target=forced||(score?b:current||flexible);
  const same=previous?.b.key===target.key;
  const c=same?{...previous,b:{...previous.b,fields:[...previous.b.fields]}}:boardConfig(target);
  const look=Object.keys(looks).find(k=>new RegExp(looks[k][2]).test(q));
  if(look&&look!==c.look)setLook(c,look);
  if(/无导航|关闭导航|隐藏导航|不要导航/.test(q))c.nav='none';
  else if(/顶部|顶栏|上方导航|横向导航/.test(q))c.nav='top';
  else if(/侧栏|左侧|侧边/.test(q))c.nav='side';
  if(/紧凑|密集|高密度/.test(q))c.size='tight';
  else if(/舒展|宽松|留白/.test(q))c.size='roomy';
  else if(/标准密度/.test(q))c.size='normal';
  const named=idea.match(/[「《“]([^「」《》“”]{2,20})[」》”]/);
  if(named)c.title=named[1];
  if(c.b.formula==='custom'){
    for(const [re,i] of [[/按([一-龥A-Za-z]{1,6}?)(?:分组|汇总|统计|排行)/,1],[/(?:跟踪|跟进|管理)([一-龥A-Za-z]{1,6}?)(?:，|。|、|$)/,0]]){
      const m=idea.match(re);if(m)c.b.fields[i]=m[1]
    }
  }
  const color=schemes.findIndex(s=>new RegExp(s[3]).test(q));
  if(color!==-1)c.theme=color;
  for(const [k,word] of Object.entries({kanban:'看板',trend:'趋势|按日|柱状图',alerts:'异常|提醒|预警',bars:'排行|排名',ring:'环图|饼图|分布'})){
    if(new RegExp('(?:不要|去掉|关闭|隐藏)(?:'+word+')').test(q))c[k]=false;
    else if(new RegExp(word).test(q))c[k]=true
  }
  for(const [k,w] of Object.entries({graphs:'图表|趋势',alerts:'预警|异常|提醒',kanban:'看板',ledger:'明细|表格'})){
    if(new RegExp('(?:先看|优先看|优先展示|首屏放)(?:'+w+')|(?:'+w+')(?:优先|置顶|放前面)').test(q))focusPanel(c,k)
  }
  const limits=explicitLimits(q,c.b.formula);
  if(limits.size===1)c.limit=[...limits][0];
  return {c,matched:!!score}
}
function rule(c){
  if(c.b.formula==='custom')return '总达成率=总'+c.b.fields[5]+'/总'+c.b.fields[4]+'，到期未达标提醒。';
  return c.b.rule.replace('超10%', '超'+c.limit+'%').replace('低于2或','低于'+c.limit+'或')
}
function directive(c){
  const b=c.b;
  const metrics=analyze(c,[]);
  const parts=Object.keys(modules).filter(k=>c[k]).map(k=>k==='trend'?metrics.unit+'日趋势':k==='bars'?b.fields[1]+metrics.unit+'排行':modules[k]);
  const names=metrics.kpis.filter((_,i)=>i%2===0);
  return [
    '生成离线单文件HTML「'+(c.title.trim()||b.name)+'」，响应式中文，'+styleRequest(c)+'。',
    '列：'+b.fields.join('/')+'。'+b.fields[3]+'：'+b.states.join('/')+'。',
    rule(c),
    '指标：'+names.join('/')+'。'+(parts.length?parts.join('、')+'。':'')+
    '明细增删改查、筛选联动。粘贴Excel、导出CSV，本地保存，零分母显示—。6条虚构样例可清空。自测后交付，不联网。',
    c.extra.trim()?'补充：'+c.extra.trim():''
  ].join('')
}
function boardURL(c){return 'workbuddy://task?action=start&prompt='+encodeURIComponent(directive(c).replace(/[\uD800-\uDFFF]/gu,''))}
function analyze(c,rows,today=dayKey()){
  const b=c.b,kind=b.formula,states=b.states,round=n=>Math.round(n*100)/100;
  const total=(list,i)=>list.reduce((n,r)=>n+Math.round(r[i]*100),0)/100;
  const ratio=(n,d)=>d?(100*n/d).toFixed(1)+'%':'—';
  const num=n=>round(n).toLocaleString('zh-CN',{maximumFractionDigits:2});
  const cash=n=>'¥'+num(n);
  const n=rows.length,done=rows.filter(r=>r[3]===states.at(-1));
  const x=total(rows,4),y=total(rows,5);
  // Compare integer cents against tenths of a percent or multiple, including exact ties.
  const entries=rows.map(r=>{
    const [name,group,date,status,a,z]=r,s=states.indexOf(status),open=s<states.length-1;
    const late=open&&date<today,delta=round(a-z);
    let alert='',value='',weight=a;
    switch(kind){
      case 'custom':
        value=ratio(z,a);alert=date<=today&&z<a?'未达标':!a?'核对目标':'';break;
      case 'shop':
        value=ratio(z,a);alert=!a?'核对零支付':z>a?'退款超支付':Math.round(z*100)*1000>Math.round(a*100)*Math.round(c.limit*10)?'退款率偏高':'';break;
      case 'cash':
        value=cash(delta);weight=z;alert=(a>0)===(z>0)?'核对收支':open?'待入账':'';break;
      case 'stock':
        value=num(Math.max(-delta,0));weight=Math.max(-delta,0);alert=delta<0?'缺 '+value+' 件':'';break;
      case 'due':
        value=cash(Math.max(delta,0));weight=Math.max(delta,0);alert=delta<0?'超收 '+cash(-delta):delta>0&&date<today?'回款逾期':'';break;
      case 'deal':
        value=s===2?cash(z):s===3?'失单':cash(a);weight=s<2?a:0;
        alert=s<2&&date<=today?'需跟进':s!==2&&z?'核对成交额':'';break;
      case 'content':
        value=open?'待发布':ratio(z,a);alert=late?'发布延期':!open&&!a?'无播放量':'';break;
      case 'jobs':
        value=num(a)+' 轮';alert=s<2&&date<=today?'待回访':'';break;
      case 'ads':
        value=a?(z/a).toFixed(2)+'×':'—';alert=!a?'核对花费':Math.round(z*100)*10<Math.round(a*100)*Math.round(c.limit*10)?'回报偏低':'';break;
      case 'learn':
        value=ratio(z,a);alert=!a||z>a?'核对课时':(s===2)!==(a===z)||s===0&&z>0?'核对状态':date<=today&&z<a?'课时不足':'';break;
      case 'service':
        value=num(delta)+' h';alert=open&&(late||z>a)?'工单超时':'';break;
      default:
        value=ratio(z,a);weight=z;alert=kind==='progress'&&s===2?'阻塞':late?'已逾期':z>a?'超时':!a?'计划为零':''
    }
    return {row:r,name,group,s,value,weight,alert}
  });
  const flags=entries.filter(e=>e.alert),count=s=>entries.filter(e=>e.s===s).length;
  let kpis,unit=b.fields[4];
  switch(kind){
    case 'custom':kpis=[b.fields[4],num(x),b.fields[5],num(y),'总达成率',ratio(y,x),'待核',flags.length];break;
    case 'shop':kpis=['支付额',cash(x),'退款额',cash(y),'净成交',cash(x-y),'退款率',ratio(y,x)];break;
    case 'cash':{
      const i=total(done,4),o=total(done,5);unit='支出（含待核）';
      kpis=['入账收入',cash(i),'入账支出',cash(o),'净流入',cash(i-o),'待核金额',cash(x+y-i-o)];break
    }
    case 'due':case 'stock':{
      const stock=kind==='stock',fmt=stock?num:cash;
      unit=stock?'缺口':'未收';
      const deficit=entries.reduce((t,e)=>t+e.weight,0);
      kpis=[b.fields[4],fmt(x),b.fields[5],fmt(y),unit,fmt(deficit),stock?'在途条目':'超收',stock?count(2):fmt(deficit-x+y)];break
    }
    case 'deal':
      unit='跟进金额';
      kpis=['开放商机',count(0)+count(1),'预计金额',cash(entries.reduce((t,e)=>t+e.weight,0)),'实际成交',cash(total(rows.filter(r=>r[3]===states[2]),5)),'结案成交率',ratio(count(2),count(2)+count(3))];break;
    case 'jobs':kpis=['岗位',n,'面试中',count(1),'录用',count(2),'面试覆盖率',ratio(rows.filter(r=>r[4]>0).length,n)];break;
    case 'ads':kpis=['投放',cash(x),'归因成交',cash(y),'ROAS',x?(y/x).toFixed(2)+'×':'—','待排查',flags.length];break;
    case 'content':kpis=['待发布',n-done.length,'已发布',done.length,'发布播放量',num(total(done,4)),'互动率',ratio(total(done,5),total(done,4))];break;
    case 'learn':kpis=['总课时',num(x),'已上',num(y),'完成率',ratio(y,x),'待核',flags.length];break;
    case 'service':kpis=['工单',n,'未结单',n-done.length,'超时',flags.length,'结单率',ratio(done.length,n)];break;
    default:
      unit=b.fields[5];kpis=[kind==='daily'?'任务':'里程碑',n,states.at(-1),done.length,unit,num(y),'完成率',ratio(done.length,n)]
  }
  const days=new Map();
  for(const e of entries)days.set(e.row[2],round((days.get(e.row[2])||0)+e.weight));
  const groups=new Map();
  for(const e of entries)groups.set(e.group,round((groups.get(e.group)||0)+e.weight));
  return {entries,flags,kpis,unit,days:[...days].sort(([a],[b])=>a.localeCompare(b)),bars:[...groups].sort((a,b)=>b[1]-a[1]),counts:states.map((_,i)=>count(i))}
}
function reviewRows(c,rows){
  const {flags,bars,unit}=analyze(c,rows);
  if(!rows.length)return {title:'没有记录',note:'清除筛选或添加记录后重试。',flags};
  const counts=new Map();
  for(const e of flags)counts.set(e.group,(counts.get(e.group)||0)+1);
  const top=[...counts].sort((a,b)=>b[1]-a[1])[0];
  const note=top?c.b.fields[1]+'「'+top[0]+'」有 '+top[1]+' 条提醒。建议'+c.b.action+'。':
    bars[0][1]>0?'按'+c.b.fields[1]+'汇总，'+unit+'最高的是「'+bars[0][0]+'」，合计 '+bars[0][1].toLocaleString('zh-CN')+'。':'当前范围没有触发提醒。';
  return {title:'本地检查 · '+flags.length+' 条提醒',note,flags}
}
function parseData(b,text){
  const lines=text.replace(/^[\r\n]+|[\r\n]+$/g,'').split(/\r?\n/);
  if(lines[0].split('\t').join('/')===b.fields.join('/'))lines.shift();
  if(!lines.length||lines.length>500)throw Error('每次请提供 1–500 行，列间用制表符分隔。');
  return lines.map((l,i)=>{
    const r=l.split('\t').map(v=>v.trim());
    const fail=why=>{throw Error('第 '+(i+1)+' 行 · '+why)};
    if(r.length!==6||r.some(v=>!v))fail('需填满六列，按样表顺序粘贴');
    if(r[0].length>60||r[1].length>36)fail('名称或分组过长');
    const d=new Date(r[2]+'T00:00:00Z');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(r[2])||!Number.isFinite(+d)||d.toISOString().slice(0,10)!==r[2])fail('日期格式为 YYYY-MM-DD');
    if(!b.states.includes(r[3]))fail('状态请选择 '+b.states.join(' / '));
    for(const j of [4,5]){
      if(!/^\d{1,9}(\.\d{1,2})?$/.test(r[j]))fail(b.fields[j]+' 需为非负数，最多两位小数');
      r[j]=Number(r[j]);
      if(['stock','jobs','content'].includes(b.formula)&&(b.formula!=='jobs'||j===4)&&!Number.isInteger(r[j]))fail(b.fields[j]+' 必须为整数')
    }
    if(b.formula==='cash'&&(r[4]>0)===(r[5]>0))fail('收入和支出只能有一项大于零');
    if(b.formula==='deal'&&r[3]!==b.states[2]&&r[5])fail('未成交时成交金额应填 0');
    return r
  })
}
function exportData(b,rows){
  return '\uFEFF'+[b.fields,...rows].map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"').join(',')).join('\r\n')
}
// Fixed synthetic input only. Trial records, AI chat and private notes are never test fixtures.
function buildProof(c){
  const b=c.b, example=fixtures[c.piece];
  const rows=sampleRows(b),baseline=analyze(c,rows);
  const fallback={
    progress:[0,3,b.states.length-1,7],daily:[0,3,b.states.length-1,7],
    ads:[0,4,0,7],shop:[0,5,0,5],stock:[0,4,rows[0][5],5],
    content:[0,3,0,1],service:[0,3,b.states.length-1,3],jobs:[0,4,0,7],
    cash:[0,3,0,5],due:[0,5,rows[0][4],5],deal:[0,3,3,1],learn:[0,5,0,5],custom:[0,5,rows[0][4],5]
  };
  const [r,col,value,k]=example?[...example.slice(2,5),example[6]]:fallback[b.formula];
  const updated=rows.map(row=>[...row]);
  updated[r][col]=col===3?b.states[value]:value;
  const outcome=analyze(c,updated);
  const change='把「'+rows[r][0]+'」的'+b.fields[col]+'从 '+rows[r][col]+' 改为 '+updated[r][col];
  const summary=stats=>stats.kpis[k-1]+' '+stats.kpis[k]+(c.alerts?'，提醒 '+stats.flags.length+' 条':'');
  return {rows,updated,change,before:summary(baseline),after:summary(outcome),key:baseline.kpis[k-1],initial:String(baseline.kpis[k]),result:String(outcome.kpis[k]),r,col}
}
function acceptanceText(c,proof){
  const input=[c.b.fields,...proof.rows].map(r=>r.join('\t')).join('\n');
  return ['请核对刚刚生成的「'+(c.title||c.b.name)+'」。使用空白测试副本，不读取、修改真实记录，不联网。',
    '用以下虚构 TSV 替换演示数据，先检查表头和日期。',input,
    '原始结果应为'+proof.before+'。'+proof.change+'，结果应为'+proof.after+'。',
    '检查按状态筛选能否联动图表，导出 CSV 后核对数量和金额。刷新后复查变更是否保留。',
    '逐项写出预期和实测结果。无法操作时列出手动验证步骤，不要声称测试已通过。'].join('\n\n')
}
const c=fromCode(piece.code);
c.piece=piece.id;
const fixture=fixtures[piece.id], proof=buildProof(c), r=proof.r, col=proof.col;
const el=id=>document.getElementById(id);
const input=document.createElement(col===3?'select':'input'),label=document.createElement('label');
if(col===3)c.b.states.forEach(v=>input.add(new Option(v,v)));
else {input.type='number';input.min=0;input.max=999999999;input.step=c.b.formula==='jobs'||c.b.formula==='stock'?'1':'0.01';input.required=true}
input.value=proof.rows[r][col];
label.append(c.b.fields[col],input);el('controls').append(label);
function updateDemo(){
  if(!input.validity.valid){el('out').textContent='请检查数值范围和小数位。';return}
  const rows=proof.rows.map(row=>[...row]);rows[r][col]=col===3?input.value:Number(input.value);
  try{
    const clean=parseData(c.b,rows.map(row=>row.join('\t')).join('\n'));
    const result=analyze(c,clean);
    el('c'+col).textContent=String(clean[r][col]);
    el('c'+col).classList.toggle('changed',clean[r][col]!==proof.rows[r][col]);
    el('out').textContent=proof.key+' '+result.kpis[fixture[6]]+'　·　'+result.flags.length+' 条提醒'
  }catch(e){el('out').textContent=e.message}
}
function changeButton(text,value){
  const button=document.createElement('button');button.type='button';button.textContent=text;
  button.onclick=()=>{input.value=value;updateDemo()};el('controls').append(button)
}
changeButton('代入案例值',proof.updated[r][col]);
changeButton('还原',proof.rows[r][col]);
el('demo').onsubmit=e=>e.preventDefault();
input.oninput=updateDemo;el('demo').hidden=false;updateDemo()
