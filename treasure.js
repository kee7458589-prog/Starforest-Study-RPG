// IDs 0–13 keep the v0.3 inventory and pity counter compatible.
const forgeCosts=[3,5,9,15,26,50,100]
const bonusFrames=[
'000000000000011/000000000000121/000000000011221/000000000122210/000000001222100/000000012221000/000000122210000/000001222100000/000011221000000/000121110000000/001210000000000/012100000000000/111000000000000',
'000000111000000/000011222110000/000122232221000/001222232222100/011222232222110/122223333322221/011111111111110/000000000000010/000000000000020/000000000000030',
'000001111100000/000012232210000/000122333221000/000123333321000/000122333221000/000012232210000/000001121100000/000000121000000/000000121000000/000000131000000/000000121000000/000000121000000/000000121000000/000000121000000/000000010000000',
'000000010000000/001000121000100/001102131001100/001212232012100/000122232222000/000012232210000/000001232100000/000000131000000/000000121000000/000001121100000/000000121000000/000000121000000/000000121000000/000000121000000/000000010000000',
'000000010000000/000000131000000/001001232100100/001112232211100/001222232222100/012233333332210/012222232222210/112111111111211/011000000000110',
'000000001111111/000000012222231/000000122223210/000001222232100/000012222321000/000012223210000/000112232100000/001311321000000/000131110000000/000012310000000/000121013100000/001210001000000/012100000000000/011000000000000',
'000000010000000/000000121000000/000001232100000/000012333210000/011122333221110/001223333322100/000122333221000/000012333210000/000012232210000/000122131221000/000110131011000/000000121000000/000000121000000/000000121000000/000000010000000',
'000000000001110/000000000012231/000000000122210/000000001222100/000000012221000/000000122210000/000001222100000/001112221000000/001231110000000/000113100000000/001211100000000/012100000000000/011000000000000',
'000110000011000/001221000122100/001221000122100/001221000122100/001111111111100/012222333222210/122223232322221/111111111111111',
'000111000111000/001222111222100/001232222232100/000122333221000/000012232210000/000001222100000/000000121000000/000000131000000/000000121000000/000000121000000/000000131000000/000000121000000/000000121000000/000000010000000',
'000000000001110/000000000012210/000000011122100/000000122321100/000001223222210/000012232111100/000122321000000/001223210000000/001132100000000/000121000000000/001210000000000/012100000000000/111000000000000',
'000100000001000/001210000012100/012321111123210/122222222222221/123222333222321/011222232222110/001111111111100/001000000000100',
'000000000000111/000000000011231/000000001122310/000000012223100/000000122231000/000001222310000/001112223100000/001311231000000/000131110000000/000013310000000/000121131000000/001210001000000/012100000000000/111000000000000',
'010000010000010/012000121000210/012100131001210/012210131012210/012221131122210/001222131222100/000111131111000/000000131000000/000001131100000/000000121000000/000000121000000/000000121000000/000000121000000/000000010000000',
'000000001100000/000000012210000/000000123210000/000001232100000/000012321000000/000123210000000/001232100000000/011131000000000/012221100000000/001212100000000/012101000000000/111000000000000',
'000000111000000/000001232100000/000012232210000/000122232221000/001222232222100/011233333332110/122222222222221/111111111111111/010000000000010/020000000000020',
'000000111100000/000011222100000/000122211000000/001222100000000/001222100011000/000122211121000/000011222110000/000000131000000/000000121000000/000000131000000/000000121000000/000000121000000/000000121000000/000000010000000',
'000000000000011/000000000001121/000000001112231/000000012223210/000000122231100/000001222310000/000012223100000/000112231000000/001311310000000/000131100000000/001211310000000/012100010000000/111000000000000',
'100000111000001/110001232100011/121011222110121/122112222211221/012222333222210/012221232122210/001111111111100/001100000001100',
'000000000001111/000000000112331/000000011222321/000000122223210/000001222232100/000012222321000/010012223210000/012112232100000/001211321000000/000121210000000/000012211100000/000121122100000/001210011100000/012100000000000/011000000000000',
'000000010000000/000000121000000/000001232100000/000012333210000/000122333221000/001223333322100/000122333221000/000012333210000/011101232101110/001221131122100/000111131111000/000000121000000/000000121000000/000000131000000/000000010000000']
const weaponTones=['#bb8653','#adede5','#a892ef','#fb808b','#ffa041','#ffdb4d','#ff7898']
function treasureArt(id,x,y,z){
 if(id>=28)return specialArt(id,x,y,z)
 const k=id%7,model=id<7?frames[k]:bonusFrames[id-7]
 const main=id<7?['#db945a','#73c591','#c79ff4','#ff8e66','#ffca63','#ffdf78','#ff6387'][k]:id<14?colors[k]:id<21?weaponTones[k]:['#bfb4a8','#87b8f8','#9066ed','#fe6ab9','#e68e42','#ffcb36','#fc4d70'][k]
 pix(x,y,model,['#322347',main,id>=21?'#a8fcff':'#fff3bb'],z)
 if(k>=5)star(x+2*z,y+3*z,colors[k])
}
function fragments(){return s.run.shards-(s.spent||0)}
function delta(id){return Math.ceil(value(id)/2)-Math.ceil(value(s.equip[slot(id)])/2)}
let filterLevel=-1,filterOwned=false,filterGroup=-1
function filterChange(){filterGroup=+$('gearGroup').value;filterLevel=+$('rarity').value;filterOwned=$('ownedOnly').checked;render(3)}
function equipment(){
 const ids=items.map((_,i)=>i).filter(i=>(filterGroup<0||(filterGroup===0?i<28:schoolOf(i)===filterGroup-1))&&(filterLevel<0||i%7===filterLevel)&&(!filterOwned||s.bag[i])).sort((a,b)=>Number(!!s.bag[b])-Number(!!s.bag[a])||b%7-a%7)
 return '<article><div class="flex wrap"><h2>장비 도감　'+owned().length+' / '+items.length+'</h2>'+btn('★ '+s.stars.coins+' 교환소','starShop()','light')+btn('최강 장비 착용','autoGear()','on')+'</div><p class="mint">'+setNote()+'</p><p>✦ 별조각 <b>'+fragments()+'개</b>　<small>중복 소환 1회당 별조각 1개와 공격력 +1</small></p>'+row('⚔ '+(items[s.equip[0]]||'무기 없음')+'　♛ '+(items[s.equip[1]]||'모자 없음'),'보유 효과에 착용 장비 공격력의 절반을 추가해요. 소수점은 올려요.',btn('전직','jobsView()','light'))+
 '<div class="filter"><select id="rarity" aria-label="등급 선택" onchange="filterChange()"><option value="-1">모든 등급</option>'+grades.map((g,k)=>'<option value="'+k+'" '+(k===filterLevel?'selected':'')+'>'+g+'</option>').join('')+'</select><select id="gearGroup" aria-label="획득 경로" onchange="filterChange()">'+['전부','소환',...guilds].map((t,i)=>'<option value="'+(i-1)+'" '+(i-1===filterGroup?'selected':'')+'>'+t+'</option>').join('')+'</select><label><input type="checkbox" id="ownedOnly"  onchange="filterChange()" '+(filterOwned?'checked':'')+'> 보유한 장비만</label></div>'+
 '<div class="tiles">'+(ids.length?ids.map(id=>{
 const active=s.equip.includes(id),got=s.bag[id],difference=delta(id)
 return '<div class="card '+(active?'active':'')+'"><small>'+tag(id)+'</small><div style="opacity:'+(got?1:.55)+'">'+art(id)+'</div>'+nameOf(id)+'<br>'+(id>=28?'<small class="mint">'+perk(id)+'</small><br>':'')+(got?btn(slot(id)?'관리':'강화 +'+temper(id),'smithView('+id+')','light')+'<br><small>공격력 '+value(id)+' · 중복 +'+(got-1)+'</small><br>'+btn(active?'착용 해제':'교체 '+(difference>=0?'+':'')+difference,'equip('+id+')',active?'light':''):s.run.vault[id]?'<small>창고 보관 중</small>':id>=28?btn('교환 ★ '+tokenPrices[id%7],'exchangeInfo('+id+')','light'):'<small>미발견</small><br>'+btn('제작 ✦ '+forgeCosts[id%7],'craftInfo('+id+')','light'))+'</div>'
 }).join(''):'<p>해당하는 장비가 없어요.</p>')+'</div></article>'
}
function craftInfo(id){
 const price=forgeCosts[id%7],need=price-fragments()
 pop('별빛 공방','<div class="center">'+art(id)+'<h2>'+nameOf(id)+'</h2><p>'+tag(id)+' · 기본 공격력 '+(id%7+1)*3+'</p><p>제작 비용 ✦ '+price+' · 보유 ✦ '+fragments()+'</p>'+(need>0?'<p>별조각이 '+need+'개 더 필요해요.</p>':btn('별조각 '+price+'개로 제작','craft('+id+')','on'))+'</div>')
 icon(modal.querySelector('[data-gear]'),id)
}
function craft(id){
 if(inDanger())return pop('던전 도전 중','안전 귀환 후 장비를 제작해 주세요.')
 if(!Number.isInteger(id)||id>=28||!items[id]||s.bag[id]||s.run.vault[id]||fragments()<forgeCosts[id%7])return
 s.spent=(s.spent||0)+forgeCosts[id%7];s.bag[id]=1;render(3)
 reveal([[id,1]],true)
}
function reveal(drops,made=false){
 const top=Math.max(...drops.map(([i])=>i%7)),bestDrop=drops.find(([i])=>i%7===top)[0]
 const strongest=drops.reduce((a,[i])=>delta(i)>delta(a)?i:a,bestDrop)
 const label=made?'제작 완료':top>=5?grades[top]+' 등장!':'소환 결과'
 pop(label+' · '+s.g+' G','<div class="reveal '+(drops.length===1?'one':'many')+'" style="--glow:'+colors[top]+'">'+drops.map(([i,count],index)=>'<div class="card reward" style="--item:'+colors[i%7]+';--delay:'+index*85+'ms">'+art(i)+'<small>'+tag(i)+'</small><p>'+nameOf(i)+'</p><strong>'+(count===1?'NEW':'중복 +'+(count-1)+' · ✦ 1')+'</strong></div>').join('')+'</div>'+(delta(strongest)>0?'<p class="flex">'+nameOf(strongest)+btn('바로 착용 +'+delta(strongest),'closeBox();equip('+strongest+')','on')+'</p>':'')+'<div class="flex wrap">'+btn('장비 보기','openBag()')+(!made&&s.g>=30?btn('한 번 더 · 30 G','draw(1)'):'')+'</div>')
 modal.querySelectorAll('[data-gear]').forEach(el=>icon(el,+el.dataset.gear))
}
function openBag(){filterGroup=-1;filterOwned=false;filterLevel=-1;closeBox();render(3)}

