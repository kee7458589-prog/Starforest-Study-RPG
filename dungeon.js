// Dungeon has its own life pool. Banked gear never enters combat.
const reviveFee=100,health=3
function loadoutPay(){return s.equip.reduce((v,i)=>v+(i==null?0:1+Math.floor(i%7/2)+Math.floor(temper(i)/3)),0)}
function inDanger(){return s.run.active&&s.run.hp>0}
function newRun(){return {hp:health,bank:0,vault:{},lives:1,depth:0,record:0,deaths:0,queue:[],active:false,log:[],last:null,shards:0}}
function initRun(){
 if(!s.run){s.run=newRun();s.run.shards=Object.values(s.bag).reduce((t,n)=>t+n-1,0)}
 s.run.misses??=[];s.journals??=[]
 s.training??={ms:0,since:null,subject:'생물',text:''}
}
function safeRun(v){
 if(v===undefined)return true
 return plain(v)&&(!v.misses||Array.isArray(v.misses)&&v.misses.every(nat))&&['hp','bank','lives','depth','record','deaths','shards'].every(k=>nat(v[k]))&&v.hp<=health&&v.lives<=1&&plain(v.vault)&&Object.entries(v.vault).every(([i,n])=>String(+i)===i&&items[+i]&&nat(n)&&n>0)&&Array.isArray(v.queue)&&v.queue.every(x=>nat(x))&&Array.isArray(v.log)&&v.log.every(x=>plain(x)&&nat(x.floor)&&nat(x.gold)&&nat(x.gear)&&typeof x.day==='string')&&(!v.last||plain(v.last)&&nat(v.last.i)&&nat(v.last.j)&&typeof v.last.ok==='boolean'&&nat(v.last.gain))
}
function allCards(){
 let pool=new Map()
 for(let q of [...seed,...extra,...lessons.flatMap(l=>l.questions),...allSkyCards,...s.q])if(q[0]!=='PT')pool.set(q[0]+q[1].trim(),q)
 return [...pool.values()]
}
function hpView(){return '<span class="pink">'+'♥'.repeat(s.run.hp)+'♡'.repeat(health-s.run.hp)+'</span>'}
function dungeon(){
 let d=s.run,bag=owned().length,stored=Object.keys(d.vault).length,count=allCards().length
 return '<div class="split"><div><article class="gate"><div class="flex"><h2>무한문제 던전</h2>'+hpView()+'</div><div class="gateart"><canvas id="gate" width="196" height="68"></canvas></div><div class="flex"><strong>'+(d.hp?(d.depth+1)+'층 도전':'부활 대기')+'</strong><small>최고 '+d.record+'층 통과 · 사망 '+d.deaths+'회</small></div><p>생물 · 화학 · 영어　<b>'+count+'문제</b></p><small>기본 훈련, 별자리 원정, 필기 세트, 가져온 퀘스트의 객관식 전체를 한 바퀴씩 섞어요. PT는 제외돼요.</small><p class="pink">오답과 포기는 체력 −1. 체력이 0이 되면 소지 골드와 장착 장비를 포함한 가방 속 모든 장비를 잃어요.</p>'+
 (d.hp?btn(d.active?'진행 중인 문제로':'입장 준비','enterRun()','on'):btn(d.lives?'무료 부활 1회 사용':'부활 · '+reviveFee+' G','revive()','on'))+
 '<p><small>첫 부활은 저장 기록당 한 번 무료예요. 무료 부활 잔여 '+d.lives+'회. 사망 시 잃은 재화는 돌아오지 않아요. 이후 부활은 소지금과 창고에서 합산해요. 일반 학습은 계속 가능해요.</small></p></article></div><div><article><h3>안전 창고</h3>'+row('소지 '+s.g+' G · 장비 '+bag+'종','창고 '+d.bank+' G · 장비 '+stored+'종',btn('관리','bank()','light'))+'<p><small>창고 속 장비는 공격력에서 제외돼요. 별조각과 학습 기록, 레벨, 동료의 장식은 안전해요.</small></p></article><article><h3>탐험 규칙</h3><p>정답 +10 G · +5 EXP<br>착용 장비 추가 보상 +'+loadoutPay()+' G<br>5층마다 추가 30 G<br>안전 귀환 후에도 남은 체력과 층은 유지돼요.</p><small>닫아도 같은 문제에서 재개해요. 틀린 문제는 복습 수첩으로 보내요.</small></article>'+
 mistakeSummary()+(d.log.length?'<article><h3>최근 사망 기록</h3>'+d.log.slice(-3).reverse().map(v=>row(esc(v.day)+' · '+v.floor+'층',v.gold+' G · 장비 '+v.gear+'종 손실')).join('')+'</article>':'')+'</div></div>'
}
function gateArt(){
 if(!$('gate'))return
 c=$('gate').getContext('2d')
 rect(0,0,196,68,'#16132d')
 for(let i=0;i<80;i++)rect(i*71%196,i*i%66,1,1,'#8367b3')
 for(let n=0;n<8;n++)rect(33+n*3,65-n*2,130-n*6,2,n%2?'#44345f':'#594777')
 for(let n=0;n<10;n++){disk(98,33,32-n*2,['#372b57','#7f63a5','#413971','#b573fb','#633e9e','#462875','#322058','#281647','#211337','#151627'][n])}
 for(let i=0;i<2;i++){
 let x=i?141:45;for(let j=0;j<7;j++)rect(x,22+j*5,10,4,j%2?'#594878':'#40375d')
 rect(x-2,19,14,4,'#9377ac');disk(x+5,14,5,'#e26a77');disk(x+5,15,3,'#ffce67');star(x+5,14,'#ffdf91')
 }
 beast(s.run.depth%20+1,98,53,tick)
 c=sky
}
function bank(){
 let d=s.run
 if(d.active)return pop('창고 이용 안내','문제를 채점한 뒤 안전 귀환하면 창고를 이용할 수 있어요.'+btn('던전으로','enterRun()'))
 pop('안전 창고','<div class="result"><b>소지 '+s.g+' G　·　보관 '+d.bank+' G</b><input aria-label="이동할 골드" type="number" inputmode="numeric" min="1" id="amount" placeholder="이동할 골드"><div class="flex wrap">'+btn('입금','transfer(1)')+btn('출금','transfer(-1)')+btn('전액 입금','transfer(1,true)','light')+btn('전액 출금','transfer(-1,true)','light')+'</div><small id="bankError"></small></div><h3>장비 이동</h3><p><small>강화 수치도 함께 이동해요. 보관할 때 착용은 해제돼요.</small></p><div class="flex wrap">'+btn('모두 보관','moveAll(1)','light')+btn('모두 꺼내기','moveAll(-1)','light')+'</div>'+
 items.map((v,i)=>s.bag[i]||d.vault[i]?row(nameOf(i),'소지 +'+temper(i)+' · 창고 +'+(s.smith.vault[i]||0)+' / 소지 '+(s.bag[i]||0)+'개 · 창고 '+(d.vault[i]||0)+'개','<div>'+(s.bag[i]?btn('보관','moveGear('+i+',1)','light'):'')+(d.vault[i]?btn('꺼내기','moveGear('+i+',-1)','light'):'')+'</div>'):'').join(''))
}
function transfer(dir,all=false){
 if(![1,-1].includes(dir))return
 if(s.run.active)return
 let max=dir===1?s.g:s.run.bank,amount=all?max:Number($('amount').value)
 if(!nat(amount)||!amount||amount>max){$('bankError').textContent='1 G부터 잔액 이내의 정수를 입력하세요.';return}
 s.g-=dir*amount;s.run.bank+=dir*amount;render(6);bank();$('bankError').textContent=amount+' G '+(dir===1?'입금':'출금')+' 완료'
}
function moveGear(i,dir,refresh=true){
 let d=s.run,from=dir===1?s.bag:d.vault,to=dir===1?d.vault:s.bag
 if(d.active||!from[i])return
 if(dir===1&&s.equip.includes(i))s.equip[slot(i)]=null
 const a=dir===1?s.smith.bag:s.smith.vault,b=dir===1?s.smith.vault:s.smith.bag
 if(a[i]){b[i]=Math.max(a[i],b[i]||0);delete a[i]}
 to[i]=(to[i]||0)+from[i];delete from[i]
 if(refresh){render(6);bank()}
}
function moveAll(dir){
 if(s.run.active)return
 Object.keys(dir===1?s.bag:s.run.vault).forEach(i=>moveGear(+i,dir,false))
 render(6);bank()
}
function enterRun(){
 let d=s.run;if(!d.hp)return
 if(d.active)return runQuestion()
 pop('던전 입장 확인','<h2>'+hpView()+'　'+(d.depth+1)+'층</h2><p>정답 보상 '+(10+loadoutPay())+' G · 5층마다 추가 30 G</p><p>사망하면 아래 소지품을 잃어요. 첫 사망에도 적용돼요.</p><div class="result"><strong class="pink">'+s.g+' G · 장비 '+owned().length+'종</strong><p>'+owned().map(i=>items[i]+' +'+(s.bag[i]-1)).join(', ')+'</p></div><p>입장 후 문제를 풀기 전에는 창고를 이용할 수 없어요.</p><div class="flex">'+btn('창고 열기','bank()')+btn('위험 확인 후 입장','launch()','on')+'</div>')
}
function launch(){if(locked)return stale();if(!s.run.hp||s.run.active)return;s.run.active=true;s.run.last=null;runQuestion()}
function refill(){
 let d=s.run,pool=allCards()
 if(d.queue.length&&d.pool<=pool.length&&d.queue.every(i=>i<d.pool)){
  for(let i=d.pool;i<pool.length;i++)d.queue.splice(Math.floor(Math.random()*(d.queue.length+1)),0,i)
  d.pool=pool.length;return
 }
 d.pool=pool.length;d.queue=pool.map((_,i)=>i)
 for(let i=d.queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[d.queue[j],d.queue[i]]=[d.queue[i],d.queue[j]]}
}
function runQuestion(){
 let d=s.run;if(!d.active||!d.hp)return
 if(!d.current){refill();d.current=allCards()[d.queue.pop()];save()}
 let q=d.current
 pop('무한 던전 · '+(d.depth+1)+'층　'+hpView(),(d.hp===1?'<p class="pink">마지막 체력 · 오답 시 '+s.g+' G와 장비 '+owned().length+'종 손실</p>':'')+'<small>'+q[0]+' · 틀리면 체력 −1</small><h2>'+esc(q[1])+'</h2>'+q.slice(2,6).map((v,j)=>btn('<i>'+(j+1)+'</i> '+esc(v),'runAnswer('+(j+1)+')','choice')).join('')+'<p>'+btn('포기 확인 · 체력 −1','quitQuestion()','light')+'</p>')
}
function quitQuestion(){pop('문제를 포기할까요?',(s.run.hp===1?'<p class="pink">체력이 0이 되어 골드와 장비를 잃어요.</p>':'<p>체력이 1 줄어요.</p>')+btn('문제 복귀','runQuestion()')+btn('포기','runAnswer(0)','light'))}
function runAnswer(j){
 if(locked)return stale()
 let d=s.run,q=d.current
 if(!d.active||!q||!d.hp||![0,1,2,3,4].includes(j))return
 rollover();rememberCard(q);d.current=null;d.active=false
 let ok=j===q[6],gain=0,extra=''
 if(ok){
 d.depth++;extra='<p class="rose">'+oreDrop(d.depth%5===0)+'</p>';d.record=Math.max(d.record,d.depth);gain=10+loadoutPay()+(d.depth%5===0?30:0);s.g+=gain;s.log.gold+=gain;s.xp+=5+bonusXP(q[0],false);s.hugs++
 }else{
 d.hp--
 let i=sendWrong(q,j)
 if(!d.misses.includes(i))d.misses.push(i)
 if(!d.hp){
 let lost={day:today(),floor:d.depth+1,gold:s.g,gear:owned().length}
 d.log.push(lost);d.deaths++
 extra='<p class="pink">소지 '+lost.gold+' G · 장비 '+lost.gear+'종을 잃었어요. 창고는 안전해요.</p>'
 s.g=0;s.smith.bag={};s.bag={};s.equip=[null,null];d.depth=0;d.queue=[]
 }
 }
 s.log.dTrials=(s.log.dTrials||0)+1;if(ok)s.log.dRight=(s.log.dRight||0)+1
 render(6)
 pop(d.hp?'무한 던전　'+hpView():'던전에서 쓰러졌어요','<h2>'+(ok?d.depth+'층 통과 · +'+gain+' G':'체력 −1 · 복습 수첩에 기록')+'</h2>'+extra+'<p>'+esc(q[1])+'</p><div class="result">'+(!ok&&j?'<p class="pink">내 답 · '+esc(q[j+1])+'</p>':'')+'<p class="mint">정답 · '+esc(q[q[6]+1])+'</p>'+esc(q[7])+'</div><p>현재 소지 '+s.g+' G · 장비 '+owned().length+'종</p><div class="flex">'+btn(d.hp?'안전 귀환':'나가기','closeBox()')+(d.hp?btn(ok?'다음 층':'다음 문제','launch()','on'):btn(d.lives?'무료 부활':'부활 · '+reviveFee+' G','revive()','on'))+'</div>')
}
function revive(){
 let d=s.run;if(d.hp)return
 if(d.lives)d.lives--
 else{
  if(d.bank+s.g<reviveFee)return pop('부활 비용 부족','<p>'+(reviveFee-d.bank-s.g)+' G가 더 필요해요. 일반 퀘스트나 훈련장으로 골드를 모을 수 있어요.</p>'+btn('훈련장','closeBox();render(5)','on'))
  let cost=Math.min(s.g,reviveFee);s.g-=cost;d.bank-=reviveFee-cost
 }
 d.hp=health;d.active=false;render(6);pop('부활 완료','<p>체력을 회복했어요. 1층에서 다시 시작해요.</p>'+btn('확인','closeBox()','on'))
}
