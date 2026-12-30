// Optional study sets use the same grading rules as imported questions.
const lessons=[
{title:'감수분열과 유전',source:'생물 연습',questions:[
['생물','During prophase I, crossing over normally takes place between which structures?','Two sister chromatids of a single chromosome','Two non-sister chromatids of homologous chromosomes','Two nonhomologous chromosomes at random','The two strands of one DNA molecule',2,'상동 염색체 한 쌍에 속하는 비자매 염색분체 사이에서 유전 물질이 교환돼요.'],
['생물','Immediately after meiosis I and cytokinesis, how many chromosomes and chromatids are in each normal human daughter cell?','23 chromosomes and 23 chromatids','46 chromosomes and 46 chromatids','23 chromosomes and 46 chromatids','46 chromosomes and 92 chromatids',3,'감수 1분열을 마치면 염색체는 23개이고, 각각 자매 염색분체 두 개로 이루어져 총 46개의 염색분체가 있어요.'],
['생물','Which event contributes to independent assortment during meiosis?','Random orientation of homologous pairs at metaphase I','Replication between meiosis I and II','Alignment of individual chromosomes at metaphase II only','Formation of genetically identical daughter cells',1,'각 상동 염색체 쌍이 중기판에 무작위 방향으로 배열돼요. 이 때문에 모계와 부계 염색체가 여러 조합으로 나뉠 수 있어요.'],
['생물','Which statement correctly compares mitosis and meiosis in a diploid cell?','Both require two rounds of DNA replication.','Both normally produce four daughter cells.','Only mitosis separates sister chromatids.','Meiosis has two successive divisions after one round of DNA replication.',4,'감수분열에서는 DNA가 한 번 복제되고 핵분열이 두 번 일어나요. 감수 2분열에서도 자매 염색분체가 분리돼요.'],
['PT','Explain crossing over and independent assortment as two sources of genetic variation.','In prophase I, non-sister chromatids of homologous chromosomes exchange DNA. At metaphase I, homologous pairs orient independently, producing different combinations of maternal and paternal chromosomes.']
]},
{title:'전자와 화합물 명명법',source:'화학 연습',questions:[
['화학','Which statement about electrons is incorrect?','A neutral atom has equal numbers of protons and electrons.','The mass of an electron is about 1/1836 of the mass of a proton.','The charge of an electron is exactly −1 coulomb.','Electrons can occupy different energy levels in an atom.',3,'−1은 전자의 상대 전하예요. 전자 한 개의 실제 전하는 약 −1.602 × 10⁻¹⁹ C예요.'],
['화학','What is the approximate net charge of an ion containing 12 protons and 10 electrons?','+2 C','+3.204 × 10⁻¹⁹ C','−3.204 × 10⁻¹⁹ C','+1.602 × 10⁻¹⁹ C',2,'양성자가 전자보다 2개 많으므로 전하는 +2e예요. e ≈ 1.602 × 10⁻¹⁹ C를 곱해요.'],
['화학','Which formula represents cobalt(II) oxide?','CoO','Co₂O','CoO₂','Co₂O₃',1,'Co²⁺와 O²⁻는 1:1로 결합해요. 원소 기호 Co의 소문자 o도 확인하세요.'],
['화학','Which of the following is a binary acid in water?','HNO₃','H₂SO₄','HClO₄','HCl',4,'HCl은 수소와 염소 두 원소로 이루어져 있어요. 나머지 세 가지는 산소를 포함한 산소산이에요.']
]},
{title:'명사와 대명사',source:'영어 연습',questions:[
['영어','The scenery along the river ___ breathtaking yesterday.','were','was','are','have been',2,'scenery는 불가산명사예요. yesterday가 있으므로 단수 과거형 was가 맞아요.'],
['영어','Could you give me ___ about preparing for the oral examination?','an advice','a few advices','a piece of advice','many advice',3,'advice는 불가산명사예요. 한 가지 조언은 a piece of advice라고 해요.'],
['영어','The police ___ investigating the case at the moment.','are','is','has','was',1,'경찰 집단을 가리키는 the police에는 복수 동사를 써요.'],
['영어','___ dietary fats are composed of triglycerides.','Much','A little','An amount of','Many',4,'여기서 fats는 여러 지방을 가리키는 복수형이라 many가 맞아요. 물질로서의 fat은 불가산으로 쓸 수 있어요.']
]}]
function selectedSet(k){
 const lesson=lessons[k],list=[]
 for(let q of lesson.questions){
  let i=s.q.findIndex(a=>a[0]===q[0]&&a[1]===q[1])
  if(i<0){i=s.q.length;s.q.push(q)}
  list.push(i)
 }
 render(0)
 const left=list.filter(i=>pending().includes(i)||s.wrong.includes(i))
 begin(left.length?left:list,!left.length,lesson.title)
}
function lessonMenu(){
 pop('주제별 훈련','<p>과목별 선택 훈련이에요. 시작하면 선택한 세트만 퀘스트에 추가돼요.</p>'+lessons.map((l,k)=>{
 let n=l.questions.filter(q=>s.q.some((a,i)=>a[1]===q[1]&&s.seen.includes(i)&&!ready().includes(i))).length
 return row(l.title,l.source+'<br>'+n+' / '+l.questions.length+' 완료',btn(n===l.questions.length?'자유 연습':n?'이어 풀기':'시작','selectedSet('+k+')','light'))
 }).join('')+'<p><small>연습용 예시 문제예요. 다음 시험의 확정 범위는 아니에요.</small></p>')
}
// Save a practice paper independently of the live study queue. Grade only on submission.
function examIntro(){
 if(s.paper)return paperView()
 const n=Math.min(allCards().length,20)
 pop('실전 모의고사','<p>등록된 전 범위의 객관식에서 무작위로 출제해요. 필기 퀘스트로만 구성한 시험도 선택할 수 있어요.</p><p>제출할 때 정답과 해설을 공개해요. 틀린 문제는 복습 수첩으로 보내요. 연습 시험이므로 체력과 골드는 유지돼요.</p><p>'+btn('전 범위 '+n+'문제','newPaper(false)','on')+'</p>'+((s.daily[today()]||[]).some(i=>s.q[i][0]!=='PT')?btn('오늘의 필기 퀘스트만','newPaper(true)'):''))
}
function newPaper(pack){
 let q=pack?(s.daily[today()]||[]).map(i=>s.q[i]).filter(v=>v[0]!=='PT'):allCards()
 if(!q.length)return
 for(let i=q.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]]}
 s.paper={q:q.slice(0,20),choices:{},i:0};save();paperView()
}
function paperView(){
 const t=s.paper,a=t.q[t.i]
 pop('실전 테스트 · '+(t.i+1)+' / '+t.q.length,'<small>제출 전 답안 변경 가능 · 자동 저장</small><h2>'+esc(a[1])+'</h2>'+a.slice(2,6).map((v,i)=>btn('<i>'+(i+1)+'</i> '+esc(v),'pick('+(i+1)+')',t.choices[t.i]===i+1?'choice on':'choice')).join('')+'<p class="flex">'+(t.i?btn('이전','goPaper(-1)','light'):'<span></span>')+'<small>'+Object.keys(t.choices).length+'개 응답</small>'+(t.i<t.q.length-1?btn('다음','goPaper(1)'):btn('답안 확인','checkPaper()','on'))+'</p><div class="paperNav">'+t.q.map((_,i)=>btn(i+1,'paperAt('+i+')',t.choices[i]?'on':'')).join('')+'</div><p>'+btn('답안 제출하기','checkPaper()','light')+'</p>')
}
function paperAt(i){s.paper.i=i;save();paperView()}
function goPaper(delta){paperAt(s.paper.i+delta)}
function pick(j){s.paper.choices[s.paper.i]=j;save();paperView()}
function checkPaper(){
 let missing=s.paper.q.findIndex((_,i)=>!s.paper.choices[i])
 if(missing!==-1)return pop('아직 답하지 않은 문제가 있어요',btn((missing+1)+'번 풀기','paperAt('+missing+')','on'))
 pop('답안을 제출할까요?','<p>틀린 문제는 복습 수첩에 추가돼요.</p><div class="flex">'+btn('다시 확인','paperView()')+btn('제출하고 채점','submitPaper()','on')+'</div>')
}
function sendWrong(q,j){
 let i=s.q.findIndex(a=>a[0]===q[0]&&a[1]===q[1])
 if(i<0){i=s.q.length;s.q.push(q)}
 if(!s.wrong.includes(i))s.wrong.push(i)
 if(!s.seen.includes(i))s.seen.push(i)
 s.answers[i]=j;delete s.review[i]
 return i
}
function submitPaper(){
 let t=s.paper;if(!t||t.q.some((_,i)=>!t.choices[i]))return
 t.q.forEach((a,i)=>{rememberCard(a);if(a[6]!==t.choices[i])sendWrong(a,t.choices[i])})
 s.lastPaper=t;s.paper=null;render(0);paperScore()
}
function paperScore(){
 const t=s.lastPaper,n=t.q.filter((a,i)=>a[6]===t.choices[i]).length
 pop('최근 실전 결과 · '+n+' / '+t.q.length+' 정답','<h2>'+Math.round(n/t.q.length*100)+'점</h2>'+subjects.slice(0,3).map(k=>{let a=t.q.map((v,i)=>i).filter(i=>t.q[i][0]===k);return a.length?'<p>'+k+'　'+a.filter(i=>t.q[i][6]===t.choices[i]).length+' / '+a.length+'</p>':''}).join('')+(n<t.q.length?btn('오답 수첩 열기','closeBox();render(1)','on'):'')+t.q.map((a,i)=>'<details class="entry"><summary class="'+(a[6]===t.choices[i]?'mint':'pink')+'">'+(i+1)+'. '+esc(a[1])+'</summary><p>선택 · '+esc(a[t.choices[i]+1])+'</p><p>정답 · '+esc(a[a[6]+1])+'</p>'+esc(a[7])+'</details>').join(''))
}
function validPaper(t){
 return !t||(plain(t)&&Array.isArray(t.q)&&t.q.length<=20&&t.q.every(q=>valid(q)&&q[0]!=='PT')&&nat(t.i)&&t.i<t.q.length&&plain(t.choices)&&Object.values(t.choices).every(j=>[1,2,3,4].includes(j)))
}
function mistakeSummary(){
 let d=s.run
 if(!d.misses?.length)return ''
 let list=d.misses.filter(i=>s.wrong.includes(i))
 return '<article><h3>던전 오답</h3><p>누적 '+d.misses.length+'문제 · 남은 오답 '+list.length+'개</p>'+(list.length?btn('안전하게 복습','dungeonRetry()','on'):'<span class="mint">모든 오답을 극복했어요.</span>')+'</article>'
}
function dungeonRetry(){
 let list=s.run.misses.filter(i=>s.wrong.includes(i))
 if(list.length)begin(list,false,'던전 오답 복습')
}
