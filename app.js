const items=[{"name": "朱砂露", "g": 0, "i": 0, "x": 140, "y": 158, "w": 81, "h": 102, "asset": "./assets/img_24.webp"}, {"name": "青玉露", "g": 0, "i": 1, "x": 235, "y": 148, "w": 83, "h": 107, "asset": "./assets/img_25.webp"}, {"name": "琥珀酒", "g": 0, "i": 2, "x": 322, "y": 146, "w": 84, "h": 110, "asset": "./assets/img_26.webp"}, {"name": "紫晶", "g": 1, "i": 0, "x": 507, "y": 154, "w": 39, "h": 99, "asset": "./assets/img_27.webp"}, {"name": "湖蓝", "g": 1, "i": 1, "x": 557, "y": 151, "w": 36, "h": 102, "asset": "./assets/img_28.webp"}, {"name": "松绿", "g": 1, "i": 2, "x": 603, "y": 144, "w": 40, "h": 110, "asset": "./assets/img_29.webp"}, {"name": "暖金", "g": 1, "i": 3, "x": 653, "y": 146, "w": 40, "h": 108, "asset": "./assets/img_30.webp"}, {"name": "杏仁膏", "g": 2, "i": 0, "x": 102, "y": 326, "w": 104, "h": 71, "asset": "./assets/img_31.webp"}, {"name": "桃脂", "g": 2, "i": 1, "x": 204, "y": 304, "w": 96, "h": 94, "asset": "./assets/img_32.webp"}, {"name": "紫苏膏", "g": 2, "i": 2, "x": 313, "y": 299, "w": 94, "h": 101, "asset": "./assets/img_33.webp"}, {"name": "细颈瓶", "g": 3, "i": 0, "x": 503, "y": 292, "w": 65, "h": 107, "asset": "./assets/img_34.webp"}, {"name": "葫芦瓶", "g": 3, "i": 1, "x": 589, "y": 290, "w": 80, "h": 111, "asset": "./assets/img_35.webp"}, {"name": "方瓷瓶", "g": 3, "i": 2, "x": 665, "y": 294, "w": 85, "h": 108, "asset": "./assets/img_36.webp"}, {"name": "寿桃", "g": 4, "i": 0, "x": 89, "y": 459, "w": 91, "h": 70, "asset": "./assets/img_37.webp"}, {"name": "层糕", "g": 4, "i": 1, "x": 202, "y": 464, "w": 84, "h": 67, "asset": "./assets/img_38.webp"}, {"name": "芝麻饼", "g": 4, "i": 2, "x": 303, "y": 474, "w": 83, "h": 55, "asset": "./assets/img_39.webp"}, {"name": "蓝纹袋", "g": 5, "i": 0, "x": 438, "y": 455, "w": 110, "h": 79, "asset": "./assets/img_40.webp"}, {"name": "粉纹袋", "g": 5, "i": 1, "x": 547, "y": 455, "w": 114, "h": 79, "asset": "./assets/img_41.webp"}, {"name": "薰衣草", "g": 6, "i": 0, "x": 154, "y": 588, "w": 115, "h": 103, "asset": "./assets/img_42.webp"}, {"name": "玫瑰", "g": 6, "i": 1, "x": 282, "y": 588, "w": 115, "h": 103, "asset": "./assets/img_43.webp"}, {"name": "桂花", "g": 6, "i": 2, "x": 414, "y": 588, "w": 115, "h": 103, "asset": "./assets/img_44.webp"}, {"name": "茉莉", "g": 6, "i": 3, "x": 547, "y": 588, "w": 115, "h": 103, "asset": "./assets/img_45.webp"}, {"name": "薄荷", "g": 7, "i": 0, "x": 732, "y": 595, "w": 120, "h": 95, "asset": "./assets/img_46.webp"}, {"name": "甘草片", "g": 7, "i": 1, "x": 873, "y": 598, "w": 118, "h": 94, "asset": "./assets/img_47.webp"}, {"name": "枸杞", "g": 7, "i": 2, "x": 1008, "y": 602, "w": 117, "h": 90, "asset": "./assets/img_48.webp"}, {"name": "菊花", "g": 7, "i": 3, "x": 1149, "y": 599, "w": 120, "h": 94, "asset": "./assets/img_49.webp"}, {"name": "黄芪片", "g": 7, "i": 4, "x": 1285, "y": 602, "w": 115, "h": 90, "asset": "./assets/img_50.webp"}];
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const help = document.getElementById('help');
const notice = document.getElementById('notice');
help.textContent='拖到缸口松手，或点材料再点缸口。寿桃主年长，层糕主成年，芝麻饼主童年。';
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
const background = load('./assets/img_51.webp');
items.forEach(item=>{
 item.image = load(item.asset);

});
function ready(i){return i?.complete && i.naturalWidth}
function paint(img,x,y,w,h){if(ready(img))ctx.drawImage(img,x,y,w,h)}
function color(item){return [
 ['#ef2440','#16cec9','#ffa519'],['#c436a6','#167af1','#79c938','#ff970a'],[],['#5193cb','#e6b64f','#3ebcad'],[],['#65afff','#ff91b4']
 ][item?.g]?.[item.i]||palette[0]}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function slot(x, y, index) {
 const width=173;
 round(x,y,width,154,14);
 const card=ctx.createLinearGradient(x,y,x+width,y+154);
 card.addColorStop(0,'#fff0c9');card.addColorStop(1,'#efc995');ctx.fillStyle=card;ctx.fill();
 ctx.strokeStyle='#9d5834';ctx.lineWidth=3;ctx.stroke();
 round(x+6,y+6,width-12,142,10);ctx.strokeStyle='#b37b4b99';ctx.lineWidth=1.6;ctx.stroke();
 ctx.fillStyle='#39251f';ctx.font='bold 32px serif';ctx.textAlign='center';ctx.fillText(labels[index],x+width/2,y+40);
 ctx.beginPath();ctx.moveTo(x+12,y+52);ctx.lineTo(x+width-12,y+52);ctx.stroke();
 const item=recipe[index];
 if(item && ready(item.image)){
  const scale=Math.min(90/item.image.naturalWidth,87/item.image.naturalHeight);
  const w=item.image.naturalWidth*scale,h=item.image.naturalHeight*scale;
  paint(item.image,x+(width-w)/2,y+105-h/2,w,h);
 }else{
  ctx.setLineDash([7,6]);round(x+48,y+65,77,69,9);ctx.strokeStyle='#a6775799';ctx.stroke();ctx.setLineDash([]);
 }
}
const water={x:994,y:407,rx:148,ry:13};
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
  ctx.strokeStyle=j%2?'#fff6cc90':'#ffc969b8';ctx.lineWidth=1.7;ctx.stroke();
 }
 ctx.beginPath();ctx.ellipse(px,py+2,16,3,0,0,7);ctx.fillStyle='#562114aa';ctx.fill();
 ctx.restore();
 ctx.save();ctx.translate(px,py);ctx.rotate(.22+.24*Math.cos(angle));
 ctx.lineCap='round';
 for(const [w,c,offset] of [[16,'#552417',0],[11,'#c48241',0],[3,'#ffda90',-3]]){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(offset,-6);ctx.lineTo(offset,-134);ctx.stroke()
 }
 ctx.fillStyle='#ffd77a';ctx.fillRect(-8,-127,16,5);ctx.fillRect(-8,-118,16,2);
 ctx.restore();
 ctx.save();surface();
 ctx.beginPath();ctx.ellipse(px,py+1,10,4,0,0,7);ctx.fillStyle='#f7be7366';ctx.fill();
 for(let j=0;j<2;j++){
  ctx.beginPath();ctx.ellipse(px,py,12+12*j,2+2*j,0,.06,3.12);ctx.strokeStyle='#fff2b9';ctx.lineWidth=1.6;ctx.stroke()
 }
 ctx.restore()
}

