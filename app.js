const items=[{"name":"朱砂露","g":0,"i":0,"x":140,"y":158,"w":81,"h":102,"asset":"./assets/shop/0-0.webp"},{"name":"青玉露","g":0,"i":1,"x":235,"y":148,"w":83,"h":107,"asset":"./assets/shop/0-1.webp"},{"name":"琥珀酒","g":0,"i":2,"x":322,"y":146,"w":84,"h":110,"asset":"./assets/shop/0-2.webp"},{"name":"紫晶","g":1,"i":0,"x":507,"y":154,"w":39,"h":99,"asset":"./assets/shop/1-0.webp"},{"name":"湖蓝","g":1,"i":1,"x":557,"y":151,"w":36,"h":102,"asset":"./assets/shop/1-1.webp"},{"name":"松绿","g":1,"i":2,"x":603,"y":144,"w":40,"h":110,"asset":"./assets/shop/1-2.webp"},{"name":"暖金","g":1,"i":3,"x":653,"y":146,"w":40,"h":108,"asset":"./assets/shop/1-3.webp"},{"name":"杏仁膏","g":2,"i":0,"x":102,"y":326,"w":104,"h":71,"asset":"./assets/shop/2-0.webp"},{"name":"桃脂","g":2,"i":1,"x":204,"y":304,"w":96,"h":94,"asset":"./assets/shop/2-1.webp"},{"name":"紫苏膏","g":2,"i":2,"x":313,"y":299,"w":94,"h":101,"asset":"./assets/shop/2-2.webp"},{"name":"细颈瓶","g":3,"i":0,"x":503,"y":292,"w":65,"h":107,"asset":"./assets/shop/3-0.webp"},{"name":"葫芦瓶","g":3,"i":1,"x":589,"y":290,"w":80,"h":111,"asset":"./assets/shop/3-1.webp"},{"name":"方瓷瓶","g":3,"i":2,"x":665,"y":294,"w":85,"h":108,"asset":"./assets/shop/3-2.webp"},{"name":"寿桃","g":4,"i":0,"x":89,"y":459,"w":91,"h":70,"asset":"./assets/shop/4-0.webp"},{"name":"层糕","g":4,"i":1,"x":202,"y":464,"w":84,"h":67,"asset":"./assets/shop/4-1.webp"},{"name":"芝麻饼","g":4,"i":2,"x":303,"y":474,"w":83,"h":55,"asset":"./assets/shop/4-2.webp"},{"name":"蓝纹袋","g":5,"i":0,"x":438,"y":455,"w":110,"h":79,"asset":"./assets/shop/5-0.webp"},{"name":"粉纹袋","g":5,"i":1,"x":547,"y":455,"w":114,"h":79,"asset":"./assets/shop/5-1.webp"},{"name":"薰衣草","g":6,"i":0,"x":154,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-0.webp"},{"name":"玫瑰","g":6,"i":1,"x":282,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-1.webp"},{"name":"桂花","g":6,"i":2,"x":414,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-2.webp"},{"name":"茉莉","g":6,"i":3,"x":547,"y":588,"w":115,"h":103,"asset":"./assets/shop/6-3.webp"},{"name":"薄荷","g":7,"i":0,"x":732,"y":595,"w":120,"h":95,"asset":"./assets/shop/7-0.webp"},{"name":"甘草片","g":7,"i":1,"x":873,"y":598,"w":118,"h":94,"asset":"./assets/shop/7-1.webp"},{"name":"枸杞","g":7,"i":2,"x":1008,"y":602,"w":117,"h":90,"asset":"./assets/shop/7-2.webp"},{"name":"菊花","g":7,"i":3,"x":1149,"y":599,"w":120,"h":94,"asset":"./assets/shop/7-3.webp"},{"name":"黄芪片","g":7,"i":4,"x":1285,"y":602,"w":115,"h":90,"asset":"./assets/shop/7-4.webp"}];
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
if(!ctx){document.getElementById('bootStatus').textContent='当前设备无法开启作坊，请升级 App 后重试';throw new Error('Canvas 2D unavailable');}
const help = document.getElementById('help');
const notice = document.getElementById('notice');
help.textContent='拖到药缸松手，或点材料再点药缸。点底栏查看材料。寿桃主年长，层糕主成年，芝麻饼主童年。蓝纹袋主男性，粉纹袋主女性。';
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
// Give the cover priority; the shelf artwork starts after the first cover paint.
const coverArt=byIdEarly('coverArt');
function byIdEarly(id){return document.getElementById(id)}
let startShopAssets;
const shopStart=new Promise(resolve=>{startShopAssets=resolve});
const releaseShop=()=>requestAnimationFrame(()=>requestAnimationFrame(startShopAssets));
if(coverArt.complete)releaseShop();else{
 coverArt.addEventListener('load',releaseShop,{once:true});
 coverArt.addEventListener('error',releaseShop,{once:true});
}
setTimeout(startShopAssets,1400);
function load(src){
 const img=new Image();
 if(src.startsWith('./assets/shop/'))shopStart.then(()=>{img.src=src});
 else img.src=src;
 return img;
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
const recipeTray={left:630,top:866,cell:72,bottom:978};
function slot(x,y,index){
 const center=x+recipeTray.cell/2;
 shopLabel(labels[index],center,y+18,22,'#f7d69d');
 const item=recipe[index];
 const ring=ctx.createLinearGradient(0,y+36,0,y+103);
 ring.addColorStop(0,'#f4c881');
 ring.addColorStop(.42,'#975c32');
 ring.addColorStop(1,'#d8a46c');
 ctx.beginPath();
 ctx.arc(center,y+70,32,0,Math.PI*2);
 ctx.fillStyle=ring;ctx.fill();
 ctx.beginPath();
 ctx.arc(center,y+70,28.5,0,Math.PI*2);
 ctx.fillStyle=item?'#51351f':'#292018';ctx.fill();
 ctx.lineWidth=1.2;ctx.strokeStyle='#160f09';ctx.stroke();
 if(item&&ready(item.image)){
  const scale=Math.min(45/item.image.naturalWidth,44/item.image.naturalHeight);
  const w=item.image.naturalWidth*scale,h=item.image.naturalHeight*scale;
  paint(item.image,center-w/2,y+70-h/2,w,h);
 }else{
  ctx.beginPath();
  for(let i=0;i<4;i++){
   const angle=i*Math.PI/2;
   ctx.ellipse(center+5*Math.cos(angle),y+70+5*Math.sin(angle),4,2.5,angle,0,Math.PI*2);
   ctx.closePath();
  }
  ctx.strokeStyle='#98704b';ctx.stroke();
 }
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
// 固定配方：按八个分类的最终材料计算，投放顺序及动画随机数不参与。
// 寿桃=年长、层糕=成年、芝麻饼=幼年；蓝袋=男性，粉袋=女性。
// 蘑菇精不具有人类年龄和性别，两个袋子都可以出现。
const endingRules=[
 [0,[1],[1],[0,0,1,0,1,3],-2], // 天命公主：必须紫晶+桃脂+玫瑰
 [1,[1],[0],[1,1,0,1,1,3],-1], // 逍遥王爷
 [2,[0],[1],[0,0,1,1,1,2],0], // 冒牌公主
 [3,[0,1,2],[1],[1,2,2,1,1,0],-1], // 蛤蟆公主
 [4,[1],[1],[0,0,1,0,2,2],0], // 灵狐美人
 [6,[1],[1],[0,1,1,1,3,3],0], // 普通小姐
 [7,[1,2],[1],[1,3,0,0,1,4],0], // 落魄格格
 [8,[0,1],[1],[2,3,0,2,2,4],0], // 乡下村姑
 [9,[2],[1],[0,1,0,0,3,1],0], // 小丫鬟
 [10,[1,2],[1],[1,2,1,0,0,0],0], // 采茶姑娘
 [11,[0,1],[1],[2,3,1,2,2,1],0], // 包子铺老板娘
 [12,[0],[1],[0,3,2,1,2,2],0], // 龅牙媒婆
 [13,[2],[0],[2,1,2,0,0,4],0], // 小乞丐
 [14,[0],[1],[1,1,0,0,0,4],0], // 百岁老太
 [15,[2],[1],[0,0,1,1,3,1],0], // 奶娃娃
 [16,[1],[1],[1,1,0,1,3,3],0], // 光头姑娘
 [17,[0,1],[0],[2,3,0,2,2,4],0], // 大力壮汉（现有男性年长形象用成熟男性）
 [18,[2],[0],[0,3,1,1,2,0],0], // 淘气男孩
 [19,[0,1],[0],[2,3,2,2,2,1],-1], // 猪妖
 [20,[0,1,2],[0,1],[1,2,2,0,0,4],-1], // 无性别蘑菇精
];
function resolveRecipe(values){
 const limits=[3,4,3,3,3,2,4,5];
 if(!Array.isArray(values)||values.length!==limits.length||values.some((v,i)=>!Number.isInteger(v)||v<0||v>=limits[i]))throw new Error('Invalid recipe');
 const [skin,eye,face,shape,age,sex,flower,herb]=values;
 const traits=[skin,eye,face,shape,flower,herb];
 const weights=[2,3,4,4,5,4];
 // 特殊身份需满足明确的材料线索，而非仅靠概率或固定偏置。
 const signatures={
  0:eye===0&&face===1&&flower===1,
  3:eye===2&&face===2&&(herb===0||flower===1),
  4:flower===2&&herb===2,
  16:face===0&&herb===3,
  19:shape===2&&face===2,
  20:face===2&&(herb===4||eye===2)
 };
 let best=-Infinity,winner=-1;
 for(const [id,ages,sexes,ideal,balance] of endingRules){
  if(!ages.includes(age)||!sexes.includes(sex)||signatures[id]===false)continue;
  let match=0,matched=0;
  for(let k=0;k<6;k++)if(traits[k]===ideal[k]){match+=weights[k];matched++;}
  const score=match+balance+(matched===6?100:0);
  // 分数相同使用角色编号决胜，规则重排不会改变同分结果。
  if(score>best||(score===best&&id<winner)){best=score;winner=id;}
 }
 if(winner<0)throw new Error('Unmatched recipe');
 return winner;
}
function result(){return resolveRecipe(recipe.map(x=>x.i))}
const byId=id=>document.getElementById(id);
const scene=byId('scene'),actor=byId('actor'),title=byId('title'),dialog=byId('dialog'),again=byId('again');
const saveImg=byId('saveImg'),shareBtn=byId('shareBtn'),rewardBtn=byId('reward'),followBtn=byId('follow');
let currentEnding=-1;
// Keep in sync with the creator portal's release setting for this package.
const rewardEnabledForRelease=true;
let endingActionsRequest=0;
const characterAsset=k=>k===5?'./assets/granny-atlas.webp':'./assets/hd/'+k+'.webp';
const album=byId('album'),grid=byId('grid'),detail=byId('detail');
const albumOrder=endingRules.map(rule=>rule[0]);
const albumKey='zhaoye.discoveries.11';
let found={},albumSaved=false,albumRead=false,albumWrite=Promise.resolve(),albumFocus=null;
const cloudCollection='zhaoye_album_v1';
const cloudPendingKey='zhaoye.album.cloud.pending.1';
let cloudBridge=null,cloudRead=false,cloudKnown={},cloudPending={},cloudTimer=null,cloudBusy=false;
let rankBridge=null,rankCache=null,rankBusy=false,rankReady=false;
const countFound=()=>albumOrder.filter(i=>Object.prototype.hasOwnProperty.call(found,i)).length;
const validRecord=row=>Array.isArray(row)&&row.length===8&&row.every(v=>typeof v==='string');
function albumStatus(){
 const status=byId('save'),count=countFound(),synced=cloudRead&&albumOrder.every(i=>!found[i]||cloudKnown[i]);
 status.hidden=false;
 status.textContent=synced?'图鉴已同步至账号':albumSaved?'图鉴已保存在本机':albumRead?'图鉴记录尚未确认保存':'当前环境仅保留本次收集记录';
 if(!count&&cloudRead)status.textContent='同账号可恢复收集进度';
}
function albumProgress(){
 const count=countFound();
 byId('count').textContent='已收集 '+count+' / '+albumOrder.length;
 byId('progressFill').style.width=(count/albumOrder.length*100)+'%';
 byId('progressTrack').setAttribute('aria-valuenow',String(count));
 albumStatus();
}
function remember(i){
 if(!albumOrder.includes(i))return;
 // Only unique characters count. Keep the first collected recipe for each.
 if(found[i]){scheduleCloud();return;}
 found[i]=recipe.map(o=>o.name);albumSaved=false;albumStatus();scheduleRankSubmit();
 albumWrite=albumWrite.then(async()=>{
  await albumInit;
  albumSaved=albumRead&&await containerSet(albumKey,found);
  albumStatus();scheduleCloud();
 }).catch(()=>{albumSaved=false;albumStatus()});
}
async function readCloudRecords(mt){
 const restore={},seen={};let cursor=null,pages=0;
 do{
  const payload={collection:cloudCollection,limit:20};if(cursor)payload.cursor=cursor;
  const r=await bridgeTimeout(mt.queryCloudStorage(payload));
  if(!r||!Array.isArray(r.items))throw new Error('cloud read failed');
  for(const row of r.items){
   const c=row&&row.content;
   if(c&&c.v===1&&albumOrder.includes(c.ending)&&validRecord(c.recipe)&&!restore[c.ending])restore[c.ending]=c.recipe;
  }
  cursor=r.nextCursor||null;
  if(cursor&&(seen[cursor]||++pages>100))throw new Error('cloud paging incomplete');
  if(r.hasMore===true&&!cursor)throw new Error('cloud paging incomplete');
  if(cursor)seen[cursor]=true;
 }while(cursor);
 return restore;
}
function absorbCloud(records){
 for(const i of albumOrder){if(records[i]){cloudKnown[i]=true;delete cloudPending[i];if(!found[i])found[i]=records[i]}}
}
async function persistPending(){if(albumRead)await containerSet(cloudPendingKey,cloudPending)}
function scheduleCloud(){
 if(!cloudRead||!cloudBridge)return;
 clearTimeout(cloudTimer);cloudTimer=setTimeout(syncCloud,1200);
}
async function syncCloud(){
 if(cloudBusy||!cloudRead||!cloudBridge)return;
 const ids=albumOrder.filter(i=>found[i]&&!cloudKnown[i]&&!cloudPending[i]);
 if(!ids.length){albumStatus();return}
 cloudBusy=true;
 try{
  const items=ids.map(i=>({content:{v:1,ending:i,recipe:found[i]}}));
  // Record outstanding writes before dispatch; unconfirmed writes are never blindly replayed.
  ids.forEach(i=>cloudPending[i]=true);await persistPending();
  const r=await bridgeTimeout(cloudBridge.addCloudStorage({collection:cloudCollection,items:items}));
  if(!r||!Array.isArray(r.data)||r.data.length!==ids.length)throw new Error('cloud result unknown');
  r.data.forEach((row,j)=>{const i=ids[j];if(row&&row.status==='SUCCESS'){cloudKnown[i]=true;delete cloudPending[i]}else if(row&&row.status==='FAILED'){delete cloudPending[i]}});
  if(ids.some(i=>cloudPending[i]))absorbCloud(await readCloudRecords(cloudBridge));
 }catch(e){
  if(e&&[1001,1002,1003,1006,10001,10003,2008,2009].includes(e.errCode))ids.forEach(i=>delete cloudPending[i]);
  if(e&&e.errCode===1006){cloudRead=false;cloudBridge=null}
  else if(cloudBridge){try{absorbCloud(await readCloudRecords(cloudBridge))}catch(error){}}
 }finally{cloudBusy=false;await persistPending();albumStatus()}
}
async function initCloud(){
 try{
  cloudBridge=await getMiniToolForClient(9510,['queryCloudStorage','addCloudStorage']);
  if(!cloudBridge)return;
  try{const pending=await containerGet(cloudPendingKey);if(pending&&typeof pending==='object')for(const i of albumOrder)if(pending[i]===true)cloudPending[i]=true}catch(e){}
  const records=await readCloudRecords(cloudBridge);
  absorbCloud(records);cloudRead=true;
  if(albumRead)albumSaved=await containerSet(albumKey,found);
  await persistPending();scheduleCloud();
 }catch(e){cloudRead=false;cloudBridge=null}
}
function buildAlbum(){
 grid.replaceChildren();
 for(const [j,i] of albumOrder.entries()){
  const known=Object.prototype.hasOwnProperty.call(found,i),cell=document.createElement('button');
  cell.type='button';cell.className=known?'known':'locked';
  cell.setAttribute('aria-label',known?cast[i][0]:'未解锁角色 '+(j+1));
  cell.setAttribute('aria-pressed','false');
  const pic=document.createElement('img');pic.src='./portraits/'+i+'.webp';pic.alt='';pic.decoding='async';
  const badge=document.createElement('span');badge.className='cardLabel';badge.textContent=known?cast[i][0]:'？';
  cell.append(pic,badge);
  cell.onclick=()=>{
   for(const c of grid.children){c.classList.remove('active');c.setAttribute('aria-pressed','false')}
   cell.classList.add('active');cell.setAttribute('aria-pressed','true');
   byId('detailTitle').textContent=known?cast[i][0]:'尚未解锁';
   const values=known?found[i].map((name,g)=>items.find(o=>o.g===g&&o.name===name)?.i):[];
   const valid=known&&values.length===8&&values.every(Number.isInteger)&&resolveRecipe(values)===i;
   detail.textContent=known?(valid?'曾用配方：'+found[i].join('、'):'旧版配方已调整；线索：'+cast[i][2]):'配出新的模样，即可点亮这张图鉴。';
  };
  grid.append(cell);
 }
 byId('detailTitle').textContent='变身图鉴';
 detail.textContent='收集不同配方的变身结果，点亮二十种模样。';
 albumProgress();
}
function browse(){
 if(!album.hidden||!home.hidden||!scene.hidden||dragged||animation||stir)return;
 albumFocus=document.activeElement;help.hidden=true;dismissTutorial();
 buildAlbum();album.hidden=false;byId('albumClose').focus();
 // Retry the optional ability probe only after a user opens the album.
 if(!rankReady)probeRank();
}
function closeAlbum(){
 album.hidden=true;
 if(albumFocus&&albumFocus.isConnected){albumFocus.focus();if(albumFocus.id==='book')albumFocus.blur();}
}
byId('book').onclick=browse;
byId('back').onclick=byId('albumClose').onclick=closeAlbum;
album.addEventListener('keydown',e=>{if(e.key==='Escape')closeAlbum()});
function isWebPreview(){return !(window.xhs&&window.xhs.miniTool)}
function hideRank(){
 rankReady=false;rankBridge=null;byId('rankOpen').hidden=!isWebPreview();byId('rankPanel').hidden=true;
}
async function probeRank(){
 if(isWebPreview()){byId('rankOpen').hidden=false;return}
 if(rankBusy||rankReady)return;
 rankBusy=true;
 try{
  const mt=await getMiniToolForClient(9510,['getMyRank','getRankList','submitScore']);
  if(!mt)return;
  const mine=await bridgeTimeout(mt.getMyRank({board:1,period:'all'}));
  if(!mine||!['EXACT','OVER_LIMIT','NO_SCORE','NOT_PARTICIPATING'].includes(mine.status))return;
  rankBridge=mt;rankReady=true;byId('rankOpen').hidden=false;scheduleRankSubmit();
 }catch(e){hideRank()}finally{rankBusy=false}
}
let rankSubmitTimer=null,rankSubmitInFlight=false,rankSubmittedScore=0;
function scheduleRankSubmit(){
 if(isWebPreview()||!countFound())return;
 clearTimeout(rankSubmitTimer);
 rankSubmitTimer=setTimeout(submitRankAutomatically,700);
}
async function submitRankAutomatically(){
 if(isWebPreview()||rankSubmitInFlight||!countFound())return;
 if(!rankReady||!rankBridge){probeRank();return;}
 const score=countFound();
 if(score<=rankSubmittedScore)return;
 rankSubmitInFlight=true;
 try{
  const r=await bridgeTimeout(rankBridge.submitScore({board:1,score:score}));
  if(!r||!Number.isFinite(r.score))throw new Error('rank submit result invalid');
  rankSubmittedScore=Math.max(rankSubmittedScore,r.score);
  rankCache=null;
  if(!byId('rankPanel').hidden)showRank(true);
 }catch(e){
  if(e&&e.errCode===1005)hideRank();
  else byId('rankStatus').textContent='收集进度暂未同步；重新进入游戏后会自动补交';
 }finally{
  rankSubmitInFlight=false;
  if(countFound()>rankSubmittedScore)scheduleRankSubmit();
 }
}
async function readRankList(mt){
 for(let n=0;n<4;n++){
  try{
   const list=await bridgeTimeout(mt.getRankList({board:1,period:'all'}));
   if(!list||!Array.isArray(list.data))throw new Error('rank list invalid');
   return list.data;
  }catch(e){if(!e||e.errCode!==2002||n===3)throw e;await pause(500*Math.pow(2,n))}
 }
}
function drawRankRows(list){
 const rows=byId('rankRows');while(rows.firstChild)rows.removeChild(rows.firstChild);
 for(const v of list){
  if(!v||!Number.isFinite(v.rank)||!Number.isFinite(v.score))continue;
  const row=document.createElement('div');row.className='rankRow';
  const rank=document.createElement('span');rank.className='rankNumber';rank.textContent=String(v.rank);
  const user=document.createElement('div');user.className='rankUser';
  const name=typeof v.nickname==='string'&&v.nickname.trim()?v.nickname:'匿名玩家';
  const avatar=document.createElement('span');avatar.className='rankAvatar';avatar.setAttribute('aria-hidden','true');avatar.textContent=Array.from(name)[0];
  // Current official leaderboard schema only guarantees nickname. Never collect or store profile data.
  const nickname=document.createElement('span');nickname.className='rankNick';nickname.textContent=name;
  const score=document.createElement('span');score.className='rankScore';score.textContent=String(v.score)+' / 20';
  user.append(avatar,nickname);row.append(rank,user,score);rows.appendChild(row);
 }
}
function printRank(result){
 drawRankRows(result.list);
 const mine=result.mine;
 byId('rankMine').textContent=countFound()+' / 20 · '+(mine.status==='EXACT'?'排名 '+mine.rank:mine.status==='OVER_LIMIT'?'排名 500+':'尚未上榜');
 byId('rankStatus').textContent=result.list.length?'':'暂时还没有玩家上榜';
 byId('rankSubmit').disabled=countFound()===0;
}
async function showRank(force){
 if(isWebPreview()){
  byId('rankPanel').hidden=false;byId('rankMine').textContent=countFound()+' / 20 · 榜单预览';
  drawRankRows([{rank:1,nickname:'示例玩家甲',score:20},{rank:2,nickname:'示例玩家乙',score:16},{rank:3,nickname:'示例玩家丙',score:12},{rank:4,nickname:'示例玩家丁',score:8},{rank:5,nickname:'示例玩家戊',score:5}]);byId('rankStatus').textContent='排版示例 · 非真实玩家及成绩';
  byId('rankSubmit').disabled=true;byId('rankNotice').textContent='真实榜单仅在小红书容器内可用。';return;
 }
 if(!rankReady||!rankBridge||rankBusy)return;
 const status=byId('rankStatus'),submit=byId('rankSubmit');
 byId('rankPanel').hidden=false;submit.disabled=true;
 byId('rankMine').textContent=countFound()+' / 20';
 if(!force&&rankCache&&Date.now()-rankCache.time<45000){printRank(rankCache);return}
 rankBusy=true;status.textContent='正在加载排行榜…';
 try{
  const [list,mine]=await Promise.all([readRankList(rankBridge),bridgeTimeout(rankBridge.getMyRank({board:1,period:'all'}))]);
  if(!mine||!['EXACT','OVER_LIMIT','NO_SCORE','NOT_PARTICIPATING'].includes(mine.status))throw new Error('rank status invalid');
  rankCache={list,mine,time:Date.now()};printRank(rankCache);
 }catch(e){
  if(e&&e.errCode===1005)hideRank();
  else{status.textContent='排行榜暂未加载，请稍后重试';submit.disabled=countFound()===0}
 }finally{rankBusy=false}
}
byId('rankOpen').onclick=()=>showRank(false);
byId('rankClose').onclick=()=>{byId('rankPanel').hidden=true};
byId('rankPanel').addEventListener('keydown',e=>{if(e.key==='Escape')byId('rankPanel').hidden=true});
if(isWebPreview()&&/(?:^|[?&])preview=rank(?:&|$)/.test(location.search)){window.addEventListener('DOMContentLoaded',()=>showRank(false),{once:true});}
// 成绩由图鉴解锁自动提交，不提供手动提交入口。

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
const stageWarm=()=>Promise.all(['./assets/stage-drink.webp','./assets/stage-reveal.webp',characterAsset(5)].map(warm));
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
// Draw a single painted pose at a time to keep the face and bowl sharp.
function playDrink(){
 const layer=byId('drinkPortrait');
 const c=layer.getContext('2d');
 if(!c||!actor.naturalWidth)return waitMotion(actor,'sip16',1850);
 const portrait=layer.parentElement.getBoundingClientRect();
 const density=Math.min(window.devicePixelRatio||1,2);
 layer.width=Math.max(1,Math.round(portrait.width*density));
 layer.height=Math.max(1,Math.round(portrait.height*density));
 c.setTransform(layer.width/624,0,0,layer.height/624,0,0);
 c.imageSmoothingEnabled=true;
 if('imageSmoothingQuality' in c)c.imageSmoothingQuality='high';
 layer.hidden=false;
 return new Promise(resolve=>{
  const start=performance.now(),length=1820;
  function drawFrame(now){
   const progress=Math.min(1,(now-start)/length);
   const pose=progress<.36?10*(1-Math.cos(Math.PI*progress/.36))/2:
    progress<.57?10:10+5*(1-Math.cos(Math.PI*(progress-.57)/.43))/2;
   const frame=Math.max(0,Math.min(15,Math.round(pose)));
   const tile=actor.naturalWidth/4;
   c.clearRect(0,0,624,624);
   c.save();
   c.translate(312,614);
   const lift=reducedMotion?0:Math.sin(Math.PI*progress);
   c.rotate(-.022*lift);c.scale(1+.018*lift,1+.018*lift);
   c.drawImage(actor,(frame%4)*tile,Math.floor(frame/4)*tile,tile,tile,-312,-614,624,624);
   c.restore();
   if(progress<1)requestAnimationFrame(drawFrame);
   else resolve();
  }
  requestAnimationFrame(drawFrame);
 });
}
function abortReveal(){
 stopLine();byId('drinkPortrait').hidden=true;scene.hidden=true;scene.className='';actor.removeAttribute('src');tips.hidden=false;
 currentEnding=-1;announce('素材加载失败，请再点一次开始搅拌');render();
}
async function reveal(){
 stopLine();
 const i=result();
 currentEnding=i;
 tips.hidden=true;again.hidden=true;saveImg.hidden=true;shareBtn.hidden=true;rewardBtn.hidden=true;
 byId('replayFollow').hidden=true;
 scene.className='loading';
 setTitle('服药中');dialog.textContent='可别把我变成妖怪！';
 // Decode both textures before use. The new character cannot flash through the closed doors.
 const nextReady=warm(characterAsset(i));
 const prepped=await Promise.race([stageWarm(),pause(8000).then(()=>null)]);
 if(!prepped||prepped.some(x=>!x)){abortReveal();return}
 await prepareActor(5);
 // Drink immediately on entry. Voice and the one-shot atlas begin together.
 scene.className='drink';scene.hidden=false;
 sayLine(5,dialog.textContent,'sip');
 await playDrink();
 const door=scene.querySelector('#doors');
 scene.classList.add('sealed');
 await waitMotion(door,'opacity',540);
 const next=await Promise.race([nextReady,pause(5000).then(()=>null)]);
 if(!next){abortReveal();return}
 byId('drinkPortrait').hidden=true;
 await prepareActor(i);
 setTitle(cast[i][0]);dialog.textContent=cast[i][1];
 await nextPaint();
 again.hidden=false;
 scene.className='opening shown';
 remember(i);
 refreshActions();
 sound(true);sayLine(i,cast[i][1],'ending');
}
// Official follow popup was retired 2026-11-30; no documented follow-state API.
// Following is optional and handled by the container's native menu.
again.onclick=()=>{
 stopLine();
 recipe.fill(null);
 afterglow=selected=null;
 scene.hidden=true;
 actor.removeAttribute('src');
 tips.hidden=false;
 saveImg.hidden=true;
 shareBtn.hidden=true;
 rewardBtn.hidden=true;
 currentEnding=-1;
 render();
};
function panel(x,y,w,h,r,a,b,edge){
 round(x,y,w,h,r);const grad=ctx.createLinearGradient(0,y,0,y+h);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=edge;ctx.stroke();
}
function label(str,x,y,n,c){
 ctx.font=n+'px "Zhaoye Calligraphy",serif';ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(str,x,y)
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
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.font=n+'px "Zhaoye Calligraphy",serif';ctx.fillText(text,x,y);ctx.restore();
}
// Both scenes use the same four cloth panels, rendered once at cover resolution.
// Each cloth hangs from its own loops, with open space between panels.
function makeBanner(letter){
 const sheet=document.createElement('canvas');
 sheet.width=164;sheet.height=218;
 const b=sheet.getContext('2d');
 const cloth=b.createLinearGradient(8,0,157,0);
 cloth.addColorStop(0,'#c9a673');
 cloth.addColorStop(.09,'#ead2a5');
 cloth.addColorStop(.55,'#f3dfb6');
 cloth.addColorStop(.94,'#e6c99a');
 cloth.addColorStop(1,'#af8856');
 b.fillStyle=cloth;
 for(const x of [28,120])b.fillRect(x,10,16,31);
 function outline(inset){
  b.beginPath();
  b.moveTo(8+inset,31+inset);
  b.lineTo(156-inset,31+inset);
  b.lineTo(156-inset,175-inset);
  b.bezierCurveTo(135,173-inset,126,195-inset,107,190-inset);
  b.bezierCurveTo(96,190-inset,97,202-inset,82,201-inset);
  b.bezierCurveTo(67,202-inset,68,190-inset,57,190-inset);
  b.bezierCurveTo(38,195-inset,29,173-inset,8+inset,175-inset);
  b.closePath();
 }
 b.shadowColor='#271108ba';b.shadowBlur=6;b.shadowOffsetY=4;
 outline(0);b.fill();
 b.shadowColor='transparent';
 b.save();b.clip();
 b.fillStyle='#70451919';
 for(let y=32;y<204;y+=3)b.fillRect(8,y,148,.65);
 for(let x=10;x<156;x+=4)b.fillRect(x,32,.55,172);
 for(const [inset,color,width] of [[2,'#8c5925',2],[5,'#cc9b47',2],[8,'#a07135',1]]){
  outline(inset);b.strokeStyle=color;b.lineWidth=width;b.stroke();
 }
 b.textAlign='center';b.textBaseline='middle';
 b.font='100px "Zhaoye Calligraphy",serif';
 b.fillStyle='#4e2716';b.fillText(letter,82,100,120);
 b.translate(82,178);
 b.strokeStyle='#ad7731';b.lineWidth=1.7;
 for(let petal=0;petal<6;petal++){
  b.rotate(Math.PI/3);b.beginPath();b.ellipse(7,0,5,2.6,0,0,Math.PI*2);b.stroke();
 }
 b.restore();
 for(const x of [13,151]){
  b.strokeStyle='#b28136';b.lineWidth=2;
  b.beginPath();b.moveTo(x,172);b.lineTo(x,194);b.stroke();
  b.fillStyle='#b38137';b.beginPath();b.moveTo(x,191);b.lineTo(x+5,211);b.lineTo(x-5,211);b.fill();
  b.strokeStyle='#efd293';b.lineWidth=1;
  for(let i=-2;i<=2;i++){
   b.beginPath();b.moveTo(x,193);b.lineTo(x+i*1.7,209);b.stroke();
  }
 }
 return sheet;
}
let banners=Array.from('照夜作坊',makeBanner);
const fontReady=document.fonts&&document.fonts.load
 ? document.fonts.load('30px "Zhaoye Calligraphy"').then(()=>{
  banners=Array.from('照夜作坊',makeBanner);
  render();
 }).catch(()=>{})
 : Promise.resolve();
function drawBanners(c,x,y,width,t){
 c.save();c.translate(x,y);c.scale(width/760,width/760);
 const rod=c.createLinearGradient(0,9,0,25);
 rod.addColorStop(0,'#4e2819');rod.addColorStop(.34,'#c38b4c');rod.addColorStop(1,'#522b18');
 c.fillStyle=rod;c.fillRect(20,9,720,16);
 banners.forEach((banner,i)=>{
  const phase=t*1.65-i*.72;
  const bend=reducedMotion?0:Math.sin(phase)*.031+Math.sin(phase*.62)*.013;
  c.save();c.translate(105+i*183,15);
  c.transform(1,0,bend,1,0,0);
  c.drawImage(banner,-82,-15);
  c.restore();
 });
 c.restore();
}
function cabinet(){
 ctx.setTransform(1,0,0,1,-594,540);
 ctx.fillStyle='#5c3824';ctx.fillRect(594,-540,800,1540);
 paint(wood,594,-540,800,1540);
 ctx.fillStyle='rgba(38,8,0,.16)';ctx.fillRect(594,-540,800,1540);

 tiers.forEach(function(t,g){
  const cx=X(t[0]),cy=Y(t[1]);paint(categoryPlaque,cx-57,cy,114,62);
  shopLabel(labels[g],cx,cy+43,24,'#54301b');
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
function dropHerbs(item,t){
 ctx.save();
 ctx.translate(0,62);
 ctx.globalAlpha=Math.min(1,t*8,(1-t)*11);
 for(let i=0;i<6;i++){
  const p=(t-i*.088)/.55;
  if(p<0||p>1)continue;
  ctx.save();
  ctx.translate(971+p*(24+37*Math.sin(i*7)),341+65*p*p);
  ctx.rotate(i+p*4);
  herb(item.i);
  ctx.restore();
 }
 ctx.restore();
}
function pourIntoVat(item,t,x,y,angle){
 const powder=item.g===5;
 const mouthX=x+Math.sin(angle)*item.h*.46;
 const mouthY=y-Math.cos(angle)*item.h*.46;
 const impactX=mouthX+16,impactY=water.y-3;
 const tint=powder?(item.i?'#e2aeb2':'#bfcddd'):color(item);
 ctx.save();
 if(powder){
  // The first grains spread out as they accelerate, then disappear below the rim.
  for(let i=0;i<54;i++){
   const age=(t-i*.011)/.38;
   if(age<0||age>1)continue;
   const seed=Math.sin(i*13.37);
   const px=mouthX+16*age+seed*(2+age*20);
   const py=mouthY+(impactY-mouthY)*age*age;
   ctx.globalAlpha=(.46+.28*Math.cos(i*7))*Math.min(1,(1-age)*8);
   ctx.fillStyle=i%6?tint:'#f3dfb1';
   ctx.beginPath();
   ctx.ellipse(px,py,.65+i%3*.32,.7+age*.55,seed,0,Math.PI*2);
   ctx.fill();
  }
 }else{
  const head=Math.min(1,t/.24);
  const tail=Math.max(0,(t-.72)/.28);
  if(head>tail){
   const flow=ctx.createLinearGradient(mouthX-3,0,impactX+7,0);
   flow.addColorStop(0,'#fff0c9');
   flow.addColorStop(.3,tint);
   flow.addColorStop(1,tint);
   ctx.beginPath();
   for(let i=0;i<=20;i++){
    const p=tail+(head-tail)*i/20;
    const px=mouthX+16*p+Math.sin(t*28+p*9)*p*1.7;
    const py=mouthY+(impactY-mouthY)*p*p;
    if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
   }
   ctx.lineCap='round';
   ctx.globalAlpha=.83;
   ctx.lineWidth=4.5-1.6*t;
   ctx.strokeStyle=flow;
   ctx.stroke();
   ctx.globalAlpha=.33;ctx.lineWidth=.95;ctx.strokeStyle='#fff4cb';ctx.stroke();
  }
 }
 // Perspective makes the rings narrow vertically and keeps the tint inside the water.
 ctx.globalAlpha=1;
 ctx.beginPath();ctx.ellipse(water.x,water.y,water.rx,water.ry,0,0,Math.PI*2);ctx.clip();
 for(let i=0;i<3;i++){
  const age=(t-.22-i*.15)/.58;
  if(age<=0||age>=1)continue;
  ctx.globalAlpha=(1-age)*(powder?.22:.55);
  ctx.beginPath();
  ctx.ellipse(impactX,impactY,6+age*43,2+age*8,0,0,Math.PI*2);
  ctx.strokeStyle=powder?tint:'#ffdcb1';
  ctx.lineWidth=1.25;ctx.stroke();
  if(powder){
   ctx.globalAlpha*=.45;ctx.fillStyle=tint;ctx.fill();
  }
 }
 ctx.restore();
}
let audio,muted=false;
const music=document.getElementById('music'),toggle=document.getElementById('toggle');
music.volume=.45;
// Local Chinese voice tracks 0–20 match cast indices. Tracks 21–25 are idle remarks.
const grannyVoice=new Audio();grannyVoice.preload='none';grannyVoice.src='./assets/voice/5.mp3';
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
 stageWarm();grannyVoice.preload='auto';
 frameEl.classList.remove('landing');
 for(const el of [tips,canvas])el.inert=false;
}
for(const el of [tips,canvas])el.inert=true;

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
 panel(605,856,778,132,23,'#5d3d27','#261b14','#d4a368');
 round(611,862,766,120,19);
 ctx.lineWidth=1.5;ctx.strokeStyle='#987048';ctx.stroke();
 for(const x of [618,1369]){
  for(const y of [871,973]){
   ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);
   ctx.fillStyle='#d9a76b';ctx.fill();
  }
 }
 labels.forEach((_,i)=>slot(recipeTray.left+i*recipeTray.cell,recipeTray.top,i));
 const filled=recipe.every(Boolean);
 panel(1220,866,153,112,13,filled?'#b47739':'#6d523a',filled?'#75411f':'#49301f','#d6a166');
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
   if(item.g===2||item.g===4||item.g===6||item.g===7)ring();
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
    if(t>.2&&t<.77)dropHerbs(item,(t-.2)/.57);
   }else{
    const powder=item.g===5;
    const x=powder?944:924,y=powder?370:351;
    const tilt=powder?2.05:1.96;
    const approach=Math.min(1,t/.23);
    const retreat=Math.max(0,(t-.75)/.25);
    const ease=p=>p*p*(3-2*p);
    const angle=tilt*ease(approach)*(1-ease(retreat));
    const px=retreat?blend(x,homeX,ease(retreat)):blend(a.x,x,ease(approach));
    const py=retreat?blend(y,homeY,ease(retreat)):blend(a.y,y,ease(approach));
    if(t>=.23&&t<.75)pourIntoVat(item,(t-.23)/.52,px,py,angle);
    sprite(item,px,py,angle);
   }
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
 if(!album.hidden||!home.hidden||scene.className==='loading'||!scene.hidden||stir||dragged||e.pointerType==='mouse'&&e.button!==0)return;
 if(animation&&!animation.landed)return;
 // The previous pour has committed, so a new grab can interrupt the return.
 if(animation&&animation.landed)animation=null;
 const [x,y]=point(e);
 if(y>=recipeTray.top&&y<=recipeTray.bottom&&x>=recipeTray.left&&x<recipeTray.left+recipeTray.cell*labels.length){
  const g=Math.floor((x-recipeTray.left)/recipeTray.cell);
  announce(recipe[g]?labels[g]+' · '+recipe[g].name:'尚缺'+labels[g]+'材料');
  render();return;
 }
 if(selected&&overVat(x,y)){
  e.preventDefault();unlockSound();startPour(selected,933,352,true);return;
 }
 const item=hitTest(x,y);
 if(!item){
  if(x>1220&&x<1376&&y>=856&&y<=988){if(recipe.every(Boolean)){warmEnding();stir=performance.now();render();}else{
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
shopStart.then(()=>Promise.race([Promise.all([background,wood,categoryPlaque,lanternSprite,ladleSprite].concat(items.map(i=>i.image)).map(imageReady)),pause(14000).then(()=>{throw new Error('asset timeout')})])).then(()=>{
 layoutItems();bootOK=true;beginButton.disabled=false;bootStatus.hidden=true;render();
 // Keep music at the home screen where autoplay is allowed, but do not compete with first-paint artwork.
 playMusic();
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
 let timer;
 try{
  const result=await Promise.race([
   miniTool.rewardAuthor(),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('reward timeout')),30000);})
  ]);
  if(result&&typeof result.errMsg==='string'&&result.errMsg.indexOf(':fail')>=0)throw result;
  return !!result&&result.errMsg==='rewardAuthor:ok';
 }catch(error){
  const message=String((error&&error.errMsg)||(error&&error.message)||error);
  if(!/cancel|取消/i.test(message))announce("小红书赞赏面板暂未加载，可关闭面板后再试");
  return false;
 }finally{
  clearTimeout(timer);
 }
}

// 结局纪念卡：合成一张含角色最终帧 + 名字 + 台词的竖图
async function souvenirDataUrl(){
 const i=currentEnding;
 if(i<0||!cast[i]||i===5)throw new Error('结局尚未就绪');
 const sources=await Promise.all([warm('./assets/stage-reveal.webp'),warm(characterAsset(i))]);
 if(!sources[0]||!sources[1])throw new Error('图片尚未加载完成');
 const c=document.createElement('canvas');c.width=640;c.height=1232;
 const g=c.getContext('2d');if(!g)throw new Error('图片生成失败');
 g.drawImage(sources[0],0,0,c.width,c.height);
 const portrait=byId('portrait');const top=parseFloat(portrait.style.top)/100;
 g.drawImage(sources[1],c.width*.1,c.height*top,c.width*.8,c.height*(80/192.5));
 g.textAlign='center';g.textBaseline='middle';g.font='bold '+(cast[i][0].length>5?30:37)+'px "Zhaoye Calligraphy",serif';
 g.fillStyle='#ffe5ac';g.shadowColor='#4a1107';g.shadowBlur=3;g.fillText(cast[i][0],320,94,274);g.shadowBlur=0;
 g.shadowColor='#321508';g.shadowBlur=4;
 g.fillStyle='#ffe1a2';g.font='23px "Zhaoye Calligraphy",serif';g.fillText(cast[i][1],320,1037,510);
 g.shadowBlur=0;g.font='23px "Zhaoye Calligraphy",serif';g.fillText('照夜作坊 · 变身留影',320,1170);
 const data=c.toDataURL('image/jpeg',.89);
 if(!data||data==='data:,')throw new Error('图片导出失败');
 return data;
}

// 事件绑定
saveImg.addEventListener("click",async function(){
 if(saveImg.disabled)return;saveImg.disabled=true;
 try{
  const image=await souvenirDataUrl();
  if(window.xhs){
   await saveToAlbum(image);announce("已保存到手机相册");
  }else{
   const link=document.createElement('a');
   link.href=image;link.download='照夜作坊-变身留影.jpg';
   document.body.append(link);link.click();link.remove();
  }
 }catch(error){const msg=String((error&&error.errMsg)||(error&&error.message)||error||"");announce(/cancel|取消/i.test(msg)?"已取消保存":/permission|authorize|权限|授权|denied/i.test(msg)?"保存失败，请允许小红书访问相册": "保存失败："+(msg.slice(0,50)||"请稍后再试"));}finally{saveImg.disabled=false;}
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

// Gift and share availability must not delay the core result actions.
async function refreshActions(){
 const request=++endingActionsRequest;
 followBtn.hidden=true;
 byId('replayFollow').hidden=!(window.xhs&&window.xhs.miniTool);
 rewardBtn.hidden=true;
 saveImg.lastChild.textContent="保存";
 saveImg.hidden=false;
 byId("actions").hidden=false;
 shareBtn.hidden=true;
 rewardBtn.hidden=true;
 byId('rankOpen').hidden=!(isWebPreview()||rankReady);
 if(!rankReady&&!isWebPreview())probeRank();
}
function bridgeTimeout(p){return Promise.race([p,pause(3500).then(function(){throw new Error('bridge timeout')})]);}
async function containerSet(key,value){
 try{const mt=await getMiniToolForClient(9460,['setStorage']);if(!mt)return false;const r=await bridgeTimeout(mt.setStorage({key:key,data:JSON.stringify(value)}));return !!r&&r.errMsg==='setStorage:ok';}catch(error){return false;}
}
async function containerGet(key){
 const mt=await getMiniToolForClient(9460,['getStorage']);if(!mt)throw new Error('storage unavailable');
 const r=await bridgeTimeout(mt.getStorage({key:key}));if(!r||r.errMsg!=='getStorage:ok')throw new Error('storage read failed');return r.data==null||r.data===''?null:JSON.parse(r.data);
}
const storageInit=(async function(){
 try{const m=await containerGet(muteKey);if(!muteChanged&&typeof m==='boolean'){muted=m;syncMusic();if(muted){music.pause();stopLine();}}}catch(error){}
})();
const albumInit=(async()=>{
 try{
  let prior;
  try{prior=await containerGet(albumKey)}catch(error){
   // Some clients return an error for missing keys; only a successful listing
   // explicitly excluding this key allows a new album to be initialized.
   const mt=await getMiniToolForClient(9460,['getStorageInfo']);
   if(!mt)throw error;
   const info=await bridgeTimeout(mt.getStorageInfo());
   if(!info||info.errMsg!=='getStorageInfo:ok'||!Array.isArray(info.keys)||info.keys.includes(albumKey))throw error;
   prior=null;
  }
  if(prior!==null&&(!prior||typeof prior!=='object'||Array.isArray(prior)))throw new Error('invalid album data');
  const restored={};
  for(const i of albumOrder){
   const row=prior&&prior[i];
   if(Array.isArray(row)&&row.length===8&&row.every(v=>typeof v==='string'))restored[i]=row;
   else if(prior&&Object.prototype.hasOwnProperty.call(prior,i))throw new Error('invalid recipe data');
  }
  const pending=Object.keys(found).length>0;
  found={...restored,...found};albumRead=true;albumSaved=!pending;
 }catch(error){albumRead=false;albumSaved=false;}
 if(!album.hidden)buildAlbum();else albumStatus();
 await initCloud();
 if(!album.hidden)buildAlbum();else albumStatus();
 probeRank();
 await new Promise(resolve=>setTimeout(resolve,0));
 scheduleRankSubmit();
})();
// All scenes share one reserved top area; native coordinates are already relative to the viewport.
let nativeLayoutRequest=0;
function applyNativeTop(info){
 if(!info)return false;
 const b=info.menuButtons||{},c=b.capsule;
 const visible=r=>r&&r.width>0&&r.height>0&&Number.isFinite(r.bottom);
 const rects=visible(c)?[c]:[b.back,b.me,b.share].filter(visible);
 const safeTop=Number(info.safeArea?.top);
 const statusTop=Math.max(0,(Number(info.statusBarHeight)||0)-(Number(info.screenTop)||0));
 if(!Number.isFinite(safeTop)&&!Number.isFinite(Number(info.statusBarHeight))&&!rects.length)return false;
 const top=rects.reduce((max,r)=>Math.max(max,r.bottom),Number.isFinite(safeTop)?safeTop:statusTop);
 document.documentElement.style.setProperty('--native-top',Math.ceil(Math.max(0,top)+8)+'px');
 fitFrame();return true;
}
async function avoidNativeMenu(){
 const request=++nativeLayoutRequest;
 const isNative=!!(window.xhs&&window.xhs.miniTool);
 if(isNative&&!document.documentElement.style.getPropertyValue('--native-top')){if(!applyNativeTop(window.xhs.launchOptions?.miniToolEnv?.windowInfo)){document.documentElement.style.setProperty('--native-top','64px');fitFrame();}}
 try{
  const mt=await getMiniToolForClient(9490,['getWindowInfo']);if(!mt)return;
  const info=await bridgeTimeout(mt.getWindowInfo());if(!info||request!==nativeLayoutRequest)return;
  applyNativeTop(info);
 }catch(error){}
}
avoidNativeMenu();
let nativeResizeTimer;
window.addEventListener('resize',()=>{clearTimeout(nativeResizeTimer);nativeResizeTimer=setTimeout(avoidNativeMenu,160)});
window.addEventListener('load',()=>{if(window.xhs&&window.xhs.miniTool)avoidNativeMenu()},{once:true});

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
 // Keep the painted fire bed, with soft moving embers and heat above it.
 for(let i=0;i<13;i++){
  const age=(t*(.33+i%3*.08)+i*.618)%1;
  const x=318+i*13+age*9*Math.sin(i+t),y=499-age*(11+i%4*4);
  warmGlow(c,x,y,2+age*3,2+age*3,'#ff993d',.63*Math.sin(Math.PI*age));
 }
 // Several plumes rise across the opening and spread as they cool.
 for(let i=0;i<68;i++){
  const age=(i/68+t*.23)%1;
  const plume=i%5-2;
  const x=400+plume*(50+age*16)+age*27*Math.sin(t-age*5+plume);
  const y=164-age*(150+plume*8);
  warmGlow(c,x,y,15+age*39,8+age*22,'#edd9c4',.14*Math.sin(Math.PI*age)*flicker);
 }
 c.globalCompositeOperation='source-over';
}
function inShop(){return album.hidden&&home.hidden&&scene.hidden&&!document.hidden&&scene.className!=='loading'}

function ambience(){
 const active=inShop();
 lamps.canvas.hidden=stoveLight.canvas.hidden=!active;
 if(active){
  const t=reducedMotion?0:performance.now()/1000;
  lamps.clearRect(0,0,800,152);
  lantern(142,.032*Math.sin(t*1.65));
  lantern(659,.032*Math.sin(t*1.39));
  drawBanners(lamps,192,1,416,t);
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
 const titleBackdrop=document.createElement('canvas');
 titleBackdrop.width=910;titleBackdrop.height=278;
 titleBackdrop.getContext('2d').drawImage(layer,0,0);

 // Feather the new instruction into the wood grain beneath it.
 for(let i=0;i<26;i++){
  c.globalAlpha=Math.min(1,i*i/360);
  c.drawImage(art,164+i,1624+i,596-2*i,100-2*i,164+i,1480+i,596-2*i,108-2*i);
 }
 for(let i=0;i<12;i++){
  c.globalAlpha=1/(12-i);
  c.drawImage(art,276+i,1628+i,360-2*i,66-2*i,276+i,1566+i,360-2*i,66-2*i);
 }
 c.textAlign='center';c.fillStyle='#ffda98';c.font='33px "Zhaoye Calligraphy",serif';
 c.fillText('轻 触 画 面　 入 铺 寻 方',455,1610,307);
 const epoch=performance.now();
 let last=-100;
 function tick(now){
  if(home.hidden)return;
  if(!reducedMotion)requestAnimationFrame(tick);
  if(now-last<42||document.hidden)return;
  last=now;
  const t=(now-epoch)/1000;
  c.clearRect(0,0,910,1480);
  c.drawImage(titleBackdrop,0,0);
  drawBanners(c,75,56,760,t);
  if(!reducedMotion){light(t);steam(t);blink(t);page(t);}
 }
 tick(epoch);
 art.style.visibility='visible';
}
imageReady(byId('coverArt')).then(()=>{
 byId('coverArt').style.visibility='visible';
 // Motion is progressive enhancement: first paint never waits for the decorative font.
 return Promise.race([fontReady,pause(900)]);
}).then(()=>animateCover(byId('coverArt'))).catch(()=>{byId('coverArt').style.visibility='visible'});

