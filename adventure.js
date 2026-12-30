// The floor number also unlocks trophies on pre-update saves.
const roster=[
 ['연두 슬라임','도토리 밤톨','반딧불 나방','풀잎 토끼','숲의 파수꾼'],
 ['벚꽃 토끼','봄비 방울','꽃잎 다람쥐','분홍 나비','벚꽃 여왕'],
 ['달빛 나방','조개 토끼','푸른 해파리','진주 소라','호수의 용'],
 ['호박석 정령','모래 나비','유적의 토끼','황금 젤리','태양의 수호자']]
const beastName=f=>roster[Math.floor((f-1)/5)%4][(f-1)%5]
const pets=[
 '00000011000000/00000133100000/00011111111000/00123332222100/01233222222210/01222222222210/12221222212221/12221222212221/12255244255221/12222222222221/01222222222210/00111111111100',
 '00000011000000/00000121000000/00011221111000/00133333333100/01222333222210/12222222222221/11111111111111/01444444444410/01441444414410/01441444414410/01554422445510/00144444444100/00012211221000/00001100110000',
 '01110000001110/12331000013221/12223100133221/12222311322221/01232144123210/00111411411100/00001455410000/00112444421100/01223144132210/01221011012210/00110000001100',
 '00110000001100/01221000012210/01251000015210/01251000015210/01221111112210/01222222222210/12224444442221/12241444414221/12241444414221/12255411455221/01224444442210/00122222222100/00114111141100/00011000011000',
 '00000111100000/00011233211000/00123322222100/01232222222210/01222444422210/12241444414221/12255411455221/01222222222210/01111111111110/01410144101410/01410144101410/00110144101100/00000011000000']
const bosses=[
 '001100000000001100/012210000000012210/012221111111122210/001222233332222100/012233322223332210/012344422224443210/122441442244144221/122441444444144221/122445544445544221/122244441144442221/012222444444222210/012122222222221210/012212222222212210/001221222222122100/000114411114411000/000011110011110000',
 '000000011110000000/001110122221011100/012221222222122210/123332222222233321/012223333333322210/001223444444322100/012234144441432210/122234144441432221/123235544445532321/012223444444322210/001223333333322100/012221222222122210/012210122221012210/001100012210001100/000000001100000000',
 '000110000000011000/001310001100013100/001231013310132100/000123122221321000/001122222222221100/012223222222322210/012222114411222210/001244144441442100/000155444444551000/001234411114432100/012231222222132210/001112244442211100/001221444444122100/012221244442122210/011110122221011110/000000011110000000',
 '000000001100000000/000110013310011000/001231122221132100/001222233332222100/011233333333332110/122311111111113221/122314414414413221/012314414414413210/011311111111113110/122233332233332221/123122234432221321/122122334433221221/011122233332221110/000122222222221000/000112211112211000/000011110011110000']
