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
function control(label,handler,cls=''){
  const e=node('button',label,cls);e.type='button';e.onclick=handler;return e
}
function selectOf(label,options,value,change){
  const s=node('select');s.setAttribute('aria-label',label);
  options.forEach(([v,k])=>s.add(new Option(k,v)));s.value=value;
  s.onchange=()=>change(s.value);return s
}
function generateLink(c){
  const a=node('a','去 WorkBuddy 生成','btn launch');a.prepend(icon('play'));a.href=boardURL(c);
  a.setAttribute('aria-label','去 WorkBuddy 生成 · '+c.title);
  a.title='打开新任务并预填生成指令，需在客户端确认发送';
  a.onclick=()=>{
    const bar=$('box').open?$('studioTip'):$('handoff');
    bar.hidden=false;
    bar.replaceChildren(node('span','允许浏览器打开 WorkBuddy，在客户端检查指令后发送。未跳转或指令被截断时可手动复制。'),copyControl('复制完整指令',directive(c)),control('关闭提示',()=>bar.hidden=true,'plain'));
  };return a
}
function dashboard(c,rows,mini=false,selectRow=null){
  const {b}=c,state=analyze(c,rows),el=node('div','','dash'+(mini?' mini':''));
  el.classList.add('look-'+c.look,'nav-'+c.nav,'size-'+c.size);
  const paint=schemes[c.theme];el.style.setProperty('--tone',paint[1]);el.style.setProperty('--deep',paint[2]);
  const side=node('div','','rail'),body=node('div','','canvas'),banner=node('div','','dashTitle');
  const panes=[['grid','概览','指标总览'],...(c.bars||c.ring||c.trend?[['chart','分布','数据分析']]:[]),...(c.alerts?[['flag','预警','异常清单']]:[]),...(c.kanban?[['layers','看板','进度看板']]:[]),['text','明细','记录明细']];
  for(const [symbol,key,title] of panes){
    const tab=mini?node('span',title):control(key,()=>body.querySelector('[data-panel="'+key+'"]').scrollIntoView({block:'nearest'}));
    tab.prepend(icon(symbol));side.append(tab)
  }
  function add(child,key){child.dataset.panel=key;body.append(child)}
  banner.append(node('strong',c.title||b.name),node('span',mini?'PREVIEW':'当前 '+rows.length+' 条'));
  add(banner,'概览');
  const stats=node('div','','stats');
  for(let i=0;i<8;i+=2){
    const stat=node('div');stat.append(node('small',state.kpis[i]),node('strong',state.kpis[i+1]));stats.append(stat)
  }
  body.append(stats);
  const graphs=node('div','','graphs');
  if(c.bars){
    const bars=node('section');bars.append(node('b',b.fields[1]+' · '+state.unit));
    const max=state.bars[0]?.[1]||1;
    for(const [g,v] of state.bars.slice(0,mini?4:6)){
      const row=node('div','','meter'),line=node('i'),fill=node('i');fill.style.width=(v*100/max)+'%';line.append(fill);
      row.append(node('span',g),line,node('strong',v.toLocaleString('zh-CN')));bars.append(row)
    }
    if(!state.bars.length)bars.append(node('small','暂无数据'));
    if(!mini&&state.bars.length>6)bars.append(node('small','显示前六组'));
    graphs.append(bars)
  }
  if(c.trend){
    const section=node('section'),plot=node('div','','columns');
    const recent=state.days.slice(-7),max=Math.max(...recent.map(d=>d[1]),1);
    section.append(node('b',b.fields[2]+' · '+state.unit+'（最近7个有记录日）'));
    for(const [date,value] of recent){
      const column=node('div'),bar=node('i');bar.style.height=100*value/max+'%';
      column.title=date+' · '+value;column.append(node('small',value.toLocaleString('zh-CN')),bar,node('small',date.slice(5).replace('-','/')));plot.append(column)
    }
    if(!recent.length)plot.append(node('small','暂无数据'));
    section.append(plot);graphs.append(section)
  }
  if(c.ring){
    const section=node('section'),ring=node('div','','donut'),part=node('div','','parts'),legend=node('div');
    let start=0;
    const slices=b.states.map((s,i)=>{
      const d=node('div'),dot=node('i'),color=i===0?paint[1]:diagramColors[i];
      dot.style.background=color;d.append(dot,s,node('strong',state.counts[i]));legend.append(d);
      const end=start+state.counts[i]*100/(rows.length||1),res=color+' '+start+'% '+end+'%';start=end;return res
    });
    if(rows.length)ring.style.background='conic-gradient('+slices.join(',')+')';
    ring.append(node('strong',rows.length));part.append(ring,legend);
    section.append(node('b',b.fields[3]+'分布'),part);graphs.append(section)
  }
  if(graphs.children.length)add(graphs,'分布');
  if(c.alerts){
    const flags=node('section','','alerts');flags.append(node('b','需关注 · '+state.flags.length));
    if(!state.flags.length)flags.append(node('small','当前范围无提醒'));
    for(const e of state.flags.slice(0,mini?2:500)){
      const f=mini?node('div'):control('',()=>selectRow(e.row));f.append(node('span',e.name),node('em',e.alert),node('span',b.action));flags.append(f)
    }
    add(flags,'预警')
  }
  if(c.kanban){
    const lanes=node('div','','lanes');
    for(const [i,s] of b.states.entries()){
      const lane=node('section');lane.append(node('b',s+' · '+state.counts[i]));
      for(const e of state.entries.filter(e=>e.s===i)){
        const chip=mini?node('div'):control('',()=>selectRow(e.row));chip.append(node('strong',e.name),node('small',e.group+' · '+e.row[2].slice(5)));lane.append(chip)
      }
      lanes.append(lane)
    }
    add(lanes,'看板')
  }
  const table=node('table'),thead=node('thead'),head=node('tr'),tbody=node('tbody'),container=node('section','','ledger');
  const computed={custom:'达成率',progress:'工时占比',daily:'用时占比',deal:'阶段金额',jobs:'轮次',service:'剩余小时',learn:'完成率',shop:'退款率',ads:'ROAS',stock:'缺口',due:'未收',cash:'单笔净额',content:'互动率'};
  for(const t of [...b.fields,computed[b.formula]])head.append(node('th',t));thead.append(head);
  for(const e of state.entries){
    const tr=node('tr');
    for(const [i,x] of [...e.row,e.value].entries()){
      const td=node('td');
      if(!i&&!mini){const edit=control(x,()=>selectRow(e.row));edit.title='编辑记录';td.append(edit)}
      else td.textContent=x;
      tr.append(td)
    }
    tbody.append(tr)
  }
  table.append(thead,tbody);container.append(node('b',mini?'记录明细':'明细 · 点首列可编辑'),table);
  if(!rows.length)container.append(node('p','没有符合条件的记录'));
  add(container,'明细');
  const lead=body.querySelector('.'+activeFirst(c));
  if(lead)stats.after(lead);
  if(c.nav!=='none')el.append(side);
  el.append(body);return el
}
function openStudio(initial,seed='',shared=null){
  const box=$('box'),wrap=$('detail');
  box.classList.add('studio');
  $('label').textContent='AWESOME WORKBUDDY   /   STUDIO';$('title').textContent='工作台搭建师';$('handoff').hidden=true;
  const result=matchIdea(seed,initial),left=node('div','','settings'),right=node('div','','stage'),split=node('div','','split');
  let c=shared||(seed?result.c:boardConfig(initial||flexible)),filter='',term='',dirty=false;
  let rows=sampleRows(c.b);
  const question=node('textarea'),feedback=node('small','','hint'),panel=node('div','','panel'),preview=node('div'),tip=node('div','','handoff'),actions=node('div','','spread'),status=node('small'),prompt=node('pre'),fold=node('details'),tools=node('div','','actions tools'),form=node('div','','editrow');
  tip.id='studioTip';tip.hidden=true;feedback.setAttribute('role','status');
  let lastIdea=seed;
  question.value=seed;question.maxLength=300;question.placeholder='例如，做一个橙色电商运营台，退款率超过 8% 就提醒，加上看板。';
  question.setAttribute('aria-label','我的工作台需求');
  const proof=node('details','','proof'),inspect=node('details','','inspect'),inspector=node('div','','inspectRow'),dataTools=node('details','','dataTools');
  const chooser=node('div','','designSteps'),needs=node('div','','needs'),style=node('div','','styleEditor'),options=node('div','','options');
  const cards=node('div','','lookGrid'),guidance=node('div','','guidance'),summary=node('div','','designSummary');
  const sharing=node('div','','sharing'),message=node('small'),assistant=node('details','','consult');
  const code=node('input'),ask=node('a','去 WorkBuddy 对话设计','btn'),askTip=node('div'),advice=node('small');
  const tabs=[['1 需求 · AI',needs],['2 风格',style],['3 模块',options]];
  const glance=control('看效果',()=>choose(3),'glance');
  const mobile=matchMedia('(max-width:850px)');
  const syncView=()=>{dataTools.open=!mobile.matches;if(!mobile.matches&&left.classList.contains('peek'))choose(1)};
  mobile.addEventListener('change',syncView);
  box.addEventListener('close',()=>mobile.removeEventListener('change',syncView),{once:true});
  function choose(i){
    left.classList.toggle('peek',i===3);
    glance.setAttribute('aria-pressed',i===3);
    tabs.forEach(([,area],j)=>{area.hidden=i!==j;chooser.children[j].setAttribute('aria-pressed',i===j)});
    left.scrollTop=0;
    if(matchMedia('(max-width:850px)').matches)box.scrollTop=0
  }
  tabs.forEach(([label],i)=>chooser.append(control(label,()=>choose(i))));
  chooser.append(glance);
  function nextButton(label,i){
    const next=control(label,()=>choose(i),'nextStep');next.append(icon('right'));return next
  }
  let before=null;
  const undo=control('撤销调整',()=>{
    if(before){const old=before;before=null;switchBoard(old,false);feedback.textContent='已恢复上一次配置。'}
  },'plain');
  function remember(){
    before=JSON.parse(JSON.stringify(c));undo.disabled=false
  }
  function adjust(fn){
    const active=document.activeElement,name=active.getAttribute('aria-label')||active.textContent;
    remember();fn();settings();renderPreview();
    if(!active.isConnected)[...left.querySelectorAll('button,select')].find(x=>(x.getAttribute('aria-label')||x.textContent)===name)?.focus({preventScroll:true})
  }
  function explain(r){
    feedback.textContent=(r.matched?'已匹配':'沿用')+'「'+c.b.name+'」，'+looks[c.look][0]+'，'+priorities[activeFirst(c)]+'优先。'+rule(c)
  }
  function switchBoard(next,track=true){
    if(c.b.key!==next.b.key||c.piece!==next.piece){
      if(dirty&&!confirm('切换模板会清除当前试填的记录。继续吗？')){settings();return false}
      rows=sampleRows(next.b);dirty=false;filter=term='';form.replaceChildren();before=null
    }else if(track)remember();
    c=next;setHash(c.b.key);settings();toolbar();renderPreview();return true
  }
  const available=[flexible,...boardList];
  function labelField(parent,text,child){const l=node('label',text);l.append(child);parent.append(l)}
  function settings(){
    feedback.textContent='';
    const b=c.b;
    panel.replaceChildren();options.replaceChildren();style.replaceChildren();cards.replaceChildren();
    labelField(panel,'业务模板',selectOf('业务模板',available.map(o=>[o.key,o.name]),b.key,k=>{
      if(switchBoard(boardConfig(available.find(x=>x.key===k))))feedback.textContent=''
    }));
    const title=node('input');title.onbeforeinput=()=>{if(c.title===title.value&&!title.dataset.edit){remember();title.dataset.edit='1'}};title.onblur=()=>delete title.dataset.edit;title.value=c.title;title.maxLength=22;title.oninput=()=>{c.title=title.value;renderPreview()};labelField(panel,'工作台名称',title);
    if(b.formula==='custom'){
      const custom=node('details','','fields');
      custom.append(node('summary','自定义字段名称'));
      for(const i of [0,1,4,5]){
        const label=node('label',flexible.fields[i]),input=node('input');input.maxLength=8;input.value=b.fields[i];input.required=true;
        input.onfocus=remember;input.oninput=()=>{b.fields[i]=input.value.trim()||flexible.fields[i];renderPreview()};
        label.append(input);custom.append(label)
      }
      panel.append(custom)
    }
    guidance.replaceChildren();
    const custom=b.formula==='custom';
    const ideas=custom?[['项目管理','做项目管理，先看看板'],['电商复盘','电商，退款率超过8%提醒'],['财务收支','财务收支，先看明细'],['库存补货','库存补货，异常优先']]:
      [['看趋势','graphs'],['找异常','alerts'],['排进度','kanban'],['查明细','ledger']];
    guidance.append(node('b',custom?'还没想好？从常用场景开始':'打开后想先看什么？'));
    const answers=node('div','','answers');
    for(const [name,idea] of ideas){
      const a=control(name,()=>{
        const r=custom?matchIdea(idea):{c:{...c},matched:true};
        if(!custom){
          if(idea==='graphs')r.c.trend=true;
          focusPanel(r.c,idea)
        }
        if(switchBoard(r.c))explain(r)
      });
      answers.append(a)
    }
    guidance.append(answers);
    for(const [k,[name,desc]] of Object.entries(looks)){
      const card=control(name,()=>adjust(()=>setLook(c,k)),'lookChoice');
      card.setAttribute('aria-pressed',k===c.look);card.title=desc;
      const tile=node('span','','lookSample look-'+k);tile.setAttribute('aria-hidden','true');
      tile.style.setProperty('--tone',schemes[c.theme][1]);tile.append(node('i'),node('i'),node('i'),node('i'));
      card.prepend(tile);cards.append(card)
    }
    const colors=node('div','','swatches');
    schemes.forEach(([name,hex],i)=>{
      const x=control('',()=>adjust(()=>{c.theme=i}));
      x.title=name;x.setAttribute('aria-label',name);x.setAttribute('aria-pressed',i===c.theme);x.style.setProperty('--swatch',hex);colors.append(x)
    });
    style.append(cards,node('small',looks[c.look][1]),node('b','主题色 · '+schemes[c.theme][0]),colors);
    function segments(text,d,key){
      const g=node('div','','segments');g.setAttribute('role','group');g.setAttribute('aria-label',text);
      for(const [id,name] of Object.entries(d)){
        const btn=control(name,()=>adjust(()=>{c[key]=id}));btn.setAttribute('aria-pressed',id===c[key]);g.append(btn)
      }
      style.append(node('b',text),g)
    }
    segments('导航布局',navTypes,'nav');segments('信息密度',sizes,'size');
    style.append(nextButton('选择展示模块',2));
    labelField(options,'指标下方优先显示',selectOf('优先显示',Object.entries(priorities),activeFirst(c),v=>adjust(()=>focusPanel(c,v))));
    const features=node('div','','features');
    for(const [key,title] of Object.entries(modules)){
      const l=node('label'),v=node('input');v.type='checkbox';v.checked=c[key];v.onchange=()=>{remember();c[key]=v.checked;c.first=activeFirst(c);options.querySelector('select').value=c.first;renderPreview()};l.append(v,title);features.append(l)
    }
    options.append(node('b','展示模块'),features);
    if(['shop','ads'].includes(b.formula)){
      const v=node('input');v.type='number';v.min=0;v.max=b.formula==='shop'?100:999;v.step='0.1';v.value=c.limit;v.required=true;
      v.onfocus=remember;v.oninput=()=>{if(v.validity.valid)c.limit=Number(v.value);options.querySelector('small').textContent=rule(c);renderPreview()};
      labelField(options,b.formula==='shop'?'退款率高于（%）':'ROAS 低于（倍）',v)
    }
    const extra=node('textarea');extra.maxLength=72;extra.value=c.extra;extra.placeholder='如增加按月复盘页。请勿填写敏感信息。';extra.onfocus=remember;extra.oninput=()=>{c.extra=extra.value;renderPreview()};labelField(options,'补充要求 · 仅加入指令',extra);
    const review=control('核对生成指令',()=>{fold.open=true;fold.scrollIntoView({block:'center'})},'nextStep');
    options.append(node('small',rule(c)),review)
  }
  const shelf=node('div','','shelf'),designNote=node('small'),publicActions=node('div','','actions');
  const draftKey='wb-design-v1';
  function showDraft(){
    shelf.replaceChildren();
    let draft;
    try{draft=JSON.parse(localStorage.getItem(draftKey))}catch{}
    const result=fromCode(draft?.code);
    if(!result)return;
    const original=pieces.find(p=>p.id===draft.piece);
    if(original&&pieceConfig(original).b.key===result.b.key){result.piece=original.id;result.b.rows=original.rows}
    if(typeof draft.title==='string')result.title=draft.title.slice(0,22);
    if(result.b.formula==='custom'&&Array.isArray(draft.fields)){
      for(const i of [0,1,4,5])if(typeof draft.fields[i]==='string')result.b.fields[i]=draft.fields[i].slice(0,8)
    }
    shelf.append(node('small','本机草稿 · '+result.title+' / '+looks[result.look][0]),control('恢复草稿',()=>{
      if(switchBoard(result)){feedback.textContent='已恢复本机草稿。';sharing.hidden=true;share.setAttribute('aria-expanded','false');choose(1)}
    }),control('移除',()=>{try{localStorage.removeItem(draftKey);showDraft();message.textContent='草稿已移除'}catch{message.textContent='无法删除本机草稿'}}))
  }
  const saveDraft=control('存为本机草稿',()=>{
    try{
      if(localStorage.getItem(draftKey)&&!confirm('用当前配置替换本机草稿？'))return;
      localStorage.setItem(draftKey,JSON.stringify({code:designCode(c),title:c.title,fields:c.b.fields,piece:c.piece}));
      showDraft();message.textContent='已存到当前浏览器，不含补充要求、想法和记录。'
    }catch{message.textContent='浏览器不支持本机保存，请使用分享链接。'}
  });
  function updateShare(){
    const link=designLink(c),issue=node('a','投稿到 GitHub','btn');
    issue.href='https://github.com/isbenny/awesome-workbuddy/issues/new?title='+encodeURIComponent('推荐工作台 · '+c.b.name+' / '+looks[c.look][0])+'&body='+encodeURIComponent('预览链接 '+link+'\n\n适合谁用？\n\n解决什么问题？\n\n如何验证效果？请使用虚构样例。');
    issue.target='_blank';issue.rel='noopener noreferrer';
    publicActions.replaceChildren(copyControl('复制分享链接',link),copyControl('复制方案码',designCode(c)),issue,saveDraft);
    message.textContent='';showDraft()
  }
  const share=control('保存与分享',()=>{
    sharing.hidden=!sharing.hidden;if(!sharing.hidden)updateShare();share.setAttribute('aria-expanded',!sharing.hidden)
  });share.prepend(icon('bookmark'));share.setAttribute('aria-expanded','false');
  sharing.hidden=true;message.setAttribute('role','status');
  sharing.append(node('b','分享设计方案'),node('small','公开链接只含原作或模板、外观、模块及阈值，打开后使用虚构样例。本机草稿另存名称和字段。投稿需在 GitHub 确认发布。'),publicActions,shelf,message);
  function renderPreview(){
    const subset=rows.filter(r=>(!filter||r[3]===filter)&&r.join(' ').toLowerCase().includes(term.trim().toLowerCase()));
    const review=reviewRows(c,subset);
    proof.replaceChildren(node('summary','生成后怎么验收'),proofControls(c));
    inspect.replaceChildren(node('summary',review.title),node('p',review.note));
    if(review.flags.length){
      const first=review.flags[0];
      inspect.append(control('核对首条 · '+first.name+'（'+first.alert+'）',()=>editRow(first.row)));
      if(activeFirst(c)!=='alerts')inspect.append(control('把异常放在前面',()=>adjust(()=>focusPanel(c,'alerts'))))
    }
    preview.replaceChildren(dashboard(c,subset,false,editRow));prompt.textContent=directive(c);
    tip.hidden=true;undo.disabled=!before;
    const invalid=left.querySelector('input:invalid')||new Set(c.b.fields).size!==6;
    const url=boardURL(c);
    const label=invalid?'请检查重复列名、空字段或阈值':url.length>2048?'指令较长，若被截断请复制全文':'客户端预填，确认后发送';
    designNote.textContent=label;designNote.classList.toggle('warning',!!invalid||url.length>2048);
    const view=control(looks[c.look][0]+' · '+schemes[c.theme][0],()=>choose(1),'plain');
    view.prepend(icon('spark'));summary.replaceChildren(view,share);
    actions.replaceChildren(summary,designNote);
    if(!invalid)actions.append(generateLink(c));
    status.textContent=rule(c)+' 试填数据关闭后清除。';saveDraft.disabled=!!invalid;
    ask.href='workbuddy://task?action=start&prompt='+encodeURIComponent(advisor(c));askTip.replaceChildren();
    if(!sharing.hidden)updateShare()
  }
  function toolbar(){
    const find=node('input');find.type='search';find.placeholder='查找记录';find.value=term;find.setAttribute('aria-label','查找记录');find.oninput=()=>{term=find.value;renderPreview()};
    const pick=selectOf('筛选状态',[['','全部状态'],...c.b.states.map(s=>[s,s])],filter,v=>{filter=v;renderPreview()});
    const save=control('导出 CSV',()=>{
      const a=node('a');a.href=URL.createObjectURL(new Blob([exportData(c.b,rows)],{type:'text/csv;charset=utf-8'}));a.download=c.b.key+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
    });save.title='导出当前模板全部记录';
    const add=control('新增',()=>editRow(null),'primary');add.prepend(icon('plus'));
    const reset=control('还原',()=>{if(dirty&&!confirm('还原虚构样例并移除当前试填数据？'))return;rows=sampleRows(c.b);dirty=false;updateRows(false)});
    tools.replaceChildren(find,pick,add,control('粘贴表格',pasteRows),save,reset)
  }
  function updateRows(change=true){
    if(change)dirty=true;
    filter=term='';form.replaceChildren();toolbar();renderPreview();
    preview.scrollIntoView({block:'start'})
  }
  function pasteRows(){
    const area=node('textarea'),warn=node('span','','error'),b=c.b;
    area.setAttribute('aria-label','Excel 数据');area.placeholder=[b.fields,...sampleRows(b).slice(0,2)].map(r=>r.join('\t')).join('\n');
    const apply=control('替换预览数据',()=>{
      try{const next=parseData(b,area.value);if(dirty&&!confirm('替换已修改的预览数据？'))return;rows=next;updateRows()}catch(e){warn.textContent=e.message}
    },'primary');
    form.replaceChildren(node('b',b.fields.join(' / ')),node('small','按上述顺序粘贴六列，状态可用 '+b.states.join('、')+'。日期按 YYYY-MM-DD。最多 500 行，不上传。'),area,warn,apply,control('取消',()=>form.replaceChildren()));
    area.focus()
  }
  function editRow(row){
    const b=c.b,warn=node('span','','error'),inputs=[];
    const data=row||['','',dayKey(),b.states[0],0,0];
    form.replaceChildren();
    b.fields.forEach((name,i)=>{
      const l=node('label',name),v=i===3?selectOf(name,b.states.map(s=>[s,s]),data[i],()=>{}):node('input');
      if(i!==3){v.type=i===2?'date':i>=4?'number':'text';v.value=data[i]}
      inputs.push(v);l.append(v);form.append(l)
    });
    form.append(warn,control('保存记录',()=>{
      try{
        if(!row&&rows.length>=500)throw Error('最多可试填 500 行');
        const next=parseData(b,inputs.map(v=>v.value).join('\t'))[0];
        if(row)rows[rows.indexOf(row)]=next;else rows.unshift(next);
        updateRows()
      }catch(e){warn.textContent=e.message}
    },'primary'),control('取消',()=>form.replaceChildren()));
    if(row)form.append(control('删除',()=>{if(confirm('删除这条预览记录？')){rows.splice(rows.indexOf(row),1);updateRows()}}));
    form.scrollIntoView({block:'nearest'});inputs[0].focus()
  }
  fold.append(node('summary','检查生成指令'),prompt);
  const note=node('small','试填记录仅在本窗口，关闭后清除。名称、字段和补充要求会写入生成指令。');
  code.placeholder='粘贴 WB1/… 方案码';code.setAttribute('aria-label','方案码');code.maxLength=180;
  ask.onclick=()=>askTip.replaceChildren(node('small','未唤起客户端？'),copyControl('复制对话指令',advisor(c)));
  advice.setAttribute('role','status');
  const applyCode=control('应用方案码',()=>{
    const next=fromCode(code.value.trim().replace(/^`|`$/g,''));
    if(!next){advice.textContent='方案码无效，请只粘贴以 WB1/ 开头的完整一行。';return}
    if(next.b.key===c.b.key){next.piece=c.piece;next.b.rows=c.b.rows;next.title=c.title;next.b.fields=[...c.b.fields];next.extra=c.extra}
    if(switchBoard(next)){feedback.textContent='已应用方案码，核对模板与样式后再生成。';code.value='';advice.textContent='';choose(1)}
  });
  assistant.append(node('summary','让 WorkBuddy 追问需求'),node('small','只预填当前方案码与提问指令。到客户端描述想法，回答问题后，把返回的方案码粘贴到这里。'),ask,askTip,code,applyCode,advice);
  const carry=control('把想法带到补充要求',()=>{
    const value=question.value.trim()||lastIdea.trim();
    if(!value){question.focus();return}
    const extra=options.querySelector('textarea');
    if(value.length>extra.maxLength){feedback.textContent='请先把想法精简到 '+extra.maxLength+' 字以内。';question.value=value;return}
    if(extra.value&&extra.value!==value&&!confirm('替换已填写的补充要求？'))return;
    choose(2);extra.focus();extra.value=value;extra.oninput()
  },'plain carry');
  const ai=createAssistant({box,read:()=>c,apply:switchBoard,question,feedback,go:()=>{if(mobile.matches)choose(3)},rememberIdea:text=>{lastIdea=text}});
  needs.append(...ai,carry,guidance,panel,nextButton('挑选页面风格',1),assistant,node('small','草稿与分享不含对话记录。补充到指令的文字会带入 WorkBuddy。'));
  left.append(chooser,needs,style,options,undo);
  dataTools.append(node('summary','编辑与筛选数据'),tools);syncView();
  inspector.append(fold,inspect,proof);preview.className='livePreview';
  right.append(actions,tip,sharing,inspector,dataTools,form,preview,status,note);
  split.append(left,right);wrap.replaceChildren(split);settings();toolbar();renderPreview();
  if(seed)explain(result);
  if(shared)feedback.textContent=shared.piece?'正在改编「'+shared.title+'」。':'已载入分享方案，仅显示示例数据。';
  choose((shared||initial||seed)?(mobile.matches?3:shared?.piece?0:1):0);
  setHash(shared?'design/'+designCode(c):c.b.key);box.showModal();box.scrollTop=0
}
$('make').onclick=()=>openStudio();
$('ideaForm').onsubmit=e=>{e.preventDefault();openStudio(null,$('idea').value.trim())};

for(const [title,example] of [['Apple 项目管理','Apple 风项目管理，先看看板'],['像素个人日程','像素风个人日程，看板优先'],['Bento 电商','Bento 电商，橙色，退款率超过8%提醒'],['深色库存预警','深色库存，异常优先']]){
  const btn=control(title,()=>openStudio(null,example));$('inspire').append(btn)
}