function pool(){
 const current=recipe[0]||recipe.find(Boolean);
 ctx.save();surface();
 const liq=ctx.createLinearGradient(994,394,994,422);
 liq.addColorStop(0,'#25151e');liq.addColorStop(1,current?color(current):'#60353b');ctx.fillStyle=liq;ctx.fillRect(842,392,310,35);
 if(afterglow){
  const t=(performance.now()-afterglow.time)/770;
  if(t<1){
   ctx.beginPath();ctx.ellipse(994,409,17+t*123,1.6+t*8,0,0,7);ctx.strokeStyle='#ffe7b7';ctx.globalAlpha=1-t;ctx.lineWidth=3;ctx.stroke();
  } else afterglow=null;
 }
 ctx.restore();
}
function overVat(x,y){return x>=743&&x<=1245&&y>=305&&y<=580}
function ring(){
 ctx.save();ctx.beginPath();ctx.ellipse(994,371,218,27,0,0,Math.PI*2);ctx.shadowColor='#a6ffad';ctx.shadowBlur=16;ctx.strokeStyle='#cef2ab';ctx.lineWidth=4;ctx.stroke();ctx.restore();
}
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
let found={},persistent=true;
try{found=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{persistent=false}
function remember(i){
 found[i]=recipe.map(o=>o.name);
 try{localStorage.setItem(storageKey,JSON.stringify(found))}catch{persistent=false}
}
// The album uses the actual full-body character silhouette, not a generic question mark.
function browse(){
 if(dragged||animation||stir||(!scene.hidden&&!scene.classList.contains('shown')))return;
 help.hidden=true;
 stopLine();album.hidden=false;
 grid.replaceChildren();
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
  const pic=document.createElement('img');pic.src=characterAsset(i);pic.alt='';pic.decoding='async';
  const badge=document.createElement('span');badge.className='cardLabel';badge.textContent=known?cast[i][0]:'？';
  cell.append(pic,badge);
  cell.onclick=()=>{
   for(const c of grid.children){c.classList.remove('active');c.setAttribute('aria-pressed','false')}
   cell.classList.add('active');cell.setAttribute('aria-pressed','true');
   const previous=known?records[i].map((name,g)=>items.find(o=>o.g===g&&o.name===name)?.i):[];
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
 const task=(img.decode?img.decode():new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail})).then(()=>img).catch(()=>{assetCache.delete(src);return null});
 assetCache.set(src,task);
 return task;
}
const stageWarm=()=>Promise.all(['./assets/img_01.webp','./assets/img_02.webp',characterAsset(5)].map(warm));
function warmEnding(){
 if(recipe.every(Boolean))warm(characterAsset(result()));
}
function nextPaint(){return Promise.race([new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))),pause(100)])}

