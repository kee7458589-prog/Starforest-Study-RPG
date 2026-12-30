const $=id=>document.getElementById(id),sky=$('sky').getContext('2d')
let c=sky,tick=0,hit=0,dmg=0
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
function disk(x,y,r,k){for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));rect(x-w,y+j,w*2+1,1,k)}}
function pix(x,y,s,p,z=1){s.split('/').forEach((a,j)=>[...a].forEach((v,i)=>{if(+v)rect(x+i*z,y+j*z,Math.ceil(z),Math.ceil(z),p[v-1])}))}
const regions=['반딧불 숲','벚꽃 고개','푸른 달 호수','황금빛 유적'],world=()=>Math.floor((s.floor-1)/5)%4
const skies=[['#222865','#915baf','#ffb08d','#435285','#264663','#317c74'],['#453575','#cf79ae','#ffd7a1','#9c557d','#5d4469','#e882a8'],['#101c55','#326bbb','#7fede9','#28568c','#1d315f','#247a94'],['#542954','#ce5a55','#ffde71','#995168','#523255','#b16848']]
let back=document.createElement('canvas'),zone=-1;back.width=400;back.height=133
function landscape(){
zone=world();c=back.getContext('2d')
let p=skies[zone],g=c.createLinearGradient(0,0,0,97)
g.addColorStop(0,p[0]);g.addColorStop(.64,p[1]);g.addColorStop(1,p[2]);rect(0,0,400,133,g)
disk(230,34,23,'#ffdeb322');disk(230,34,19,'#ffefc62b');disk(230,34,15,'#fff1be')
for(let i=0;i<21;i++){let x=i*113%400,y=34+i*17%40;rect(x,y,14+i%13,2,'#ffead129');rect(x+5,y-2,10,2,'#ffcfc222')}
for(let i=0;i<2;i++)for(let x=0;x<400;x+=2)rect(x,76+i*12+Math.sin(x*.044+i)*8+Math.cos(x*.118)*4,2,60,p[3+i])
for(let x=0;x<400;x+=11){let y=74+Math.sin(x)*7;for(let j=0;j<12;j++)rect(x-j,y+j*2,2*j+1,4,p[4])}
rect(0,96,400,15,p[3]);for(let i=0;i<40;i++)rect(i*31%400,96+i*7%13,i%17+3,1,'#ffeeb060')
for(let x of [46,83,313,344]){
rect(x-12,81,24,22,'#5b3752');rect(x-10,82,20,20,'#b0645a');rect(x+2,89,6,13,'#472d4b');rect(x-8,88,7,7,'#ffcc65');rect(x-5,88,1,7,'#663b49');rect(x-8,91,7,1,'#663b49');rect(x+5,67,4,11,'#5f3852')
for(let i=0;i<17;i++)rect(x-i,66+i,2*i+1,2,i%5?'#9e4358':'#f68362')
rect(x-15,82,32,2,'#502943')}
for(let x of [3,41,368,396,13,387]){
rect(x-6,20,12,98,'#251e40');rect(x+2,20,3,98,'#593455')
for(let i=0;i<12;i++){let a=x+Math.round(Math.sin(i*24)*37),y=5+i*6;disk(a,y,19,'#192544');disk(a,y-6,18,p[4]);disk(a,y-12,14,p[5]);for(let j=0;j<7;j++)rect(a-10+j*3,y-17+Math.sin(j*i)*6,3,2,'#ffffff24')}}
for(let x of [100,298]){rect(x,84,2,29,'#2f213b');rect(x-5,85,12,2,'#2f213b');disk(x+1,91,11,'#ffcd551c');rect(x-2,87,6,8,'#ff9464');rect(x,87,2,8,'#fff399');rect(x-2,95,6,2,'#462641')}
rect(0,109,400,24,'#222442');rect(0,109,400,6,p[5]);rect(0,109,400,2,'#94d982')
for(let i=0;i<230;i++){let x=i*77%400,y=108+i*i%24;rect(x,y,i%5+1,2,y>115?p[4]:p[5]);if(i%6==0){rect(x,105,1,5,'#62ac7d');rect(x-1,104,3,2,i%4?'#ffd65f':'#ff95bc')}}
c=sky
}
const frames=[
'000000000000011/000000000000121/000000000001221/000000000012210/000000000122100/000000001221000/000000012210000/000100122100000/000110221000000/000011210000000/000001110000000/000031011000000/000310001100000/003100000000000/013000000000000',
'000000010000000/000000121000000/000001222100000/000012232210000/000122232221000/001222232222100/012222232222210/111111111111111/033333333333330',
'000000010000000/000000121000000/000001222100000/000012232210000/000001222100000/000000121000000/001111131111100/000011131110000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000',
'000110000011000/001221000122100/012222101222210/122222212222221/012222232222210/001222232222100/000111131111000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000/000000030000000',
'100000010000001/110000121000011/121001222100121/122112222211221/122222232222221/112222333222211/011111111111110/033333333333330',
'000001111111111/000012222222221/000012222222221/000012232222210/000012223222100/100012222321000/110012222210000/011012222100000/001112221000000/000111110000000/000031011000000/000310001100000/003100000110000/031000000010000/310000000000000',
'000000111000000/000001222100000/000012232210000/000122333221000/000012232210000/000001222100000/000000131000000/000001232100000/000012232210000/000001232100000/000000131000000/000000030000000/000000030000000/000000030000000/000000030000000']
function gear(id,x,y,z=1){treasureArt(id,x,y,z)}
function icon(el,id){c=el.getContext('2d');gear(id,1,[1,4,4,1,4,1,1][id%7],1);c=sky}
function scene(){
if(zone!==world())landscape();c=sky;c.drawImage(back,0,0)
for(let i=0;i<78;i++){let x=i*137%400,y=i*i*17%67;rect(x,y,1,1,'#ffedc2');if((i+tick)%17==0){rect(x-1,y,3,1,'white');rect(x,y-1,1,3,'white')}}
for(let x of [128,175,258])rect(x-15,110,30,3,'#1f2748bb')
drawFather(tick%2,hit,0)
drawChild(tick%2,hit)
beast(s.floor,258,111,tick)
tick++
}

