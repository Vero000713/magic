const items=[{"name":"朱砂露","g":0,"i":0,"x":140,"y":158,"w":81,"h":102,"asset":"./assets/shop/0-0.webp"},{"name":"青玉露","g":0,"i":1,"x":235,"y":148,"w":83,"h":107,"asset":"./assets/shop/0-1.webp"},{"name":"琥珀酒","g":0,"i":2,"x":322,"y":146,"w":84,"h":110,"asset":"./assets/shop/0-2.webp"},{"name":"紫晶","g":1,"i":0,"x":507,"y":154,"w":39,"h":99,"asset":"./assets/shop/1-0.webp"},{"name":"湖蓝","g":1,"i":1,"x":557,"y":151,"w":36,"h":102,"asset":"./assets/shop/1-1.webp"},{"name":"松绿","g":1,"i":2,"x":603,"y":144,"w":40,"h":110,"asset":"./assets/shop/1-2.webp"},{"name":"暖金","g":1,"i":3,"x":653,"y":146,"w":40,"h":108,"asset":"./assets/shop/1-3.webp"},{"name":"杏仁膏","g":2,"i":0,"x":102,"y":326,"w":104,"h":71,"asset":"./assets/shop/2-0.webp"},{"name":"桃脂","g":2,"i":1,"x":204,"y":304,"w":96,"h":94,"asset":"./assets/shop/2-1.webp"},{"name":"紫苏膏","g":2,"i":2,"x":313,"y":299,"w":94,"h":101,"asset":"./assets/shop/2-2.webp"},{"name":"细颈瓶","g":3,"i":0,"x":503,"y":292,"w":65,"h":107,"asset":"./assets/shop/3-0.webp"},{"name":"葫芦瓶","g":3,"i":1,"x":589,"y":290,"w":80,"h":111,"asset":"./assets/shop/3-1.webp"},{"name":"方瓷瓶","g":3,"i":2,"x":665,"y":294,"w":85,"h":108,"asset":"./assets/shop/3-2.webp"},{"name":"寿桃","g":4,"i":0,"x":89,"y":459,"w":91,"h":70,"asset":"./assets/shop/4-0.webp"},{"name":"层糕","g":4,"i":1,"x":202,"y":464,"w":84,"h":67,"asset":"./assets/shop/4-1.webp"},{"name":"芝麻饼","g":4,"i":2,"x":303,"y":474,"w":83,"h":55,"asset":"./assets/shop/4-2.webp"},{"name":"蓝纹袋","g":5,"i":0,"x":438,"y":455,"w":110,"h":79,"asset":"./assets/shop/5-0.webp"},{"name":"粉纹袋","g":5,"i":1,"x":547,"y":455,"w":114,"h":79,"asset":"./assets/shop/5-1.webp"},{"name":"薰衣草","g":6,"i":0,"x":154,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-0.webp"},{"name":"玫瑰","g":6,"i":1,"x":282,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-1.webp"},{"name":"桂花","g":6,"i":2,"x":414,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-2.webp"},{"name":"茉莉","g":6,"i":3,"x":547,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-3.webp"},{"name":"薄荷","g":7,"i":0,"x":732,"y":595,"w":120,"h":95,"asset":"./assets/shop/7-0.webp"},{"name":"甘草片","g":7,"i":1,"x":873,"y":598,"w":118,"h":94,"asset":"./assets/shop/7-1.webp"},{"name":"枸杞","g":7,"i":2,"x":1008,"y":602,"w":117,"h":90,"asset":"./assets/shop/7-2.webp"},{"name":"菊花","g":7,"i":3,"x":1149,"y":599,"w":120,"h":94,"asset":"./assets/shop/7-3.webp"},{"name":"黄芪片","g":7,"i":4,"x":1285,"y":602,"w":115,"h":90,"asset":"./assets/shop/7-4.webp"}];
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
if(!ctx){document.getElementById('bootStatus').textContent='当前设备无法开启作坊，请升级 App 后重试';throw new Error('Canvas 2D unavailable');}
const help = document.getElementById('help');
const notice = document.getElementById('notice');
help.textContent='拖到药缸松手，或点材料再点药缸。点底栏查看材料。寿桃主年长，层糕主成年，芝麻饼主童年。';
const W = 1670, H = 941;
const labels = ['面色','瞳色','脸型','身形','年龄','性别','衣装','气质'];
const recipe = Array(labels.length).fill(null);
const palette = ['#ff566c','#55d4e8','#e8ab46','#aa86ee','#8cce85'];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const duration = reducedMotion ? 240 : 1050;
let selected = null, dragged = null, animation = null, afterglow = null, frame = 0, messageTimer;
let stir=0;
const tips=document.querySelector('#tips');
tips.onclick=()=>{help.hidden=!help.hidden;tips.setAttribute('aria-expanded',String(!help.hidden))};
function load(src){
 const img = new Image(); img.src = src; return img;
}
const background=load('./assets/shop/pot.webp');
const categoryPlaque=load('./assets/shop/plaque.webp'),lanternSprite=load('./assets/shop/lantern.webp'),ladleSprite=load('./assets/shop/ladle.webp');
items.forEach(item=>{
 item.image = load(item.asset);

});
function imageReady(img){if(img.decode)return img.decode();return new Promise(function(ok,fail){if(img.complete){img.naturalWidth?ok():fail(new Error("image unavailable"));return;}img.addEventListener("load",ok,{once:true});img.addEventListener("error",fail,{once:true});});}
function ready(i){return i&&i.complete && i.naturalWidth}
function paint(img,x,y,w,h){if(ready(img))ctx.drawImage(img,x,y,w,h)}
function color(item){
 const colors=[['#ef2440','#16cec9','#ffa519'],['#c436a6','#167af1','#79c938','#ff970a'],[],['#5193cb','#e6b64f','#3ebcad'],[],['#65afff','#ff91b4']];
 return item&&colors[item.g]&&colors[item.g][item.i]||palette[0];
}
function round(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()}
function slot(x,y,index){
 const width=65;
 ctx.fillStyle='#4d2c1c';ctx.font='bold 21px KaiTi,STKaiti,serif';ctx.textAlign='center';ctx.fillText(labels[index],x+width/2,y+22);
 round(x+3,y+31,width-6,58,8);ctx.fillStyle=recipe[index]?'#fff0d0':'#ead6b7';ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#a87c4d';ctx.stroke();
 const item=recipe[index];
 if(item&&ready(item.image)){
  const scale=Math.min(50/item.image.naturalWidth,49/item.image.naturalHeight),w=item.image.naturalWidth*scale,h=item.image.naturalHeight*scale;
  paint(item.image,x+(width-w)/2,y+60-h/2,w,h);
 }else{ctx.font='36px serif';ctx.fillStyle='#c0a17d';ctx.fillText('+',x+width/2,y+73);}
}
const water={x:994,y:468,rx:204,ry:31};
const potRect={x:724,y:414,w:540,h:426};
function surface(){
 ctx.beginPath();ctx.ellipse(water.x,water.y,water.rx,water.ry,0,0,Math.PI*2);ctx.clip();
}
function mixPotion(q){
 const {x,y,rx,ry}=water;
 const angle=q*6*Math.PI;
 const px=x+.61*rx*Math.cos(angle),py=y+.44*ry*Math.sin(angle);
 ctx.save();surface();
 for(let j=0;j<5;j++){
  const a=angle-j*1.47,r=.91-j*.15;
  ctx.beginPath();ctx.ellipse(x,y,rx*r,ry*r,0,a,a+3.9);
  ctx.strokeStyle=j%2?'rgba(255,246,204,0.565)':'rgba(255,201,105,0.722)';ctx.lineWidth=1.7;ctx.stroke();
 }
 ctx.beginPath();ctx.ellipse(px,py+2,16,3,0,0,7);ctx.fillStyle='rgba(86,33,20,0.667)';ctx.fill();
 ctx.restore();
 ctx.save();ctx.translate(px,py);ctx.rotate(.22+.24*Math.cos(angle));
 ctx.lineCap='round';
 for(const [w,c,offset] of [[16,'#552417',0],[11,'#c48241',0],[3,'#ffda90',-3]]){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(offset,-6);ctx.lineTo(offset,-134);ctx.stroke()
 }
 ctx.fillStyle='#ffd77a';ctx.fillRect(-8,-127,16,5);ctx.fillRect(-8,-118,16,2);
 ctx.restore();
 ctx.save();surface();
 ctx.beginPath();ctx.ellipse(px,py+1,10,4,0,0,7);ctx.fillStyle='rgba(247,190,115,0.400)';ctx.fill();
 for(let j=0;j<2;j++){
  ctx.beginPath();ctx.ellipse(px,py,12+12*j,2+2*j,0,.06,3.12);ctx.strokeStyle='#fff2b9';ctx.lineWidth=1.6;ctx.stroke()
 }
 ctx.restore()
}