async function waitMotion(el,name,ms){
 if(!el.getAnimations)return pause(ms);
 const motion=el.getAnimations().find(a=>a.animationName===name||a.transitionProperty===name);
 if(!motion)return pause(ms);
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
 if(actor.decode)await actor.decode().catch(()=>{});
}
function abortReveal(){
 stopLine();scene.hidden=true;scene.className='';actor.removeAttribute('src');book.hidden=false;tips.hidden=false;
 currentEnding=-1;announce('素材加载失败，请再点一次开始搅拌');render();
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
 scene.className='sip-ready';scene.hidden=false;
 await pause(220);
 sayLine(5,dialog.textContent,'sip');
 // Give the line time to begin with the bowl down, then raise it smoothly.
 await pause(reducedMotion?180:1050);
 scene.className='drink';
 await waitMotion(actor,'sip16',1600);
 const door=scene.querySelector('#doors i');
 scene.classList.add('sealed');
 await waitMotion(door,'transform',540);
 const next=await Promise.race([nextReady,pause(5000).then(()=>null)]);
 if(!next){abortReveal();return}
 await prepareActor(i);
 setTitle(cast[i][0]);dialog.textContent=cast[i][1];
 await nextPaint();
 scene.className='opening';sound(true);
 await waitMotion(door,'transform',920);
 scene.className='shown';sayLine(i,cast[i][1],'ending');refreshActions();if(!demo)remember(i);
 again.hidden=false;byId("record").hidden=false;saveImg.hidden=false;shareBtn.hidden=false;
}
again.onclick=()=>{stopLine();demo=false;book.hidden=false;recipe.fill(null);afterglow=selected=null;scene.hidden=true;actor.removeAttribute('src');tips.hidden=false;saveImg.hidden=true;shareBtn.hidden=true;currentEnding=-1;render()};
function panel(x,y,w,h,r,a,b,edge){
 round(x,y,w,h,r);const grad=ctx.createLinearGradient(0,y,0,y+h);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=edge;ctx.stroke();
}
function label(str,x,y,n,c){
 ctx.font='bold '+n+'px serif';ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(str,x,y)
}
const wood=load('./assets/img_52.webp');
wood.onload=render;
const X=x=>594+x*800/1024,Y=y=>y*.86-540;
const tiers=[
 [149,345,[[63,489],[151,504],[238,516]],93],
 [512,522,[[378,645],[467,645],[557,645],[646,645]],94],
 [868,834,[[779,938],[864,958],[956,992]],85],
 [872,361,[[785,524],[876,507],[965,493]],105],
 [150,583,[[63,751],[152,741],[241,728]],93],
 [871,586,[[812,731],[937,746]],113],
 [150,827,[[53,1002],[120,980],[189,954],[258,931]],68],
 [512,340,[[368,465],[440,465],[512,465],[584,465],[656,465]],83]
];
labels.forEach((name,g)=>{
 const [lx,ly,spots,h]=tiers[g];
 items.filter(o=>o.g===g).forEach((o,i)=>{
 const [x,y]=spots[i],step=(spots[1][0]-spots[0][0])*.78;
 const k=Math.min((step+1)/o.w,h/o.h);
 o.w*=k;o.h*=k;o.step=step;
 o.x=X(x)-o.w/2;o.y=Y(y)-o.h;
 });
});
function cabinet(){
 ctx.setTransform(1,0,0,1,-594,540);
 ctx.fillStyle='#311920';ctx.fillRect(594,-540,800,1540);
 paint(wood,594,-540,800,1321);
 ctx.save();ctx.shadowColor='#331109';ctx.shadowBlur=6;ctx.shadowOffsetY=4;
 label('照 夜 作 坊',994,Y(152),61,'#ffe3a4');ctx.restore();
 tiers.forEach(([x,y],g)=>{
 const cx=X(x),cy=Y(y),on=recipe[g];
 panel(cx-59,cy-21,118,42,20,on?'#196862':'#853322',on?'#10403d':'#511923','#f3c477');
 label(labels[g],cx,cy+10,29,'#ffedba');
 });
 for(const o of items){
 if(o===dragged?.item||o===animation?.item)continue;
 ctx.beginPath();ctx.ellipse(o.x+o.w/2,o.y+o.h-1,o.w*.37,3,0,0,7);ctx.fillStyle='rgba(47,12,3,.38)';ctx.fill();
 }
 ctx.save();ctx.translate(994,580);ctx.scale(1.29,1.2);ctx.translate(-994,-580);ctx.save();ctx.shadowBlur=14;ctx.shadowColor='#ff9731';
 ctx.beginPath();ctx.ellipse(994,566,174,21,0,0,7);ctx.fillStyle='#301219';ctx.fill();ctx.restore();
 if(ready(background)){
 ctx.save();ctx.clip(new Path2D('M824 404 Q825 380 994 379 Q1164 382 1164 404 L1154 434 Q1192 424 1201 498 Q1196 525 1175 516 L1140 556 L1154 580 L872 580 L865 563 L842 549 L814 515 Q777 529 792 467 Q804 430 837 436Z'));
 ctx.drawImage(background,780,355,450,230,780,355,450,230);ctx.restore()}ctx.restore();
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
 ctx.save();ctx.translate(994,371);ctx.globalAlpha=Math.min(1,(1-p)*3);
 const tint=color(recipe[0]||{g:0,i:0});
 for(let j=0;j<2;j++){
 const v=p-j*.15;if(v<0)continue;
 ctx.beginPath();ctx.ellipse(0,0,13+112*v,2+8*v,0,0,7);ctx.strokeStyle='#ffe3bfab';ctx.lineWidth=2;ctx.stroke()}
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
 ctx.save();ctx.translate(0,-35);ctx.globalAlpha=Math.min(1,t*8, (1-t)*11);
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
  ctx.strokeStyle=c;ctx.lineWidth=item.g===5?12:9;ctx.stroke();ctx.strokeStyle='#ffffff90';ctx.lineWidth=2;ctx.stroke();
 }
 ctx.restore();
}
let audio,muted=false;
const music=document.getElementById('music'),toggle=document.getElementById('toggle');
music.volume=.45;
// Local Chinese voice tracks 0–20 match cast indices. Tracks 21–25 are idle remarks.
const player=new Audio();
player.preload='auto';
player.src='./assets/voice/5.mp3';
let activeLine=null;
function stopLine(kind){
 if(!activeLine||(kind&&activeLine.kind!==kind))return;
 const entry=activeLine;
 activeLine=null;
 clearTimeout(entry.timer);
 player.onplaying=player.onended=player.onerror=null;
 player.pause();
 music.volume=.45;
 dialog.removeAttribute('data-speaking');
}
function sayLine(index,text,kind,manual=false){
 if(muted){if(manual)announce('请先开启左上角声音');return}
 if(document.hidden)return;
 const id=kind==='nag'?21+remarks.indexOf(text):index;
 if(kind==='nag'&&id<21)return;
 stopLine();
 const entry=activeLine={kind};
 const finish=()=>{if(activeLine===entry)stopLine()};
 const fail=()=>{if(activeLine!==entry)return;finish();if(manual)announce('语音未能播放，请再试一次')};
 try{
  player.src='./assets/voice/'+id+'.mp3';
  player.onplaying=()=>{
   if(activeLine!==entry)return;
   music.volume=.13;
   if(kind==='ending')dialog.dataset.speaking='true';
  };
  player.onended=finish;
  player.onerror=fail;
  entry.timer=setTimeout(finish,8000);
  player.play()?.catch(fail);
 }catch{fail()}
}
function replayLine(){
 if(currentEnding>=0&&scene.classList.contains('shown')&&album.hidden)
  sayLine(currentEnding,cast[currentEnding][1],'ending',true);
}
dialog.onclick=replayLine;
dialog.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();replayLine()}};
window.addEventListener('pagehide',()=>stopLine());
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLine()});