function drawFather(step,strike,stride,outfit=s.equip,rank=0,preview=false){
let bounce=step,job=s.job||0,f=s.floor%5===0,coat=['#4da8e6','#fa7975','#a384fe','#49d6b7'][job],hair='#54334a'
let x=157+(strike?5:0),y=71+bounce
pix(x,y,'0000011111100000/0001122222211000/0012332222222100/0123322222222210/0122222222222210/0121111111122210/0114444444411110/0144144414444100/0144144414444100/0145544445544100/0014446644441000/0001111111110000/0017776666771000/0177777667777100/0141777777144100/0111777777111100/0013333333310000/0017777777710000/0011100011100000/0000000000000000',['#2c1d41',hair,'#956354','#ffdcaf','#ff9e87','#e25362',coat],2)
if(outfit[1]!=null)gear(outfit[1],x,y-8,2)
if(outfit[0]!=null)shineBlade(outfit[0],x+26,y+3,preview?rank:temper(outfit[0]))

rect(x+4+stride,y+38,6,2,'#2c1d41');rect(x+16-stride,y+38,6,2,'#2c1d41')
}
function drawChild(bounce,strike){
let hair='#54334a'
let girlY=79+(strike?-4:bounce),r=s.ribbon
pix(115,girlY+4,'011100000001110/122211111112221/122123333321221/011233222222110/061222222222160/011221121122110/001444444444100/001414444414100/001414444414100/001554474455100/000144444441000/000011111110000/000146666641000/000116686611000/000166666661000/001666666666100/000111111111000/000014101410000/000011101110000',['#301e3e',hair,'#a4614a','#ffe1bc','#ff917e',r,'#c4526c','#fff6e3'],1.5)
if(strike||s.floor>=2)pix(139,82-tick%3,'0110110/1211111/1111111/0111110/0011100/0001000',['#ff668c','#fff6d7'],1)
littleDress(girlY)
hairpin(s.pin,113,girlY+4)
}