function pool(){
 const current=recipe[0]||recipe.find(Boolean);
 ctx.save();surface();
 if(current){
  const liq=ctx.createLinearGradient(994,437,994,499);
  liq.addColorStop(0,'#402b24');liq.addColorStop(1,color(current));ctx.globalAlpha=.72;ctx.fillStyle=liq;ctx.fillRect(780,432,430,75);ctx.globalAlpha=1;
 }
 if(afterglow){
  const t=(performance.now()-afterglow.time)/770;
  if(t<1){ctx.beginPath();ctx.ellipse(994,468,17+t*178,3+t*21,0,0,7);ctx.strokeStyle='#ffe7b7';ctx.globalAlpha=1-t;ctx.lineWidth=2;ctx.stroke()}else afterglow=null;
 }
 ctx.restore();
}
function overVat(x,y){
 const {x:left,y:top,w,h}=potRect;
 const dy=y-top;
 // Allow a small finger margin at the rim and taper toward the foot.
 const halfWidth=dy<90?250:dy<285?270:242;
 return dy>=-6&&dy<=h&&Math.abs(x-left-w/2)<=halfWidth+8;
}
function ring(){ctx.save();ctx.beginPath();ctx.ellipse(water.x,water.y,water.rx+10,water.ry+6,0,0,Math.PI*2);ctx.shadowColor='#d5ecb4';ctx.shadowBlur=12;ctx.strokeStyle='#dbe8ae';ctx.lineWidth=3;ctx.stroke();ctx.restore()}
function sprite(item,x,y,angle=0,scale=1){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
 paint(item.image,-item.w/2,-item.h/2,item.w,item.h);ctx.restore();
}
const cast=[
 ["天命公主","这回，总算没有白等。","成年粉袋，紫晶配玫瑰，桃脂添贵气。"],
 ["逍遥王爷","扇子给我，江湖我自己去闯。","蓝袋配层糕，湖蓝、葫芦瓶添风度。"],
 ["冒牌公主","等等……怎么只换了条裙子。","寿桃配玫瑰，想变公主却留住了老态。"],
 ["蛤蟆公主","看什么？公主也得吃饭呀。","松绿眼、薄荷香，紫苏膏添妖气。"],
 ["灵狐美人","嘘，尾巴的事可别说出去。","桂花与枸杞，配层糕、紫晶。"],
 ["试一口","可别把我变成妖怪！",""],
 ["普通小姐","眉眼倒是没变，白忙啦。","层糕、粉袋、茉莉，桃脂添素雅。"],
 ["落魄格格","说好的绫罗绸缎，怎么还得自己缝？","粉袋配玫瑰，暖金与杏仁膏也有线索。"],
 ["乡下村姑","这胳膊，一口气能挑两桶水！","寿桃或层糕、粉袋、方瓷瓶，桂花配黄芪。"],
 ["小丫鬟","哎哟！茶可别洒了！","芝麻饼配粉袋，茉莉与甘草片。"],
 ["采茶姑娘","别催，再摘一捧就回家。","粉袋、薰衣草、薄荷，松绿映茶山。"],
 ["包子铺老板娘","头一笼出锅，谁要趁热尝尝？","年长或成年粉袋，桂花配甘草，方瓷瓶。"],
 ["龅牙媒婆","来来来，我给你说门好亲事！","寿桃粉袋，暖金和紫苏膏，桂花枸杞。"],
 ["小乞丐","碗倒是有了，饭呢？","芝麻饼、细颈瓶，薰衣草和黄芪片。"],
 ["百岁老太","唉，这一锅又给我添了八十岁！","寿桃配粉袋，薰衣草、黄芪片添长寿。"],
 ["奶娃娃","哇——我要回去！","芝麻饼才回童年，桃脂与葫芦瓶添圆润。"],
 ["光头姑娘","我的簪子……往哪儿插呀？","层糕粉袋，杏仁膏配菊花，茉莉。"],
 ["大力壮汉","这口缸？一只手就够了！","蓝袋配层糕，方瓷瓶、琥珀酒和黄芪片。"],
 ["淘气男孩","没偷吃！嘴上这点红是朱砂！","芝麻饼配蓝袋，暖金、桃脂、薄荷。"],
 ["猪妖","嗝……还有一锅吗？","琥珀酒、方瓷瓶、紫苏膏和甘草片。"],
 ["蘑菇精","阿嚏！谁往我帽子上撒胡椒？","紫苏膏与黄芪片，松绿、薰衣草。"]
];
const order=[0,6,7,2,8,9,10,11,12,13,14,15,16,1,17,18,3,19,4,20];
// 配方寓意：寿桃=年长、层糕=成年、芝麻饼=童年。蓝纹袋偏男性，粉纹袋偏女性；妖精及变身失败可突破性别。
// 每行：角色、允许年龄、允许性别、理想材料（面色/瞳色/脸型/身形/衣装/气质）、平衡分。
const endingRules=[
 [0,[1],[1],[0,0,1,0,1,3],18.724], // 天命公主
 [1,[0,1],[0],[1,1,0,1,1,3],-12.721], // 逍遥王爷
 [2,[0],[0,1],[0,0,1,1,1,2],-10.401], // 冒牌公主
 [3,[0,1,2],[0,1],[1,2,2,1,1,0],-12.373], // 蛤蟆公主
 [4,[1],[0,1],[0,0,1,0,2,2],-6.261], // 灵狐美人
 [6,[1],[1],[0,1,1,1,3,3],18.081], // 普通小姐
 [7,[1,2],[1],[1,3,0,0,1,4],-1.581], // 落魄格格
 [8,[0,1],[1],[2,3,0,2,2,4],12.949], // 乡下村姑
 [9,[2],[1],[0,1,0,0,3,1],-1.501], // 小丫鬟
 [10,[1,2],[1],[1,2,1,0,0,0],-1.902], // 采茶姑娘
 [11,[0,1],[1],[2,3,1,2,2,1],12.116], // 包子铺老板娘
 [12,[0],[1],[0,3,2,1,2,2],12.233], // 龅牙媒婆
 [13,[2],[0,1],[2,1,2,0,0,4],-8.231], // 小乞丐
 [14,[0],[1],[1,1,0,0,0,4],11.813], // 百岁老太
 [15,[2],[0,1],[0,0,1,1,3,1],-7.971], // 奶娃娃
 [16,[1],[1],[1,1,0,1,3,3],20.132], // 光头姑娘
 [17,[0,1],[0],[2,3,0,2,2,4],-11.981], // 大力壮汉
 [18,[2],[0],[0,3,1,1,2,0],-7.191], // 淘气男孩
 [19,[0,1,2],[0,1],[2,3,2,2,2,1],-12.111], // 猪妖
 [20,[0,1,2],[0,1],[1,2,2,0,0,4],-11.851], // 蘑菇精
];
function resolveRecipe(values){
 const [skin,eye,face,shape,age,sex,flower,herb]=values;
 const traits=[skin,eye,face,shape,flower,herb];
 const weights=[2.13,3.27,3.59,3.91,5.17,4.43];
 // 角色辨识度：稀有身份与妖精必须至少满足一种特色材料。
 const signatures={
  0:flower===1||eye===0, 3:eye===2||herb===0,
  4:flower===2||herb===2, 16:face===0||herb===3,
  19:shape===2||skin===2, 20:face===2||herb===4
 };
 let best=-Infinity,winner=-1;
 for(const [id,ages,sexes,ideal,balance] of endingRules){
  if(!ages.includes(age)||!sexes.includes(sex)||signatures[id]===false)continue;
  let match=0,matched=0;
  for(let k=0;k<6;k++)if(traits[k]===ideal[k]){match+=weights[k];matched++;}
  // 完整命中角色的特色配方优先，其他组合按匹配分及固定平衡分排序。
  const score=match+balance+(matched===6?100:0);
  if(score>best){best=score;winner=id;}
 }
 if(winner<0)throw new Error('Unmatched recipe');
 return winner;
}
function result(){return resolveRecipe(recipe.map(x=>x.i))}
const byId=id=>document.getElementById(id);
const scene=byId('scene'),actor=byId('actor'),title=byId('title'),dialog=byId('dialog'),again=byId('again');
const saveImg=byId('saveImg'),shareBtn=byId('shareBtn'),rewardBtn=byId('reward'),followBtn=byId('follow');
let currentEnding=-1;
const album=byId('album'),book=byId('book'),grid=byId('grid'),detail=byId('detail');
const storageKey='zhaoye.discoveries.11';
const characterAsset=k=>k===5?'./assets/granny-atlas.webp':'./assets/hd/'+k+'.webp';
let found={},persistent=false,storageLoaded=false,storeChain=Promise.resolve();
function storeStatus(){byId('save').hidden=persistent;byId('save').textContent=persistent?'':'当前记录尚未确认保存，仅本次有效';}
function remember(i){
 found[i]=recipe.map(o=>o.name);persistent=false;storeStatus();
 storeChain=storeChain.then(async function(){await storageInit;const ok=storageLoaded&&await containerSet(storageKey,found);persistent=ok;storeStatus();if(!ok)announce('图鉴记录未能保存，本次仍可查看');}).catch(function(){persistent=false;storeStatus();});
}
// The album uses the actual full-body character silhouette, not a generic question mark.
function browse(){
 if(dragged||animation||stir||(!scene.hidden&&!scene.classList.contains('shown')))return;
 help.hidden=true;
 stopLine();album.hidden=false;
 while(grid.firstChild)grid.removeChild(grid.firstChild);
 const records=found;
 const count=order.filter(i=>records[i]).length;
 byId('count').textContent='已收集 '+count+'/20';
 byId('progressFill').style.width=(count/20*100)+'%';
 byId('progressTrack').setAttribute('aria-valuenow',String(count));
 byId('detailTitle').textContent='配方线索';
 detail.textContent=count===20?'二十种模样，终于都见过啦。':'点选剪影查看线索，点亮的牌可重温配方。';
 byId('save').hidden=persistent;
 byId('save').textContent=persistent?'':'当前环境仅能保留本次记录';
 for(const [j,i] of order.entries()){
  const cell=document.createElement('button'),known=!!records[i];
  cell.className=known?'known':'locked';
  cell.type='button';cell.setAttribute('aria-label',known?cast[i][0]:'未解锁角色 '+(j+1));
  const pic=document.createElement('img');pic.src='./portraits/'+i+'.webp';pic.alt='';pic.decoding='async';
  const badge=document.createElement('span');badge.className='cardLabel';badge.textContent=known?cast[i][0]:'？';
  cell.append(pic,badge);
  cell.onclick=()=>{
   for(const c of grid.children){c.classList.remove('active');c.setAttribute('aria-pressed','false')}
   cell.classList.add('active');cell.setAttribute('aria-pressed','true');
   const previous=known?records[i].map((name,g)=>(items.find(o=>o.g===g&&o.name===name)||{}).i):[];
   const outdated=known&&(previous.length!==8||previous.some(n=>n===undefined)||resolveRecipe(previous)!==i);
   byId('detailTitle').textContent=known?cast[i][0]:'配方线索';
   detail.textContent=known?(outdated?'旧版配方已调整；新线索：'+cast[i][2]:records[i].join('、')):cast[i][2];
  };
  cell.setAttribute('aria-pressed','false');grid.append(cell);
 }
}
book.onclick=browse;byId('record').onclick=browse;
byId('back').onclick=byId('albumClose').onclick=()=>album.hidden=true;
function place(k){
 const [top,width]=[[20.21,69],[21.18,49],[21.18,63],[22.3,45],[20.21,58],[21.74,52],[23.27,42],[23.41,54],[22.71,46],[23.41,42],[22.43,46],[22.85,55],[22.99,50],[25.77,56],[22.3,47],[22.57,51],[22.71,42],[23.27,53],[22.71,42],[23.96,54],[25.49,40]][k];
 // 缩小所有角色约 15%，以每个角色原来的脚底位置为锚点，不让角色悬浮。
 const feet=[1,.983,.980,.963,1,.972,.940,.938,.952,.943,.957,.949,.946,.889,.963,.955,.952,.940,.952,.926,.906][k];
 const portrait=byId('portrait');
 portrait.style.width='80%';
 portrait.style.left='10%';
 portrait.style.top=(k===5?top+(94-80)*800/1540*feet+80*800/1540*(.972-307/312):top+94*800/1540*feet-80*800/1540*.96).toFixed(2)+'%';
 byId('shade').style.width=(width*80/94).toFixed(2)+'%';
}
const pause=ms=>new Promise(done=>setTimeout(done,ms));
const assetCache=new Map();
function warm(src){
 if(assetCache.has(src))return assetCache.get(src);
 const img=load(src);
 const task=imageReady(img).then(()=>img).catch(()=>{assetCache.delete(src);return null});
 assetCache.set(src,task);
 return task;
}
const stageWarm=()=>Promise.all(['./assets/img_01.webp','./assets/img_02.webp',characterAsset(5)].map(warm));
function warmEnding(){
 if(recipe.every(Boolean)){const i=result();warm(characterAsset(i));primeEndingVoice(i);}
}
function nextPaint(){return Promise.race([new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))),pause(100)])}