const home=byId('home'),frameEl=byId('frame');
function enterWorkshop(){
 home.hidden=true;
 stageWarm();
 frameEl.classList.remove('landing');
 for(const el of [tips,book,canvas])el.inert=false;
}
for(const el of [tips,book,canvas])el.inert=true;
byId('homeBook').onclick=browse;
byId('begin').onclick=()=>{
 if(home.classList.contains('leaving'))return;
 unlockSound();
 home.classList.add('leaving');
 home.inert=true;
 if(reducedMotion)enterWorkshop();
 else setTimeout(enterWorkshop,330);
};
const muteKey='zhaoye.muted';
try{muted=localStorage.getItem(muteKey)==='1'}catch{}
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
  playing?.then(()=>{blocked=false;syncMusic()}).catch(err=>{
   if(err.name==='NotAllowedError'&&music.paused&&!muted){blocked=true;syncMusic()}
  });
 }catch{blocked=true;syncMusic()}
}
function unlockSound(){
 if(muted||document.hidden)return;
 playMusic();
 try{
  audio ||= new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
toggle.onclick=()=>{
 muted=!(muted||blocked);
 blocked=false;
 try{localStorage.setItem(muteKey,muted?'1':'0')}catch{}
 syncMusic();
 if(muted){stopLine();music.pause();audio?.suspend?.()}else unlockSound();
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
 ctx.save();ctx.translate(994+Math.sin(i*8.5)*(40+125*p),372-14*Math.cos(i)-p*(43+i%4*24));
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
 const current=dragged?.item||animation?.item;
 for(const item of items){
  if(item===current) continue;
  if(item===selected){
   ctx.save(); ctx.shadowColor='#f9d896';ctx.shadowBlur=20;
  }
  sprite(item,item.x+item.w/2,item.y+item.h/2);
  if(item===selected)ctx.restore();
 }
 ctx.save();ctx.translate(994,580);ctx.scale(1.29,1.2);ctx.translate(-994,-580);pool();
 if(stir){
  const q=Math.max(0,Math.min(1,(now-stir)/1900));
  mixPotion(q);
  if(q>=1){stir=0;reveal()}render()
 }
 ctx.restore();
 panel(594,582,800,419,0,'#602c1e','#271b23','#dd9952');labels.forEach((_,i)=>slot(624+189*(i%4),594+159*Math.floor(i/4),i));
 const filled=recipe.every(Boolean);
 panel(772,923,444,68,33,filled?'#cb492d':'#695155',filled?'#84221e':'#45333a','#deab68');
 ctx.save();ctx.translate(861,957);ctx.scale(.84,.84);ctx.translate(-1439,-841);spoon();ctx.restore();
 label('开始搅拌',1029,971,40,'#fff1c4');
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
     ctx.save();ctx.beginPath();ctx.rect(594,-540,800,915);ctx.clip();
     sprite(item,blend(a.x,994,p),blend(a.y,419,p)-165*Math.sin(Math.PI*p),p*2.4);
     ctx.restore();
    }else sprite(item,homeX,homeY,0,Math.min(1,(t-.73)*5));
   splash((t-.626)/.374);
   }else if(item.g===6){
    const k=Math.min(1,t/.18,(1-t)/.19);
    sprite(item,blend(t<.5?a.x:homeX,964,k),blend(t<.5?a.y:homeY,281,k),.42*k+.08*Math.sin(34*t));
    for(let i=0;i<5;i++){
     const p=(t-.12-i*.077)/.44;
     if(p<0||p>1)continue;
     ctx.save();ctx.translate(978+Math.sin(i*9+p*5)*45,280+91*p);ctx.rotate(i+p*5);
     ctx.scale(.6+.4*Math.sin(i+5*p),1);
     ctx.fillStyle=['#be8ef4','#ed294c','#ffbd27','#fff9da'][item.i];ctx.strokeStyle='#fff3cd';ctx.lineWidth=1;
     ctx.beginPath();ctx.moveTo(0,11);ctx.bezierCurveTo(-18,-3,-7,-16,0,-9);ctx.bezierCurveTo(10,-15,14,-1,0,11);ctx.fill();ctx.stroke();ctx.restore();
    }
   }else if(item.g===7){
    const k=Math.min(1,t/.2,(1-t)/.23);
    sprite(item,blend(t<.5?a.x:homeX,932,k),blend(t<.5?a.y:homeY,277,k),1.1*k+.04*Math.sin(t*41));
    if(t>.2&&t<.77)stream(item,(t-.2)/.57);
   }else if(t<.22){ const p=t/.22;sprite(item,blend(a.x,933,p),blend(a.y,264,p),p*1.82); }
   else if(t<.69){sprite(item,933,264,1.82);stream(item,(t-.22)/.47);}
   else{const p=(t-.69)/.31;sprite(item,blend(933,homeX,p),blend(264,homeY,p),1.82*(1-p));}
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
 return items.find(o=>Math.abs(x-o.x-o.w/2)<=o.step/2&&y>=o.y+o.h-108&&y<=o.y+o.h+9);
}
canvas.addEventListener('pointerdown',e=>{
 help.hidden=true;tips.setAttribute('aria-expanded','false');
 if(!home.hidden||scene.className==='loading'||!album.hidden||!scene.hidden||stir||dragged||e.pointerType==='mouse'&&e.button!==0)return;
 if(animation)return;
 // The previous pour has committed, so a new grab can interrupt the return.
 if(animation?.landed)animation=null;
 const [x,y]=point(e);
 if(selected&&overVat(x,y)){
  e.preventDefault();unlockSound();startPour(selected,933,264,true);return;
 }
 const item=hitTest(x,y);
 if(!item){
  if(x>770&&x<1218&&y>914){if(recipe.every(Boolean)){warmEnding();stir=performance.now();render();}else announce('先配齐底部八类材料');}
  else if(selected){selected=null;render();}
  return;
 }
 e.preventDefault();
 const cx=item.x+item.w/2,cy=item.y+item.h/2;
 dragged={item,x,y,startX:x,startY:y,offsetX:cx-x,offsetY:cy-y,id:e.pointerId,moved:false};
 selected=null;
 try{canvas.setPointerCapture(e.pointerId);}catch{}
 unlockSound();
 render();
});
window.addEventListener('pointermove',e=>{
 if(dragged?.id!==e.pointerId)return;
 e.preventDefault();
 [dragged.x,dragged.y]=point(e);
 dragged.moved ||= Math.hypot(dragged.x-dragged.startX,dragged.y-dragged.startY)>12;
 render();
},{passive:false});
function finish(e,cancelled=false){
 if(dragged?.id!==e.pointerId)return;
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
Promise.all([background,...items.map(i=>i.image)].map(i=>i.decode().catch(()=>{}))).then(render);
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
 try{return readBuildVersion(await miniTool.getLaunchOptions());}catch(e){return null;}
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
async function saveToAlbum(dataUrl){
 const miniTool=await getMiniToolForClient(9420,["saveImageToPhotosAlbum"]);
 if(!miniTool)return false;
 try{await miniTool.saveImageToPhotosAlbum({filePath:dataUrl});return true;}catch(e){return false;}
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
  if(!/cancel|取消/i.test(String(e?.errMsg||e?.message||e)))announce("暂时无法打开赞赏，请稍后再试");
  return false;
 }
}