// Shared sprites in the village and the family room.
function littleDress(y){
 const n=s.costume||0
 if(!n)return
 const patterns=['','000122222221000/000112222211000/000123222321000/001222333222100/000131313131000','000133222331000/000112333211000/000122333221000/001223333322100/000133333331000','000132222231000/000113222311000/000122333221000/001232232232100/000122222221000']
 pix(115,y+22,patterns[n],['#322044',['','#f08451','#589ada','#8251ba'][n],['','#fff2b7','#e2f9ff','#ffe58c'][n]],1.5)
}
function paintNest(){
 const old=c;c=$('nest').getContext('2d')
 const h=s.hugs,ink='#492f52',wood='#ac6462',light='#ffd090',pale='#ffedbf'
 rect(0,0,240,124,'#f3b78b')
 for(let x=0;x<240;x+=12)rect(x,0,3,80,'#ffcda0')
 rect(0,73,240,51,ink)
 for(let j=0;j<6;j++){
  rect(0,75+j*9,240,8,j%2?'#cc7d60':'#db9066')
  for(let x=j%2*21;x<240;x+=44)rect(x,75+j*9,1,8,wood)
 }
 function box(x,y,w,l,k){rect(x,y,w,l,ink);rect(x+2,y+2,w-4,l-4,k)}
 box(80,6,80,53,wood);rect(84,10,72,44,'#383966')
 for(let i=0;i<6;i++)rect(84,30+i*4,72,4,['#414577','#515487','#666698','#967db3','#c68ab1','#f9a59e'][i])
 for(let i=0;i<17;i++)rect(85+i*19%70,12+i*7%25,2,2,pale)
 disk(137,22,8,'#ffe391');disk(140,19,7,'#383966')
 rect(118,9,4,46,wood);rect(84,35,72,3,wood);box(76,54,88,6,light)
 for(let x of [77,150]){rect(x,6,13,47,'#ab4864');rect(x+3,6,6,47,'#ef7882');rect(x,37,13,4,light)}
 box(55,88,133,29,'#a94464');rect(61,93,121,19,'#f28180')
 for(let x=63;x<182;x+=7)rect(x,109,3,2,pale)
 if(h>=1){
 box(7,64,44,21,wood);rect(9,66,40,4,light);rect(25,75,8,2,light)
 box(20,53,13,12,'#6cb69e');rect(25,45,2,11,'#48856d')
 for(let x of [20,26,32]){disk(x,45+x%3,5,'#c94c6a');disk(x,45+x%3,2,pale)}
 }
 if(h>=5){
 box(188,31,44,56,wood)
 for(let j=0;j<2;j++){
 rect(192,35+24*j,36,20,ink)
 for(let i=0;i<6;i++){let y=39+24*j+i*7%6;rect(193+6*i,y,5,55+24*j-y,['#f8bd61','#a682d8','#62c4bb'][(j+i)%3]);rect(193+i*6,y+3,5,1,pale)}
 }}
 if(h>=10)pix(19,14,'000000111000/000001222100/000012333210/000122333221/000011111110/000000010000/000000010000/000001111100',[ink,'#f08b4b',pale],3)
 if(h>=20){
 for(let i=0;i<22;i++){let y=3+Math.round(Math.sin(i*.45)**2*8);rect(i*11,y,11,1,ink);disk(i*11+4,y+2,2,i%2?pale:'#ff938e')}
 }
 if(h>=50)pix(24,81,'01110001110/12221112221/01222222210/01212121210/01223332210/00112321100/01224442210/00124442100/00110001100',[ink,'#e79a5d',pale,'#f96c74'],3)
 if(h>=100)pix(197,11,'0110000110/1221111221/1232222321/0122222210/0012222100/0001221000/0000110000',[ink,'#eb557a',pale],2)
 if(h>=200)for(let i=0;i<5;i++)pix(62+i*28,64,'00100/11111/01110/11011',['#fff68d'],2)
 c.save?.();c.translate?.(-24,-7);drawFather(0,false,0);drawChild(0,false);c.restore?.();c=old
}
function shineBlade(id,x,y,n){
 if(n<4){gear(id,x,y,2);return}
 const t=reduce?1:Date.now()/530,pulse=.5+.5*Math.sin(t*3),pink=n>=7,shade=pink?'#ff299f':'#ab70ff'
 c.save?.()
 c.shadowColor=shade;c.shadowBlur=4+pulse*5
 if(n>=10){
  for(let j=0;j<14;j++){
   const a=t*2+j*.28
   rect(x+14+Math.sin(a)*18,y+29-j*2,3,2,j%3?'#ff45b6':'#fff1fe')
  }
 }
 gear(id,x,y,2)
 c.shadowBlur=0
 for(let k=0;k<(n===12?11:n>=10?7:pink?4:2);k++){
  const phase=(t*.43+k*.381)%1,dx=Math.sin(k*13+t*1.2)*(n===12?21:16)
  const px=x+14+dx,py=y+32-phase*38
  c.globalAlpha=Math.sin(phase*Math.PI)
  star(px,py,k%2?shade:'#ffcdfa')
  if(n===12&&k%3===0){rect(px-4,py,9,1,'#fff');rect(px,py-5,1,11,'#fff')}
 }
 c.globalAlpha=1;c.restore?.()
}
