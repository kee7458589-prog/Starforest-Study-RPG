const JOURNAL_UPLOAD=false
const trainingSubjects=['생물','화학','영어','PT','기타']
const duration=ms=>{let t=Math.floor(ms/1000);return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':')}
function elapsed(){let t=s.training;return t.ms+(t.since===null?0:Math.max(0,Date.now()-t.since))}
function studyTotal(date){return s.journals.filter(j=>j.day===date).reduce((n,j)=>n+j.ms,0)}
function focusGold(){return Math.max(0,Math.floor((studyTotal(today())+elapsed())/300000)-Math.floor(studyTotal(today())/300000))*10}
function clockPaint(){
 if(tab!==5||!$('stopwatch'))return
 $('stopwatch').textContent=duration(elapsed())
 $('focusGold').textContent=mineLabel();$('vein').innerHTML=veinTime();if(reduce)minePaint()
}
function training(){
 let t=s.training,running=t.since!==null
 return '<div class="split"><div><article><div class="flex wrap"><h3>별빛 광산</h3>'+btn(pickNames[s.mine.tier]+' 곡괭이 ▸','pickMenu()','light')+(s.jelly.egg||s.jelly.owned.length===7?'':btn('펫 알','jellyBook()','light'))+'</div><canvas id="mineScene" width="264" height="92" style="width:100%;image-rendering:pixelated;border-radius:10px" aria-label="별빛 광산 채굴 장면"></canvas><div id="vein">'+veinTime()+'</div><div class="timer"><small>'+(running?'● 집중 중':t.ms?'잠시 멈춤':'순공 시간')+'</small><div id="stopwatch">'+duration(elapsed())+'</div><b id="focusGold">'+mineLabel()+'</b><p>'+btn(running?'일시 정지':t.ms?'이어서 공부':'공부 시작','toggleStudy()','on')+'</p></div><label>과목<select id="trainSubject" onchange="captureStudy()">'+trainingSubjects.map(v=>'<option '+(t.subject===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>공부한 내용<textarea maxlength="2000" id="studyText" oninput="captureStudy()" placeholder="예시: 감수분열 I과 II를 비교했다. 염색체 수와 염색분체 수가 헷갈린다.">'+esc(t.text)+'</textarea></label><div class="flex">'+btn('초기화','resetStudy()','light')+btn('종료하고 일지 저장','finishStudy()','on')+'</div><p id="trainError" class="pink"></p><small>일시 정지한 시간은 제외해요. 창을 닫아도 계속 측정돼요. 저장한 날의 누적 5분마다 10 G를 지급해요. 채굴은 일지 저장 시 정산해요. 순공 10분당 강화석 1개, 30분당 별조각 1개예요. 매 10분마다 황금 12% (강화석 +2), 무지개 3% (강화석 +3, 별조각 +2).</small><p><small>일지는 현재 브라우저에 저장해요. 개인 정보는 적지 마세요.</small></p></article></div><div><article><h3>오늘 순공　<b>'+duration(studyTotal(today()))+'</b></h3><small>일지에 저장한 시간 기준 · '+s.journals.length+'개 기록</small><p>'+btn('일지 모아보기','diary()','light')+'</p>'+journalRows(s.journals.slice(-4).reverse())+'</article></div></div>'
}
function captureStudy(){if(!$('trainSubject'))return;s.training.subject=$('trainSubject').value;s.training.text=$('studyText').value.slice(0,2000);save()}
function toggleStudy(){
 if(locked)return stale()
 captureStudy();let t=s.training
 if(t.since===null)t.since=Date.now();else{t.ms=elapsed();t.since=null}
 render(5)
}
function resetStudy(){pop('훈련 초기화','<p>지금 측정한 시간과 작성 중인 내용만 지울까요? 저장한 일지는 유지돼요.</p>'+btn('계속 공부','closeBox()')+btn('초기화','clearStudy()','light'))}
function clearStudy(){s.training={ms:0,since:null,subject:s.training.subject,text:''};closeBox();render(5)}
function finishStudy(){
 captureStudy();rollover()
 if(locked)return stale()
 let t=s.training,ms=elapsed()
 if(ms<1000||!t.text.trim()){$('trainError').textContent=ms<1000?'먼저 공부를 시작해 주세요.':'공부한 내용을 적어 주세요.';return}
 let j={id:crypto.randomUUID(),day:today(),ended:Date.now(),ms,subject:t.subject,text:t.text.trim(),gold:focusGold(),synced:false}
 const loot=yieldAt(ms),hatched=incubate(ms)
 j.goldVeins=loot.gold;j.rainbows=loot.rainbow
 j.ore=loot.ore;j.shards=loot.shards
 s.mine.ms+=ms;s.smith.ore+=loot.ore;s.run.shards+=loot.shards
 s.journals.push(j);s.g+=j.gold;s.log.gold+=j.gold
 clearStudy();if(locked)return
 uploadJournal(j);if(hatched!==null)hatchShow(hatched)
}
function journalRows(list){
 return list.length?list.map(j=>'<div class="entry"><div class="flex"><b>'+esc(j.subject)+'</b><span>'+duration(j.ms)+'</span></div><small>'+esc(j.day)+' · +'+j.gold+' G'+(j.ore?' · ◆ '+j.ore+' · ✦ '+j.shards:'')+(j.goldVeins?' · 황금 ×'+Number(j.goldVeins):'')+(j.rainbows?' · 무지개 ×'+Number(j.rainbows):'')+'</small><p>'+esc(j.text)+'</p><small class="sync" id="j'+esc(j.id)+'">'+'기기에 저장됨'+'</small>'+(linked(j).length?'<p>'+btn('관련 문제 연습','practiceEntry(\''+j.id+'\')','light')+'</p>':'')+'</div>').join(''):'<p>첫 공부를 마치면 여기에 일지가 쌓여요.</p>'
}
function diary(){
 pop('순공 일지','<input type="search" placeholder="내용, 과목, 날짜 검색" aria-label="일지 검색" oninput="searchJournal(this.value)">'+'<div id="entries">'+journalRows(s.journals.slice().reverse())+'</div>')
}
function searchJournal(q){$('entries').innerHTML=journalRows(s.journals.filter(j=>(j.day+' '+j.subject+' '+j.text).toLowerCase().includes(q.trim().toLowerCase())).reverse())}
const syncing=new Set()
async function uploadJournal(j){
 if(!JOURNAL_UPLOAD||j.synced||syncing.has(j.id)||locked)return
 syncing.add(j.id)
 try{
 let res=await fetch('/api/journal',{method:'POST',headers:{'Content-Type':'application/json','X-Starforest':'journal'},body:JSON.stringify({id:j.id,ended:j.ended,ms:j.ms,subject:j.subject,text:j.text})})
 if(!res.ok||!(await res.json()).saved)throw Error()
 j.synced=true;save()
 }catch{}finally{
 syncing.delete(j.id)
 document.querySelectorAll('[id="j'+j.id+'"]').forEach(el=>el.textContent=j.synced?'출제용 저장 완료':'기기에만 저장 · 일지에서 재시도')
 }
}
async function retryJournal(){for(let j of s.journals.filter(j=>!j.synced))await uploadJournal(j)}
function trainingValid(v){
 let t=v.training
 return validMine(v.mine)&&(!t||plain(t)&&nat(t.ms)&&(t.since===null||nat(t.since))&&trainingSubjects.includes(t.subject)&&typeof t.text==='string')&&(!v.journals||Array.isArray(v.journals)&&v.journals.every(j=>plain(j)&&typeof j.id==='string'&&/^[0-9a-f-]{36}$/i.test(j.id)&&nat(j.ms)&&(j.ore===undefined||nat(j.ore)&&nat(j.shards))&&nat(j.ended)&&nat(j.gold)&&typeof j.day==='string'&&trainingSubjects.includes(j.subject)&&typeof j.text==='string'&&j.text.length<=2000))
}
setInterval(clockPaint,500)
// The instant practice button only retrieves existing cards. New questions are prepared in the evening.
const practiceTerms=[
 ['감수분열|meiosis|상동|염색분체|교차','meiosis|homologous|chromatid|crossing over|assortment'],
 ['전자|쿨롱|전하|electron|coulomb','electron|coulomb|proton|charge'],
 ['산화물|명명법|화합물|oxide|산소산','oxide|acid|formula|hydride|name'],
 ['우성|열성|대립|dominant|recessive','dominant|allele|dominance'],
 ['해당|글루코스|세포호흡|atp|미토콘드리아|glycolysis','glycolysis|respiratory|respiration|glucose|mitochondri|ATP'],
 ['수일치|불가산|대명사|명사|수량','neither|each|scenery|mathematics|advice|police|information|fats|classmates|employees'],
 ['동명사|수동태|동사|시제','used to|suggested|made the|objected|sofa|depend|meeting']
]
function linked(j){
 const terms=practiceTerms.filter(([input])=>new RegExp(input,'i').test(j.text)).map(([,out])=>new RegExp(out,'i'))
 const tokens=j.text.toLowerCase().split(/[^a-z0-9가-힣]+/).filter(v=>v.length>=3)
 return allCards().filter(a=>j.subject==='기타'||a[0]===j.subject).filter(a=>terms.some(t=>t.test(a.slice(1,6).join(' ')))||tokens.some(v=>a.join(' ').toLowerCase().includes(v))).slice(0,5)
}
function practiceEntry(id){
 const entry=s.journals.find(j=>j.id===id)
 if(!entry)return
 const cards=linked(entry)
 if(!cards.length)return pop('관련 문제 준비 중','현재 문제은행에서 맞는 문제를 찾지 못했어요. 다른 키워드로 시도해 보세요.')
 let list=cards.map(q=>{let i=s.q.findIndex(v=>v[0]===q[0]&&v[1]===q[1]);if(i<0){i=s.q.length;s.q.push(q);s.seen.push(i)}return i})
 save();begin(list,true,'일지 연관 연습')
}

const pickNames=['나무','철','수정','별빛'],pickColors=['#dda065','#bbdbe6','#71ecf7','#ff83d9']
const pickFees=[[100,2],[280,5],[600,10]],pickPeriod=[0,3,2,1]
function validMine(m){
 return m===undefined||plain(m)&&nat(m.ms)&&(m.seed===undefined||nat(m.seed)&&m.seed<4294967296)&&nat(m.tier)&&m.tier<4
}
// A stable roll per completed ten-minute interval, across resets and split journals.
function veinKind(index){
 let x=(s.mine.seed+Math.imul(index,0x9e3779b9))|0
 x=Math.imul(x^(x>>>16),0x21f0aaad)
 x=Math.imul(x^(x>>>15),0x735a2d97)
 const roll=((x^(x>>>15))>>>0)/4294967296
 return roll<.03?2:roll<.15?1:0
}
function yieldAt(ms){
 const m=s.mine,period=pickPeriod[m.tier],total=m.ms+ms
 const times=size=>Math.floor(total/size)-Math.floor(m.ms/size)
 let gold=0,rainbow=0
 for(let n=Math.floor(m.ms/600000)+1;n<=Math.floor(total/600000);n++){
  const k=veinKind(n)
  if(k===1)gold++
  if(k===2)rainbow++
 }
 return {gold,rainbow,ore:gold*2+rainbow*3+times(600000)+(period?times(600000*period):0),shards:rainbow*2+times(1800000)}
}
function mineLabel(){
 const t=elapsed(),v=yieldAt(t)
 return '저장 시 +'+focusGold()+' G　◆ '+v.ore+'　✦ '+v.shards
}
function veinTime(){
 const total=s.mine.ms+elapsed(),left=600000-total%600000
 const egg=s.jelly.egg,remain=egg?Math.max(0,1800000-egg.ms-elapsed()):0
 const v=yieldAt(elapsed())
 const note=(v.gold?'황금 ×'+v.gold+' ':'')+(v.rainbow?'무지개 ×'+v.rainbow+' ':'')
 return (note?'<b style="color:#ffcf72">'+note+'발견!</b><br>':'')+(egg?'<b class="pink">'+(remain?'부화까지 '+duration(Math.ceil(remain/1000)*1000).slice(3):'일지 저장 시 부화!')+'</b><br>':'')+'<small>◆ 다음 강화석 '+duration(Math.ceil(left/1000)*1000).slice(3)+'　·　✦ 다음 별조각 '+duration(Math.ceil((1800000-total%1800000)/1000)*1000).slice(3)+'</small>'+bar(total%600000,600000)
}
function pickMenu(){
 const n=s.mine.tier,cost=pickFees[n],busy=s.training.since!==null||s.training.ms>0
 pop('곡괭이 공방','<p>◆ 강화석 '+s.smith.ore+'개　·　'+s.g+' G</p>'+pickNames.map((v,i)=>row(v+' 곡괭이',i?'누적 '+pickPeriod[i]*10+'분마다 강화석 1개 추가':'10분마다 강화석 1개',n===i?'사용 중':n>i?'✓':'')).join('')+'<p><small>모든 곡괭이는 기본 채굴량에 보너스를 더해요. 저장한 시간은 날짜가 바뀌어도 이어지고, 곡괭이는 던전에서 잃지 않아요.</small></p>'+(cost?'<p>'+pickNames[n+1]+' 곡괭이 제작 · '+cost[0]+' G + ◆ '+cost[1]+'</p>'+(busy?'일지를 저장한 뒤 제작할 수 있어요.':inDanger()?'던전에서 귀환한 뒤 제작해 주세요.':s.g<cost[0]||s.smith.ore<cost[1]?'골드나 강화석이 부족해요.':btn('제작하고 장착','pickUp('+n+')','on')):'최고 단계 달성!'))
}
function pickUp(n){
 const cost=pickFees[n]
 if(locked||inDanger()||!cost||s.mine.tier!==n||s.training.since!==null||s.training.ms||s.g<cost[0]||s.smith.ore<cost[1])return
 captureStudy();s.g-=cost[0];s.smith.ore-=cost[1];s.mine.tier++;render(5);pickMenu()
}
setInterval(()=>{if(tab===5&&!document.hidden&&!modal.open&&!reduce&&s.training.since!==null)minePaint()},60)
function minePaint(){
 const canvas=$('mineScene')
 if(!canvas||!canvas.getContext('2d').rotate)return
 const old=c;c=canvas.getContext('2d')
 const active=s.training.since!==null&&!reduce
 const t=active?elapsed()/1000:0,p=(t/1.85)%1,hitAt=.54
 const swing=p<.3?-.8*Math.sin(p/.3*1.571):p<hitAt?-.8+2.35*((p-.3)/.24)**2:1.55*(1-Math.min(1,(p-hitAt)/.36))**2
 const dust=(p-hitAt)/.4,bump=active&&dust>=0&&dust<.16?1:0
 const ink='#17152f',gem=pickColors[s.mine.tier]
 rect(0,0,264,92,ink)
 for(let i=0;i<32;i++){
  let x=i*53%264,y=i*17%70
  disk(x,y,9+i%12,['#282446','#252343','#30294f'][i%3])
 }
 disk(102,64,54,'#151831');disk(102,64,44,'#20224b')
 for(let i=0;i<6;i++)rect(64+i*5,29+i*6,76-i*10,4,'#292958')
 for(let i of [38,152,243]){
  rect(i,0,10,75,'#543346');rect(i+1,0,3,75,'#855057')
  rect(i-1,54,12,6,'#373453')
 }
 rect(0,0,264,9,'#794654');rect(0,8,264,4,'#442a44')
 for(let x of [53,233]){
  rect(x,10,2,12,ink);disk(x,27,16,'#ff88451c');disk(x,27,10,'#ffae4933')
  rect(x-5,20,12,15,ink);rect(x-3,22,8,10,'#ff9a46');rect(x-1,23,4,8,'#fff195')
 }
 rect(0,73,264,19,'#423352');rect(0,73,264,3,'#795670')
 for(let i=0;i<17;i++)rect(i*16,80,10,9,'#281e39')
 for(let y of [80,87])rect(0,y,264,2,'#98778c')
 for(let i=0;i<7;i++){
  let x=184+i*19%61,y=58+i*7%14
  disk(x,y,17,ink);disk(x,y,14,'#504574');disk(x-4,y-4,7,'#635989')
 }
 const crystal='0001000/0012100/0122310/1222331/1242331/1242331/1222331/1222331/1222331/0122310'
 const total=s.mine.ms+elapsed(),n=Math.floor(total/600000)
 const rare=n&&total%600000<60000?veinKind(n):0
 const palette=rare===2?['#ff77be','#75e9ff','#bd85ff','#ffdc62','#89ffbd']:null
 const color=palette?palette[Math.floor(t*3)%5]:rare?'#ffd55a':'#ed61ba'
 for(let [x,y,z] of [[178,40,3],[196,26,4],[218,49,2],[8,50,2],[24,43,3]])pix(x+bump,y,crystal,[ink,color,rare===2?'#7055cf':rare?'#c66b28':'#982c91','#fff0fa'],z)
 for(let i=0;i<3;i++)star(186+16*i,43+i*6+Math.round(2*Math.sin(t*3+i)),i===1?'#fff':'#ff8dde')
 // Ore cart
 rect(45,58,36,18,ink);rect(47,60,32,13,'#89618a');rect(42,56,42,5,'#be93ac')
 for(let x of [51,73]){disk(x,77,5,ink);disk(x,77,2,'#a6b0d1')}
 for(let i=0;i<Math.min(5,yieldAt(elapsed()).ore);i++)disk(50+6*i,55-i%2*4,4,'#ff92cc')
 if(s.jelly.egg){
  const progress=(s.jelly.egg.ms+elapsed())/1800000
  const x=87+Math.round(Math.sin(t*8)*Math.min(2,progress*2))
  pix(x,52,'0001111000/0012222100/0124422210/0124423310/1222233331/1233223321/1333322221/1233223321/0122233310/0113333110/0011111100',[ink,'#fff5df','#ed81ce','#fff'],2)
  if(progress>=.5)pix(x+8,54,'10/01/10/01',[ink],2)
  if(progress>=1)star(x+10,46,'#ffe492')
 }
 if(s.jelly.active!==null)jellySprite(s.jelly.active,58,41+Math.round(Math.sin(t*4)),1)
 c.save();c.translate(-40+Math.round(2*swing),-35+Math.round(Math.max(0,swing)*2))
 drawFather(0,false,0,[null,s.equip[1]]);drawChild(0,false);c.restore()
 // Swing the pick around the hands, then throw chips from the point of impact.
 c.save();c.translate(146,62);c.rotate(swing)
 rect(-2,-34,5,42,ink);rect(-1,-32,3,39,'#d28b50')
 pix(-15,-37,'000111111111000/011222333222110/122211111112221/121000000000121/110000000000011',[ink,gem,'#fff4d4'],2)
 c.restore();rect(143,59,6,6,'#ffdcaf')
 if(active&&dust>=0&&dust<1){
  for(let i=0;i<9;i++)rect(180-(i*6%35)*dust,55-(24+i*6)*dust+48*dust*dust,2,2,i%2?'#fff498':'#ffa4ef')
  if(dust<.3)star(180,55,'#fff9ab')
 }
 c=old
}
