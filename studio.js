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
function boardConfig(b){
  return {b:{...b,fields:[...b.fields]},title:b.name,theme:b.theme,limit:b.formula==='shop'?10:2,extra:'',
    bars:!['shop','ads','cash','content'].includes(b.formula),trend:['shop','ads','cash','content'].includes(b.formula),ring:true,alerts:true,kanban:['progress','daily','jobs','service','content','deal'].includes(b.formula)}
}
function matchIdea(idea,current){
  const q=idea.toLowerCase().trim();
  const scores=boardList.map(b=>[b,b.keywords.reduce((n,w)=>n+(q.includes(w.toLowerCase())?w.length:0),0)]);
  scores.sort((a,b)=>b[1]-a[1]);
  const [b,score]=scores[0];
  const c=boardConfig(score?b:current||flexible);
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
  const m=q.match(/(?:超过|高于|大于|低于|小于|阈值|>|<)\s*(\d{1,3}(?:\.\d+)?)\s*(%|％|倍)?/);
  if(m&&((c.b.formula==='shop'&&+m[1]<=100&&m[2]!=='倍'&&!/低于|小于|</.test(m[0]))||
    (c.b.formula==='ads'&&!/超过|高于|大于|>/.test(m[0])&&!/[％%]/.test(m[0]))))c.limit=+m[1];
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
    '生成离线单文件HTML「'+(c.title.trim()||b.name)+'」，响应式中文，'+schemes[c.theme][0]+'侧栏。',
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
  const entries=rows.map(r=>{
    const [name,group,date,status,a,z]=r,s=states.indexOf(status),open=s<states.length-1;
    const late=open&&date<today,delta=round(a-z);
    let alert='',value='',weight=a;
    switch(kind){
      case 'custom':
        value=ratio(z,a);alert=date<=today&&z<a?'未达标':!a?'核对目标':'';break;
      case 'shop':
        value=ratio(z,a);alert=!a?'核对零支付':z>a?'退款超支付':z*100>a*c.limit?'退款率偏高':'';break;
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
        value=a?(z/a).toFixed(2)+'×':'—';alert=!a?'核对花费':z<a*c.limit?'回报偏低':'';break;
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
  add(container,'明细');el.append(side,body);return el
}
function openStudio(initial,seed=''){
  const box=$('box'),wrap=$('detail');
  box.classList.add('studio');
  $('label').textContent='AWESOME WORKBUDDY   /   STUDIO';$('title').textContent='工作台搭建师';$('handoff').hidden=true;
  const result=matchIdea(seed,initial),left=node('div','','settings'),right=node('div','','stage'),split=node('div','','split');
  let c=seed?result.c:boardConfig(initial||flexible),filter='',term='',dirty=false;
  let rows=sampleRows(c.b);
  const question=node('textarea'),feedback=node('small','','hint'),panel=node('div','','panel'),preview=node('div'),tip=node('div','','handoff'),actions=node('div','','spread'),status=node('small'),prompt=node('pre'),fold=node('details'),tools=node('div','','actions tools'),form=node('div','','editrow');
  tip.id='studioTip';tip.hidden=true;feedback.setAttribute('role','status');
  question.value=seed;question.maxLength=300;question.placeholder='例如，做一个橙色电商运营台，退款率超过 8% 就提醒，加上看板。';
  question.setAttribute('aria-label','我的工作台需求');
  const optimize=control('优化需求并预览',()=>{
    if(!question.value.trim()){feedback.textContent='请写下使用场景或想关注的指标。';question.focus();return}
    const r=matchIdea(question.value,c.b);
    if(!r.matched&&c.b.formula!=='custom'&&!/配色|看板|提醒|排行|阈值|分布|色/.test(question.value))r.c=matchIdea(question.value).c;
    if(c.b.key===r.c.b.key){
      r.c.extra=c.extra;
      if(r.c.title===r.c.b.name)r.c.title=c.title
    }
    if(!switchBoard(r.c))return;
    explain(r);if(matchMedia('(max-width:850px)').matches)settingsFold.open=false
  },'primary');optimize.prepend(icon('build'));
  function explain(r){
    feedback.textContent=(r.matched?'推荐':'按当前模板整理为')+'「'+c.title+'」。按'+c.b.fields[1]+'查看'+c.b.fields[0]+'，'+rule(c)+(c.alerts?'下一步建议'+c.b.action+'。':'')
  }
  if(seed)explain(result);
  function switchBoard(next){
    if(c.b.key!==next.b.key){
      if(dirty&&!confirm('切换模板会清除当前试填的记录。继续吗？')){settings();return false}
      rows=sampleRows(next.b);dirty=false;filter=term='';form.replaceChildren()
    }
    c=next;setHash(c.b.key);settings();toolbar();renderPreview();return true
  }
  function settings(){
    const b=c.b;
    panel.replaceChildren();
    function field(text,child){const l=node('label',text);l.append(child);panel.append(l)}
    const available=[flexible,...boardList];
    field('业务模板',selectOf('业务模板',available.map(o=>[o.key,o.name]),b.key,k=>{
      if(switchBoard(boardConfig(available.find(x=>x.key===k))))feedback.textContent=''
    }));
    const title=node('input');title.value=c.title;title.maxLength=22;title.oninput=()=>{c.title=title.value;renderPreview()};field('工作台名称',title);
    if(b.formula==='custom'){
      const custom=node('details','','fields');custom.open=true;
      custom.append(node('summary','自定义字段名称'));
      for(const i of [0,1,4,5]){
        const label=node('label',flexible.fields[i]),input=node('input');input.maxLength=8;input.value=b.fields[i];input.required=true;
        input.oninput=()=>{b.fields[i]=input.value.trim()||flexible.fields[i];renderPreview()};
        label.append(input);custom.append(label)
      }
      panel.append(custom)
    }
    const colors=node('div','','swatches');
    schemes.forEach(([name,hex],i)=>{
      const x=control('',()=>{c.theme=i;for(const el of colors.children)el.setAttribute('aria-pressed',el===x);renderPreview()});
      x.title=name;x.setAttribute('aria-label',name);x.setAttribute('aria-pressed',i===c.theme);x.style.setProperty('--swatch',hex);colors.append(x)
    });
    panel.append(node('b','主题色'),colors,node('b','展示模块'));
    const features=node('div','','features');
    for(const [key,title] of Object.entries(modules)){
      const l=node('label'),v=node('input');v.type='checkbox';v.checked=c[key];v.onchange=()=>{c[key]=v.checked;renderPreview()};l.append(v,title);features.append(l)
    }
    panel.append(features);
    if(['shop','ads'].includes(b.formula)){
      const v=node('input');v.type='number';v.min=0;v.max=b.formula==='shop'?100:999;v.step='0.1';v.value=c.limit;v.required=true;
      v.oninput=()=>{if(v.validity.valid)c.limit=Number(v.value);renderPreview()};
      field(b.formula==='shop'?'退款率高于（%）':'ROAS 低于（倍）',v)
    }
    const extra=node('textarea');extra.maxLength=72;extra.value=c.extra;extra.placeholder='如加一个按月复盘页。请勿填写敏感资料。';extra.oninput=()=>{c.extra=extra.value;renderPreview()};field('补充要求 · 仅加入生成指令',extra)
  }
  function renderPreview(){
    const subset=rows.filter(r=>(!filter||r[3]===filter)&&r.join(' ').toLowerCase().includes(term.trim().toLowerCase()));
    preview.replaceChildren(dashboard(c,subset,false,editRow));prompt.textContent=directive(c);
    tip.hidden=true;
    const invalid=panel.querySelector('input:invalid')||new Set(c.b.fields).size!==6;
    const url=boardURL(c);
    const label=invalid?'请检查重复列名、空字段或阈值':url.length>2048?'指令较长，若被截断请复制全文':'在桌面端预填，确认后发送';
    const note=node('small',label);
    actions.replaceChildren(note);
    if(!invalid)actions.append(generateLink(c));
    status.textContent=rule(c)+' 仅试填，关闭后清除。';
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
    tools.scrollIntoView({block:'nearest'})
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
  fold.append(node('summary','检查将带入 WorkBuddy 的生成指令'),prompt);
  const note=node('small','仅预填配置和补充要求，试填记录不会发送。当前为模拟预览，关闭后清除数据。');
  const copy=node('button','复制想法到补充要求','plain');
  copy.onclick=()=>{
    if(!question.value.trim()){question.focus();return}
    const extra=panel.querySelector('textarea');
    if(question.value.length>extra.maxLength){
      feedback.textContent='请将想法精简到 '+extra.maxLength+' 字内再带入，或在客户端补充。';return
    }
    extra.value=question.value;extra.oninput();settingsFold.open=true;extra.focus();
    feedback.textContent='补充要求会传给客户端，请检查有无敏感内容。'
  };
  const settingsFold=node('details','','settingsFold');
  settingsFold.open=!matchMedia('(max-width:850px)').matches;
  settingsFold.append(node('summary','模板、字段与样式'),panel);
  left.append(node('b','描述你的想法'),question,optimize,feedback,copy,settingsFold);
  right.append(actions,tip,note,fold,tools,form,preview,status);
  split.append(left,right);wrap.replaceChildren(split);settings();toolbar();renderPreview();
  setHash(initial||seed?c.b.key:'builder');box.showModal();box.scrollTop=0
}
$('make').onclick=()=>openStudio();
$('ideaForm').onsubmit=e=>{e.preventDefault();openStudio(null,$('idea').value.trim())};
