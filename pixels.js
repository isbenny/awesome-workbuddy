// Twelve-column sprites, one hexadecimal mask per scanline.
const sprites={
 window:'000 007 0f7 7f7 7f7 000 7f7 7f7 0f7 007 000 000',
 orchard:'018 030 000 39c 7fe 7fc 7f8 7fc 7fe 3fc 39c 000',
 penguin:'0f0 1f8 198 1f8 30c 606 606 e07 e07 606 7fe 39c',
 shield:'7fe 7fe 606 606 626 676 7e6 3cc 318 198 0f0 060',

 play:'000 200 300 380 3e0 3f8 3f8 3e0 380 300 200 000',
 search:'1e0 3f0 738 618 618 738 3fc 1fe 007 003 001 000',
 github:'000 402 7fe 7fe fff fff 7fe 3fc 198 3d8 0f0 090',
 bookmark:'3fc 7fe 606 606 606 606 606 666 6f6 79e 70e 402',
 download:'000 060 060 060 666 3fc 1f8 0f0 060 606 7fe 7fe',
 grid:'000 7de 7de 7de 7de 000 000 7de 7de 7de 7de 000',
 bot:'060 060 3fc 7fe 402 dbb dbb c03 492 4f2 7fe 3fc',
 desk:'000 7fe fff c03 c03 c03 c03 fff 7fe 060 1f8 000',
 spark:'100 108 11c 388 7c0 ffe 7c0 388 11c 13e 01c 008',
 layers:'060 1f8 7fe 3fc 8f1 c63 70e 9f9 c63 70e 1f8 060',
 plug:'000 198 198 198 7fe 7fe 606 306 3fc 1f8 060 060',
 app:'000 3c4 3ce 3df 3ce 004 000 3de 3de 3de 3de 000',
 book:'000 71e fff 861 a75 b6d 861 b6d 861 fff 71e 060',
 right:'000 180 0c0 060 030 018 018 030 060 0c0 180 000',
 arrow:'000 1fe 1fe 00e 01e 036 066 0c6 180 300 600 000',
 close:'000 606 70e 39c 1f8 0f0 0f0 1f8 39c 70e 606 000',
 filter:'000 180 180 fff 180 180 018 018 fff 018 018 000',
 time:'060 1f8 30c 666 c63 c63 c73 c3b 606 30c 1f8 000',
 pen:'006 00f 01f 03e 06c 0d8 1b0 360 6c0 780 700 000',
 video:'000 000 7e0 ff3 c37 c3f c3f c37 ff3 7e0 000 000',
 mountain:'000 000 100 380 7c4 7ce 6ef e7f fbf fff 000 000',
 case:'000 1f8 108 7fe fff 843 fff 0f0 f6f fff 7fe 000',
 chart:'000 000 00e 00e 0ee 0ee eee eee eee eee 000 fff',
 code:'000 010 118 318 612 c36 c36 486 18c 188 080 000',
 text:'7e0 7f0 638 61c 61c 7fc 604 7e4 604 7e4 604 7fc',
 plane:'000 003 00f 03f 0fe 3ee fdc 398 198 0b0 0e0 040',
 build:'000 3c0 7e0 7fc 3fc 1b0 318 630 060 030 018 00c',
 folder:'000 780 fc0 ffe 802 bff fff ffe ffe 7fc 000 000',
 calendar:'000 198 7fe 7fe 402 7fe 402 5b2 402 5b2 402 7fe',
 bag:'000 0f0 198 198 7fe 7fe 666 606 606 606 7fe 000',
 gear:'060 366 7fe 3fc 79e f0f f0f 79e 3fc 7fe 366 060',
 medal:'000 3fc 7fe 666 606 666 7fe 3fc 198 198 33c 000',
 wallet:'000 3f8 7f0 c00 ffe c02 c3f c33 c3f c02 ffe 000',
 target:'0f0 3fc 70e 6f6 d9b dbb dbb d9b 6f6 70e 3fc 0f0',
 box:'060 1f8 7fe c63 f3f c63 c63 c63 e67 7fe 1f8 060',
 plus:'000 060 060 060 060 7fe 7fe 060 060 060 060 000',
 heart:'000 39c 7fe fff fff 7fe 3fc 1f8 0f0 060 000 000',
 cloud:'000 0e0 1f0 3f8 7fc ffe fff fff 7fe 000 000 000',
 info:'060 1f8 30c 666 c03 ce3 c63 c63 6f6 30c 1f8 060',
 flag:'000 7ce 7fe 7fe 7fe 7fe 73e 600 600 600 600 000'
};
function icon(key){
 const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
 s.setAttribute('viewBox','0 0 12 12');s.setAttribute('shape-rendering','crispEdges');s.setAttribute('aria-hidden','true');
 p.setAttribute('fill','currentColor');
 let d='';
 (sprites[key]||sprites.spark).split(' ').forEach((r,y)=>{
   for(let x=0;x<12;x++)if(parseInt(r,16)&(2048>>x))d+='M'+x+' '+y+'h1v1h-1z'
 });
 p.setAttribute('d',d);s.append(p);return s
}
function cardIcon(a){
 const rules=[[/Windows/,'window'],[/macOS/,'orchard'],[/统信/,'shield'],[/麒麟/,'penguin'],[/安装|macOS|操作系统|Windows|桌面端/,'desk'],[/浏览器|配置|开发|权限|设置|接入/,'gear'],[/云端|云电脑|云存储/,'cloud'],[/资料|文件|归档|文档/,'folder'],[/日程|定时|日历|排期|计划/,'calendar'],[/新手|第一条|入门|教程/,'flag'],[/视频|剪辑|字幕|拍摄|抖音/,'video'],[/库存|物流|出库|收货|仓储/,'box'],[/电商|店铺|商品/,'bag'],[/账|财务|应收|预算|金额|成本/,'wallet'],[/求职|简历|面试/,'case'],[/目标|跟进|线索/,'target'],[/提问|常见问题|反馈/,'info']];
 return rules.find(([pattern])=>pattern.test(a.name))?.[1]||choices[a.sector]||tabs[a.kind][1]
}