const ornaments=['새싹 핀','벚꽃 리본','초승달 핀','작은 왕관']
const ornamentPix=['0000011/1100121/1211210/0111100/0001000','0120012/1221122/1212212/0120012','0011100/0110000/1100000/1100000/0110011/0011110','1001001/1212121/1111111/1121211']
const tone=['#7ff0ac','#ff9bb9','#9de7ff','#ffe275']
function hairpin(n,x,y,z=1){if(n>=0)pix(x,y,ornamentPix[n],[tone[n],'#fff8e0'],z)}
function beast(f,x,y,frame,scale=2){
 const w=Math.floor((f-1)/5)%4,j=(f-1)%5,t=[[0,1,2,3],[3,0,1,2],[2,3,4,1],[1,2,3,0]][w][j]
 const boss=j===4,sprite=boss?bosses[w]:pets[t],floating=t===2||t===4||boss&&w>0
 let h=sprite.split('/').length, width=boss?18:14,by=y-scale*h+(floating?-4+Math.round(Math.sin(frame)*3):frame%2)
 let k=[['#78e4ac','#c38653','#98bafa','#a6da74','#538b79'],['#f5a4cc','#78c0f4','#c26a75','#ed8aa8','#ec6eac'],['#8de4ec','#aaa2ef','#a589dc','#568bbc','#4687f0'],['#df813b','#fcba47','#fdc776','#e6a343','#a2664a']][w][j]
 pix(x-width*scale/2,by,sprite,['#2d2042',k,tone[w],'#fff4d1','#ff8d91'],scale)
 if(boss){hairpin(3,x-7,by-9,2);for(let i=0;i<3;i++)star(x+Math.sin(frame+i*9)*24,by+5+i*9,tone[w])}
}
function star(x,y,color){rect(x-2,y,5,1,color);rect(x,y-2,1,5,color);rect(x,y,1,1,'#fff')}
function atlas(){
 let base=Math.floor((s.floor-1)/20)*20
 pop('별숲 탐험 지도','<p>현재 '+(base/20+1)+'번째 여행 · '+s.floor+'층</p>'+regions.map((t,i)=>{
 const first=base+i*5+1
 return '<div class="area '+(world()===i?'active':'')+'"><div class="flex"><strong>'+t+'</strong><small>'+ornaments[i]+' '+(s.floor>(i+1)*5?'✓':'보상')+'</small></div><div class="route">'+roster[i].map((name,j)=>'<div class="'+(s.floor===first+j?'here':'')+'"><canvas data-beast="'+(first+j)+'" width="54" height="54" aria-label="'+name+'"></canvas><small>'+(first+j)+'층'+(first+j<s.floor?' ✓':'')+'</small></div>').join('')+'</div><small>보스 · '+roster[i][4]+'</small></div>'
 }).join('')+btn('동료 꾸미기','family()','on'))
 modal.querySelectorAll('[data-beast]').forEach(el=>{c=el.getContext('2d');beast(+el.dataset.beast,27,49,0);c=sky})
}
function pinSelect(){
 return '<label>머리 장식<select id="pin"><option value="-1">기본 머리</option>'+ornaments.map((v,i)=>'<option value="'+i+'" '+(s.pin===i?'selected ':'')+(s.floor<=(i+1)*5?'disabled':'')+'>'+v+' · '+(i+1)*5+'층 클리어</option>').join('')+'</select></label>'
}
function attackPreview(){
 const frame=document.createElement('canvas');frame.width=196;frame.height=64
 frame.getContext('2d').drawImage($('sky'),94,58,196,64,0,0,196,64)
 return frame
}
// Animate the defeated monster, never the one on the next floor.
function showAttack(canvas,before,damage,slain,job){
 if(!canvas||!before)return
 let time=0
 const ctx=canvas.getContext('2d'),color=['#fff0a0','#ff935f','#b7a2ff','#7affd9'][job]
 function frame(now){
  if(!canvas.isConnected)return
  if(!time)time=now
  const p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-time)/740)
  ctx.drawImage(before,0,0);c=ctx
  let jump=Math.round(Math.sin(p*Math.PI)*6),impact=Math.min(1,Math.max(0,(p-.32)/.68))
  if(p<.47){
   let x=94+p*141,y=35-Math.sin(p*6)*6
   for(let i=0;i<12;i++)rect(x-i*2,y+i%3-1,3,1,i<4?'#fff':color)
   star(x,y,color)
  }
  if(p>=.32){
   for(let i=0;i<12;i++){
    let a=i*Math.PI/6,r=impact*26
    if(impact<.88)rect(164+Math.cos(a)*r,38+Math.sin(a)*r,2,2,i%2?'#fff':color)
   }
   if(impact<.45)for(let i=-15;i<16;i++)rect(163+i,36-i,4,3,color)
   ctx.font='bold 9px monospace';ctx.fillStyle='#23132f';ctx.fillText('-'+damage,154,18-jump)
   ctx.fillStyle=color;ctx.fillText('-'+damage,153,17-jump)
   if(slain&&p>.58){rect(143,46,42,12,'#342944');ctx.font='bold 8px monospace';ctx.fillStyle='#ffdf75';ctx.fillText('CLEAR',152,55)}
  }
  pix(46,23-jump,'0110110/1211111/1111111/0111110/0011100/0001000',['#ff668c','#fff6d7'])
  c=sky
  if(p<1)requestAnimationFrame(frame)
 }
 frame(performance.now())
}