// 结局纪念卡：合成一张含角色最终帧 + 名字 + 台词的竖图
function souvenirDataUrl(){
 const i=currentEnding;
 const name=(i>=0&&cast[i])?cast[i][0]:"照夜作坊";
 const line=(i>=0&&cast[i])?cast[i][1]:"";
 const c=document.createElement("canvas");
 c.width=800;c.height=1000;
 const g=c.getContext("2d");
 const grad=g.createLinearGradient(0,0,0,1000);
 grad.addColorStop(0,"#5a2018");grad.addColorStop(1,"#2a1410");
 g.fillStyle=grad;g.fillRect(0,0,800,1000);
 if(actor.complete&&actor.naturalWidth&&actor.naturalHeight){
  let n=Number(actor.dataset.frames)||1;
  if(!(n>=1&&n<=60))n=1;
  const fh=actor.naturalHeight/n,fw=actor.naturalWidth;
  const scale=Math.min(520/fw,560/fh);
  const dw=fw*scale,dh=fh*scale;
  g.drawImage(actor,0,actor.naturalHeight-fh,fw,fh,(800-dw)/2,60,dw,dh);
 }
 g.textAlign="center";
 g.fillStyle="#ffe3a4";g.font="bold 64px serif";g.fillText("照夜作坊",400,720);
 g.fillStyle="#fff1cc";g.font="bold 52px serif";g.fillText(name,400,800);
 if(line){g.fillStyle="#ffe1a2";g.font="30px serif";g.fillText(line,400,860);}
 g.fillStyle="#ceaf8f";g.font="24px serif";g.fillText("照夜图鉴 · 小红书小工具",400,940);
 return c.toDataURL("image/png");
}

