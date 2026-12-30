// Four rotating mixed sets. Each consecutive triple is biology, chemistry, English.
const raidBank=`Which respiratory complex accepts electrons from succinate but does not pump protons? (number)|2/II/complex II/complex 2|Complex II는 전자를 전달하지만 H⁺를 펌프질하지 않아.
ΔH = +30 kJ/mol, ΔS = +100 J/(mol·K). At 400 K, find ΔG in kJ/mol.|-10/-10 kJ/mol|30 − 400 × 0.100 = −10. 엔트로피 단위를 먼저 맞춰.
Each of the samples ___ ready yesterday. (be)|was|주어는 samples가 아니라 단수 each야.
Name the cytosolic pathway that converts glucose to pyruvate.|glycolysis/해당과정/해당|해당과정은 세포질에서 일어나며 포도당당 ATP 순수익은 2개야.
How many unpaired electrons does a ground-state nitrogen atom have?|3/three|2p³에서 세 오비탈에 하나씩 들어가.
The researchers objected to ___ the trial. (delay)|delaying|object to의 to는 전치사라 뒤에 동명사를 써.
Which organelle modifies and sorts proteins from the ER?|Golgi/Golgi apparatus/Golgi complex/Golgi body/골지체|골지체는 cis 쪽으로 받아 trans 쪽에서 분류해 보내.
Give the English name of HClO₄(aq).|perchloric acid|ClO₄⁻는 perchlorate, 대응하는 산은 perchloric acid야.
She was made ___ the entire test. (repeat, use two words)|to repeat|make의 사역 구문이 수동태가 되면 to가 살아나.
Which enzyme makes ATP using the proton gradient across the inner mitochondrial membrane?|ATP synthase/ATP합성효소/complex V|H⁺가 matrix로 돌아오는 흐름을 ATP 합성에 써.
Find the oxidation number of Mn in MnO₄⁻.|+7/7/VII|x − 8 = −1이야.
The price has ___ sharply since June. (rise)|risen|rise는 자동사야. rise, rose, risen.
In meiosis, homologous chromosomes first separate during which phase? (include I or II)|anaphase I/anaphase 1/감수1분열후기/제1감수분열후기|감수 1분열에서 상동염색체, 2분열에서 자매염색분체가 분리돼.
Give the formula of calcium nitrate.|Ca(NO3)2|Ca²⁺ 하나에 NO₃⁻ 두 개가 필요해.
Mathematics ___ my favorite subject now. (be)|is|학문 이름 mathematics는 단수야.
Which amino acid forms disulfide bridges via its thiol group?|cysteine/Cys/시스테인|두 cysteine의 황 사이에 공유결합이 생겨.
What class of organic product results from oxidation of propan-2-ol?|ketone/a ketone/케톤|2차 알코올에서 카보닐기가 생겨 케톤이 돼.
I am used to ___ early. (wake)|waking|be used to 뒤에는 명사나 동명사가 와.
Which cells develop from B cells and secrete large amounts of antibodies?|plasma cells/plasma cell/형질세포|활성화된 B세포가 형질세포로 분화해.
How many orbitals are in the 3d subshell?|5/five|d는 자기 양자수가 −2부터 +2까지 5가지야.
The information in those files ___ incorrect yesterday. (be)|was|information은 불가산명사야.
What molecule is the final electron acceptor in aerobic mitochondrial respiration?|oxygen/O2/산소/molecular oxygen|Complex IV에서 산소가 전자와 H⁺를 받아 물이 돼.
Give the English name of FeCl₃ including its oxidation number.|iron(III) chloride/iron(3) chloride|Cl⁻ 세 개와 결합하므로 철은 +3이야.
The book has ___ on the desk all day. (lie)|lain|놓여 있다는 뜻의 lie는 lie, lay, lain이야.
Which organelle is rich in acid hydrolases and digests worn-out cell components in animal cells?|lysosome/lysosomes/리소좀|리소좀은 산성 내부 환경에서 분해 효소가 작동해.
Give the empirical formula of C₆H₁₂O₆.|CH2O|원자 수 비율 6 대 12 대 6을 6으로 나눠.
If I had known, I would ___ earlier. (leave, use two words)|have left|과거 사실의 반대는 would have + 과거분사야.
Which enzyme usually phosphorylates glucose in skeletal muscle at the start of glycolysis?|hexokinase/hexokinase II/hexokinase 2/헥소키네이스|ATP의 인산기를 glucose에 옮겨 glucose-6-phosphate를 만들어.
How many neutrons are in a chlorine-37 nucleus? Atomic number = 17.|20/twenty|질량수 37에서 양성자 수 17을 빼.
She suggested ___ the samples again. (check)|checking|suggest 뒤에 동작을 바로 붙일 때는 동명사를 써.
Which cytoskeletal fibers form the mitotic spindle?|microtubules/microtubule/미세소관|방추사는 튜불린으로 구성된 미세소관이야.
Name the alkene addition product of propene and HBr without peroxides. Use the IUPAC name.|2-bromopropane|더 안정한 2차 탄소 양이온을 거쳐 Br이 2번 탄소에 붙어.
The meeting will ___ tomorrow. (take place, two words)|take place|take place는 자동사 표현이라 수동태로 쓰지 않아.
What type of bond connects adjacent nucleotides in a DNA strand along the sugar-phosphate backbone?|phosphodiester/phosphodiester bond/3'-5' phosphodiester bond/인산다이에스터결합|같은 가닥의 3′와 5′를 연결해. 두 가닥 사이에는 수소결합이 있어.
How many ester bonds does one triglyceride molecule contain?|3/three|글리세롤의 OH 세 개가 지방산 세 분자와 에스터 결합을 만들어.
The nurse informed me ___ the change. (preposition starting with o)|of|inform A of B는 A에게 B를 알린다는 뜻이야.`.split('\n').map(line=>line.split('|'))
function setSchool(){
 const [a,b]=s.equip.map(schoolOf)
 return a===b?a:-1
}
function setNote(){
 const n=setSchool()
 return n<0?'같은 계열 원정 무기와 모자를 장착하면 해당 정답 +4 EXP':'✦ '+guilds[n]+' 세트 발동 · 해당 정답 +4 EXP'
}
const raidWeek=()=>Math.floor((day()+3)/7)
function raidValid(r){
 return r===undefined||plain(r)&&nat(r.week)&&nat(r.wins)&&nat(r.errors)&&Array.isArray(r.queue)&&new Set(r.queue).size===r.queue.length&&r.queue.every(i=>nat(i)&&Math.floor(i/9)===r.week%4)
}
function currentRaid(){
 const w=raidWeek()
 if(s.raid?.week!==w)s.raid={week:w,wins:s.raid?.wins||0,errors:0,queue:shuffleDeck(Array.from({length:9},(_,i)=>w%4*9+i))}
 return s.raid
}
function raidTile(){
 const r=currentRaid(),n=r.queue.length
 return '<article><div class="flex wrap"><div><small>주간 보스 · 월요일 갱신</small><h3>'+['이끼왕','벚꽃 수호자','빙하룡','황혼의 기사'][r.week%4]+'　'+(n?'HP '+n+' / 9':'토벌 완료')+'</h3></div>'+btn(n?'토벌하기':'전리품 확인','raidShow()','on')+'</div>'+bar(n,9)+'<small>세 과목 단답형 · ★ 4 + 120 G + ◆ 4</small></article>'
}
function raidShow(){
 if(locked)return stale()
 rollover();const r=currentRaid(),n=r.queue.length
 render(8)
 if(!n)return pop('주간 보스 격파','<div class="center"><h2>★ 4　+120 G　◆ 4 지급 완료</h2><p>누적 '+r.wins+'승 · 이번 주 오답 '+r.errors+'회</p><p>♥ '+esc(s.nick)+'　'+(r.errors?'용사, 다시 풀어서 결국 다 해냈네!':'용사, 한 번도 안 틀렸어!')+'</p>'+btn('별빛 교환소','starShop()','on')+'</div>')
 const i=r.queue[0]
 pop('주간 보스 · HP '+n+' / 9','<div class="center"><canvas id="raidArt" width="100" height="84" style="width:100px;image-rendering:pixelated"></canvas></div>'+bar(n,9)+'<h2>'+esc(raidBank[i][0])+'</h2><form onsubmit="event.preventDefault();raidHit('+i+','+r.week+')"><input id="raidInput" aria-label="단답" autocomplete="off" required maxlength="90" placeholder="답을 입력하고 Enter" style="width:100%"><p class="flex">'+'<button type="button" class="light" onclick="raidHit('+i+','+r.week+',true)">모르겠어</button>'+'<button class="on">공격</button></p></form><small>정답마다 HP −1 · 기본 12 EXP · 오답은 다시 등장해요. 장비 손실 없음.</small>')
 c=$('raidArt').getContext('2d');beast((r.week%4+1)*5,50,82,0,4);c=sky
 $('raidInput').focus?.()
}
function raidMatch(i,v){
 const norm=x=>x.normalize('NFKC').replace(/[−–]/g,'-').replace(/\s+/g,'').toLowerCase()
 if(['Ca(NO3)2','CH2O'].includes(raidBank[i][1]))return v.normalize('NFKC').replace(/\s+/g,'')===raidBank[i][1]
 return raidBank[i][1].split('/').some(a=>norm(a)===norm(v))
}
function raidHit(i,w,skip=false){
 if(locked)return
 rollover()
 const r=currentRaid()
 if(r.week!==w||r.queue[0]!==i)return raidShow()
 const v=skip?'':$('raidInput').value.trim()
 if(!skip&&!v)return
 const ok=raidMatch(i,v),q=raidBank[i]
 const subject=guilds[i%3]
 if(rememberCard([subject,q[0]])){
  const stat=s.log.subjects[subject]??={n:0,r:0}
  stat.n++;s.log.count++
  if(ok){s.log.right++;stat.r++}
 }
 r.queue.shift()
 if(!ok){r.queue.push(i);r.errors++}
 else{
 const xp=12+bonusXP(guilds[i%3],false)
 s.xp+=xp;s.hugs++
 if(!r.queue.length){oreDrop(true);r.wins++;s.g+=120;s.log.gold+=120;s.stars.coins+=4}
 }
 render(8)
 pop(ok?'명중!　HP −1':'다시 기억해 봐','<p>'+esc(q[0])+'</p><div class="result">'+(!ok&&v?'<p>내 답 · '+esc(v)+'</p>':'')+'<h2 class="mint">'+esc(q[1].split('/')[0])+'</h2>'+esc(q[2])+'</div><p>'+btn(r.queue.length?'다음 공격':'보상 확인','raidShow()','on')+'</p>')
}