// Cosmetic companions are separate from quest enemies and dungeon loot.
const jellyNames=['새싹 방울','바다 방울','달빛 방울','벚꽃 방울','노을 방울','왕관 방울','은하 방울']
const jellyWeights=[35,25,17,11,7,4,1],jellyPrice=150
function jellyOK(j){
 return j===undefined||plain(j)&&Array.isArray(j.owned)&&new Set(j.owned).size===j.owned.length&&j.owned.every(i=>nat(i)&&i<7)&&(j.egg===undefined||plain(j.egg)&&nat(j.egg.id)&&j.egg.id<7&&!j.owned.includes(j.egg.id)&&nat(j.egg.ms)&&j.egg.ms<1800000)&&(j.active===null||j.owned.includes(j.active))
}
function jellySprite(i,x,y,z){
 const hue=['#78e4ac','#66c7fa','#bf9aff','#ff85bc','#ff9964','#ffcf45','#907bff'][i]
 pix(x,y,pets[0],['#301d48',hue,'#eaffdf','#642462','#ff859a'],z)
 const hats=['22001/02210/00100','00200/02320/00200','02200/22000/02220','02020/22322/02020','00200/02201/22221','20202/23232/22222','00300/02320/33333/02320/00300']
 pix(x+5*z,y-(i===6?4:2)*z,hats[i],['#317852',['#74b651','#defdff','#ffe69d','#ff477d','#ff623e','#ffe34c','#ff75ca'][i],'#fffde3'],z)
 if(i>=4){star(x-2*z,y+3*z,hue);star(x+15*z,y+7*z,'#ffeaa7')}
}
function jellyPool(){return jellyWeights.map((w,i)=>s.jelly.owned.includes(i)?0:w)}
function jellyBook(){
 const pool=jellyPool(),sum=pool.reduce((a,b)=>a+b,0),j=s.jelly
 pop('슬라임 동행 · '+j.owned.length+' / 7','<div class="flex wrap"><b>'+s.g+' G</b>'+(j.egg?'<b>부화까지 '+duration(1800000-j.egg.ms).slice(3)+' · 저장 기준</b>'+btn('광산 가기','closeBox();render(5)','on'):sum?(s.g>=jellyPrice?btn('알 뽑기 · 150 G','jellyConfirm()','on'):'<small>다음 뽑기까지 '+(jellyPrice-s.g)+' G</small>'):'도감 완성!')+'</div><p><small>중복 없이 남은 슬라임 중 하나가 나와요. 알을 뽑은 뒤 순공 30분을 일지에 저장하면 부화해요. 동행은 외형 전용이며 던전에서도 잃지 않아요.</small></p><div class="satchel">'+pool.map((w,i)=>'<button '+(w?'disabled':'onclick="jellyWear('+i+')"')+' class="'+(j.active===i?'worn':'')+'"><canvas width="22" height="19" data-jelly="'+i+'"></canvas><strong style="color:'+colors[i]+'">'+jellyNames[i]+'</strong><small>'+grades[i]+' · '+(w?(100*w/sum).toFixed(1)+'%':j.active===i?'동행 해제':'동행하기')+'</small></button>').join('')+'</div><p>'+btn('가방','pack()','light')+'</p>')
 const old=c
 modal.querySelectorAll('[data-jelly]').forEach(el=>{c=el.getContext('2d');jellySprite(+el.dataset.jelly,4,5,1)})
 c=old
}
function jellyConfirm(){
 pop('슬라임 소환','<p>150 G로 알을 뽑을까요? 순공 30분을 저장하면 슬라임이 깨어나요.</p><p>남는 골드 '+(s.g-jellyPrice)+' G</p>'+btn('취소','jellyBook()','light')+btn('150 G 사용','jellyDraw('+s.jelly.owned.length+')','on'))
}
function jellyDraw(expected){
 if(locked||s.jelly.egg||expected!==s.jelly.owned.length||expected>=7||s.g<jellyPrice)return
 if(inDanger())return pop('던전 도전 중','안전 귀환 후 소환해 주세요.')
 if(s.training.since!==null||s.training.ms)return pop('훈련 진행 중','진행 중인 공부를 일지에 저장한 뒤 알을 뽑아 주세요.'+btn('훈련장','closeBox();render(5)'))
 const pool=jellyPool()
 let roll=Math.random()*pool.reduce((a,b)=>a+b,0)
 const i=pool.findIndex(w=>(roll-=w)<0)
 if(i<0)return
 s.g-=jellyPrice;s.jelly.egg={id:i,ms:0};render()
 if(locked)return stale()
 pop('별빛 알을 품었어요','<p>광산 수레 옆에 알이 놓였어요. 순공 30분을 모으면 껍질이 깨져요.</p>'+btn('훈련장으로','closeBox();render(5)','on'))
}
function incubate(ms){
 const j=s.jelly,e=j.egg
 if(!e)return null
 e.ms+=ms
 if(e.ms<1800000)return null
 j.owned.push(e.id);delete j.egg
 return e.id
}
function hatchShow(i){
 if(locked)return stale()
 pop('알이 깨어났어요!','<div class="center"><canvas id="newJelly" width="32" height="24" style="margin:auto;width:150px;image-rendering:pixelated"></canvas><h2 style="color:'+colors[i]+'">'+grades[i]+' · '+jellyNames[i]+'</h2>'+btn('도감에 보관','jellyBook()','light')+btn('같이 걷기','jellyWear('+i+')','on')+'</div>')
 const old=c;c=$('newJelly').getContext('2d');jellySprite(i,9,7,1);c=old
}
function jellyWear(i){
 if(locked||!s.jelly.owned.includes(i))return
 s.jelly.active=s.jelly.active===i?null:i;closeBox();render(0)
}