// 事件绑定
saveImg.addEventListener("click",async function(){
 const ok=await saveToAlbum(souvenirDataUrl());
 if(!ok)announce("保存失败，请在小红书 App 内使用");
});
shareBtn.addEventListener("click",async function(){
 const ok=await shareCard();
 if(!ok)announce("分享失败，请在小红书 App 内使用");
});
rewardBtn.addEventListener("click",async function(){
 if(!window.xhs)return announce("试玩演示 · 不会发起支付");
 if(rewardBtn.disabled)return;
 rewardBtn.disabled=true;
 try{await rewardAuthor();}finally{rewardBtn.disabled=false;}
});
followBtn.addEventListener("click",function(){
 announce("小红书内点右上角「···」，再点作者旁的「关注」");
});

// 仅在结局页提供作者入口。关注沿用小红书菜单引导。
async function refreshActions(){
 if(!window.xhs){followBtn.hidden=rewardBtn.hidden=false;return;}
 followBtn.hidden=!window.xhs?.miniTool;
 rewardBtn.hidden=true;
 rewardBtn.hidden=!(await getMiniToolForClient(9533,["rewardAuthor"]));
}
window.addEventListener('load',()=>setTimeout(stageWarm,250),{once:true});
const demoRole=new URLSearchParams(location.search).get("demo");
let demo=demoRole==="1"||demoRole==="princess";
if(demoRole==="album"){
 const realFound=found;found={...found};
 for(const id of [6,10,15,18,3,20]){
  const r=endingRules.find(row=>row[0]===id),v=r[3],values=[v[0],v[1],v[2],v[3],r[1][0],r[2][0],v[4],v[5]];
  if(resolveRecipe(values)===id)found[id]=values.map((n,g)=>items.find(o=>o.g===g&&o.i===n).name);
 }
 browse();found=realFound;
}
if(demo){
 enterWorkshop();
 (demoRole==="princess"?[0,0,1,0,1,1,1,3]:[2,3,1,2,0,1,2,1]).forEach((n,g)=>recipe[g]=items.find(o=>o.g===g&&o.i===n));
 reveal();
}

