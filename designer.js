// Offline nearest-example matching. The corpus is public and never learns from user input.
const intents={
  progress:'研发版本迭代需求延期任务卡住上线排期里程碑交付|项目分工谁负责多少工时哪个环节堵住了|产品发版开发测试上线验收进度',
  shop:'网店最近退货太多商品退款率直播间卖货|淘宝天猫店铺销量净成交支付金额订单退款|哪款衣服退得多电商渠道退单',
  daily:'每天的安排日历时间管理个人待办清单|今天先做什么安排一天的时间计划用时|每天琐事按重要性排序复盘耗时',
  cash:'每个月花了多少钱进账支出记账家庭开支|工作室财务收支流水报销对账发票|钱花在哪些地方每月收了多少结余',
  deal:'管销售线索客户跟进报价商机转化|销售今天联系谁潜在客户拿下几个单子|业务员谈单客户回访签单成交率',
  stock:'货架不够卖需要进多少货采购备货|各仓库盘点库存补货缺口在途商品|门店哪些货快卖完了还剩几件缺货',
  content:'自媒体短视频小红书选题脚本剪辑审核内容排期|公众号图文视频发布播放量互动率|哪些稿子没发创作日历播放点赞',
  service:'维修返修售后工单投诉超时进度|客服请求还有几单没有处理维修等配件|服务响应时限处理客户故障报修',
  jobs:'找工作简历投递求职面试回访岗位招聘|投了几家公司还没回复面试轮次拿到offer|应聘进度二面复试求职准备',
  due:'合同回款应收账期尾款逾期催款|还有哪些客户没付钱未结清欠款催收|项目尾款谁还欠我多少钱应收款',
  ads:'广告投放计划投入产出比ROAS投流预算|花了多少广告费渠道归因成交额推广效果|营销投放渠道回报率转化千川',
  learn:'培训机构各班课时消课教学进度|学生上了几节课还要补课课程结课|老师每个班剩多少课时排课'
};
function grams(text){
  const bag=new Set(),s=text.toLowerCase().replace(/[^a-z0-9一-龥]/g,'');
  for(const n of [2,3])for(let i=0;i+n<=s.length;i++)bag.add(s.slice(i,i+n));
  return bag
}
const examples=Object.entries(intents).flatMap(([id,lines])=>lines.split('|').map(line=>({id,bag:grams(line)})));
function nearestIdea(text){
  const query=grams(text);
  const scores=examples.map(({id,bag})=>{
    let hits=0;
    for(const g of query)if(bag.has(g))hits+=g.length===3?1.5:1;
    return {id,hits,score:hits/Math.sqrt((query.size||1)*bag.size)}
  }).sort((a,b)=>b.score-a.score);
  const top=scores[0],other=scores.find(v=>v.id!==top.id);
  return top.hits>=2&&top.score>=0.09&&top.score>other.score*1.1?top.id:null
}
// A concrete business metric must outrank an unrelated scene proposed by a small model.
function sceneHits(text){
  const signals=[
    ['shop',/退款率|退款额|退货率|净成交/],['ads',/ROAS|广告费|广告投放|归因成交/i],
    ['due',/回款|应收|欠款|尾款/],['stock',/补货|目标库存|库存缺口|盘点|在途数量/],
    ['jobs',/投简历|求职|面试轮次|面试进度/],['learn',/课时|消课/],
    ['cash',/收支|净流入|记账/],['service',/售后工单|工单超时|维修工单/],
    ['content',/选题|互动率|播放量/],['progress',/里程碑|项目工时|阻塞项/],
    ['deal',/商机|结案成交率|跟进金额/],['daily',/个人日程|每日待办|时间管理/]
  ];
  return signals.filter(([,re])=>re.test(text)).map(([id])=>id)
}
function clearScene(text){
  const hits=sceneHits(text);
  return hits.length===1?hits[0]:null
}
function localSuggestion(text,current){
  const metric=clearScene(text),id=metric||nearestIdea(text);
  const changing=/换成|改为|切换到|重新做|我想做|给我做|做个|改做/.test(text);
  const edit=/换色|导航|风格|紧凑|优先|放前面|隐藏|去掉|关闭|阈值|改成|调成|再加/.test(text);
  let result=matchIdea(text,current.b,current);
  const inferred=boardList.find(b=>b.formula===id);
  if(inferred&&(metric||!result.matched||current.b.formula==='custom'||changing)){
    const base=current.b.key===inferred.key?current:boardConfig(inferred);
    result=matchIdea(text,inferred,base,inferred)
  }else if(current.b.formula!=='custom'&&edit&&!changing&&!inferred){
    result=matchIdea(text,current.b,current,current.b)
  }
  return result.c
}
const modelFields={
  scene:['keep',...Object.keys(intents),'custom'],look:['keep','apple','pixel','bento','classic','paper','night'],
  color:['keep','蓝','橙','青','绿','紫','金'],nav:['keep','side','top','none'],size:['keep','tight','normal','roomy'],
  first:['keep','graphs','alerts','kanban','ledger']
};
const modelSpec={type:'object',additionalProperties:false,properties:{
  ...Object.fromEntries(Object.entries(modelFields).map(([key,values])=>[key,{type:'string',enum:values}])),
  limit:{type:'number'},suggestion:{type:'string'}
},required:[...Object.keys(modelFields),'limit','suggestion']};
function modelMessages(c,text,turns){
  const context=turns.slice(-3).map(t=>t.text).join('；');
  return [{role:'system',content:'你是中文工作台搭建师。基于当前配置回应最后一句。只返回JSON。仅修改用户要求的项，未指定填keep，未指定阈值填-1。scene:progress项目 shop电商 daily日程 cash财务 deal销售 stock库存 content内容 service售后 jobs求职 due回款 ads广告 learn教学 custom通用。look:apple轻透 pixel像素 bento拼贴 night深色 paper纸感 classic商务。color:蓝橙青绿紫金。nav:side侧栏 top顶栏 none无。size:tight紧凑 normal标准 roomy舒展。first:graphs图表 alerts异常 kanban看板 ledger明细。limit:退款百分数或ROAS倍数。suggestion:中文给出具体的一条设计建议或追问，最多45字，不能声称已操作。'},
    {role:'user',content:'当前配置（场景/风格/颜色0蓝1橙2青3绿4紫5金/导航/密度/首区/模块/阈值） '+designCode(c)+'。前几轮需求：'+context+'。最新要求：'+text}]
}
function applyModel(c,text,out){
  if(!out||typeof out!=='object'||Array.isArray(out))throw Error('模型返回的格式不正确');
  for(const [key,values] of Object.entries(modelFields))if(!values.includes(out[key]))throw Error('模型返回了不支持的设计选项');
  if(typeof out.suggestion!=='string'||typeof out.limit!=='number'||!Number.isFinite(out.limit))throw Error('缺少有效建议');
  const editing=c.b.formula!=='custom'&&/保留|只改|不变|别动|不要改|换成|换个|换为|换像素|放前面|优先|置顶|去掉|隐藏|更换/.test(text);
  const metric=clearScene(text),matched=matchIdea(text,c.b,c);
  const inferred=metric||(matched.matched?matched.c.b.formula:nearestIdea(text));
  const id=inferred||((out.scene==='keep'||editing||c.b.formula!=='custom')?c.b.formula:out.scene);
  const board=[...boardList,flexible].find(b=>b.formula===id);
  const next=board.key===c.b.key?{...c,b:{...c.b,fields:[...c.b.fields]}}:boardConfig(board);
  const narrow=c.b.key===board.key&&(editing||c.b.formula!=='custom');
  if(out.scene!=='keep'&&id!==out.scene){
    return matchIdea(text,next.b,next,next.b).c
  }
  if(out.look!=='keep'&&out.look!==next.look&&(!narrow||/风|样式|像素|苹果|暗色|深色|apple|bento|拼贴|纸感/i.test(text)))next.look=out.look;
  if(out.color!=='keep'&&(!narrow||/配色|蓝|橙|青|绿|紫|金|红|主色/.test(text)))next.theme=modelFields.color.indexOf(out.color)-1;
  if(out.nav!=='keep'&&(!narrow||/导航|栏|菜单/.test(text)))next.nav=out.nav;
  if(out.size!=='keep'&&(!narrow||/密度|紧凑|宽松|舒展|间距|留白/.test(text)))next.size=out.size;
  if(out.first!=='keep'&&(!narrow||/先看|前面|优先|置顶|首屏|放在/.test(text)))focusPanel(next,out.first);
  if(/\d/.test(text)&&!/(?:保留|不改|保持)(?:原来)?(?:的)?阈值/.test(text)&&['shop','ads'].includes(id)&&out.limit>=0&&out.limit<=(id==='shop'?100:999))next.limit=Math.round(out.limit*10)/10;
  // Explicit settings override inference. Never insert model prose into executable links.
  return matchIdea(text,next.b,next,next.b).c
}
function proposalNotes(c){
  const enabled=Object.keys(modules).filter(k=>c[k]).map(k=>modules[k]);
  return c.b.name+' · '+looks[c.look][0]+' · '+schemes[c.theme][0]+' · '+navTypes[c.nav]+' · '+sizes[c.size]+' · '+priorities[activeFirst(c)]+'优先。'+(enabled.join('、')||'只显示指标与明细')+'。'+rule(c)
}
function ollamaPayload(model,messages){
  return {model,messages,format:modelSpec,think:false,stream:false,options:{temperature:0,num_predict:220}}
}
async function askLocal(model,messages,signal){
  const response=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(ollamaPayload(model,messages)),signal,credentials:'omit',redirect:'error'});
  if(!response.ok)throw Error('无法使用该模型，请在本机确认已安装 '+model);
  return JSON.parse((await response.json()).message.content)
}
// WebGPU runs on demand in a dedicated worker. Closing the studio releases the engine.
async function webInference(){
  let engine;
  const load=self.fetch.bind(self);
  self.fetch=async(input,init)=>{
    const url=new URL(input.url||input);
    const file=url.pathname.split('/').pop();
    self.postMessage({progress:'读取模型文件 · '+file});
    try{
      const response=await load(input,init);
      if(!response.ok)throw Error(String(response.status));
      return response
    }catch{
      if(url.hostname==='raw.githubusercontent.com'&&url.pathname.startsWith('/mlc-ai/binary-mlc-llm-libs/main/')){
        const backup='https://cdn.jsdelivr.net/gh/mlc-ai/binary-mlc-llm-libs@main/'+url.pathname.split('/main/')[1];
        try{const js=await load(backup,init);if(js.ok)return js}catch{}
      }
      throw Error('无法下载 '+url.hostname+' 的 '+file)
    }
  };
  self.onmessage=async({data:{messages,schema}})=>{
    try{
      if(!engine){
        self.postMessage({progress:'加载 WebLLM 运行库…'});
        const {CreateMLCEngine,prebuiltAppConfig}=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm');
        engine=await CreateMLCEngine('Qwen2.5-0.5B-Instruct-q4f32_1-MLC',{
          appConfig:{...prebuiltAppConfig,cacheBackend:'indexeddb'},
          initProgressCallback:r=>{
            const percent=r.text.match(/(\d+)% completed/);
            self.postMessage({progress:percent?'模型下载 '+percent[1]+'%':r.text==='Start to fetch params'?'正在下载模型权重…':r.text})
          }
        })
      }
      self.postMessage({progress:'Qwen 正在推理…'});
      const r=await engine.chat.completions.create({messages,temperature:0,max_tokens:230,response_format:{type:'json_object',schema:JSON.stringify(schema)}});
      self.postMessage({result:JSON.parse(r.choices[0].message.content)})
    }catch(e){self.postMessage({error:true,reason:String(e?.message||'').slice(0,100)})}
  }
}
function webClient(){
  let worker;
  function close(){worker?.terminate();worker=null}
  function ask(messages,signal,show){
    if(!navigator.gpu)throw Error('浏览器没有可用的 WebGPU，请改用内置推荐。');
    if(!worker){
      const url=URL.createObjectURL(new Blob(['('+webInference.toString()+')()'],{type:'text/javascript'}));
      try{worker=new Worker(url,{type:'module'})}finally{URL.revokeObjectURL(url)}
    }
    return new Promise((resolve,reject)=>{
      const fail=()=>{close();reject(Error('模型加载或推理失败，请检查网络和 WebGPU，或换用内置推荐。'))};
      worker.onerror=fail;
      worker.onmessage=({data})=>{
        if(data.progress!==undefined)show(String(data.progress).slice(0,160));
        else if(data.error){close();reject(Error('浏览器模型未能运行，请换用内置推荐。'+data.reason))}else resolve(data.result)
      };
      signal.addEventListener('abort',fail,{once:true});
      worker.postMessage({messages,schema:modelSpec})
    })
  }
  return {close,ask}
}
function createAssistant({box,read,apply,question,feedback,go,rememberIdea}){
  const head=node('div','','aiHead'),history=node('div','','turns'),hint=node('small','','engineHint'),proposal=node('div','','proposal');
  const engines=[['quick','内置推荐'],['browser','浏览器 Qwen']];
  if(['localhost','127.0.0.1'].includes(location.hostname)){
    engines.push(['qwen3:4b','Ollama · Qwen 4B'],['qwen3:8b','Ollama · Qwen 8B'],['qwen3.5:9b','Ollama · Qwen 9B'])
  }
  const web=webClient(),turns=[],title=node('b','AI 搭建师');title.prepend(icon('spark'));
  let current=null;
  const consent=node('label','','modelConsent'),allow=node('input');
  allow.type='checkbox';consent.append(allow,'同意加载外部模型文件并在浏览器缓存');
  allow.onchange=()=>{run.disabled=!allow.checked};
  const engine=selectOf('设计引擎',engines,'quick',resetEngine);
  head.append(title,engine);
  const run=control('生成设计建议',send,'primary askModel');
  const stop=control('停止',()=>{current?.abort();feedback.textContent='已停止，可修改需求后重试。'},'plain');
  const sendLine=node('div','','sendLine');sendLine.append(run,stop);
  function resetEngine(){
    web.close();consent.hidden=engine.value!=='browser';allow.checked=false;run.disabled=!consent.hidden;proposal.replaceChildren();feedback.textContent='';history.replaceChildren();turns.length=0;
    hint.textContent=engine.value==='quick'?'本地匹配相似需求，可连续调整。选择 Qwen 可使用大模型。':engine.value==='browser'?'首次从 jsDelivr、GitHub 和 Hugging Face 下载约 278 MB 权重和运行文件。需 WebGPU，推理在本机完成。':'仅向本机 Ollama 发送当前方案码和最近 3 轮需求及本轮输入。';
    run.textContent=engine.value==='quick'?'生成设计建议':engine.value==='browser'?'加载 Qwen 并设计':'请本机 Qwen 设计';
    stop.hidden=true
  }
  function snapshot(c){return JSON.stringify([designCode(c),c.b.fields,c.title,c.extra,c.piece])}
  function remember(text,c){
    turns.push({text,reply:c.b.name+' · '+looks[c.look][0]+' · '+priorities[activeFirst(c)]+'优先'});
    if(turns.length>3)turns.shift();
    history.replaceChildren();
    for(const t of turns)history.append(node('p',t.text),node('small',t.reply));
    history.scrollTop=history.scrollHeight
  }
  async function send(){
    const text=question.value.trim();
    if(!text){feedback.textContent='请描述你要解决的问题，比如「客户尾款到期了还没付」。';question.focus();return}
    if(current)return;
    const c=read(),stamp=snapshot(c),mode=engine.value;
    if(mode==='browser'){
      if(!navigator.gpu){feedback.textContent='当前浏览器未启用 WebGPU，请选择内置推荐。';return}
      if(!allow.checked)return
    }
    proposal.replaceChildren();feedback.textContent=mode==='quick'?'正在匹配…':'正在准备模型…';
    const ctrl=new AbortController();current=ctrl;
    run.disabled=engine.disabled=question.disabled=allow.disabled=true;stop.hidden=false;
    const timer=setTimeout(()=>{ctrl.abort();feedback.textContent='等待超时，请重试或选择内置推荐。'},mode==='browser'?420000:240000);
    try{
      let next,note;
      if(mode==='quick'){
        next=localSuggestion(text,c);
        note=next.b.formula==='custom'?'你要跟踪什么、按什么分组？试试「跟踪报名，按社区分组」。':'下一步建议'+next.b.action+'。'
      }else{
        const messages=modelMessages(c,text,turns);
        const out=mode==='browser'?await web.ask(messages,ctrl.signal,v=>feedback.textContent=v):await askLocal(mode,messages,ctrl.signal);
        if(ctrl.signal.aborted)return;
        next=applyModel(c,text,out);
        note=out.scene!=='keep'&&out.scene!==next.b.formula?'模型判断与需求冲突，已按业务条件匹配。建议'+next.b.action+'。':out.suggestion.slice(0,120)
      }
      if(stamp!==snapshot(read())||question.value.trim()!==text){feedback.textContent='配置或需求已变化，请重新生成建议。';return}
      feedback.textContent='';
      const preview=node('div','','shot');preview.setAttribute('aria-hidden','true');
      preview.append(dashboard(next,sampleRows(next.b),true));
      const use=control('应用到工作台',()=>{
        if(stamp!==snapshot(read())||question.value.trim()!==text){
          proposal.replaceChildren();feedback.textContent='配置或需求已变化，请重新生成建议。';return
        }
        if(!apply(next))return;
        remember(text,next);rememberIdea(text);question.value='';question.placeholder='继续调整，例如换成像素风，先看异常';
        proposal.replaceChildren();feedback.textContent='已更新预览。可以继续提要求，或选择风格与模块。';go()
      },'primary');
      const cancel=control('忽略',()=>proposal.replaceChildren(),'plain');
      const buttons=node('div','','actions');buttons.append(use,cancel);
      proposal.replaceChildren(node('b',mode==='quick'?'推荐配置 · 示例预览':'Qwen 建议 · 示例预览'),preview,node('p',proposalNotes(next)),node('small',note),buttons);
      proposal.scrollIntoView({block:'nearest'})
    }catch(e){
      if(!ctrl.signal.aborted){
        feedback.textContent=e instanceof TypeError?'连接失败，请检查本机 Ollama 是否运行，或改用内置推荐。':'未更改设计。'+e.message.slice(0,140);
        const fallback=control('改用内置推荐',()=>{engine.value='quick';resetEngine();send()},'primary');
        if(mode!=='quick')proposal.replaceChildren(fallback)
      }
    }finally{
      clearTimeout(timer);run.disabled=question.disabled=engine.disabled=allow.disabled=false;stop.hidden=true;current=null
    }
  }
  question.addEventListener('input',()=>{proposal.replaceChildren();feedback.textContent=''});
  question.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();send()}});
  box.addEventListener('close',()=>{current?.abort();web.close()},{once:true});
  resetEngine();
  const help=node('a','用本机 Ollama 搭建 ↗','localHelp');
  help.href='https://github.com/isbenny/awesome-workbuddy/blob/main/STUDIO.md#ollama';help.target='_blank';help.rel='noopener noreferrer';
  help.hidden=engines.length>2;
  return [head,hint,consent,history,question,sendLine,feedback,proposal,help]
}