async function waitMotion(el,name,ms){
 if(typeof el.getAnimations!=='function')return pause(ms);
 const motion=el.getAnimations().find(a=>a.animationName===name||a.transitionProperty===name);
 if(!motion||!motion.finished||!motion.finished.catch)return pause(ms);
 await Promise.race([motion.finished.catch(()=>{}),pause(ms+180)]);
}
function setTitle(label){
 title.dataset.size=Math.min(6,label.length);
 title.textContent=label;
}
async function prepareActor(k){
 place(k);
 actor.dataset.frames=k===5?'16':'1';
 actor.dataset.pose=[3,13,15,18,19,20].includes(k)?'playful':k===0||k===1||k===4?'graceful':'quiet';
 actor.style.animationDuration='';
 actor.src=characterAsset(k);
 await imageReady(actor).catch(()=>{});
}
function abortReveal(){
 stopLine();scene.hidden=true;scene.className='';actor.removeAttribute('src');book.hidden=false;tips.hidden=false;
 byId('record').hidden=false;currentEnding=-1;announce('素材加载失败，请再点一次开始搅拌');render();
}
async function reveal(){
 stopLine();
 const i=result();
 currentEnding=i;
 book.hidden=true;byId('record').hidden=true;tips.hidden=true;again.hidden=true;saveImg.hidden=true;shareBtn.hidden=true;
 scene.className='loading';
 setTitle('试一口');dialog.textContent='可别把我变成妖怪！';
 // Decode both textures before use. The new character cannot flash through the closed doors.
 const nextReady=warm(characterAsset(i));
 const prepped=await Promise.race([stageWarm(),pause(8000).then(()=>null)]);
 if(!prepped||prepped.some(x=>!x)){abortReveal();return}
 await prepareActor(5);
 // Drink immediately on entry. Voice and the one-shot atlas begin together.
 scene.className='drink';scene.hidden=false;
 sayLine(5,dialog.textContent,'sip');
 await waitMotion(actor,'sip16',1850);
 const door=scene.querySelector('#doors i');
 scene.classList.add('sealed');
 await waitMotion(door,'transform',540);
 const next=await Promise.race([nextReady,pause(5000).then(()=>null)]);
 if(!next){abortReveal();return}
 await prepareActor(i);
 setTitle(cast[i][0]);dialog.textContent=cast[i][1];
 await nextPaint();
 scene.className='opening';sound(true);sayLine(i,cast[i][1],'ending');
 await waitMotion(door,'transform',920);
 scene.classList.add('shown');refreshActions();remember(i);
 again.hidden=false;byId("record").hidden=false;
}
again.onclick=()=>{stopLine();book.hidden=false;recipe.fill(null);afterglow=selected=null;scene.hidden=true;actor.removeAttribute('src');tips.hidden=false;saveImg.hidden=true;shareBtn.hidden=true;currentEnding=-1;render()};
function panel(x,y,w,h,r,a,b,edge){
 round(x,y,w,h,r);const grad=ctx.createLinearGradient(0,y,0,y+h);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=edge;ctx.stroke();
}
function label(str,x,y,n,c){
 ctx.font='bold '+n+'px serif';ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(str,x,y)
}
const wood=load('./assets/shop/wood.webp');
wood.onload=render;
const X=x=>594+x*800/910,Y=y=>y*1540/1728-540;
// Label center, label top, item centers and shelf baseline in original 910×1728 art coordinates.
const tiers=[
 [160,153,[80,160,240],340,112,76],
 [453,146,[365,424,483,542],350,137,52],
 [751,155,[662,750,837],345,102,82],
 [216,371,[110,214,318],555,137,95],
 [688,371,[555,670,795],550,108,108],
 [186,591,[115,252],783,144,119],
 [627,586,[425,545,664,790],782,154,104],
 [453,797,[155,304,456,608,755],964,86,138]
];
function layoutItems(){
 tiers.forEach(function(t,g){
  items.filter(o=>o.g===g).forEach(function(o,i){
   const ar=ready(o.image)?o.image.naturalWidth/o.image.naturalHeight:o.w/o.h;
   const maxW=t[5]*800/910,maxH=t[4]*1540/1728;
   o.w=Math.min(maxW,maxH*ar);o.h=o.w/ar;
   o.x=X(t[2][i])-o.w/2;o.y=Y(t[3])-o.h;
   o.step=Math.min((t[2][1]-t[2][0])*800/910,Math.max(o.w+10,32));
  });
 });
}
layoutItems();
function shopLabel(text,x,y,n,color){
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.font='bold '+n+'px KaiTi,STKaiti,"Noto Serif CJK SC",serif';ctx.fillText(text,x,y);ctx.restore();
}
// Both scenes use the same four cloth panels, rendered once at cover resolution.
function makeBanners(){
 const sheet=document.createElement('canvas');
 sheet.width=760;sheet.height=216;
 const b=sheet.getContext('2d');
 function gradient(x,y,w,h,stops){
  const g=b.createLinearGradient(x,y,x+w,y+h);
  for(const [p,color] of stops)g.addColorStop(p,color);
  return g;
 }
 b.shadowColor='#270900bf';b.shadowBlur=9;b.shadowOffsetY=6;
 b.fillStyle=gradient(0,13,0,16,[[0,'#65311a'],[.24,'#f5b05d'],[.4,'#ad5924'],[1,'#421607']]);
 b.fillRect(18,13,724,16);
 for(const x of [18,742]){
  b.beginPath();b.arc(x,21,11,0,7);b.fill();
 }
 for(let i=0;i<4;i++){
  b.save();b.translate(125+170*i,0);b.rotate([.018,-.012,.014,-.015][i]);
  const h=[184,195,193,185][i];
  const silk=gradient(-79,0,158,0,[[0,'#56160d'],[.05,'#992919'],[.15,'#b44321'],[.24,'#902113'],[.47,'#b3371c'],[.71,'#9b2412'],[.89,'#be4620'],[1,'#651609']]);
  b.fillStyle=silk;
  for(const x of [-58,33]){
   b.fillRect(x,9,25,42);
   b.fillStyle='#e59c52';b.fillRect(x,11,25,3);b.fillStyle=silk;
  }
  function hem(d){
   b.beginPath();b.moveTo(-78+d,34+d);b.quadraticCurveTo(0,40+d,78-d,34+d);
   b.quadraticCurveTo(74-d,106,79-d,h-6-d);
   b.bezierCurveTo(28,h+5-d,-24,h-11-d,-79+d,h-d);
   b.quadraticCurveTo(-74+d,108,-78+d,34+d);b.closePath();
  }
  hem(0);b.fill();b.shadowColor='transparent';
  b.clip();
  b.fillStyle=gradient(0,35,0,h-35,[[0,'#ffb34c70'],[.05,'#48090468'],[.21,'#ffab481c'],[1,'#3b07053d']]);
  b.fillRect(-80,32,160,h);
  b.fillStyle='#ffdf8c12';
  for(let y=36;y<h;y+=3)b.fillRect(-80,y,160,.8);
  b.strokeStyle='#f7b75f';b.lineWidth=2.4;hem(6);b.stroke();
  b.lineWidth=1;b.setLineDash([4,3]);hem(11);b.stroke();
  b.textAlign='center';b.textBaseline='middle';
  b.font='bold 109px KaiTi, STKaiti, "Noto Serif CJK SC", serif';
  b.fillStyle=gradient(0,53,0,116,[[0,'#ffd278'],[.45,'#fff1b1'],[1,'#ffc065']]);
  b.shadowColor='#431004';b.shadowOffsetY=3;b.shadowBlur=3;
  b.fillText('照夜作坊'[i],0,(h+35)/2,119);
  b.restore();
 }
 return sheet;
}
const banners=makeBanners();
function cabinet(){
 ctx.setTransform(1,0,0,1,-594,540);
 ctx.fillStyle='#5c3824';ctx.fillRect(594,-540,800,1540);
 paint(wood,594,-540,800,1540);
 ctx.fillStyle='rgba(38,8,0,.16)';ctx.fillRect(594,-540,800,1540);
 ctx.drawImage(banners,786,-539,416,118);
 tiers.forEach(function(t,g){
  const cx=X(t[0]),cy=Y(t[1]);paint(categoryPlaque,cx-57,cy,114,62);
  shopLabel(labels[g],cx,cy+43,24,recipe[g]?'#34634a':'#54301b');
 });
 for(const o of items){
  if(o===(dragged&&dragged.item)||o===(animation&&animation.item))continue;
  ctx.beginPath();ctx.ellipse(o.x+o.w/2,o.y+o.h-1,o.w*.33,2.5,0,0,7);ctx.fillStyle='rgba(47,12,3,.22)';ctx.fill();
 }
 // Trace the cabinet's carved trim, keeping the shelves clear.
 ctx.save();
 ctx.lineWidth=2;ctx.strokeStyle='#e6a34a99';
 for(const x of [606,1382]){
  ctx.beginPath();ctx.moveTo(x,-357);ctx.lineTo(x,375);ctx.stroke();
  for(const y of [-350,-112,118,348]){
   ctx.save();ctx.translate(x,y);ctx.scale(x<994?1:-1,1);
   ctx.beginPath();ctx.moveTo(0,15);
   ctx.bezierCurveTo(4,-8,22,-11,27,0);
   ctx.quadraticCurveTo(22,8,16,2);ctx.stroke();ctx.restore();
  }
 }
 ctx.restore();
 ctx.save();ctx.filter='contrast(1.13) saturate(1.1)';
 paint(background,potRect.x,potRect.y,potRect.w,potRect.h);
 ctx.restore();
}
function spoon(){
 ctx.save();ctx.translate(1439,841);ctx.rotate(.72);ctx.lineCap='round';
 for(const [w,c] of [[14,'#482115'],[10,'#db914a'],[4,'#ffdb8e']]){
 ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(0,15);ctx.stroke()}
 for(const [r,c] of [[20,'#50291a'],[17,'#ffcf7b'],[13,'#9f5024'],[10,'#c77835']]){
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,19,r,r*.86,0,0,7);ctx.fill()}
 ctx.restore();
}
function splash(p){
 if(p<0||p>=1)return;
 ctx.save();ctx.translate(994,468);ctx.globalAlpha=Math.min(1,(1-p)*3);
 const tint=color(recipe[0]||{g:0,i:0});
 for(let j=0;j<2;j++){
 const v=p-j*.15;if(v<0)continue;
 ctx.beginPath();ctx.ellipse(0,0,13+112*v,2+8*v,0,0,7);ctx.strokeStyle='rgba(255,227,191,0.671)';ctx.lineWidth=2;ctx.stroke()}
 for(let i=0;i<22;i++){
 const u=(p-(i%5)*.022)/(.55+.33*Math.abs(Math.cos(i*4)));if(u<0||u>1)continue;
 const x=(i%2?1:-1)*(20+Math.abs(Math.sin(i*27))*82),h=10+46*Math.abs(Math.sin(i*8));
 ctx.save();ctx.translate(x*(.22+u*.78),-4*h*u*(1-u));ctx.rotate(Math.atan2(x*.78,4*h*(1-2*u)));
 const r=1.3+i%4*.65;ctx.fillStyle=tint;ctx.beginPath();ctx.ellipse(0,0,r,r*(1+Math.abs(1-2*u)),0,0,7);ctx.fill();
 ctx.fillStyle='#fff1cc';ctx.beginPath();ctx.arc(-.35*r,-.4*r,r*.52,0,7);ctx.fill();ctx.restore()}
 ctx.restore();
}
function herb(i){
 ctx.save();ctx.fillStyle=['#84b631','#ffdb8d','#eb4226','#fff6db','#f2c375'][i];
 ctx.strokeStyle=['#415f12','#9b572a','#a82a11','#edb756','#ac702b'][i];ctx.lineWidth=1.5;
 function oval(x,y,w,h){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill();ctx.stroke()}
 if(i===3){
  for(let j=0;j<9;j++){ctx.rotate(.698);oval(0,-7,2.8,5)}
  ctx.fillStyle='#ffb619';oval(0,0,4,4);
 }else if(i===1){oval(0,0,12,8);oval(0,0,7,4)}
 else if(i===2){oval(0,0,5,10);ctx.fillStyle='#ff9861';oval(-2,-3,1,3)}
 else{
  let w=i===0?12:6;ctx.beginPath();ctx.moveTo(0,-16);ctx.bezierCurveTo(w,-5,w,8,0,15);ctx.bezierCurveTo(-w,9,-w,-6,0,-16);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(0,12);ctx.stroke();
 }
 ctx.restore();
}
function stream(item,t){
 ctx.save();ctx.translate(0,62);ctx.globalAlpha=Math.min(1,t*8, (1-t)*11);
 const c=color(item);
 if(item.g===5){
  for(let i=0;i<135;i++){
   const u=(t-i*.0047)/.37;if(u<0||u>1)continue;
   const x=969+24*u+Math.sin(i*81.23)*(4+u*23),y=306+99*u*u;
   ctx.fillStyle=i%5?c:item.i?'#ffceeb':'#ceeaff';ctx.beginPath();ctx.arc(x,y,1+i%4*.53,0,7);ctx.fill();
  }
 }else if(item.g===7){
  for(let i=0;i<6;i++){
   const p=(t-i*.088)/.55;if(p<0||p>1)continue;
   ctx.save();ctx.translate(971+p*(24+37*Math.sin(i*7)),341+65*p*p);ctx.rotate(i+p*4);herb(item.i);ctx.restore();
  }
 }else{
  const x=933+item.h*.46*Math.sin(1.82),y=299-item.h*.46*Math.cos(1.82);
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+9,339,994,406);
  ctx.strokeStyle=c;ctx.lineWidth=item.g===5?12:9;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,0.565)';ctx.lineWidth=2;ctx.stroke();
 }
 ctx.restore();
}
let audio,muted=false;
const music=document.getElementById('music'),toggle=document.getElementById('toggle');
music.volume=.45;
// Local Chinese voice tracks 0–20 match cast indices. Tracks 21–25 are idle remarks.
const grannyVoice=new Audio('./assets/voice/5.mp3');grannyVoice.preload='auto';
let endingVoice=null,endingVoiceId=-1,player=grannyVoice;
function primeEndingVoice(id){if(endingVoiceId===id)return; endingVoiceId=id;endingVoice=new Audio('./assets/voice/'+id+'.mp3');endingVoice.preload='auto';}

