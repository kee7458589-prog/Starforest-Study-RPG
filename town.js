const destinations=[
 {x:85,y:121,name:'훈련장',page:5},
 {x:215,y:157,name:'퀘스트',page:7},
 {x:313,y:119,name:'던전',page:6}
]
const pages=['마을','복습 수첩','소환','장비','기록','훈련장','무한 던전','퀘스트','별자리 원정']
const father={x:171,y:147,facing:1},child={x:135,y:151,facing:1}
const held=new Set(),directions={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]}
const field=$('field'),townCtx=field.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let aim=null,walking=false,following=false,nearest=null,walkTime=0,lastTime=0,frameTime=0,drag=null
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function bound(x,y){let pad=field.clientWidth>field.parentElement?.clientWidth+1?76:26;return {x:Math.max(pad,Math.min(400-pad,x)),y:Math.max(119,Math.min(179,y))}}
function halt(){aim=null;held.clear();walking=false;drag=null}
function approach(p,dx,dy,amount){
 let len=Math.hypot(dx,dy)
 if(len<.05)return false
 if(Math.abs(dx)>.1)p.facing=Math.sign(dx)
 let speed=Math.min(1,amount/len)
 let q=bound(p.x+dx*speed,p.y+dy*speed),moved=dist(p,q)>.01
 Object.assign(p,q);return moved
}
function moveTown(dt){
 let dx=0,dy=0
 for(let key of held){dx+=directions[key][0];dy+=directions[key][1]}
 if(aim){dx=aim.x-father.x;dy=aim.y-father.y}
 walking=approach(father,dx,dy,dt*92)
 if(aim&&dist(aim,father)<.6)aim=null
 if(walking)walkTime+=dt
 let gap=dist(child,father)
 following=gap>32.1&&approach(child,father.x-child.x,father.y-child.y,Math.min(gap-32,dt*110))
 if(gap<30&&!walking){
  let offset=father.x>199?-33:33
  if(Math.abs(child.x-father.x)>6)offset=Math.sign(child.x-father.x)*33
  if(bound(father.x+offset,father.y).x!==father.x+offset)offset=-offset
  following=approach(child,offset,0,dt*90)
 }
 nearest=destinations.find(v=>dist(v,father)<(v.page===7?39:24))
}
function goNear(){if(nearest&&!modal.open&&tab===0){halt();render(nearest.page)}}
function updateTown(changed){
 if(changed){halt();if(typeof window.scrollTo==='function')window.scrollTo(0,0)}
 $('town').hidden=tab!==0
 $('loc').textContent=regions[world()]+' · '+s.floor+'층'
 $('daughter').textContent='♥ '+s.nick+(nestScore(s.log)>=5?' ✉':'')
 $('brand').textContent=tab===0?'✦ 별숲 모험일지':'‹ 마을'
 $('tabs').innerHTML=tab===7?'<h2>'+pages[tab]+'</h2>':''
 if(!tab&&townCtx.save)paintTown()
}
function openMenu(){
 halt()
 pop('전체 메뉴','<div class="menuGrid">'+[7,1,5,6,2,3,4,8].map(i=>btn(pages[i]+(i===1?' '+ready().length:''),'closeBox();render('+i+')')).join('')+btn('설정 · 백업','settings()')+'</div><p class="sub">Lv. '+lvl()+' '+jobs[s.job]+'　·　'+s.xp%100+' / 100 EXP　·　공격력 '+power()+'</p><div class="flex wrap">'+btn('동료 꾸미기','family()','light')+btn('지도','mapView()','light')+btn('전직','jobsView()','light')+'</div>')
}
function helpTown(){pop('마을 산책','<p>방향키나 WASD를 길게 눌러 걸어 보세요. 마우스나 손가락으로 길을 누르거나 끌어도 돼요.</p><p>왼쪽 집은 훈련장, 몬스터는 퀘스트, 오른쪽 문은 던전이에요. 목적지를 누르면 앞까지 걸어가요. 가까워지면 아래 버튼 또는 스페이스 키로 열 수 있어요.</p><p>동료를 누르면 꾸미기와 추억이 열려요. 메뉴에서 모든 기능을 바로 이용할 수도 있어요.</p>')}
function landing(){
 const batch=s.daily[today()]||[],pool=batch.length?batch:ids().filter(active),left=pool.filter(i=>!s.done.includes(i))
 const done=pool.length-left.length
 return '<div class="todayBox"><div><strong>오늘의 퀘스트</strong>　<b>'+done+' / '+pool.length+'</b>'+bar(done,pool.length)+'</div>'+btn(left.length?(done?'이어 풀기':'시작'):'목록 보기',left.length?'quickStudy()':'render(7)','on')+'</div><div class="dock">'+[['퀘스트',7],['★ 원정'+(checkDay().length?' •':dueStars()?' '+dueStars():''),8],['복습 '+ready().length,1],[s.training.since!==null?'● 훈련장':'훈련장',5],[s.run.active?'진행 중':'던전',6]].map(([t,i])=>btn(t,'render('+i+')','light')).join('')+'</div>'
}
function quickStudy(){
 let batch=s.daily[today()]||[]
 if(batch.length)return runBatch()
 if(pending().length)begin(pending(),false,'오늘의 퀘스트')
 else render(7)
}
function paintTown(){
 if(zone!==world())landscape()
 c=townCtx;c.drawImage(back,0,0)
 for(let i=0;i<60;i++){let x=i*137%400,y=i*i*17%61;rect(x,y,1,1,'#fff4d1');if((i+tick)%23===0)star(x,y,'#ffdb9e')}
 const grass=['#316557','#805477','#215674','#80504f'][world()]
 rect(0,110,400,84,grass)
 for(let i=0;i<290;i++)rect(i*71%400,111+(i*41)%83,i%4+1,2,i%3?'#10183126':'#c5ffa72b')
 for(let y=0;y<65;y++){
  let h=y+117
  let margin=Math.max(0,(Math.abs(y-33)-16)*3)
  rect(margin,h,400-2*margin,1,y%8===0?'#96635e':'#b87c64')
 }
 for(let i=0;i<140;i++){let x=i*43%400,y=121+i*71%58;rect(x,y,4+i%5,2,i%3?'#e4ac7859':'#8b565c70')}
 for(let i=0;i<110;i++){
  let x=i*53%400,y=181+i*7%14
  rect(x,y,4,4,'#245551');rect(x+1,y-2,1,4,'#72b673')
  if(i%3===0)rect(x,y-3,3,2,i%2?'#ffb571':'#ff8caa')
 }
 // Cottage with a lit doorway and a little chimney.
 rect(62,79,46,33,'#48324e');rect(65,81,40,29,'#b06558')
 rect(77,87,15,25,'#55314a');rect(80,90,9,21,'#ffb35d');rect(82,92,5,19,'#ffdb82')
 for(let x of [67,95]){rect(x,88,8,11,'#4d2c48');rect(x+1,89,6,8,'#ffd776');rect(x+3,88,1,10,'#965162')}
 rect(97,58,5,17,'#683951')
 for(let i=0;i<24;i++){let w=3+i;rect(85-w,57+i,w*2,3,i%5===0?'#ff9764':'#a13f53')}
 rect(58,81,54,3,'#63304c');rect(73,111,23,3,'#f3b074')
 for(let i=0;i<5;i++){disk(313,93,23-i*4,['#342649','#8261a0','#44275f','#ad72f1','#512683'][i]);rect(290+i*4,93,47-i*8,20,['#342649','#8261a0','#44275f','#ad72f1','#512683'][i])}
 for(let x of [286,336]){rect(x,92,5,21,'#513b62');disk(x+2,89,4,'#ffa067');star(x+2,88,'#fff5a2')}
 for(let i=0;i<7;i++)star(301+i*4,81+(tick+i*7)%29,'#ffe5ff')
 for(let v of destinations){
  let x=v.x,y=v.y-5
  if(v.page===7){rect(x-14,y-2,28,4,'#62365166');rect(x-3,y-34,6,34,'#5a3443');rect(x-15,y-37,30,26,'#482740');rect(x-13,y-35,26,22,'#ae6552');rect(x-8,y-33,16,18,'#fff0b1');rect(x-2,y-31,4,9,'#ba4357');rect(x-2,y-20,4,3,'#ba4357')}
  let t=v.page===7?y-55:44
  rect(x-18,t,36,13,'#15172ed9');c.font='bold 8px sans-serif';c.textAlign='center';c.fillStyle=nearest===v?'#ffda80':'#fff5df';c.fillText(v.name,x,t+9)
 }
 if(aim){rect(aim.x-4,aim.y,9,1,'#fff3a5');rect(aim.x,aim.y-4,1,9,'#fff3a5')}
 if(s.jelly.active!==null){
  const px=Math.round(Math.max(10,Math.min(374,child.x+(child.x<father.x?-28:14)))),py=Math.round(child.y+7)
  rect(px,py,14,3,'#40254075')
  jellySprite(s.jelly.active,px,py-12-(reduce?0:Math.round(4*Math.abs(Math.sin(Date.now()/300)))),1)
 }
 for(let a of [child,father].sort((x,y)=>x.y-y.y)){
  let dad=a===father,moving=dad?walking:following,step=moving?Math.floor(walkTime*10)%2:0
  rect(a.x-11,a.y-2,22,4,'#40254070')
  c.save();c.translate(Math.round(a.x),Math.round(a.y));c.scale(a.facing,1)
  c.translate(dad?-173:-126,-111)
  if(dad)drawFather(-step,0,moving?(step?2:-2):0)
  else drawChild(-step,false)
  c.restore()
 }
 c=sky
 const el=$('action')
 el.hidden=!nearest
 if(nearest&&el.textContent!==nearest.name+' 열기')el.textContent=nearest.name+' 열기'
}
function townKeys(e){
 if(tab||modal.open||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
 let key=e.key.toLowerCase()
 if((key==='i'||e.code==='KeyI')&&!e.repeat){e.preventDefault();pack();return}
 if(key===' '&&nearest&&!e.repeat&&e.target.tagName!=='BUTTON'){e.preventDefault();goNear();return}
 if(!Object.hasOwn(directions,key))return
 e.preventDefault();aim=null
 if(!held.has(key)){held.add(key);moveTown(.065);paintTown()}
 field.focus({preventScroll:true})
}
function pointTown(e,first){
 const b=field.getBoundingClientRect(),x=(e.clientX-b.left)*400/b.width,y=(e.clientY-b.top)*194/b.height
 held.clear()
 if(first&&Math.abs(x-child.x)<13&&y>=child.y-28&&y<=child.y){halt();family();return}
 const v=destinations.find(v=>Math.abs(x-v.x)<26&&y>=v.y-(v.page===7?63:81)&&y<=v.y+5)
 aim=v?bound(v.page===7?v.x+(father.x>v.x?36:-36):v.x,v.y+8):bound(x,y)
}
function townLoop(now){
 const dt=Math.min(.15,(now-lastTime)/1000);lastTime=now
 if(!tab&&!modal.open&&!document.hidden){
  let moving=walking||following||held.size||aim
  moveTown(dt)
  if(moving||following||(!reduce&&now-frameTime>=180)){paintTown();frameTime=now}
 }else if(aim||held.size)halt()
 requestAnimationFrame(townLoop)
}
if(typeof requestAnimationFrame==='function'){
 $('action').onclick=goNear
 field.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=e.pointerId;field.setPointerCapture(drag);pointTown(e,true)})
 field.addEventListener('pointermove',e=>{if(drag===e.pointerId)pointTown(e,false)})
 field.addEventListener('lostpointercapture',()=>drag=null)
 window.addEventListener('keydown',townKeys)
 window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()))
 window.addEventListener('blur',halt)
 window.addEventListener('resize',()=>{for(let p of [father,child])Object.assign(p,bound(p.x,p.y));if(!tab)paintTown()})
 requestAnimationFrame(townLoop)
}
