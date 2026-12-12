const galleryStars=new Set();
try{for(const id of JSON.parse(localStorage.getItem('wb-gallery')||'[]'))galleryStars.add(id)}catch{}
function pieceConfig(piece){
  const c=fromCode(piece.code);
  c.title=piece.name;c.b.rows=piece.rows;c.piece=piece.id;
  return c
}
function remixConfig(piece,code){
  const c=fromCode(code);
  if(!piece||!c||c.b.key!==pieceConfig(piece).b.key)return null;
  c.piece=piece.id;c.b.rows=piece.rows;c.title=piece.name;return c
}
function openPiece(piece,code){
  const c=code?remixConfig(piece,code):pieceConfig(piece);
  if(!c){notify('改编链接无效，请从原作重新搭建。');return}
  openStudio(null,'',c);
  setHash(code?'remix/'+piece.id+'/'+designCode(c):'piece/'+piece.id)
}
function setGallery(on){
  $('gallery').hidden=!on;
  for(const e of document.querySelectorAll('main>.hero,main>.heading,main>#grid,main>#empty,main>#more,main>#refine'))e.classList.toggle('offstage',on);
  if(on)paintGallery()
}
function paintGallery(){
  const q=$('findPiece').value.trim().toLowerCase().split(/\s+/),style=$('pieceStyle').value;
  const only=$('pieceStars').getAttribute('aria-pressed')==='true';
  const group=$('pieceGroups').querySelector('[aria-pressed=true]').dataset.group;
  const list=pieces.filter(p=>{
    const c=pieceConfig(p);
    return (!only||galleryStars.has(p.id))&&(!group||group===p.group)&&(!style||style===c.look)&&
      q.every(t=>[p.name,p.group,p.desc,p.author,looks[c.look][0],c.b.name,...c.b.keywords,...c.b.fields].join(' ').toLowerCase().includes(t))
  });
  $('pieceCount').textContent=list.length+' 件作品';
  $('works').replaceChildren(...list.map(p=>{
    const c=pieceConfig(p),card=node('article','','work'),preview=control('',()=>openPiece(p),'workCover'),shot=node('div','','shot');
    shot.setAttribute('aria-hidden','true');preview.setAttribute('aria-label','预览'+p.name);
    shot.append(dashboard(c,sampleRows(c.b),true));preview.append(shot);
    const mark=control('',()=>{
      if(galleryStars.has(p.id))galleryStars.delete(p.id);else galleryStars.add(p.id);
      try{localStorage.setItem('wb-gallery',JSON.stringify([...galleryStars]))}catch{notify('收藏暂时只在此页面保留')}
      if(only)paintGallery();else paintStar()
    },'plain');
    function paintStar(){
      mark.setAttribute('aria-pressed',galleryStars.has(p.id));
      mark.setAttribute('aria-label',(galleryStars.has(p.id)?'取消收藏':'收藏')+p.name)
    }
    mark.append(icon('bookmark'));paintStar();
    const head=node('div','','spread'),foot=node('div','','spread'),label=node('small',p.group+'  /  '+looks[c.look][0]);
    const link=copyControl('分享','https://isbenny.github.io/awesome-workbuddy/#piece/'+p.id);
    const remix=control('用这套改',()=>openPiece(p),'primary');remix.append(icon('right'));
    const title=control(p.name,()=>openPiece(p),'plain');
    const h=node('h3');h.append(title);
    head.append(label,mark);
    const study=node('a','实操案例');
    study.href='https://isbenny.github.io/awesome-workbuddy/cases/'+p.id+'/';
    study.setAttribute('aria-label',p.name+'实操案例');
    foot.append(node('small',(p.author==='isbenny'?'原创':'社区')+' · @'+p.author),study,link,remix);
    card.append(preview,head,h,node('p',p.desc),foot);return card
  }));
  $('noPieces').hidden=!!list.length
}
function setupGallery(){
  const filters=$('pieceGroups'),star=$('pieceStars');
  for(const group of ['',...new Set(pieces.map(p=>p.group))]){
    const pick=control(group||'全部作品',()=>{
      for(const item of filters.children)item.setAttribute('aria-pressed',item===pick);
      paintGallery()
    });
    pick.dataset.group=group;pick.setAttribute('aria-pressed',!group);filters.append(pick)
  }
  for(const [k,[name]] of Object.entries(looks))$('pieceStyle').add(new Option(name,k));
  $('findPiece').oninput=paintGallery;$('pieceStyle').onchange=paintGallery;
  star.onclick=()=>{star.setAttribute('aria-pressed',star.getAttribute('aria-pressed')!=='true');paintGallery()};
  $('resetPieces').onclick=()=>{$('pieceStyle').value=$('findPiece').value='';star.setAttribute('aria-pressed','false');filters.firstChild.click()};
  $('fromZero').onclick=()=>openStudio();
  $('submitPiece').onclick=()=>{$('pitch').hidden=!$('pitch').hidden;$('submitPiece').setAttribute('aria-expanded',!$('pitch').hidden)}
}
setupGallery();
