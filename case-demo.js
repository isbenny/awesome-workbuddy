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