let activeLine=null;
function stopLine(kind){
 if(!activeLine||(kind&&activeLine.kind!==kind))return;
 const entry=activeLine;
 activeLine=null;
 clearTimeout(entry.timer);
 player.onplaying=player.onended=player.onerror=null;
 player.pause();
 dialog.removeAttribute('data-speaking');
}
function sayLine(index,text,kind,manual=false){
 if(muted){if(manual)announce('请先开启左上角声音');return}
 if(document.hidden)return;
 const id=index;
 stopLine();
 const entry=activeLine={kind};
 const finish=()=>{if(activeLine===entry)stopLine()};
 const fail=()=>{if(activeLine!==entry)return;finish();if(manual)announce('语音未能播放，请再试一次')};
 try{
  if(kind==='ending'){primeEndingVoice(id);player=endingVoice;}else{player=grannyVoice;}
  try{player.currentTime=0;}catch(error){}
  player.onplaying=()=>{
   if(activeLine!==entry)return;
   if(kind==='ending')dialog.dataset.speaking='true';
  };
  player.onended=finish;
  player.onerror=fail;
  entry.timer=setTimeout(finish,8000);
  const playback=player.play();if(playback&&playback.catch)playback.catch(fail);
 }catch(error){fail()}
}
window.addEventListener('pagehide',()=>stopLine());
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLine()});

