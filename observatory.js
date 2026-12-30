// Permanent study progress and earned crafting currency stay separate from droppable equipment.
const guilds=['생물','화학','영어','복습']
const guildColor=['#7ce8b2','#b4a4ff','#7acfff','#ff9db2']
const expeditionGear=[
 ['새싹 수련봉','민들레 두건','덩굴 갈고리','꽃비 부채','이끼 사슴관','숲지기 활','생명의 가지'],
 ['구리 망치','수정 고글','청금석 도끼','연금술 플라스크','자수정 왕관','번개 룬검','백금의 천칭'],
 ['자작나무 펜','파도 챙모자','잉크빛 단검','푸른 깃펜','학자의 사각모','바람의 고서','천공의 깃창'],
 ['복숭아 완드','분홍 방울모','기억의 열쇠','소원 등불','새벽 리본관','시간의 모래시계','용사의 약속']
]
const tokenPrices=[1,2,4,6,9,14,24]
const motifs=[
['00000011000110/00000122101221/00000122212221/00000012222210/00000001121100/00000001210000/00000012100000/00000121000000/00001210000000/00012100000000/00121000000000/01210000000000/01100000000000',
'000001111100000/000112222211000/001222233222100/012222333322210/012222233222210/111111111111111/010000000000010/020000000000020',
'00000001111000/00000012222100/00000123112210/00000121001210/00000011001210/00000000012210/00000000122100/00000001221000/00000012210000/00000122100000/00001221000000/00012210000000/00122100000000/00111000000000',
'000111111110000/011322322231100/132232323232231/122232323232221/012223232322210/001223232322100/000122323221000/000012323210000/000001323100000/000000131000000/000000121000000/000000121000000/000000010000000',
'010000000000010/010100000001010/012100010001210/001210131012100/000121232121000/000012232210000/000112222211000/001333333333100',
'00001111110000/00012233321000/00122100012100/01221000001210/01210000000121/12100000000011/12111111111111/12100000000011/01210000000121/01221000001210/00122100012100/00012233321000/00001111110000',
'00000001000000/00111012101110/01233123213321/01222223222221/00111223211110/01122223222110/01221123211210/00100123210010/00000123210000/00000013100000/00000012100000/00000012100000/00000012100000/00000001000000'],
['00001111000000/00012222100000/00122332210000/01223333221000/00122332221000/00012222121000/00001111210000/00000012100000/00000121000000/00001210000000/00012100000000/00121000000000/01110000000000',
'000111111111000/001222222222100/012211111112210/111110000011111/123321111123321/123221222122321/012210000012210/001100000001100',
'00001101100000/00012112111100/00122112232210/01222122333221/12222222322221/01222112232210/00121121111100/00011210000000/00012100000000/00121000000000/01210000000000/01100000000000',
'000001111100000/000001222100000/000001333100000/000001000100000/000010000010000/000100000001000/001222232222100/012223222322210/122322222222221/122222233222221/011111111111110',
'000000010000000/001001232100100/012101333101210/123212232123321/012222232222210/001222232222100/011333333333110',
'000000000011110/000000000122310/000000001223100/000000012231000/000000122310000/000001222221000/000000123110000/000001231000000/000012310000000/010123100000000/001231110000000/001211000000000/012101000000000/011000000000000',
'000000010000000/000000131000000/011111131111110/001000131000100/010100131001010/100010131010001/122210131012221/011100131001110/000000131000000/000000131000000/000001232100000/000011111110000'],
['00000000111100/00000001233210/00000012232100/00000122321000/00001223210000/00012232100000/00122321000000/00113210000000/00112100000000/00121000000000/01110000000000',
'000000111000000/000001222100000/000012232210000/000122233221000/000122222221000/001333333333100/112222222222211/011111111111110',
'000000000000110/000000000001210/000000000012210/000000000122310/000000001223100/000000012231000/000000122310000/000101223100000/000011231000000/000001211000000/000012111100000/000121000000000/001210000000000/001100000000000',
'00000000011110/00000000123210/00000011232100/00000122321100/00001223210000/00001232111000/00012232100000/00012211000000/00122100000000/00121000000000/01210000000000/01100000000000',
'000000111000000/000011222110000/001122232221100/112222232222211/001122222221101/000122222221001/000111111111002',
'000000000000000/011111000111110/122322111223221/123322212223321/122322212223221/122222212222221/123332212233321/122222212222221/111111333111111/000000131000000/000000010000000',
'00000001100000/00001012310000/00012123210000/00122123210100/01222123211210/00122123212210/00012223222100/00001123211000/00000013100000/00000012100000/00000013100000/00000012100000/00000001000000'],
['00000011100000/00001122210000/00012323221000/00012232221000/00001222210000/00000133100000/00000012100000/00000012100000/00000013100000/00000012100000/00000012100000/00000001000000',
'000000131000000/000001232100000/000011111110000/000122222221000/001222232222100/012222232222210/011333333333110',
'00000001111000/00000012222100/00000123003210/00000122002210/00000012222100/00000123111000/00001231000000/00012310000000/00123100000000/01232110000000/01211210000000/00100000000000',
'000000111000000/000001212100000/000111111111000/001222222222100/001233323332100/001233323332100/001233323332100/001222222222100/000111111111000/000000121000000/000000020000000',
'011100000001110/122210000012221/123221111122321/122222333222221/012212333212210/001111222111100/000133333331000',
'011111111111110/012222222222210/001333333333100/000122222221000/000012222210000/000001222100000/000000131000000/000001232100000/000010030010000/000100333001000/001223333322100/012222222222210/011111111111110',
'000110000011000/001221000122100/012332101233210/122222212222221/122222333222221/012223333322210/001222333222100/000122232221000/000012222210000/000001222100000/000000121000000/000000010000000']]
function specialArt(id,x,y,z){
 const group=Math.floor((id-28)/7),rank=id%7
 pix(x,y,motifs[group][rank],['#251c40',guildColor[group],rank>=4?'#ffdb65':'#fff9da'],z)
 if(rank>4)star(x+2*z,y+2*z,colors[rank])
}
const schoolOf=id=>id>=28?Math.floor((id-28)/7):-1
const perk=id=>id>=28?guilds[schoolOf(id)]+' 정답 +'+(id%7+1)+' EXP':''
function bonusXP(subject,review){
 const group=setSchool()
 return (group>=0&&(guilds[group]===subject||review&&group===3)?4:0)+s.equip.reduce((n,id)=>n+(id!=null&&id>=28&&(guilds[schoolOf(id)]===subject||review&&schoolOf(id)===3)?id%7+1:0),0)
}
function rewardGear(i){
 if(s.bag[i]||s.run.vault[i])s.run.shards++
 s.bag[i]=(s.bag[i]||0)+1
}
function starShop(){
 pop('별빛 교환소 · ★ '+s.stars.coins,'<p>별로 원하는 원정 장비를 골라요. 중복은 공격력이 1 올라요. 장비는 던전에서 잃을 수 있지만 모은 별과 원정 기록은 안전해요.</p>'+guilds.map((g,k)=>'<details '+(k===0?'open':'')+'><summary>'+g+' 장비</summary>'+tokenPrices.map((cost,r)=>{
 let i=28+k*7+r
 return row(nameOf(i)+'<br><small>'+tag(i)+'</small>',perk(i)+(s.run.vault[i]?' · 창고 보관 중':s.bag[i]?' · 보유 중':''),btn('★ '+cost,'exchangeInfo('+i+')','light'))
 }).join('')+'</details>').join(''))
}
function exchangeInfo(i){
 const cost=tokenPrices[i%7]
 pop('장비 교환','<div class="center">'+art(i)+'<h2>'+nameOf(i)+'</h2><p>'+tag(i)+' · '+perk(i)+'</p><p>필요 ★ '+cost+'　보유 ★ '+s.stars.coins+'</p><p>'+(s.bag[i]?'중복 장비 · 공격력 +1':s.run.vault[i]?'창고에서 먼저 꺼내 주세요.':'새 장비')+'</p></div><div class="flex">'+btn('목록','starShop()')+(!s.run.vault[i]&&s.stars.coins>=cost?btn('교환 확정','exchange('+i+')','on'):'')+'</div>')
 icon(modal.querySelector('[data-gear]'),i)
}
function exchange(i){
 if(inDanger())return pop('던전 진행 중','안전 귀환 후 교환할 수 있어요.')
 if(locked||!Number.isInteger(i)||i<28||i>=items.length||s.run.vault[i]||s.stars.coins<tokenPrices[i%7])return
 s.stars.coins-=tokenPrices[i%7];rewardGear(i);render();reveal([[i,s.bag[i]]],true)
}
const allSkyCards=skyTopics.flatMap(t=>t.cards)
const milestones=[10,25,40],payout=[1,2,3]
function emptyStars(){return {coins:0,topics:skyTopics.map(()=>({stage:0,due:0,best:0,perfect:false,attempts:0})),today:'',solved:[],claims:[],trip:null}}
function validStars(x){
 if(x===undefined)return true
 if(!plain(x)||!nat(x.coins)||!Array.isArray(x.topics)||x.topics.length!==skyTopics.length||!x.topics.every(p=>plain(p)&&nat(p.stage)&&p.stage<=4&&nat(p.due)&&nat(p.best)&&p.best<=8&&nat(p.attempts)&&typeof p.perfect==='boolean')||!Array.isArray(x.solved)||!x.solved.every(v=>typeof v==='string')||!Array.isArray(x.claims)||!x.claims.every(v=>milestones.includes(v))||typeof x.today!=='string')return false
 const t=x.trip
 return t===null||plain(t)&&nat(t.id)&&t.id<12&&Array.isArray(t.order)&&t.order.length===8&&new Set(t.order).size===8&&t.order.every(i=>nat(i)&&i<8)&&Array.isArray(t.answers)&&t.answers.length<=8&&t.answers.every(i=>[1,2,3,4].includes(i))&&typeof t.started==='string'&&typeof t.free==='boolean'&&nat(t.gold)&&nat(t.streak)&&nat(t.longest)&&nat(t.reward)&&nat(t.progress)&&t.progress<=4
}
function resetStars(){
 if(s.stars.today!==today()){s.stars.today=today();s.stars.solved=[];s.stars.claims=[]}
}
function rememberCard(q){
 resetStars()
 const code=q[0]+' '+q[1].trim()
 if(s.stars.solved.includes(code))return false
 s.stars.solved.push(code)
 return true
}
function checkDay(){
 let a=s.stars,n=a.solved.length
 return milestones.filter(m=>n>=m&&!a.claims.includes(m))
}
function claimStar(m){
 if(locked)return
 resetStars()
 if(!checkDay().includes(m))return
 let n=payout[milestones.indexOf(m)]
 s.stars.claims.push(m);s.stars.coins+=n;render(8)
 pop('오늘의 탐험 보상','<div class="center"><h2>★ +'+n+'</h2><p>서로 다른 문제 '+m+'개를 풀었어요.</p>'+btn('장비 교환','starShop()','on')+'</div>')
}
const dueStars=()=>s.stars.topics.filter(p=>p.stage>0&&p.stage<4&&p.due<=day()).length
const shuffleDeck=a=>{let r=a.slice();for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
const starAvailable=p=>p.stage<4&&p.due<=day()
let starGroup=1
function selectGroup(n){starGroup=n;render(8)}
function constellation(){
 resetStars()
 let a=s.stars,t=a.trip,total=a.topics.filter(p=>p.stage===4).length
 const ids=skyTopics.map((_,i)=>i).filter(i=>skyTopics[i].subject===guilds[starGroup])
 let order=ids.slice().sort((u,v)=>Number(starAvailable(a.topics[v]))-Number(starAvailable(a.topics[u]))||a.topics[v].stage-a.topics[u].stage)
 return '<div class="skyhead"><div class="flex wrap"><div><h2>별자리 원정</h2><small>완성 '+total+' / 12　·　오늘 복습 '+dueStars()+'개</small></div>'+btn('★ '+a.coins+'　장비 교환','starShop()','on')+'</div><div class="skytrack">'+a.topics.map((p,i)=>'<button aria-label="'+skyTopics[i].title+' '+p.stage+'단계" onclick="brief('+i+')" style="color:'+(p.stage?guildColor[guilds.indexOf(skyTopics[i].subject)]:'#97a2c4')+'">'+(p.stage===4?'✹':p.stage?'★':'☆')+'</button>').join('')+'</div>'+(t?row(skyTopics[t.id].title,t.answers.length+' / 8문제 · 자동 저장',btn(t.answers.length===8?'결과 보기':'이어서 풀기','starResume()','on')):'')+'</div>'+
 '<div class="split"><div><article><div class="skyfilters">'+guilds.slice(0,3).map((g,i)=>btn(g+' '+a.topics.filter((p,j)=>p.stage&&starAvailable(p)&&skyTopics[j].subject===g).length,'selectGroup('+i+')',i===starGroup?'on':'')).join('')+'<p><small>숫자는 오늘 복습할 주제 수예요. 한 주제당 8문제예요.</small></p>'+order.map(id=>{
 let p=a.topics[id],l=skyTopics[id],label=p.stage===4?'완성':p.stage?starAvailable(p)?'복습일 도착':dateStr(p.due)+' 복습':p.attempts?'다시 도전':'첫 도전'
 return row(l.title+'　<b>'+'★'.repeat(p.stage)+'☆'.repeat(4-p.stage)+'</b>',label+(p.attempts?' · 최고 '+p.best+'/8':''),btn('열기','brief('+id+')','light'))
 }).join('')+'</article></div><div>'+raidTile()+'<article><h3>오늘의 탐험　<b>'+a.solved.length+'문제</b></h3>'+bar(a.solved.length,40)+milestones.map((m,i)=>row(m+'문제','★ '+payout[i],a.claims.includes(m)?'✓ 수령':a.solved.length>=m?btn('받기','claimStar('+m+')','on'):'<small>'+(m-a.solved.length)+'개 남음</small>')).join('')+'<p><small>일반 퀘스트, 원정, 주간 보스, 던전, 제출한 모의고사에서 서로 다른 문제를 하루 한 번씩 세요. 같은 문제를 반복해도 개수가 늘지 않아요.</small></p></article><article><h3>별자리 완성 방법</h3><p>처음엔 6개, 이후엔 7개 이상 정답이면 통과해요. 성공한 날부터 1일, 3일, 7일을 띄워 복습해요.</p><small>단계별로 별 1·2·3·4개를 얻고, 주제별 첫 만점에 별 1개를 더 받아요. 원정은 체력과 장비를 잃지 않아요.</small></article></div></div>'
}
function brief(id){
 const t=s.stars.trip
 if(t&&t.answers.length<8){
  if(t.id===id)return starResume()
  return pop('진행 중인 원정','<p>'+skyTopics[t.id].title+' · '+t.answers.length+' / 8</p><p>먼저 이어서 풀거나 이번 시도를 중단하고 주제를 바꿀 수 있어요. 받은 보상과 오답은 남아요.</p><div class="flex">'+btn('주제 변경','switchSky('+id+')','light')+btn('이어서 풀기','starResume()','on')+'</div>')
 }
 let a=skyTopics[id],p=s.stars.topics[id],isFree=!starAvailable(p)
 pop(a.subject+' · '+a.title,'<small>먼저 답을 보지 않고 영어로 설명해 보세요.</small><h2>'+a.prompt+'</h2><details class="result"><summary>핵심 문장 확인</summary><p>'+a.model+'</p></details><p>'+(isFree?'자유 연습 · 보상과 오답 기록은 변하지 않아요.':(p.stage?7:6)+' / 8 이상 정답이면 ★ '+(p.stage+1)+'개 · 오답은 복습 수첩으로 이동해요.')+'</p>'+btn(isFree?'자유 연습 시작':'원정 시작','startStar('+id+')','on'))
}
function switchSky(id){s.stars.trip=null;render(8);brief(id)}
function startStar(id){
 if(locked)return stale()
 rollover();resetStars()
 let p=s.stars.topics[id]
 s.stars.trip={id,order:shuffleDeck([0,1,2,3,4,5,6,7]),answers:[],started:today(),free:!starAvailable(p),gold:0,streak:0,longest:0,reward:0,progress:p.stage}
 render(8);starAsk()
}
function starResume(){
 let t=s.stars.trip
 if(!t)return
 if(t.answers.length===8)return starReport()
 starAsk()
}
let displayed=[]
function starAsk(){
 let t=s.stars.trip,k=t.answers.length,q=skyTopics[t.id].cards[t.order[k]]
 displayed=shuffleDeck([1,2,3,4])
 pop(skyTopics[t.id].title+' · '+(k+1)+' / 8',bar(k,8)+'<small>'+(t.free?'자유 연습':'연속 정답 '+t.streak+' · 보상 +'+t.gold+' G')+'</small><h2>'+esc(q[1])+'</h2>'+displayed.map((v,i)=>btn('<i>'+(i+1)+'</i> '+esc(q[v+1]),'starAnswer('+v+','+k+')','choice')).join(''))
}
function starCorrect(t,k){return t.answers[k]===skyTopics[t.id].cards[t.order[k]][6]}
function starCount(t){return t.answers.filter((_,k)=>starCorrect(t,k)).length}
function starAnswer(v,k){
 const t=s.stars.trip
 if(!t||t.answers.length!==k||k>=8||locked||![1,2,3,4].includes(v))return
 rollover();resetStars()
 const a=skyTopics[t.id],q=a.cards[t.order[k]],p=s.stars.topics[t.id],ok=v===q[6]
 t.answers.push(v);t.streak=ok?t.streak+1:0;t.longest=Math.max(t.streak,t.longest)
 let gold=0,xp=0,reason=''
 if(!t.free){
  const fresh=rememberCard(q)
  if(fresh){
   const stat=s.log.subjects[a.subject]??={n:0,r:0}
   stat.n++;s.log.count++
   if(ok){s.log.right++;stat.r++;s.hugs++}
   gold=ok?15:10;xp=ok?10+bonusXP(a.subject,p.stage>0):5
   s.g+=gold;s.log.gold+=gold;s.xp+=xp;t.gold+=gold
  }else reason='오늘 이미 푼 문제 · 단계 도전만 반영'
  if(!ok)sendWrong(q,v)
  if(k===7){
   const score=starCount(t);p.attempts++;p.best=Math.max(p.best,score)
   if(score>=(p.stage?7:6)&&starAvailable(p)){
    p.stage++;t.reward=p.stage
    p.due=p.stage<4?day()+[1,3,7][p.stage-1]:0
    if(score===8&&!p.perfect){p.perfect=true;t.reward++}
    s.stars.coins+=t.reward
   }
  }
 }
 render(8)
 pop(a.title+' · '+(k+1)+' / 8','<h2 class="'+(ok?'mint':'pink')+'">'+(ok?'정답!':'다시 짚어볼 개념')+'</h2><p>'+esc(q[1])+'</p><div class="result">'+(!ok?'<p class="pink">내 답 · '+esc(q[v+1])+'</p>':'')+'<p class="mint">정답 · '+esc(q[q[6]+1])+'</p>'+esc(q[7])+'</div><div class="flex"><small>'+(gold?'+'+gold+' G · +'+xp+' EXP':t.free?'자유 연습':reason)+'</small>'+btn(k===7?'원정 결과':'다음 문제',k===7?'starReport()':'starAsk()','on')+'</div>')
}
function starReport(){
 const t=s.stars.trip,p=s.stars.topics[t.id],score=starCount(t)
 const fail=score<(t.progress?7:6)
 pop(skyTopics[t.id].title+' · 결과','<div class="center"><h2>'+score+' / 8　'+(t.free?'연습 완료':fail?'재도전':'통과!')+'</h2><b>최장 '+t.longest+'연속 정답　+'+t.gold+' G　★ +'+t.reward+'</b><p>'+(t.free?'자유 연습을 마쳤어요.':fail?'오답을 확인한 뒤 다시 도전해요.':p.stage===4?'별자리 완성!':dateStr(p.due)+'에 다시 만나요.')+'</p></div>'+t.answers.map((j,k)=>{
 if(starCorrect(t,k))return ''
 let q=skyTopics[t.id].cards[t.order[k]]
 return '<details class="entry"><summary>'+esc(q[1])+'</summary><p class="mint">'+esc(q[q[6]+1])+'</p>'+esc(q[7])+'</details>'
 }).join('')+'<p class="flex wrap">'+btn('원정 목록','endStar()','light')+(score<8&&!t.free?btn('틀린 문제만 다시 풀기','starMiss()','light'):'')+(fail&&!t.free?btn('재도전','startStar('+t.id+')','on'):btn('장비 교환','starShop()','on'))+'</p>')
}
function endStar(){s.stars.trip=null;closeBox();render(8)}
function starMiss(){
 const t=s.stars.trip
 if(!t||t.free||t.answers.length!==8)return
 const list=t.order.flatMap((v,k)=>{
  const q=skyTopics[t.id].cards[v]
  const i=s.q.findIndex(a=>a[0]===q[0]&&a[1]===q[1])
  return starCorrect(t,k)||i<0?[]:[i]
 })
 if(list.length){endStar();begin(list,true,'원정 오답 연습')}
}
