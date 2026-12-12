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
function proofControls(c){
  const proof=buildProof(c),box=node('div','','proofBox');
  box.append(node('b','用虚构数据验收'),node('p','先在 WorkBuddy 生成工作台，再用空白副本核对以下结果。'),
    node('p','1. 用样表替换演示数据，预期'+proof.before+'。'),
    node('p','2. '+proof.change+'，预期'+proof.after+'。'));
  const data=[c.b.fields,...proof.rows].map(r=>r.join('\t')).join('\n');
  const full=acceptanceText(c,proof);
  const group=node('div','','actions');
  group.append(copyControl('复制样表',data),copyControl('复制验收指令',full));
  const file=control('下载搭建说明',()=>{
    const blob=new Blob(['# WorkBuddy 工作台搭建说明\n\n## 生成指令\n\n',directive(c),'\n\n## 验收指令\n\n',full,'\n'],{type:'text/markdown;charset=utf-8'});
    const link=node('a');link.href=URL.createObjectURL(blob);link.download=c.b.key+'-workbuddy.md';
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
  });
  group.append(file);box.append(group,node('small','说明包含当前名称、配置、补充要求和虚构样表，不含试填记录。'));
  return box
}