const home=byId('home'),frameEl=byId('frame');
function fitFrame(){
 const stage=byId('stage'),style=getComputedStyle(stage);
 const w=stage.clientWidth-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0),h=stage.clientHeight-(parseFloat(style.paddingTop)||0)-(parseFloat(style.paddingBottom)||0);
 const size=Math.max(1,Math.min(w,h/1.68));
 const tall=Math.min(h,size*2.35);frameEl.style.maxWidth='none';frameEl.style.maxHeight='none';frameEl.style.width=size+'px';frameEl.style.height=tall+'px';frameEl.style.setProperty('--u',size/100+'px');
}
fitFrame();window.addEventListener('resize',fitFrame);
if(window.visualViewport)window.visualViewport.addEventListener('resize',fitFrame);

let tutorialDismissed=false;
const tutorial=byId('tutorial');
function dismissTutorial(){
 if(tutorial.hidden)return;
 tutorial.hidden=true;tutorialDismissed=true;
}
frameEl.addEventListener('pointerdown',function(){
 if(home.hidden&&!tutorial.hidden)dismissTutorial();
},true);
function enterWorkshop(){
 home.hidden=true;
 if(!tutorialDismissed)tutorial.hidden=false;
 stageWarm();
 frameEl.classList.remove('landing');
 for(const el of [tips,book,canvas])el.inert=false;
}
for(const el of [tips,book,canvas])el.inert=true;

byId('begin').onclick=()=>{
 if(!bootOK||home.hidden)return;
 unlockSound();
 enterWorkshop();
};
const muteKey='zhaoye.muted';
let muteChanged=false;
let blocked=false;
function syncMusic(){
 const on=!muted&&!blocked;
 toggle.setAttribute('aria-pressed',String(on));
 toggle.setAttribute('aria-label',on?'关闭声音':'开启声音');
 // 两个状态共用 SVG 画布，避免字体基线导致图标偏移。
 toggle.dataset.sound=on?'on':'off';
}
function playMusic(){
 if(muted||document.hidden||!music.paused)return;
 try{
  const playing=music.play();
  if(playing&&playing.then)playing.then(()=>{blocked=false;syncMusic()}).catch(err=>{
   if(err.name==='NotAllowedError'&&music.paused&&!muted){blocked=true;syncMusic()}
  });
 }catch(error){blocked=true;syncMusic()}
}
function unlockSound(){
 if(muted||document.hidden)return;
 playMusic();
 try{
  if(!audio)audio = new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch(error){}
}
toggle.onclick=()=>{
 muted=!(muted||blocked);
 blocked=false;
 muteChanged=true;containerSet(muteKey,muted).catch(function(){});
 syncMusic();
 if(muted){stopLine();music.pause();if(audio&&audio.suspend)audio.suspend()}else unlockSound();
};
function firstSound(e){
 if(!toggle.contains(e.target))unlockSound();
}
window.addEventListener('pointerdown',firstSound);
window.addEventListener('click',firstSound);
window.addEventListener('pagehide',()=>music.pause());
window.addEventListener('pageshow',playMusic);
document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else playMusic()});
syncMusic();
playMusic();
function sound(final=false){
 if(!audio||muted)return;
 const now=audio.currentTime;
 (final?[587,740,880,1175,1480]:[880,1175,1480]).forEach((hz,j)=>{
 for(const h of [1,2.01]){
 const o=audio.createOscillator(),a=audio.createGain(),t=now+j*(final?.106:.069);
 o.frequency.value=hz*h;a.gain.setValueAtTime(.00001,t);a.gain.exponentialRampToValueAtTime(h===1?.045:.008,t+.009);a.gain.exponentialRampToValueAtTime(.00001,t+(h===1?.87:.37));o.connect(a).connect(audio.destination);o.start(t);o.stop(t+1);
 }
 });
}
function stars(now){
 if(!afterglow)return;
 const q=(now-afterglow.time)/770;
 ctx.save();ctx.shadowColor='#ffcc59';ctx.shadowBlur=9;
 for(let i=0;i<14;i++){
 const p=q*1.4-(i%5)*.078;if(p<=0||p>=1)continue;
 ctx.save();ctx.translate(994+Math.sin(i*8.5)*(40+125*p),468-14*Math.cos(i)-p*(43+i%4*24));
 ctx.scale(Math.sin(p*Math.PI),Math.sin(p*Math.PI));ctx.rotate(p*.6);
 ctx.fillStyle=i%2?'#ffdf81':'#fffde5';ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(3,-3);ctx.lineTo(11,0);ctx.lineTo(3,3);ctx.lineTo(0,15);ctx.lineTo(-3,3);ctx.lineTo(-11,0);ctx.lineTo(-3,-3);ctx.closePath();ctx.fill();ctx.restore()
 }
 ctx.restore()
}
function announce(message){
 notice.textContent=message;notice.hidden=false;clearTimeout(messageTimer);
 messageTimer=setTimeout(()=>notice.hidden=true,1650);
}
function draw(now){
 frame=0;
 cabinet();
 const current=(dragged&&dragged.item)||(animation&&animation.item);
 for(const item of items){
  if(item===current) continue;
  if(item===selected){
   ctx.save(); ctx.shadowColor='#f9d896';ctx.shadowBlur=20;
  }
  sprite(item,item.x+item.w/2,item.y+item.h/2);
  if(item===selected)ctx.restore();
 }
 pool();
 if(stir){const q=Math.max(0,Math.min(1,(now-stir)/1900));mixPotion(q);if(q>=1){stir=0;reveal()}render()}
 panel(605,856,778,132,16,'#ffedcb','#e7c49a','#9f6639');
 labels.forEach((_,i)=>slot(691+i*65,873,i));
 const filled=recipe.every(Boolean);
 panel(1220,866,153,112,13,filled?'#69816a':'#827d65',filled?'#394f41':'#5f5c4c','#dfbc7b');
 paint(ladleSprite,1260,872,67,49);shopLabel('开始搅拌',1297,948,26,'#fff3ce');
 if(selected)ring();
 if(dragged){
  if(overVat(dragged.x,dragged.y))ring();
  sprite(dragged.item,dragged.x+dragged.offsetX,dragged.y+dragged.offsetY,0,1.06);
 }
 if(animation){
  const a=animation,item=a.item, t=Math.max(0,Math.min(1,(now-a.start)/(duration*(item.g===6||item.g===7?1.55:1))));
  const homeX=item.x+item.w/2,homeY=item.y+item.h/2;
  const blend=(x,y,p)=>x+(y-x)*p;
  if(a.valid){
   ring();
   if(item.g===4||item.g===2){
    if(t<.73){
     const p=Math.min(1,t/.72);
     ctx.save();ctx.beginPath();ctx.rect(594,-540,800,1016);ctx.clip();
     sprite(item,blend(a.x,994,p),blend(a.y,479,p)-165*Math.sin(Math.PI*p),p*2.4);
     ctx.restore();
    }else sprite(item,homeX,homeY,0,Math.min(1,(t-.73)*5));
   splash((t-.626)/.374);
   }else if(item.g===6){
    const k=Math.min(1,t/.18,(1-t)/.19);
    sprite(item,blend(t<.5?a.x:homeX,964,k),blend(t<.5?a.y:homeY,343,k),.42*k+.08*Math.sin(34*t));
    for(let i=0;i<5;i++){
     const p=(t-.12-i*.077)/.44;
     if(p<0||p>1)continue;
     ctx.save();ctx.translate(978+Math.sin(i*9+p*5)*45,342+126*p);ctx.rotate(i+p*5);
     ctx.scale(.6+.4*Math.sin(i+5*p),1);
     ctx.fillStyle=['#be8ef4','#ed294c','#ffbd27','#fff9da'][item.i];ctx.strokeStyle='#fff3cd';ctx.lineWidth=1;
     ctx.beginPath();ctx.moveTo(0,11);ctx.bezierCurveTo(-18,-3,-7,-16,0,-9);ctx.bezierCurveTo(10,-15,14,-1,0,11);ctx.fill();ctx.stroke();ctx.restore();
    }
   }else if(item.g===7){
    const k=Math.min(1,t/.2,(1-t)/.23);
    sprite(item,blend(t<.5?a.x:homeX,932,k),blend(t<.5?a.y:homeY,339,k),1.1*k+.04*Math.sin(t*41));
    if(t>.2&&t<.77)stream(item,(t-.2)/.57);
   }else if(t<.22){ const p=t/.22;sprite(item,blend(a.x,933,p),blend(a.y,352,p),p*1.82); }
   else if(t<.69){sprite(item,933,352,1.82);stream(item,(t-.22)/.47);}
   else{const p=(t-.69)/.31;sprite(item,blend(933,homeX,p),blend(352,homeY,p),1.82*(1-p));}
   if(t>=(item.g===6?.9:.66) && !a.landed){
    a.landed=true;
    recipe[item.g]=item;afterglow={time:now};sound();warmEnding();
    
   }
  }else{sprite(item,blend(a.x,homeX,t),blend(a.y,homeY,t));}
  if(t>=1)animation=null;
 }
 stars(now);if(dragged||animation||afterglow)render();
}
function render(){if(!frame)frame=requestAnimationFrame(draw)}
function point(e){
 const b=canvas.getBoundingClientRect();
 return [594+(e.clientX-b.left)*800/b.width,(e.clientY-b.top)*1540/b.height-540];
}
function startPour(item,x,y,valid){
 animation={item,x,y,valid,start:performance.now(),landed:false};
 selected=null;
 render();
}
function hitTest(x,y){
 return items.find(o=>Math.abs(x-o.x-o.w/2)<=o.step/2&&y>=o.y-6&&y<=o.y+o.h+8);
}
canvas.addEventListener('pointerdown',e=>{
 help.hidden=true;tips.setAttribute('aria-expanded','false');
 if(!home.hidden||scene.className==='loading'||!album.hidden||!scene.hidden||stir||dragged||e.pointerType==='mouse'&&e.button!==0)return;
 if(animation&&!animation.landed)return;
 // The previous pour has committed, so a new grab can interrupt the return.
 if(animation&&animation.landed)animation=null;
 const [x,y]=point(e);
 if(y>=866&&y<=978&&x>=691&&x<691+65*labels.length){
  const g=Math.floor((x-691)/65);
  announce(recipe[g]?labels[g]+' · '+recipe[g].name:'尚缺'+labels[g]+'材料');
  render();return;
 }
 if(selected&&overVat(x,y)){
  e.preventDefault();unlockSound();startPour(selected,933,352,true);return;
 }
 const item=hitTest(x,y);
 if(!item){
  if(x>1220&&x<1376&&y>856){if(recipe.every(Boolean)){warmEnding();stir=performance.now();render();}else{
   const missing=labels.filter((_,g)=>!recipe[g]);
   announce(missing.length===labels.length?'先从八类材料中各选一件':'还缺'+missing.join('、'));
  }}
  else if(selected){selected=null;render();}
  return;
 }
 e.preventDefault();
 const cx=item.x+item.w/2,cy=item.y+item.h/2;
 dragged={item,x,y,startX:x,startY:y,offsetX:cx-x,offsetY:cy-y,id:e.pointerId,moved:false};
 selected=null;
 try{canvas.setPointerCapture(e.pointerId);}catch(error){}
 unlockSound();
 render();
});
window.addEventListener('pointermove',e=>{
 if(!dragged||dragged.id!==e.pointerId)return;
 e.preventDefault();
 [dragged.x,dragged.y]=point(e);
 dragged.moved = dragged.moved || Math.hypot(dragged.x-dragged.startX,dragged.y-dragged.startY)>12;
 render();
},{passive:false});
function finish(e,cancelled=false){
 if(!dragged||dragged.id!==e.pointerId)return;
 const grip=dragged;
 const [x,y]=cancelled?[grip.x,grip.y]:point(e);
 dragged=null;
 if(!cancelled&&!grip.moved&&Math.hypot(x-grip.startX,y-grip.startY)<=12){
  selected=grip.item;
  
  render();return;
 }
 startPour(grip.item,x+grip.offsetX,y+grip.offsetY,!cancelled&&overVat(x,y));
}
window.addEventListener('pointerup',e=>finish(e));
window.addEventListener('pointercancel',e=>finish(e,true));
canvas.addEventListener('lostpointercapture',e=>finish(e,true));
window.addEventListener('resize',()=>{
 if(dragged){dragged=null;render();}
});
const bootStatus=byId('bootStatus'),beginButton=byId('begin');
let bootOK=false;
Promise.race([Promise.all([background,wood,categoryPlaque,lanternSprite,ladleSprite].concat(items.map(i=>i.image)).map(imageReady)),pause(9000).then(()=>{throw new Error('asset timeout')})]).then(()=>{
 layoutItems();bootOK=true;beginButton.disabled=false;bootStatus.hidden=true;render();
}).catch(()=>{bootStatus.textContent='作坊加载失败，请退出后重新打开';bootStatus.hidden=false;});