// Smithing belongs to the stack in the bag. A banked stack has its own level.
function smithOK(v){
 const a=v.smith
 return !a||plain(a)&&nat(a.ore)&&(a.misses===undefined||Array.isArray(a.misses)&&a.misses.length===12&&a.misses.every(m=>nat(m)&&m<=4))&&['bag','vault'].every(k=>plain(a[k])&&Object.entries(a[k]).every(([i,n])=>nat(+i)&&items[i]&&slot(+i)===0&&nat(n)&&n<=12&&!!(k==='bag'?v.bag:v.run?.vault)?.[i]))
}
function temper(i){return s.smith?.bag[i]||0}
function oreDrop(boss){
 const n=boss?4:1
 s.smith.ore+=n
 return '◆ 강화석 +'+n
}
// Forging luck is shared across weapons targeting the same level.
const smithRates=[95,90,85,80,75,65,55,45,38,30,22,15]
function smithMiss(n){return s.smith.misses?.[n]||0}
function smithRate(n,m=smithMiss(n)){return m>=4?100:Math.min(100,smithRates[n]+15*m)}
function smithCost(n){return {gold:15+10*n+2*n*n,ore:1+Math.floor(n/3)}}
function smithOdds(n){
 const m=smithMiss(n),rate=smithRate(n)
 return '<b class="rose">'+(rate===100?'확정 성공':'성공률 '+rate+'%')+'</b></p><p><small>기본 '+smithRates[n]+'% · 연속 실패 '+m+'회 · 실패 시 비용 소모, 무기와 단계 유지</small></p><details><summary>강화 확률과 보정</summary><p>목표 단계가 같으면 무기를 바꿔도 실패 기록을 공유해요. 실패마다 15%p씩 오르고 늦어도 5번째는 확정이에요. 성공 시 해당 단계만 초기화돼요.</p>'+smithRates.map((p,j)=>row('+'+(j+1)+' 도전','기본 '+p+'%','현재 '+smithRate(j)+'%')).join('')+'</details>'
}
function sellPrice(i){return [7,12,20,40,75,150,300][i%7]+temper(i)*10}
function packLabel(){
 const i=s.equip[0]
 $('packBtn').textContent='⚔ '+(i==null?'무기 없음':items[i]+' +'+temper(i))+'　▣ 가방'
 $('packBtn').className=i!=null&&temper(i)>=7?'rose':''
}
function pack(){
 const ids=owned().sort((a,b)=>Number(s.equip.includes(b))-Number(s.equip.includes(a))||value(b)-value(a))
 pop('인벤토리 · '+ids.length+'종','<div class="flex wrap"><b>공격력 '+power()+'</b><span>◆ '+s.smith.ore+'　'+s.g+' G</span>'+btn('장비 도감','closeBox();render(3)','light')+'</div><p><small>'+setNote()+'</small></p>'+
 (ids.length?'<div class="satchel">'+ids.map(i=>'<button class="'+(s.equip.includes(i)?'worn':'')+'" onclick="smithView('+i+')">'+art(i)+nameOf(i)+'<small>'+(s.equip.includes(i)?'착용 · ':'')+(slot(i)?'모자':'+'+temper(i))+' · ×'+s.bag[i]+'</small></button>').join('')+'</div>':'<p>가방이 비었어. 장비를 소환하거나 창고에서 꺼내 봐.</p>')+
 '<p class="flex wrap">'+btn('슬라임 펫','jellyBook()','on')+btn('장비 소환','closeBox();render(2)','light')+btn('강화석 구매','buyOre(false)','light')+btn('+12 미리보기','smithView(0,true)','light')+'</p><small>일반 몬스터와 무한 던전 한 층당 ◆ 1개, 보스와 던전 5의 배수 층은 ◆ 4개. 강화석은 사망해도 남아요.</small>')
 modal.querySelectorAll('[data-gear]').forEach(el=>icon(el,+el.dataset.gear))
}
function buyOre(confirm){
 if(locked||inDanger())return
 if(!confirm)return pop('강화석 구매','<p>강화석 1개 · 40 G　보유 '+s.g+' G</p>'+btn('돌아가기','pack()','light')+(s.g>=40?btn('40 G로 구매','buyOre(true)','on'):' 골드 부족'))
 if(s.g>=40){s.g-=40;s.smith.ore++;render();pack()}
}
function smithView(i,demo=false,note=''){
 if(!demo&&!s.bag[i])return pack()
 const n=demo?12:temper(i),cost=smithCost(n),can=s.g>=cost.gold&&s.smith.ore>=cost.ore,active=s.equip.includes(i)
 pop(demo?'장착 예시 · 실제 장비에 영향 없음':'장비 관리 · '+s.g+' G　◆ '+s.smith.ore,
 '<div class="center"><canvas id="look" width="106" height="66" style="display:block;width:212px;max-width:100%;margin:auto;image-rendering:pixelated"></canvas><h2>'+(!slot(i)?'<span class="rose">+'+n+' </span>':'')+nameOf(i)+'</h2><small>'+tag(i)+(demo?'':' · 공격력 '+value(i)+' · 보유 '+s.bag[i]+'개')+'</small><p class="mint">'+note+'</p></div>'+
 (demo?'':('<p>'+perk(i)+'</p><p class="flex wrap">'+btn(active?'착용 해제':'착용 · 공격력 '+(delta(i)>=0?'+':'')+delta(i),'wearNow('+i+')','on')+(!active||s.bag[i]>1?btn('1개 판매 · '+(s.bag[i]>1?sellPrice(i)-10*n:sellPrice(i))+' G','sellOne('+i+',false)','light'):'<small>판매하려면 착용 해제</small>')+'</p>'))+
 (!slot(i)?'<div class="result">'+(n===12?'최대 강화 · 장밋빛 별폭풍':'<b>+'+n+' → +'+(n+1)+'　무기 공격력 +2</b><p>'+cost.gold+' G + ◆ '+cost.ore+'　'+smithOdds(n)+(s.run.vault[i]?'창고에서 같은 무기를 먼저 꺼내 줘.':can?btn('강화하기','temperNow('+i+','+n+','+smithMiss(n)+')','on'):'<small>부족한 재료　'+Math.max(0,cost.gold-s.g)+' G · ◆ '+Math.max(0,cost.ore-s.smith.ore)+'</small>'))+'<p><small>+4 보랏빛 · +7 분홍 오라 · +10 별빛 궤적 · +12 별폭풍</small></p></div>':'')+'<p>'+btn('← 가방','pack()','light')+'</p>')
 const el=$('look')
 function paint(){
  if($('look')!==el||!modal.open)return
  const prev=c;c=el.getContext('2d');c.save();rect(0,0,106,66,'#211936');rect(10,57,86,2,'#835681');c.translate(-126,-55)
  const outfit=s.equip.slice();outfit[slot(i)]=i
  drawFather(0,false,0,outfit,n,slot(i)===0)
  c.restore();c=prev
  if(!reduce)setTimeout(paint,85)
 }
 if(el.getContext('2d').save)paint()
}
function wearNow(i){
 if(locked||!s.bag[i])return
 s.equip[slot(i)]=s.equip.includes(i)?null:i;render();pack()
}
function temperNow(i,n,expected=smithMiss(n)){
 if(expected!==smithMiss(n)||!Number.isInteger(n)||n<0)return
 if(locked||inDanger()||!s.bag[i]||s.run.vault[i]||slot(i)||n!==temper(i)||n>=12)return
 const cost=smithCost(n)
 if(s.g<cost.gold||s.smith.ore<cost.ore)return
 const chance=smithRate(n),success=Math.random()*100<chance
 s.g-=cost.gold;s.smith.ore-=cost.ore
 s.smith.misses??=Array(12).fill(0)
 s.smith.misses[n]=success?0:expected+1
 if(success)s.smith.bag[i]=n+1
 render()
 if(!locked)smithView(i,false,success?'✦ 강화 성공!　+'+(n+1)+' · 무기 공격력 +2':'<span class="pink">강화 실패 · +'+n+' 유지</span><br>다음 도전 '+chance+'% → '+smithRate(n)+'%')
}
function sellOne(i,confirm){
 if(locked||inDanger()||!s.bag[i]||s.bag[i]===1&&s.equip.includes(i))return
 const last=s.bag[i]===1,price=sellPrice(i)-(last?0:10*temper(i))
 if(!confirm)return pop('판매 확인','<p>'+nameOf(i)+' 1개를 '+price+' G에 판매할까요?</p><p>'+(last?'마지막 장비와 강화 단계가 사라져요.':'중복 보너스가 1 감소하고 강화 단계는 남아요.')+'</p>'+btn('취소','smithView('+i+')','light')+btn('판매 확정','sellOne('+i+',true)','on'))
 if(!--s.bag[i]){delete s.bag[i];delete s.smith.bag[i]}
 s.g+=price;render();pack()
}
