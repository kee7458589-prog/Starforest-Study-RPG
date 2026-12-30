const grades=['커먼','언커먼','레어','유니크','레전더리','에픽','신화'],colors=['#f7f8ff','#73caff','#cb9aff','#ff84c4','#ffa44d','#ffdf4f','#ff8484']
const items=['수련생 목검','초록 대나무 삿갓','달토끼 나뭇가지','노을 단풍검','구름빛 삿갓','별똥별 대검','천년 용의 뿔','밤길 여행자의 검','새벽 이슬 삿갓','은하 보석 지팡이','쌍잎 단풍창','햇살 왕관','금빛 혜성검','동료의 소원별','나루터 죽도','토끼 귀모자','마음꽃 지팡이','낙엽 갈퀴창','용비늘 투구','붉은 새벽검','은하의 삼지창','나들이 단검','청옥 삿갓','초승달 지팡이','진달래 장검','불꽃 깃 투구','태양 가르개','루미의 수정봉']
items.push(...expeditionGear.flat())
const subjects=['생물','화학','영어','PT'],titles=['생물','화학','영어','영어 발표'],jobs=['견습 모험가','별빛 검사','달빛 마법사','숲의 치유사'],effects=['레벨 2부터 전직 가능','정답 공격력 +5','첫 정답마다 3 G 추가','오답 극복 시 10 EXP 추가']
const day=()=>Math.floor((Date.now()+32400000)/86400000),dateStr=n=>new Date(n*86400000).toISOString().slice(0,10),today=()=>dateStr(day()),blank=()=>({count:0,right:0,recovered:0,gold:0,subjects:{}})
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,fn,k='')=>'<button class="'+k+'" onclick="'+fn+'">'+label+'</button>',row=(title,subtitle,button='')=>'<div class="row"><div><strong>'+title+'</strong><br><small>'+subtitle+'</small></div>'+button+'</div>',bar=(a,b)=>'<div class="bar"><div style="width:'+Math.min(100,a*100/(b||1))+'%"></div></div>'
const valid=a=>Array.isArray(a)&&a.every((x,i)=>i===6||(typeof x==='string'&&x.trim().length>0&&x.length<=5000))&&(a[0]==='PT'?a.length===3:subjects.slice(0,3).includes(a[0])&&a.length===8&&[1,2,3,4].includes(a[6]))
const modal=$('modal'),closeBox=()=>modal.close()
function pop(title,html){modal.innerHTML='<header><b>'+title+'</b>'+btn('닫기','closeBox()','close')+'</header>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function fresh(){return {xp:0,g:0,bag:{},wrong:[],done:[],q:seed.map(v=>v.slice()),floor:1,hp:45,pity:0,date:today(),log:blank()}}
let snapshot=null,s,tab=0,session=null,theme=0,locked=false,restored
try{let raw=localStorage.getItem('starforest-demo-v1');snapshot=raw||null;s=raw?JSON.parse(raw):fresh();if(!Array.isArray(s.q)||!s.q.every(valid))throw Error();if(raw&&!s.ver)localStorage.setItem('forest-v2-backup',raw)}catch{locked=true;s=fresh()}
const lvl=()=>1+Math.floor(s.xp/100),slot=id=>[1,4].includes(id%7)?1:0,value=id=>id==null?0:(id%7+1)*3+(s.bag[id]||1)-1+2*temper(id),owned=()=>Object.keys(s.bag).map(Number),best=t=>owned().filter(i=>slot(i)===t).sort((a,b)=>value(b)-value(a))[0]??null
function init(){
initRun()
s.stars??=emptyStars();resetStars()
s.mine??={tier:0,ms:0};s.mine.seed??=Math.floor(Math.random()*4294967296);s.jelly??={owned:[],active:null};s.smith??={ore:0,bag:{},vault:{}};s.costume??=0;s.chat??=[]
s.spent??=0;s.pin??=-1;s.daily??={};s.ver=3;s.job??=0;s.nick??='루미';s.ribbon??='#ff759e';s.equip??=[best(0),best(1)];s.history??={};s.review??={};s.seen??=[];s.imported??=[];s.earned??=s.done.map(i=>s.q[i][1]);s.log??=blank();s.log.subjects??={};s.start??=today();s.hugs??=0;s.answers??={};s.bonus??=false;s.wrong=[...new Set(s.wrong)];s.seen=[...new Set([...s.seen,...s.done])]
}
init()
function save(){
if(!locked)try{
if((localStorage.getItem('starforest-demo-v1')||null)!==snapshot){stale();return}
let out=JSON.stringify(s)
if(out!==snapshot){localStorage.setItem('starforest-demo-v1',out);snapshot=out}
return
}catch{locked=true}
$('store').textContent='저장 중단 · 설정에서 백업하세요'
}
function stale(){
locked=true
$('store').textContent='다른 탭에 더 최근 기록이 있어요. 새로고침해 주세요.'
pop('다른 탭에서 진행했어요','<p>최근 기록을 보호하기 위해 이 탭의 저장을 멈췄어요.</p>'+btn('최신 기록 열기','location.reload()','on'))
}
window.addEventListener('storage',event=>{if(event.key==='starforest-demo-v1'&&event.newValue!==snapshot)stale()})
function rollover(){
if(s.date===today())return false
s.history[s.date]=s.log;s.date=today();s.log=blank();s.done=[];s.earned=[];s.bonus=false;s.answers={};session=null;return true
}
const power=()=>8+lvl()*2+(s.floor>=2?3:0)+owned().reduce((v,i)=>v+value(i),0)+s.equip.reduce((v,i)=>v+Math.ceil(value(i)/2),0)+(s.job===1?5:0)
const maxHP=()=>(35+s.floor*10)*(s.floor%5===0?2:1),due=i=>s.review[i]&&s.review[i].date<=day(),ids=()=>s.q.map((_,i)=>i),active=i=>!s.seen.includes(i)||(s.daily[today()]||[]).includes(i)||s.wrong.includes(i)||due(i)||s.done.includes(i),pending=()=>ids().filter(i=>active(i)&&!s.done.includes(i)),ready=()=>[...new Set([...s.wrong,...pending().filter(due)])]
function render(n=tab){
let changed=n!==tab;rollover();resetStars();tab=n;save();scene()
let boss=s.floor%5===0,lv=lvl(),left=pending(),r=ready(),done=s.done.length,total=left.length+done,log=s.log
$('coins').textContent='🪙 '+s.g.toLocaleString()+' G'
packLabel();updateTown(changed)
$('page').innerHTML=[landing,reviews,shop,inventory,report,training,dungeon,home,constellation][tab]()
if(tab===5)minePaint();if(tab===6)gateArt()
if(tab===2)chest();$('page').querySelectorAll('[data-gear]').forEach(el=>icon(el,+el.dataset.gear))
}
function home(){
let left=pending(),r=ready(),done=s.done.length,total=left.length+done,pt=(12-new Date(today()).getUTCDay())%7,w=Date.parse('2000-01-01')/86400000-day();if(w<0)w=(w%14+14)%14
if(s.daily[today()]?.length){total=s.daily[today()].length;done=s.daily[today()].filter(i=>s.done.includes(i)).length}
let pool=ids().filter(active),d=n=>n?'D−'+n:'오늘',quest=subjects.map((t,k)=>{
let a=pool.filter(i=>s.q[i][0]===t),b=a.filter(i=>!s.done.includes(i))
return a.length?row('<span style="color:'+['#84edc0','#b7a1ff','#ffca80','#ffa5cb'][k]+'">◆</span> '+titles[k]+'　<small>'+(a.length-b.length)+' / '+a.length+'</small>',b.length?(k===3?'영어로 설명하고 자가 채점':'새 문제 '+b.filter(i=>!s.seen.includes(i)).length+' · 복습 '+b.filter(i=>s.seen.includes(i)).length):'오늘 분량 완료',b.length?btn('시작','start('+k+')','on'):'<span class="mint">✓</span>'):''}).join('')
return '<div class="split"><div><article><div class="flex"><h2>오늘의 퀘스트</h2>'+btn('퀘스트 가져오기','loadQ()','light')+'</div><p><b>'+done+' / '+total+' 완료</b>　<small>'+(s.bonus?'완주 보상 획득':total?'완주 보상 100 G':'예정된 문제가 없어요')+'</small></p>'+bar(done,total)+dailyPanel()+'<h3>전체 과목별 연습</h3>'+(quest||'<p>오늘은 쉬어도 좋아요. 복습에서 자유 연습을 할 수 있어요.</p>')+'<p><small>'+(s.pack?'최근 가져오기 '+esc(s.pack):'기본 연습 · 생물, 화학, 영어, PT')+'</small></p></article></div><div><article><h3>시험 준비</h3>'+row('금요일 PT　<b>'+d(pt)+'</b>',pt===1?'실전 리허설':pt===0?'발표 회고':'핵심 문장 말하기',btn('연습','practicePT()','light'))+row('위클리　<b>'+d(w)+'</b>',w===0?'시험 오답 정리':w===1?'실전 모의고사':w<=3?'혼합 문제 집중':'과목별 개념 점검',btn('혼합 테스트','start(4)','light'))+'<p class="flex wrap">'+btn(s.paper?'실전 이어 풀기':'실전 모의고사','examIntro()','light')+(s.lastPaper?btn('최근 성적','paperScore()','light'):'')+'</p></article><article><h3>오늘의 발자취</h3><p>첫 시도 정답 '+s.log.right+' / '+s.log.count+'　<b>+'+s.log.gold+' G</b></p>'+chatPanel()+row('순공 '+duration(studyTotal(today())),s.training.since!==null?'지금 측정 중':'오늘 저장한 시간',btn('훈련장','render(5)','light'))+row('다음 보스 · '+Math.ceil(s.floor/5)*5+'층','평소 50 G · 보스 150 G',btn('지도','mapView()','light'))+(lvl()>=2&&!s.job?row('전직 가능','새 능력을 선택하세요',btn('전직','jobsView()','on')):'')+'</article></div></div>'
}
function reviews(){
let a=ready(),later=ids().filter(i=>s.review[i]&&!due(i)&&!s.wrong.includes(i)).sort((i,j)=>s.review[i].date-s.review[j].date)
return '<article><div class="flex wrap"><h2>복습 수첩</h2>'+btn('자유 연습','start(6)','light')+'</div><p><small>오답 극복 후 1일, 3일, 7일 간격으로 복습해요. 자유 연습은 보상과 기록에 영향을 주지 않아요.</small></p>'+(a.length?btn('복습 시작 · '+a.length+'개','start(5)','on'):'<p class="mint">밀린 복습이 없어요.</p>')+a.map(i=>row(esc(s.q[i][1]),s.q[i][0]+' · '+(s.wrong.includes(i)?'오답':'복습일 도착'),btn('풀기','single('+i+')','light'))).join('')+'<details><summary>다음 복습 '+later.length+'개</summary>'+later.map(i=>row(esc(s.q[i][1]),dateStr(s.review[i].date)+' · '+s.q[i][0])).join('')+'</details></article>'
}
function start(k){
if(rollover())render()
let list=pending(),free=k===6
if(k<4)list=list.filter(i=>s.q[i][0]===subjects[k])
if(k===4){let batch=(s.daily[today()]||[]).filter(i=>s.q[i][0]!=='PT');if(batch.length){let unfinished=batch.filter(i=>!s.done.includes(i));free=!unfinished.length;list=free?batch:unfinished}else list=list.filter(i=>s.q[i][0]!=='PT');if(!list.length){free=true;list=ids().filter(i=>s.q[i][0]!=='PT')}}
if(k===5)list=ready()
if(k===6)list=ids()
if(k===4||k===6){for(let i=list.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}list=list.slice(0,k===4?20:10)}
begin(list,free,k===4?'혼합 테스트':k===5?'집중 복습':k===6?'자유 연습':titles[k])
}
function single(i){begin([i],!ready().includes(i),'오답 복습')}
function practicePT(){let a=ids().filter(i=>s.q[i][0]==='PT'),b=a.filter(i=>pending().includes(i)||s.wrong.includes(i));begin(b.length?b:a.slice(-3),!b.length,'발표 연습')}
function begin(list,free,title){if(rollover()){render();return pop('새로운 하루','오늘의 퀘스트를 다시 확인해 주세요.')}if(!list.length)return pop('준비 중','이 유형의 문제가 없어요. 퀘스트를 가져와 주세요.');session={list,free,title,pos:0,right:0,miss:[],gold:0,day:today()};ask()}
function ask(){
let t=session,a=s.q[t.list[t.pos]];t.answered=false;t.clock=null;t.elapsed=0
pop(t.title+' · '+(t.pos+1)+' / '+t.list.length,(t.free?'<small>자유 연습 · 보상 없음</small>':'')+'<h2>'+esc(a[1])+'</h2>'+(a[0]==='PT'?'<p>영어로 소리 내어 답해 보세요.</p><div class="result flex"><b id="elapsed">00:00</b>'+btn('발표 시작','clockToggle()','light').replace('<button','<button id="clockBtn"')+'</div><div id="ptKey">'+btn('채점 기준 보기','ptKey()','on')+'</div>':a.slice(2,6).map((v,j)=>btn('<i>'+(j+1)+'</i>'+esc(v),'answer('+(j+1)+')','choice')).join('')))
}
function clockTick(){
if(!session||!$('elapsed')||session.clock==null)return
let n=Math.floor((session.elapsed+Date.now()-session.clock)/1000)
$('elapsed').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
}
function clockToggle(){
if(session.clock==null){session.clock=Date.now();$('clockBtn').textContent='일시 정지'}
else{clockTick();session.elapsed+=Date.now()-session.clock;session.clock=null;$('clockBtn').textContent='이어서 발표'}
}
setInterval(clockTick,500)
function ptKey(){if(session.clock!=null)clockToggle();$('clockBtn').disabled=true;$('clockBtn').textContent='측정 완료';$('ptKey').innerHTML='<div class="result">'+esc(s.q[session.list[session.pos]][2])+'</div><div class="flex">'+btn('복습 필요','answer(0)')+btn('핵심 설명 완료','answer(1)','on')+'</div>'}
function answer(j){
let t=session;if(!t||t.answered)return
if(t.day!==today()){render();return pop('새로운 하루','오늘의 퀘스트를 다시 시작해 주세요.')}
t.answered=true
let animation,slain=false
let i=t.list[t.pos],a=s.q[i],ok=a[0]==='PT'?j===1:j===a[6],first=!s.done.includes(i),retry=s.wrong.includes(i),gold=0,msg=[],old=lvl()
if(ok)t.right++;else t.miss.push(i)
if(!t.free&&(first||retry)){
if(a[0]==='PT'&&t.elapsed){let secs=Math.floor(t.elapsed/1000);s.log.pt=(s.log.pt||0)+secs;msg.push('발표 시간 '+secs+'초')}
if(first){
rememberCard(a);s.done.push(i);if(!s.seen.includes(i))s.seen.push(i);s.earned.push(a[1]);s.log.count++;let stat=s.log.subjects[a[0]]??={n:0,r:0};stat.n++
if(ok){s.log.right++;stat.r++}gold=ok?(s.job===2?18:15):10;s.xp+=ok?10:5
}
if(!ok){s.answers[i]=j;if(!retry)s.wrong.push(i);delete s.review[i]}
else{
let perkXP=bonusXP(a[0],retry||due(i))
if(perkXP){s.xp+=perkXP;msg.push('장비 보너스 +'+perkXP+' EXP')}
if(retry){if(!first)s.log.fixedToday=(s.log.fixedToday||0)+1;s.wrong=s.wrong.filter(x=>x!==i);s.log.recovered++;gold+=20;s.xp+=s.job===3?25:15;msg.push('오답 극복 +20 G')}
let stage=retry?0:s.review[i]?s.review[i].stage+1:3
if(!retry&&s.review[i]&&!due(i)){msg.push('예정된 복습일을 유지했어요')}else if(stage<3){s.review[i]={stage,date:day()+[1,3,7][stage]};msg.push('다음 복습 '+dateStr(s.review[i].date))}else delete s.review[i]
animation=attackPreview();hit=2;dmg=power();s.hp-=dmg
if(s.hp<=0){slain=true;let boss=s.floor%5===0;msg.push(oreDrop(boss));gold+=boss?150:50;msg.push(boss?'왕관 보스 격파 +150 G':'몬스터 격파 +50 G');if(s.floor===1)msg.push('동료의 응원 · 공격력 +3');if(boss&&s.floor<=20){s.pin=world();msg.push('동료의 '+ornaments[s.pin]+' 획득!')}s.floor++;s.hp=maxHP()}
}
if(!(s.daily[today()]?.length?s.daily[today()].some(k=>!s.done.includes(k)):pending().length)&&!s.bonus){s.bonus=true;gold+=100;msg.push('오늘 분량 완주 +100 G')}
if(lvl()>old)msg.push('레벨 '+lvl()+' 달성'+(old<2?' · 전직 가능':''))
s.g+=gold;s.log.gold+=gold;t.gold+=gold
if(ok){s.hugs++;if([1,5,10,20,50,100,200].includes(s.hugs))msg.push('새 추억을 얻었어요 ♥')}
render()
}
let last=t.pos+1===t.list.length
pop(t.title+' · '+(t.pos+1)+' / '+t.list.length,'<h2 class="'+(ok?'mint':'pink')+'">'+(ok?'성공!':'다시 도전해 봐요')+(gold?'　+'+gold+' G':'')+'</h2>'+(ok&&!t.free?'<canvas id="cheer" width="196" height="64" style="width:100%;border-radius:10px"></canvas><small>'+esc(s.nick)+' ♥ 용사 멋져!　⚔ '+dmg+' 피해</small>':'')+'<div class="result">'+(a[0]==='PT'?esc(a[2]):(!ok?'<p class="pink">내 답 · '+esc(a[j+1])+'</p>':'')+'<p class="mint">정답 · '+esc(a[a[6]+1])+'</p>'+esc(a[7]))+'</div><p>'+msg.join('<br>')+'</p>'+(last?'<strong>결과　'+t.right+' / '+t.list.length+' 정답 · '+Math.round(t.right/t.list.length*100)+'%</strong><p>획득 '+t.gold+' G · 오답 '+t.miss.length+'개</p><div class="flex">'+btn('마치기','closeBox()')+(t.miss.length?btn('틀린 문제 다시 풀기','repeatMiss()','on'):s.g>=30?btn('소환하러 가기','closeBox();render(2)','on'):'')+'</div>':btn('다음 문제','next()','on')))
if(animation)showAttack($('cheer'),animation,dmg,slain,s.job)
}
function next(){if(session?.answered){session.pos++;ask()}}
function repeatMiss(){begin(session.miss,session.free,'다시 도전')}
const nestGoals=[1,5,10,20,50,100,200],nestThings=['꽃병','그림책장','노을 등불','별빛 전구','곰 인형','하트 액자','황금 별 장식']
const letterLines=['용사, 다섯 번이나 맞혔어! 첫 편지에 하트도 그렸어.','오늘 배운 거 하나만 나한테도 얘기해 줘.','용사와 책 보려고 파란 옷을 꺼냈어!','용사, 우리 다음엔 달까지 걸어가자.','틀려도 또 해보는 거, 나도 해볼래!','창문 옆에 내 자리도 남겨 줘.','오늘은 내가 별을 따서 용사 옷에 붙여 줄게!']
function nestScore(l){return (l.right||0)+(l.dRight||0)+(l.fixedToday||0)}
function nestDays(){return Object.entries({...s.history,[s.date]:s.log}).filter(([d,l])=>nestScore(l)>=5).map(([d])=>d).sort()}
function nestList(){
 const left=pending()
 return [...new Set([...ready(),...(s.daily[today()]||[]).filter(i=>left.includes(i)),...left])].slice(0,3)
}
function nestStudy(){const list=nestList();closeBox();if(list.length)begin(list,false,'용사와 함께');else render(8)}
function wearDress(i){
 if(!locked&&[0,1,3,7][i]<=nestDays().length){s.costume=i;render();family()}
}
function family(){
 if(rollover())render()
 const days=nestDays(),n=days.length,h=nestScore(s.log),next=nestGoals.findIndex(v=>v>s.hugs),list=nestList()
 pop('용사와 '+esc(s.nick)+'의 방','<canvas id="nest" width="240" height="124" style="display:block;width:100%;image-rendering:pixelated;border-radius:12px"></canvas><p class="center"><small>♥ '+s.hugs+'　'+(next<0?'모든 가구 완성':nestThings[next]+'까지 정답 '+(nestGoals[next]-s.hugs)+'개')+'</small></p><div class="result"><b>'+esc(s.nick)+'의 편지　'+n+'통</b><p>'+(h>=5?'“'+letterLines[(n-1)%7]+'”':'용사, 오늘 '+(5-h)+'개 더 맞히면 내 편지를 열어 봐!')+'</p>'+bar(Math.min(h,5),5)+'<small>하루 정답 5개 · 던전과 당일 오답 극복 포함</small></div><p>'+btn(list.length?(ready().length?'복습부터 ':'함께 ')+list.length+'문제 풀기':'별자리 원정 가기','nestStudy()','on')+'</p><h3>작은 옷장</h3><div class="flex wrap">'+['기본','귤꽃','파란 하늘','별의 요정'].map((v,i)=>n<[0,1,3,7][i]?'<small>'+v+' · 편지 '+[0,1,3,7][i]+'통</small>':btn((s.costume===i?'✓ ':'')+v,'wearDress('+i+')',s.costume===i?'on':'light')).join('')+'</div><details><summary>편지함과 가구</summary>'+days.map((d,i)=>row(esc(d),letterLines[i%7])).reverse().join('')+nestGoals.map((v,i)=>row(nestThings[i],['첫 하이파이브','손잡고 별빛 산책','꽃잎 왕관 만들기','반딧불이 찾기','용사와 첫 소풍','별똥별에 소원 빌기','둘만의 별자리'][i]+' · '+v+'회 정답',s.hugs>=v?'✓':'')).join('')+'</details><details><summary>애칭 · 리본 · 머리핀</summary><p>'+(s.floor>=2?'응원으로 공격력 +3':'첫 몬스터를 이기면 공격력 +3')+'</p><label>동료 애칭<input id="nickname" maxlength="8" value="'+esc(s.nick)+'"></label><label>리본과 원피스 색<select id="ribbon">'+['딸기우유','하늘','민트','라일락','개나리'].map((v,i)=>'<option value="'+ribbons[i]+'" '+(ribbons[i]===s.ribbon?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+pinSelect()+btn('저장','changeGirl()','on')+'</details>')
 paintNest()
}
const ribbons=['#ff759e','#68c4ff','#68dab0','#b697ff','#ffd253']
function changeGirl(){s.nick=$('nickname').value.trim().slice(0,8)||'루미';s.ribbon=$('ribbon').value;let pin=Number($('pin').value);if(pin===-1||s.floor>(pin+1)*5)s.pin=pin;render();closeBox()}
function jobsView(){pop('모험가 전직','<p>레벨 2부터 자유롭게 변경할 수 있어요.</p>'+jobs.slice(1).map((v,i)=>row(v,effects[i+1],s.job===i+1?'선택 중':lvl()>=2?btn('선택','job('+(i+1)+')','on'):'Lv. 2')).join(''))}
function job(n){if(lvl()>=2){s.job=n;render();closeBox()}}
function mapView(){return atlas()}
const art=i=>'<canvas width="17" height="20" data-gear="'+i+'"></canvas>',nameOf=i=>'<strong style="color:'+colors[i%7]+'">'+items[i]+'</strong>',tag=i=>grades[i%7]+' · '+(slot(i)?'모자':'무기')
function shop(){
return '<div class="split"><div><article class="center"><h2>별빛 보물 상자</h2><canvas id="chest" width="26" height="21" style="width:144px;margin:18px auto"></canvas><p>소환 가능 '+Math.floor(s.g/30)+'회　·　보유 <b>'+s.g+' G</b></p><div class="flex wrap" style="justify-content:center">'+btn('1회 · 30 G','draw(1)','on')+btn('5회 · 150 G','draw(5)')+btn('슬라임 펫','jellyBook()','light')+'</div><p>에픽 이상 확정까지 '+(30-s.pity)+'회</p>'+bar(s.pity,30)+'<small>기본 장비 28종이 나와요. 원정 장비 28종은 별빛 교환소에서 얻어요. 중복 장비는 공격력이 1 오르고 별조각 1개가 생겨요. 장비 탭에서 미보유 장비를 제작할 수 있어요. 에픽 이상 획득 시 확정 횟수가 초기화돼요.</small></article></div><div><article><h3>등급별 기본 확률</h3>'+grades.map((t,i)=>row('<span style="color:'+colors[i]+'">'+t+'</span>','장비 4종', [44,30,15,7,3,0.9,0.1][i]+'%')).join('')+'<p><small>등급 안에서는 네 장비의 확률이 같아요. 확정 회차는 에픽 99.9%, 신화 0.1%예요.</small></p></article></div></div>'
}
function chest(){c=$('chest').getContext('2d');pix(2,2,'0000000001100000000000/0000000012210000000000/0000000001100000000000/0001111111111111111000/0012332333333332332100/0122442444444442442210/0122442444444442442210/0122442444444442442210/0111111111111111111110/0122222212222122222210/0111111112122111111110/0122442412112142442210/0122442412222142442210/0122442441111442442210/0122442444444442442210/0122222222222222222210/0111111111111111111110',['#542e4b','#ffbe46','#fff5aa','#c3523c']);c=sky}
function draw(n){
if(inDanger())return pop('던전 도전 중','소환한 장비를 잃지 않도록 안전 귀환 후 소환해 주세요.')
if(![1,5].includes(n))return
if(s.g<n*30)return pop('골드가 부족해요','<p>'+ (n*30-s.g)+' G 더 모아 주세요.</p>'+btn('퀘스트 보기','closeBox();render(0)','on'))
let drops=[]
for(let j=0;j<n;j++){
let r=Math.random()*100,k=[44,74,89,96,99,99.9,100].findIndex(v=>r<v)
if(s.pity>=29)k=Math.max(k,5)
s.pity=k>=5?0:s.pity+1
let i=k+7*Math.floor(Math.random()*4);if(s.bag[i]||s.run.vault[i])s.run.shards++;s.bag[i]=(s.bag[i]||0)+1;s.g-=30;drops.push([i,s.bag[i]])
}
render(2)
reveal(drops)
}
function inventory(){return equipment()}
function equip(i){if(s.bag[i]){s.equip[slot(i)]=s.equip.includes(i)?null:i;render(3)}}
function autoGear(){if(!owned().length)return pop('아직 장비가 없어요',btn('소환 보기','closeBox();render(2)','on'));s.equip=[best(0),best(1)];render(3);pop('최강 장비 착용','공격력 '+power()+' · '+s.equip.filter(i=>i!=null).map(i=>items[i]).join(' / '))}
function report(){
let days=Array.from({length:7},(_,i)=>dateStr(day()-i)),logs=days.map((d,i)=>i?s.history[d]||blank():s.log),sum=k=>logs.reduce((a,l)=>a+l[k],0)
return '<article>'+chatPanel()+'</article><br><div class="split"><div><article><h2>최근 7일</h2><p>풀이 '+sum('count')+'개 · 오답 극복 '+sum('recovered')+'개 · <b>+'+sum('gold')+' G</b></p><p>순공 '+duration(days.reduce((n,d)=>n+studyTotal(d),0))+' · 던전 정답 '+logs.reduce((n,l)=>n+(l.dRight||0),0)+' / '+logs.reduce((n,l)=>n+(l.dTrials||0),0)+'</p>'+days.map((d,i)=>row(i?d.slice(5):'오늘','첫 시도 정답 '+logs[i].right+' / '+logs[i].count+(logs[i].pt?' · PT '+logs[i].pt+'초':''),'+'+logs[i].gold+' G')).join('')+'</article></div><div><article><h3>과목별 첫 시도 정답률</h3>'+subjects.map(t=>{let a=logs.map(l=>l.subjects?.[t]||{n:0,r:0}),n=a.reduce((v,l)=>v+l.n,0),r=a.reduce((v,l)=>v+l.r,0);return '<p>'+t+'　'+(n?Math.round(r/n*100)+'% · '+r+'/'+n:'기록 없음')+'</p>'+bar(r,n)}).join('')+'<small>과목별 집계는 v0.3부터 시작해요. PT는 자가 채점이에요.</small></article><article>'+row(jobs[s.job],effects[s.job],btn('전직','jobsView()','light'))+row('용사와 '+esc(s.nick),'함께 맞힌 문제 '+s.hugs+'개',btn('추억','family()','light'))+'</article></div></div>'
}
function loadQ(){pop('퀘스트 가져오기','<p>JSON 형식의 문제 배열을 붙여넣으세요. 새 문제만 추가하고 기존 기록은 유지해요.</p><textarea id="data" aria-label="퀘스트 JSON" placeholder="여기에 붙여넣기"></textarea><div class="flex">'+btn('추가하기','applyQ()','on')+'<span id="err" class="pink"></span></div>')}
function dailyPanel(){
let batch=s.daily[today()]||[],left=batch.filter(i=>!s.done.includes(i)),remaining=extra.filter(q=>!s.q.some(a=>a[1]===q[1]))
return (batch.length?row('오늘 가져온 퀘스트 · '+batch.length+'개',left.length?'미완료 '+left.length+'개':'오늘 분량 완료',btn(left.length?'이어 풀기':'다시 연습','runBatch()','on')):'')+row('과목별 훈련','생물 · 화학 · 영어 선택',btn('세트 보기','lessonMenu()','light'))+(remaining.length?row('추가 훈련 · 기본 문제','시험 범위와 별도 · 과목별 1개씩',btn('4개 추가','addSet()','light')):'')
}
function runBatch(){let all=s.daily[today()]||[],left=all.filter(i=>!s.done.includes(i));begin(left.length?left:all,!left.length,'오늘의 퀘스트')}
function addSet(){
let list=extra.filter(q=>!s.q.some(a=>a[1]===q[1])).slice(0,4)
if(!list.length)return
s.q.push(...list);render(0);begin(list.map(a=>s.q.indexOf(a)),false,'기본 훈련')
}
function applyQ(){
let a
try{a=JSON.parse($('data').value.trim().replace(/^\x60{3}(?:json)?/i,'').replace(/\x60{3}$/,''));if(!Array.isArray(a)||!a.length||a.length>500||!a.every(valid))throw Error()}catch{$('err').textContent='1~500개 문제의 배열 형식을 확인하세요.';return}
let count=mergePack(a)
render(0)
pop('퀘스트 반영 완료','<p>새 문제 '+count+'개 · 중복 제외 '+(a.length-count)+'개</p><p>남은 문제 '+pending().length+'개 · 오답 '+s.wrong.length+'개</p>'+btn('확인','closeBox()','on'))
}
function mergePack(a){
rollover()
let seen=new Map(s.q.map((v,i)=>[v[0]+v[1].trim(),i])),count=0,batch=new Set(s.daily[today()]||[])
for(let v of a){let key=v[0]+v[1].trim()
if(!seen.has(key)){seen.set(key,s.q.length);s.imported.push(s.q.length);s.q.push(v);count++}
let i=seen.get(key);batch.add(i)
}
s.daily[today()]=[...batch];s.pack=today();return count
}
async function syncPack(){
if(location.protocol==='file:')return
try{let res=await fetch('./daily.json',{cache:'no-store'});if(!res.ok)return;let d=await res.json()
if(d.date!==today()||!Array.isArray(d.questions)||!d.questions.length||d.questions.length>500||!d.questions.every(valid))return
if(modal.open||tab===5||s.daily[today()]?.length&&d.questions.every(q=>s.daily[today()].some(i=>s.q[i][0]===q[0]&&s.q[i][1]===q[1])))return
mergePack(d.questions);render()
}catch{}
}
function settings(){pop('설정 및 기록 관리',row('동료 꾸미기','애칭과 리본 색 변경',btn('꾸미기','family()','light'))+row('게임 백업','문제, 장비, 학습 기록을 파일로 보관해요.',btn('내보내기','backup()','light'))+'<p><small>다른 기기에서는 백업 파일을 불러와 이어갈 수 있어요. 복원 시 현재 진행 기록을 교체해요. 파일에는 학습 내용이 있으니 개인적으로 보관하세요.</small></p><input id="backup" aria-label="백업 불러오기" type="file" accept=".json" onchange="checkBackup(this)"><div id="check"></div><details><summary>보상 규칙과 학습 일정</summary><p>첫 풀이 10 G, 정답 +5 G, 오답 극복 +20 G, 당일 첫 완주 +100 G. 자유 연습에는 보상이 없어요.</p><p>예시 일정은 매주 금요일 발표와 격주 토요일 시험이에요.</p></details>')}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='starforest-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const nat=n=>Number.isSafeInteger(n)&&n>=0,plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),logOK=l=>plain(l)&&(l.fixedToday===undefined||nat(l.fixedToday))&&(!l.dRight||nat(l.dRight))&&(!l.dTrials||nat(l.dTrials))&&(!l.pt||nat(l.pt))&&['count','right','gold','recovered'].every(k=>nat(l[k]))&&(!l.subjects||plain(l.subjects)&&Object.values(l.subjects).every(a=>plain(a)&&nat(a.n)&&nat(a.r)))
function okSave(v){
return plain(v)&&jellyOK(v.jelly)&&smithOK(v)&&[undefined,0,1,2,3].includes(v.costume)&&raidValid(v.raid)&&validStars(v.stars)&&chatSaveOK(v.chat)&&validPaper(v.paper)&&validPaper(v.lastPaper)&&safeRun(v.run)&&trainingValid(v)&&(!v.run?.active||valid(v.run.current))&&[undefined,-1,0,1,2,3].includes(v.pin)&&v.ver===3&&Array.isArray(v.q)&&v.q.length&&v.q.every(valid)&&['floor','hp','xp','g','hugs','pity','job'].every(k=>nat(v[k]))&&v.floor&&v.hp&&v.pity<30&&v.job<4&&typeof v.nick==='string'&&v.nick.length<=8&&ribbons.includes(v.ribbon)&&['done','seen','wrong','imported'].every(k=>Array.isArray(v[k])&&v[k].every(i=>nat(i)&&i<v.q.length))&&Array.isArray(v.earned)&&plain(v.review)&&Object.values(v.review).every(x=>plain(x)&&nat(x.stage)&&x.stage<3&&nat(x.date))&&plain(v.bag)&&Object.entries(v.bag).every(([i,n])=>String(+i)===i&&nat(+i)&&+i<items.length&&nat(n)&&n>0)&&(v.spent===undefined||nat(v.spent)&&v.spent<=(v.run?.shards??Object.values(v.bag).reduce((n,k)=>n+k-1,0)))&&Array.isArray(v.equip)&&v.equip.length===2&&v.equip.every((i,k)=>i===null||nat(i)&&v.bag[i]&&slot(i)===k)&&plain(v.daily)&&Object.values(v.daily).every(a=>Array.isArray(a)&&a.every(i=>nat(i)&&i<v.q.length))&&plain(v.answers)&&logOK(v.log)&&plain(v.history)&&Object.values(v.history).every(logOK)&&typeof v.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.date)&&(!v.pack||typeof v.pack==='string')
}
async function checkBackup(input){
restored=null;let f=input.files[0];if(!f)return
try{if(f.size>10000000)throw Error();let v=JSON.parse(await f.text());if(!okSave(v))throw Error();restored=v;$('check').innerHTML='<p>'+esc(v.date)+' · '+v.floor+'층 · '+v.g+' G · 문제 '+v.q.length+'개</p>'+btn('현재 기록을 이 백업으로 교체','restore()','on')}catch{$('check').textContent='백업 형식을 확인하세요. 현재 기록은 유지했어요.'}
}
function restore(){if(!restored)return;try{localStorage.setItem('starforest-demo-before-restore',JSON.stringify(s));localStorage.setItem('starforest-demo-v1',JSON.stringify(restored));snapshot=JSON.stringify(restored)}catch{return pop('저장 공간 부족','현재 기록을 유지했어요.')}s=restored;restored=null;session=null;locked=false;$('store').textContent='이 브라우저에 저장';init();render(0);closeBox()}
render()
syncPack()
retryJournal()
window.addEventListener('focus',syncPack)
setInterval(()=>{if(!document.hidden&&!modal.open&&!locked){if(rollover())render(tab);syncPack()}},300000)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden)scene()},420)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&rollover()){closeBox();render(tab)}})

syncChat()
window.addEventListener('focus',()=>syncChat())
setInterval(()=>{if(!document.hidden)syncChat()},300000)