render();

/* ===== 小红书小工具能力（保存 / 分享 / 关注 / 赞赏） ===== */

// 客户端版本判断（文档 §3.6）
function readBuildVersion(launchOptions){
 const miniToolEnv=launchOptions&&launchOptions.miniToolEnv;
 const value=miniToolEnv&&miniToolEnv.buildVersion;
 if(typeof value!=="number"&&typeof value!=="string")return null;
 if(!/^[1-9]\d{6,}$/.test(String(value)))return null;
 const version=Number(value);
 return Number.isSafeInteger(version)?version:null;
}
async function getBuildVersion(){
 const xhs=window.xhs;
 const sync=readBuildVersion(xhs&&xhs.launchOptions);
 if(sync!==null)return sync;
 const miniTool=xhs&&xhs.miniTool;
 if(!miniTool||typeof miniTool.getLaunchOptions!=="function")return null;
 try{return readBuildVersion(await bridgeTimeout(miniTool.getLaunchOptions()));}catch(e){return null;}
}
function getClientVersion(buildVersion){
 return Number.isSafeInteger(buildVersion)&&buildVersion>0?Math.floor(buildVersion/1000):null;
}
function isClientVersionAtLeast(buildVersion,min){
 const v=getClientVersion(buildVersion);
 return v!==null&&v>=min;
}
async function getMiniToolForClient(min,methods){
 const buildVersion=await getBuildVersion();
 if(!isClientVersionAtLeast(buildVersion,min))return null;
 const miniTool=window.xhs&&window.xhs.miniTool;
 if(!miniTool||!methods.every(n=>typeof miniTool[n]==="function"))return null;
 return miniTool;
}

// 保存图片到相册（§3.4，客户端 9.42+）
function nativeCall(mt,method,params){
 return new Promise(function(resolve,reject){
  let done=false;
  function ok(v){if(done)return;done=true;clearTimeout(timer);if(v&&typeof v.errMsg==='string'&&v.errMsg.indexOf(':fail')>=0)reject(v);else resolve(v);}
  function fail(e){if(done)return;done=true;clearTimeout(timer);reject(e);}
  const timer=setTimeout(function(){fail(new Error('操作超时，请检查相册权限'));},30000);
  try{const r=mt[method](Object.assign({},params,{success:ok,fail:fail}));if(r&&typeof r.then==='function')r.then(ok,fail);}catch(error){fail(error);}
 });
}
async function saveToAlbum(dataUrl){
 const mt=await getMiniToolForClient(9420,['saveImageToPhotosAlbum']);
 if(!mt)throw new Error('当前版本不支持保存图片');
 let filePath=dataUrl;
 if(typeof mt.writeTempFile==='function'){
  try{const temp=await nativeCall(mt,'writeTempFile',{data:dataUrl});if(temp&&temp.filePath)filePath=temp.filePath;}catch(error){/* Official direct JPEG data URI fallback, only before a save attempt. */}
 }
 await nativeCall(mt,'saveImageToPhotosAlbum',{filePath:filePath});
}
// 分享小工具卡片（§3.17，客户端 9.53+）
async function shareCard(){
 const miniTool=await getMiniToolForClient(9530,["share"]);
 if(!miniTool)return false;
 try{await miniTool.share({type:"card"});return true;}catch(e){return false;}
}
// 赞赏作者（§3.18，客户端 9.53.3+）
async function rewardAuthor(){
 const miniTool=await getMiniToolForClient(9533,["rewardAuthor"]);
 if(!miniTool){announce("当前版本暂不支持赞赏");return false;}
 try{await miniTool.rewardAuthor();return true;}catch(e){
  if(!/cancel|取消/i.test(String((e&&e.errMsg)||(e&&e.message)||e)))announce("暂时无法打开赞赏，请稍后再试");
  return false;
 }
}

