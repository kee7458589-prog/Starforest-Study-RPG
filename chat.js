// Only aggregate scores are delivered to the game. No chat transcripts or account IDs.
const chatSubjects=['생물','화학','영어']
const normalized=x=>x.normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g,'')
const chatKey=r=>[r.day,r.subject,normalized(r.set)].join('|')
const scoreGold=r=>10*r.total+5*r.right
const scoreXP=r=>5*(r.total+r.right)
function validChat(r){
 return r&&typeof r.day==='string'&&/^20\d\d-\d\d-\d\d$/.test(r.day)&&Number.isFinite(Date.parse(r.day))&&new Date(r.day).toISOString().slice(0,10)===r.day&&chatSubjects.includes(r.subject)&&typeof r.set==='string'&&r.set.length<=60&&!!normalized(r.set)&&Number.isInteger(r.total)&&r.total>0&&r.total<=200&&Number.isInteger(r.right)&&r.right>=0&&r.right<=r.total
}
function chatSaveOK(v){return v===undefined||Array.isArray(v)&&v.every(validChat)}
function creditChat(r,manual=false){
 if(!validChat(r)||r.day>today()||locked)return false
 if(s.chat.some(a=>chatKey(a)===chatKey(r)))return false
 // A manually registered score may have a slightly different title.
 if(s.chat.some(a=>a.manual!==manual&&a.day===r.day&&a.subject===r.subject&&a.total===r.total&&a.right===r.right))return false
 rollover()
 const {day,subject,set,total,right}=r
 const log=day===today()?s.log:(s.history[day]??=blank())
 log.subjects??={}
 const stat=log.subjects[subject]??={n:0,r:0}
 stat.n+=total;stat.r+=right;log.count+=total;log.right+=right
 log.gold+=scoreGold(r);s.g+=scoreGold(r);s.xp+=scoreXP(r)
 s.chat.push({day,subject,set,total,right,manual})
 return true
}
function chatPanel(){
 const list=s.chat.filter(r=>r.day===today())
 return row('채팅 공부 보상',list.length?list.length+'세트 · +'+list.reduce((a,r)=>a+scoreGold(r),0)+' G':'풀이 결과 직접 등록',btn('내역 보기','chatView()','light'))
}
let chatState='확인 중'
function chatView(){
 const data=s.chat.slice().reverse().sort((a,b)=>b.day.localeCompare(a.day))
 pop('채팅 공부 보상','<p>게임 밖에서 풀고 채점한 결과를 직접 등록해요.</p><div class="result"><b>누적 '+data.length+'세트 · '+data.reduce((v,r)=>v+r.total,0)+'문제</b><p>풀이 10 G와 5 EXP · 정답 추가 5 G와 5 EXP</p><small>'+esc(chatState)+'</small></div><p class="flex">'+btn('다시 확인','syncChat(true)','light')+btn('누락 결과 등록','chatForm()','on')+'</p><small>자동으로 찾지 못한 세트만 등록하세요. 같은 저장 기록에서 날짜·과목·세트명이 같으면 한 번만 지급해요.</small>'+data.map(r=>row(esc(r.set)+' · '+r.right+'/'+r.total,r.day+' · '+r.subject+' · '+(r.manual?'직접 등록':'자동 반영'),'<b>+'+scoreGold(r)+' G<br>+'+scoreXP(r)+' EXP</b>')).join(''))
}
function chatForm(){
 pop('누락 결과 등록','<p>게임 밖에서 채점받은 실제 결과만 입력하세요. 같은 세트는 같은 이름으로 적어 주세요.</p><label>풀이 날짜<input id="chatDay" type="date" value="'+today()+'" max="'+today()+'"></label><label>과목<select id="chatSubject">'+chatSubjects.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>세트 이름<input id="chatSet" maxlength="60" placeholder="예: 세포호흡 SET 02"></label><label>정답 수 / 전체 문항 수<input id="chatMark" placeholder="예: 18/20" maxlength="16"></label><p class="pink" id="chatError"></p><div class="flex">'+btn('돌아가기','chatView()','light')+btn('보상 확인','previewScore()','on')+'</div>')
}
let draftScore
function previewScore(){
 let v=$('chatMark').value.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/)
 let r={day:$('chatDay').value,subject:$('chatSubject').value,set:$('chatSet').value.trim(),right:Number(v?.[1]),total:Number(v?.[2])}
 if(!validChat(r)||r.day>today())return $('chatError').textContent='날짜와 세트명, 정답 수 / 전체 문항 수를 확인하세요. 최대 200문제예요.'
 draftScore=r
 pop('결과 확인','<p>'+r.day+' · '+r.subject+' · '+esc(r.set)+'</p><h2>'+r.right+' / '+r.total+' 정답</h2><p>+'+scoreGold(r)+' G · +'+scoreXP(r)+' EXP</p>'+btn('등록하기','confirmScore()','on'))
}
function confirmScore(){
 if(!creditChat(draftScore,true))return pop('등록하지 않았어요','이미 반영된 세트 또는 같은 날 자동 집계된 동일 과목·점수인지 확인하세요.')
 render();chatView()
}
async function syncChat(show=false){
 if(location.protocol==='file:'){chatState='로컬 모드 · 직접 등록';if(show)chatView();return}
 if(locked)return
 try{
 const response=await fetch('./chat-results.json',{cache:'no-store'})
 if(!response.ok)throw Error()
 const entries=await response.json()
 if(!Array.isArray(entries)||!entries.every(validChat))throw Error()
 if(!show&&(modal.open||s.run.active||tab===5))return
 const fresh=entries.filter(r=>creditChat(r))
 chatState=fresh.length?'새로 반영한 결과 '+fresh.length+'세트':'새로 반영할 결과가 없어요.'
 if(fresh.length)render()
 }catch{chatState='연결을 확인하고 다시 시도하세요.'}
 if(show)chatView()
}