// Two small transparent canvases keep idle animation separate from the shelves.
function effectLayer(width,height,top,left){
 const el=document.createElement('canvas');
 el.width=width;el.height=height;el.setAttribute('aria-hidden','true');
 el.style.cssText='position:absolute;pointer-events:none;left:'+left/8+'%;top:'+top/15.4+'%;width:'+width/8+'%;height:'+height/15.4+'%';
 canvas.after(el);
 return el.getContext('2d');
}
const lamps=effectLayer(800,236,0,0),flames=effectLayer(480,100,1021,160);
function lantern(x,top,w,h,angle){
 const c=lamps;
 c.save();c.scale(800/1024,.86);c.translate(x,top);
 const shape=new Path2D('M-21 -10 H21 V3 Q49 7 49 30 V72 Q49 91 21 96 V115 H-21 V96 Q-49 91 -49 72 V30 Q-49 7 -21 3Z');
 c.scale(w/100,h/125);
 c.fillStyle='#441911';c.fill(shape);c.fillRect(-10,108,20,90);
 c.rotate(angle);
 c.save();c.clip(shape);c.drawImage(wood,x-w/2,top-h*.08,w,h,-50,-10,100,125);c.restore();
 c.fillStyle='#ef9519';c.fillRect(-2,108,4,19);
 c.fillStyle='#cc300e';c.beginPath();c.moveTo(-6,127);c.lineTo(6,127);c.lineTo(11,190);c.lineTo(-11,190);c.fill();
 for(let j=-2;j<=2;j++){c.strokeStyle='#ff7434';c.beginPath();c.moveTo(j*2,128);c.lineTo(j*4,188);c.stroke()}
 c.fillStyle='#ffc34c';c.fillRect(-7,129,14,4);
 const glow=c.createRadialGradient(0,54,4,0,54,93);
 glow.addColorStop(0,'#fff4a561');glow.addColorStop(1,'#ff620000');
 c.fillStyle=glow;c.fillRect(-97,-40,194,194);c.restore();
}
function hearth(t){
 const c=flames;
 c.clearRect(0,0,480,100);
 c.save();c.globalCompositeOperation='lighter';
 const light=c.createRadialGradient(240,98,0,240,98,164);
 light.addColorStop(0,'rgba(255,100,0,'+(.24+.05*Math.sin(t*8))+')');light.addColorStop(1,'#ff450000');
 c.fillStyle=light;c.fillRect(0,0,480,100);
 const fire=c.createLinearGradient(0,100,0,48);
 fire.addColorStop(0,'#ffcc49b8');fire.addColorStop(.45,'#ff65008c');fire.addColorStop(1,'#ff420000');
 c.fillStyle=fire;
 for(let j=0;j<17;j++){
  const x=102+j*17,p=t*6+j*4,h=30+10*Math.sin(p)+9*Math.sin(p*1.68),d=9*Math.sin(p*.73);
  c.beginPath();c.moveTo(x-11,101);c.bezierCurveTo(x-17,91,x+d,90,x+d,100-h);
  c.bezierCurveTo(x+d+5,99-h*.48,x+19,88,x+11,101);c.fill();
 }
 for(let j=0;j<7;j++){
  const u=(t*.65+j*.73)%1;c.fillStyle='rgba(255,180,58,'+(1-u)+')';
  c.beginPath();c.arc(113+j*41+7*Math.sin(t*3+j),96-80*u,2-u,0,7);c.fill();
 }
 c.restore();
}
function inShop(){return home.hidden&&scene.hidden&&album.hidden&&!document.hidden&&scene.className!=='loading'}
function ambience(){
 if(!inShop()||!ready(wood)){setTimeout(ambience,450);return}
 const t=performance.now()/1000;
 lamps.clearRect(0,0,800,236);
 lantern(201,76,76,103,.058*Math.sin(t*1.65));
 lantern(849,38,100,125,.062*Math.sin(t*1.39+1.3));
 hearth(t);
 setTimeout(ambience,50);
}
if(!reducedMotion)ambience();
const nag=document.createElement('div');
nag.id='nag';nag.hidden=true;canvas.after(nag);
const remarks=['怎么还没配完？磨磨蹭蹭的！','唉……药都快熬干了！','可别把我变成妖怪！','挑仔细点，我就这一张脸！'];
let line=0,nagTimer;
function deferNag(ms=5000){
 stopLine("nag");clearTimeout(nagTimer);nag.hidden=true;nagTimer=setTimeout(promptGranny,ms);
}
function promptGranny(){
 if(!inShop()||!help.hidden||dragged||animation||stir||recipe.every(Boolean)){deferNag();return}
 nag.textContent=remarks[line++%remarks.length];nag.hidden=false;
 sayLine(5,nag.textContent,"nag");
 nagTimer=setTimeout(()=>deferNag(6500),4100);
}
window.addEventListener('pointerdown',()=>deferNag(),true);
document.addEventListener('visibilitychange',()=>deferNag());
deferNag();