// 结局纪念卡：合成一张含角色最终帧 + 名字 + 台词的竖图
async function souvenirDataUrl(){
 const i=currentEnding;
 if(i<0||!cast[i]||i===5)throw new Error('结局尚未就绪');
 const sources=await Promise.all([warm('./assets/img_01.webp'),warm(characterAsset(i))]);
 if(!sources[0]||!sources[1])throw new Error('图片尚未加载完成');
 const c=document.createElement('canvas');c.width=640;c.height=1232;
 const g=c.getContext('2d');if(!g)throw new Error('图片生成失败');
 g.drawImage(sources[0],0,0,c.width,c.height);
 const portrait=byId('portrait');const top=parseFloat(portrait.style.top)/100;
 g.drawImage(sources[1],c.width*.1,c.height*top,c.width*.8,c.height*(80/192.5));
 g.textAlign='center';g.textBaseline='middle';g.font='bold '+(cast[i][0].length>5?30:37)+'px serif';
 g.fillStyle='#ffe5ac';g.shadowColor='#4a1107';g.shadowBlur=3;g.fillText(cast[i][0],320,94,274);g.shadowBlur=0;
 g.fillStyle='rgba(57,22,18,.82)';g.fillRect(42,1040,556,76);
 g.fillStyle='#ffe1a2';g.font='23px serif';g.fillText(cast[i][1],320,1078,510);
 g.font='23px serif';g.fillText('照夜作坊 · 结局图鉴',320,1170);
 const data=c.toDataURL('image/jpeg',.89);
 if(!data||data==='data:,')throw new Error('图片导出失败');
 return data;
}

// 事件绑定
saveImg.addEventListener("click",async function(){
 if(saveImg.disabled)return;saveImg.disabled=true;
 try{await saveToAlbum(await souvenirDataUrl());announce("已保存到手机相册");}catch(error){const msg=String((error&&error.errMsg)||(error&&error.message)||error||"");announce(/cancel|取消/i.test(msg)?"已取消保存":/permission|authorize|权限|授权|denied/i.test(msg)?"保存失败，请允许小红书访问相册": "保存失败："+(msg.slice(0,50)||"请稍后再试"));}finally{saveImg.disabled=false;}
});
shareBtn.addEventListener("click",async function(){if(shareBtn.disabled)return;shareBtn.disabled=true;try{const ok=await shareCard();if(!ok)announce("分享暂不可用，请使用全屏容器");}finally{shareBtn.disabled=false;}});
rewardBtn.addEventListener("click",async function(){
 if(!window.xhs)return announce("当前环境不支持赞赏");
 if(rewardBtn.disabled)return;
 rewardBtn.disabled=true;
 try{await rewardAuthor();}finally{rewardBtn.disabled=false;}
});
followBtn.addEventListener("click",function(){
 announce("小红书内点右上角「···」，再点作者旁的「关注」");
});

// 仅在结局页提供作者入口。关注沿用小红书菜单引导。
async function refreshActions(){
 followBtn.hidden=true;rewardBtn.hidden=true;
 saveImg.hidden=!(await getMiniToolForClient(9420,["saveImageToPhotosAlbum"]));
 shareBtn.hidden=!(await getMiniToolForClient(9530,["share"]));
 byId('actions').hidden=saveImg.hidden&&shareBtn.hidden;
}
function bridgeTimeout(p){return Promise.race([p,pause(3500).then(function(){throw new Error('bridge timeout')})]);}
async function containerSet(key,value){
 try{const mt=await getMiniToolForClient(9460,['setStorage']);if(!mt)return false;const r=await bridgeTimeout(mt.setStorage({key:key,data:JSON.stringify(value)}));return !!r&&r.errMsg==='setStorage:ok';}catch(error){return false;}
}
async function containerGet(key){
 const mt=await getMiniToolForClient(9460,['getStorage']);if(!mt)throw new Error('storage unavailable');
 const r=await bridgeTimeout(mt.getStorage({key:key}));if(!r||r.errMsg!=='getStorage:ok')throw new Error('storage read failed');return r.data==null?null:JSON.parse(r.data);
}
const storageInit=(async function(){
 try{const old=await containerGet(storageKey);if(old&&typeof old==='object'&&!Array.isArray(old)){const safe={};order.forEach(function(i){if(Array.isArray(old[i])&&old[i].length===8&&old[i].every(function(v){return typeof v==='string'}))safe[i]=old[i]});found=Object.assign(safe,found);}persistent=true;storageLoaded=true;storeStatus();if(!album.hidden)browse();}catch(error){persistent=false;storeStatus();}
 try{const m=await containerGet(muteKey);if(!muteChanged&&typeof m==='boolean'){muted=m;syncMusic();if(muted){music.pause();stopLine();}}}catch(error){}
})();
async function avoidNativeMenu(){
 try{
  const mt=await getMiniToolForClient(9490,['getWindowInfo']);if(!mt)return;
  const info=await bridgeTimeout(mt.getWindowInfo());if(!info||!info.menuButtons)return;
  const b=info.menuButtons,c=b.capsule;
  const rects=c&&c.width>0&&c.height>0?[c]:[b.back,b.me,b.share].filter(function(r){return r&&r.width>0&&r.height>0;});
  const fr=frameEl.getBoundingClientRect(),tr=tips.getBoundingClientRect();
  if(rects.some(function(r){return r.right>tr.left&&r.left<tr.right&&r.bottom>tr.top&&r.top<tr.bottom;})){
   const bottom=Math.max.apply(null,rects.map(function(r){return r.bottom;}));
   tips.style.top=Math.max(5,bottom-fr.top+5)+'px';help.style.top=Math.max(36,bottom-fr.top+tr.height+10)+'px';
  }
 }catch(error){}
}
window.addEventListener('load',function(){setTimeout(stageWarm,250);avoidNativeMenu();},{once:true});

// Two small transparent canvases keep idle animation separate from the shelves.
function effectLayer(width,height,top,left){
 const el=document.createElement('canvas');
 el.width=width;el.height=height;el.setAttribute('aria-hidden','true');
 el.style.cssText='position:absolute;pointer-events:none;left:'+left/8+'%;top:'+top/15.4+'%;width:'+width/8+'%;height:'+height/15.4+'%';
 canvas.after(el);
 return el.getContext('2d');
}
const lamps=effectLayer(800,152,0,0);
const stoveLight=effectLayer(800,510,840,0);

function warmGlow(c,x,y,rx,ry,color,strength){
 c.save();
 c.translate(x,y);c.scale(rx,ry);
 const glow=c.createRadialGradient(0,0,0,0,0,1);
 glow.addColorStop(0,color);glow.addColorStop(1,'transparent');
 c.globalAlpha=strength;c.fillStyle=glow;c.fillRect(-1,-1,2,2);
 c.restore();
}
function lantern(x,angle){
 lamps.save();lamps.translate(x,1);lamps.rotate(angle);
 if(ready(lanternSprite))lamps.drawImage(lanternSprite,-38,0,76,141);
 lamps.restore();
}
function hearth(t){
 const c=stoveLight;
 c.clearRect(0,0,800,510);
 const flicker=.82+.1*Math.sin(7*t)+.08*Math.sin(17*t);
 c.globalCompositeOperation='screen';
 warmGlow(c,91+18*Math.sin(t*1.3),160,146,133,'#f7a147',.24*flicker);
 warmGlow(c,440+15*Math.sin(t*1.6),487,296,37,'#fa721d',.36*flicker);
 warmGlow(c,399,475,183,50,'#ff7819',.35*flicker);
 warmGlow(c,363,330,170,108,'#d19559',.17*flicker);
 for(let i=0;i<10;i++){
  const x=318+i*18,base=497-5*Math.cos(i);
  const height=9+18*Math.pow(.5+.5*Math.sin(t*(8+i*.17)+i*2.3),2);
  const bend=8*Math.sin(t*6+i);
  const flame=c.createLinearGradient(x,base-height,x,base);
  flame.addColorStop(0,'#fb4f0900');flame.addColorStop(.42,'#ff6d1cc9');flame.addColorStop(1,'#ffd775');
  c.fillStyle=flame;c.beginPath();c.moveTo(x-11,base);
  c.bezierCurveTo(x-12,base-height*.54,x+bend,base-height*.57,x+bend,base-height);
  c.bezierCurveTo(x+bend+4,base-height*.42,x+13,base-7,x+10,base);c.fill();
 }
 for(let i=0;i<45;i++){
  const age=(i/45+t*.36)%1;
  const x=399+Math.sin(i*2.4)*112+age*(36+23*Math.sin(t-age*5));
  const y=161-age*140;
  warmGlow(c,x,y,12+age*29,10+age*23,'#ffebd5',.16*Math.sin(Math.PI*age)*flicker);
 }
 c.globalCompositeOperation='source-over';
}
function inShop(){return home.hidden&&scene.hidden&&album.hidden&&!document.hidden&&scene.className!=='loading'}

let stoveAudio;
function updateStoveSound(active){
 if(!audio)return;
 if(active&&!stoveAudio){
  const length=audio.sampleRate*6;
  const buffer=audio.createBuffer(1,length,audio.sampleRate);
  const samples=buffer.getChannelData(0);
  let rumble=0,crackle=0;
  const bubbles=Array.from({length:46},(_,i)=>({
   start:Math.floor(Math.random()*length),pitch:100+Math.random()*220,
   duration:.023+Math.random()*.079,volume:.07+Math.random()*.085
  }));
  for(let i=0;i<length;i++){
   const noise=Math.random()*2-1;
   rumble=.94*rumble+.06*noise;
   crackle=Math.random()<.0007?.3*Math.random():crackle*.965;
   samples[i]=rumble*.45+noise*(.035+crackle);
  }
  for(const bubble of bubbles){
   for(let n=0;n<bubble.duration*audio.sampleRate;n++){
    const t=n/audio.sampleRate,phase=t/bubble.duration;
    samples[(bubble.start+n)%length]+=bubble.volume*Math.sin(Math.PI*phase)**2*
     Math.sin(2*Math.PI*bubble.pitch*t*(1-.4*phase));
   }
  }
  const source=audio.createBufferSource(),gain=audio.createGain();
  source.buffer=buffer;source.loop=true;gain.gain.value=0;
  source.connect(gain);gain.connect(audio.destination);source.start();
  stoveAudio={gain,active:false};
 }
 if(stoveAudio&&stoveAudio.active!==active){
  stoveAudio.active=active;
  stoveAudio.gain.gain.setTargetAtTime(active?.32:0,audio.currentTime,.09);
 }
}
function ambience(){
 const active=inShop();
 updateStoveSound(active&&!muted);
 lamps.canvas.hidden=stoveLight.canvas.hidden=!active;
 if(active){
  const t=reducedMotion?0:performance.now()/1000;
  lamps.clearRect(0,0,800,152);
  lantern(142,.032*Math.sin(t*1.65));
  lantern(659,.032*Math.sin(t*1.39));
  hearth(t);
 }
 setTimeout(ambience,active&&!reducedMotion?40:100);
}
ambience();
// Cover coordinates match the 910 × 1728 painting.
function animateCover(art){
 if(home.hidden)return;
 const layer=byId('coverMotion'), c=layer.getContext('2d');
 const {sin,cos,PI}=Math;
 function glow(x,y,r,color,alpha){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');
  c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 function light(t){
  c.save();c.globalCompositeOperation='screen';
  glow(851,405,101,'#ffb435',.32+.08*sin(4*t)+.04*sin(9*t));
  glow(470,585,308,'#ffbd4b',.1+.085*sin(1.7*t));
  for(const [x,y,phase] of [[260,382,0],[694,831,2.2],[463,274,4],[785,1164,3.1],[128,1336,5]]){
   const k=Math.max(0,cos(t+phase))**16;
   glow(x,y,48,'#ffb338',k*.85);
   c.save();c.translate(x,y);c.rotate(.22*sin(t));
   for(let j=0;j<2;j++){
    c.rotate(PI/2);c.scale(1,.09);glow(0,0,31,'#fffada',k);c.scale(1,1/.09);
   }
   c.restore();
  }
  c.save();c.beginPath();c.arc(454,661,293,0,PI*2);c.clip();
  const x=(t+1)%7*340-300;
  const shine=c.createLinearGradient(x,600,x+208,681);
  shine.addColorStop(0,'transparent');shine.addColorStop(.55,'#fff0ad');shine.addColorStop(1,'transparent');
  c.globalAlpha=.17;c.fillStyle=shine;c.fillRect(150,360,610,600);
  for(let i=0;i<39;i++){
   const u=(t*.085+i*.618)%1;
   const px=195+i*137%515+14*sin(t+i),py=925-u*520;
   glow(px,py,4+i%6,'#ffb329',.67*sin(PI*u));
   glow(px,py,2.6,'#fffbc0',sin(PI*u));
  }
  c.restore();c.restore();
 }
 function steam(t){
  c.save();c.globalCompositeOperation='screen';
  for(let i=0;i<72;i++){
   const u=(i/72+t*.32)%1;
   const x=398+u*56+(10+12*u)*sin(14*u-.95*t)+7*sin(26*u-2*t+i%3);
   glow(x,1009-u*203,12+u*28,'#fff0cf',.105*sin(PI*u)**.6);
  }
  c.restore();
 }
 // The upper lid closes quickly, then opens more slowly.
 function lid(x,y,w,h,angle,k){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);
  const edge=-1.45+2.65*k;
  const skin=c.createLinearGradient(0,-1,0,.65);
  skin.addColorStop(0,'#743119');skin.addColorStop(.45,'#be6031');skin.addColorStop(1,'#ee9955');
  c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(0,-1.68,1,0);
  c.quadraticCurveTo(0,edge,-1,0);c.fillStyle=skin;c.fill();
  c.beginPath();c.moveTo(-1.07,-.03);c.quadraticCurveTo(0,edge,1,0);
  c.quadraticCurveTo(0,edge+.52,-1.07,-.03);c.fillStyle='#391609';c.fill();
  c.restore();
 }
 function blink(t){
  const u=t%13;
  for(const start of [1.5,5.9,6.32,11]){
   const d=u-start;
   if(d<0||d>.29)continue;
   const k=Math.min(1,d/.085,(.29-d)/.16);
   lid(254,920,27,12,-.2,k);lid(319,899,16,12,-.52,k);
  }
 }
 // Project narrow paper strips around the diagonal spine. The outer
 // edge leads the fold and the page casts a moving shadow below it.
 function page(t){
  const p=((t+4.3)%7)/1.85;
  if(p>=1)return;
  const a=PI*p*p*(3-2*p),lift=sin(a);
  c.save();c.globalAlpha=Math.min(1,p*10,(1-p)*9);
  function point(u){
   const b=a+.45*lift*u;
   return [687+u*(126*cos(b)+4)-22*u*sin(b),1450+u*(20*cos(b)-7)-121*u*sin(b)-12*sin(PI*u)];
  }
  c.save();c.transform(1,.15,-.95,1,687,1450);
  glow(64*cos(a),-42,74,'#431a06',.48*lift);c.restore();
  for(let i=0;i<100;i++){
   const u=i/100,[x,y]=point(u),[X,Y]=point(u+.01);
   const back=a+.9*lift*u>PI/2;
   c.save();
   c.transform((X-x)*1.32,(Y-y)*1.32, .91,-.95,x,y);
   // Paint the illustrated side from the existing open book.
   c.beginPath();c.rect(0,0,1,98);c.clip();
   c.fillStyle='#efbb76';c.fillRect(0,0,1,98);
   const sx=back?685-114*u:692+122*u;
   const sy=1439+(back?-21:17)*u-9*sin(PI*u);
   const dx=back?-1.14:1.22,dy=back?-.21:.17;
   const tx=back?.87+.34*u:.87-.22*u,ty=back?-.78+.19*u:-.78-.09*u;
   const det=ty*dx-tx*dy;
   c.transform(ty/det,-dy/det,-tx/det,dx/det,0,0);
   c.drawImage(art,-sx,-sy);
   c.restore();
   c.save();c.transform((X-x)*1.35,(Y-y)*1.35,.91,-.95,x,y);
   c.fillStyle=back?'rgba(255,222,150,.24)':'rgba(91,35,7,'+(.32*lift)+')';
   c.fillRect(0,0,1,98);c.restore();
  }
  c.restore();
 }
 // Continue the wooden wall behind the hanging cloth, above the mirror.
 c.save();
 c.beginPath();c.moveTo(0,148);c.lineTo(116,148);c.lineTo(155,101);
 c.lineTo(751,101);c.lineTo(799,154);c.lineTo(910,154);
 c.lineTo(910,277);c.lineTo(0,277);c.closePath();c.clip();
 for(let i=0;i<7;i++)c.drawImage(art,476,1148,126,166,i*130,99,130,180);
 c.restore();
 c.drawImage(banners,75,56);
 // Feather the new instruction into the wood grain beneath it.
 for(let i=0;i<26;i++){
  c.globalAlpha=Math.min(1,i*i/360);
  c.drawImage(art,164+i,1624+i,596-2*i,100-2*i,164+i,1480+i,596-2*i,108-2*i);
 }
 for(let i=0;i<12;i++){
  c.globalAlpha=1/(12-i);
  c.drawImage(art,276+i,1628+i,360-2*i,66-2*i,276+i,1566+i,360-2*i,66-2*i);
 }
 c.textAlign='center';c.fillStyle='#ffda98';c.font='30px KaiTi, STKaiti, serif';
 c.fillText('轻 触 画 面　 入 铺 寻 方',455,1610,307);
 const epoch=performance.now();
 let last=-100;
 function tick(now){
  if(home.hidden)return;
  if(!reducedMotion)requestAnimationFrame(tick);
  if(now-last<30)return;
  last=now;
  const t=(now-epoch)/1000;
  c.clearRect(0,278,910,1202);
  if(!reducedMotion){light(t);steam(t);blink(t);page(t);}
 }
 tick(epoch);
 art.style.visibility='visible';
}
imageReady(byId('coverArt')).then(()=>animateCover(byId('coverArt'))).catch(()=>{byId('coverArt').style.visibility='visible'});
