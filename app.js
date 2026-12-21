const $=s=>document.querySelector(s),map=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),b=(s,n,c='')=>'<button class="'+c+'" onclick="'+(typeof n=='number'?'go('+n+')':n)+'">'+s+'</button>',row=s=>'<div class="row">'+s+'</div>',panel=s=>'<div class="panel">'+s+'</div>',head=(t,s)=>'<div class="note"><h2>'+t+'</h2>'+s+'</div>',hot=(s,n,x,y)=>b(s,n,'hot').replace('class=', 'style="left:'+x+'%;top:'+y+'%" class=')
let p,a=1,z=1,stream,timer,marks=new Set(JSON.parse(localStorage.marks||'[]'))
function msg(s){$('output').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('output').textContent='',2700)}
function go(n){if(p===n)draw();else location.hash=n}
function pick(i,n){a=i;sessionStorage.choice=i;go(n)}
function win(i,n){marks.add(i);localStorage.marks=JSON.stringify([...marks]);go(n);setTimeout(()=>msg('收集到一枚森林印章！'),100)}
const spec=i=>'<div class="spec" style="background-image:url(images/field/'+i+'.png)"></div>',tile=(i,n,s=pages[7+i])=>b('<i>'+spec(i)+'</i>'+s,n,'tile')
const desc=['河岸边，风吹得宽宽的叶片沙沙响。杨树喜欢阳光，枝条上长着许多叶芽。','田野里，一片片长叶抱着茎。顶上开雄花，玉米棒长在叶子和茎之间。','在温暖的山坡上，长长的松针常常两根一束。球果的鳞片之间藏着种子。','在林地里找找伞形的子实体。乳菇受伤时会流出乳汁。图中为乳菇示意，具体外形待核实。','在田土里，它的菌丝比头发还细。要用显微镜，才能看清根里的小树枝。','在松林的土面上，它像一颗土豆。里面藏着一粒粒像小豆子的结构。']
const detail=['叶柄连着叶片。沿着大叶脉，找找分出去的小叶脉。','树皮保护树干。水沿着里面的木质部向上走。','粗根分出细根。看看细根的末端，菌丝能包住它。','找一找并排的叶脉。长长的叶片能接住阳光。','叶子长出的地方叫节。靠近地面的节还能长出支撑根。','许多根从茎的下部长出，像一把胡须。根里面可能藏着丛枝。','细长的针也是叶子。摸起来比杨树叶硬。','树干托住一层层枝条。老树皮会裂成小块。','细根钻进土缝。根尖能和一些真菌一起生长。','看伞顶，中间可以凹下去。菌盖保护下面的菌褶。','翻到伞下，薄片像扇子一样排开。孢子在这里形成。','小圆点是放大的孢子。条件合适时，它能长出菌丝。','菌丝在根的细胞里分出许多小枝。双方在这里交换养分。','外皮把里面的小颗粒包起来，成熟后会破开。','切开看，豆粒状的小室里能形成许多孢子。']
const types=['外生菌根','丛枝菌根','内外生菌根'],expl=['菌丝像围巾一样包住细根，还会伸进细胞之间的缝隙。','菌丝穿过细胞壁，在里面分枝。植物的膜仍包着这些小枝。','细胞之间有菌丝，一些菌丝还进入了细胞里。外面的菌套有时很薄。'],cave='特定菌株在实验中能形成内外生菌根。换个条件，也可能形成外生菌根。'
function chart(i){return rootSketch(i)}
function zoom(d){z=Math.max(1,Math.min(3,z+d));$('.plate>div').style.scale=z;msg('放大倍率 × '+z)}
function atlas(){
if(p===6)return '<h2>森林图鉴</h2>挑一份标本，看看它的身体。<div class="gallery">'+map(6,i=>tile(i,i+7))+'</div>'+row(b('观察菌根切面',28,'cta')+b('相机观察',69))
if(p>=28&&p<=31){let i=p-29;return '<h2>菌丝藏在哪里？</h2>浅色方块是根细胞，橙色线是菌丝。'+(i<0?'<section>'+map(3,j=>b(chart(j)+types[j],29+j,'cut'))+'</section>':'<section><aside>'+map(3,j=>b(types[j],29+j,i===j?'on':''))+'</aside>'+chart(i)+'<article><h2>'+types[i]+'</h2>'+expl[i]+(i===2?'<small>'+cave+'</small>':'')+b('看一组伙伴 →',32+i,'cta')+'</article></section>')+row(b('三种一起看',28)+b('试试辨认',64,'gold'))}
if(p>=32){let i=p-32;return '<h2>根与真菌的相遇</h2><section>'+tile(i,7+i)+chart(i)+tile(i+3,10+i)+'</section>'+panel('<strong>'+types[i]+'</strong>'+expl[i]+(i===2?cave:'')+row(b('比较三种结构',28)+b('它们交换什么？',35,'cta')))}
let k=p-13,i=k<0?p-7:k<9?Math.floor(k/3):k<11?3:k<13?4:5,start=[13,16,19,22,24,26][i],j=i%3,y=[26,59,86,35,59,84,28,60,87,38,57,55,52,39,54][k],micro=k===12
return '<section><aside>'+b('‹ 图鉴目录',6)+b('整体',7+i,k<0?'on':'')+map(i<3?3:2,l=>b(pages[start+l],start+l,start+l===p?'on':''))+'</aside><div><div class="plate"><div style="height:100%;transform-origin:50% '+(y||50)+'%;scale:'+(z=k<0||micro?1:1.65)+'">'+(micro?chart(1):spec(i))+'</div>'+(k<0?'':'<span class="tag" style="top:'+y+'%">'+pages[p]+'</span>')+'</div>'+row(b('－','zoom(-.25)')+b('＋','zoom(.25)'))+'</div><article><small>自然标本　/　0'+(i+1)+'</small><h2>'+pages[p]+'</h2><p>'+(k<0?desc[i]:detail[k])+'</p>'+(j===2?'<small>'+cave+'</small>':'')+b('共生伙伴 · '+pages[7+(i+3)%6],32+j,'cta')+b(k<0?'拆开观察 →':'观察菌根 →',k<0?start:29+j)+'</article></section>'}

const rain=n=>'<div class="rain">'+map(n,i=>'<b style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()+'s"></b>')+'</div>'
function intro(){
if(!p)return '<div class="hero"><div class="k">✦　菌 根 探 索 记　✦</div><h1>森林地下城</h1><p>树根和真菌，藏着什么小秘密？</p>'+b('开始探索　→',1,'gold')+'</div>'+hot('认识乳菇',10,14,62)+hot('地下世界 ↓',4,50,84)+hot('种子小屋',2,86,62)
if(p===1)return head('林间寻踪','点一点亮斑，看看森林里住着谁。')+hot('找树叶',3,18,24)+hot('找真菌',6,15,59)+hot('选种子',2,83,57)+hot('跟着根走 ↓',4,50,82)
if(p<4)return head(p===2?'选一粒种子':'从哪株植物开始？',p===2?'看看它们靠什么旅行。':'从叶片一路找到根。')+row(map(3,i=>p===2?b('<span class="seed" style="transform:scale('+[.48,1,.7][i]+');filter:hue-rotate('+[20,0,-18][i]+'deg)"></span><br>'+['杨树 · 飘着绒毛','玉米 · 金黄的籽粒','马尾松 · 带小翅膀'][i],'pick('+i+',76)','tile'):tile(i,7+i)))
return head(p===4?'泥土下的细线':'根和真菌组成了菌根',p===4?'粗的是树根。找找缠在根边的金色细线。':'细线叫菌丝。它能伸到根够不到的小土缝里。')+(p===4?hot('观察菌丝',5,61,58):row(b('看根的里面',28)+b('看它们交换养分',35,'gold')))}
const steps=['叶子借着阳光，用水和二氧化碳制造糖。','糖沿着植物到达根。真菌能得到含碳的食物。','细细的菌丝向外长，钻进更远的土缝。','菌丝能把土里的磷送到根边。','有时，菌丝还能帮根得到水。','金色送出含碳的食物，蓝色带回水和矿质养分。','土里的磷已经很多时，植物多得的好处可能变小。','同一片菌丝有时连着几株植物。连接不一定让每棵树都受益。','落叶慢慢被分解，养分回到土里。根和菌丝又能吸收它们。']
function track(d,color){
 return '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="3"/>'+map(8,j=>'<circle fill="'+color+'" opacity=".9"><animate attributeName="r" values="2;7;4;2" dur="4.8s" begin="-'+j*.60+'s" repeatCount="indefinite"/><animateMotion path="'+d+'" begin="-'+j*.60+'s" dur="4.8s" repeatCount="indefinite"/></circle>')
}
function flow(i){
 if(p>=50&&p<=53||p>=59&&p<=63)return '<svg class="rootStream" viewBox="0 0 850 425" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+rootArt(i,p<=53?p-50:null)+'</svg>'
 return '<svg class="flow" viewBox="0 0 900 350">'+(i===0?track('M44 -64 C77 -23 130 -43 148 12 S222 34 230 88','#ffcf38'):i===7?track('M140 85 Q450 370 750 85','#fff6bc'):i===8?track('M740 0 Q820 340 250 211','#ebb654'):(i!==3&&i!==4?track(i===2?'M250 95 Q320 300 820 280':'M230 0 C251 69 254 130 362 143 S533 247 718 190','#ffbe37'):'')+(i>=3?track('M755 274 C578 226 525 314 413 219 S322 147 244 100',i===4?'#58c8ff':'#8de6ff'):''))+'</svg>'}
function lesson(){
 const i=p-35
 return '<svg class="rootMap" viewBox="0 0 850 425" preserveAspectRatio="xMidYMid slice" aria-label="'+pages[p]+'">'+rootArt(i)+'</svg>'+head(pages[p],steps[i])+row(b('‹ 上一步',i?p-1:28)+b('↻ 重播',p)+b(i===8?'去做实验 →':'下一步　'+(i+1)+' / 9 →',p+1,'gold'))
}

const games=['播种','降雨','伙伴配对','连接菌丝','运送养分','切面辨认'],starts=[2,50,54,58,61,64],tasks=['给三株植物找本次图鉴里的伙伴。','沿着菌丝的方向，从孢子走到根尖。','选出食物和养分的目的地。','看清橙色菌丝，再选出菌根类型。']
function quiz(i,isType){
let end=isType?67:57
return head(isType?'这是什么菌根？':'谁是'+pages[7+i]+'的伙伴？',(i+1)+' / 3　'+(isType?'找一找细胞里的橙线。':i===2?'这组伙伴在不同条件下能形成不同类型。':'按图鉴里的例子选一选。'))+(isType?panel(chart(i)):tile(i,7+i,'查看线索'))+row(map(3,j=>{let v=(j+i*2+1)%3;return b(isType?types[v]:pages[v+10],v===i?p===end?'win('+(isType?5:2)+',68)':p+1:"msg('"+(isType?expl[i]:desc[i+3].split('。')[0])+"')")}))}
function game(){
if(p===44||p===68)return panel('<h2>'+(p===44?'森林实验营':'我的森林印章　'+marks.size+' / 6')+'</h2>'+row(map(6,i=>b((marks.has(i)?'★ ':'○ ')+games[i],starts[i],marks.has(i)?'on':'')))+row(b('手势实验',72,'gold')+b('相机观察',69)))
if(p<=49){let i=p-45;return head(pages[a+7]+' · '+pages[p],['拖到土坑里，或直接点土坑。','给种子盖一层松松的土。','加一点水，让种子吸足水。','过了一段时间，第一条小根钻出来了。','嫩芽向上长。再过很久，它才会长成图鉴里的样子。'][i])+ (i===2?rain(36):'')+'<div class="play">'+(i===4?'<div class="sprout">'+seedling(a)+'</div>':(i===3?'<svg width="130" height="165" class="sprout"><path d="M60 30Q20 75 75 96T67 155" stroke="#fff6c5" stroke-width="9" fill="none"/><ellipse cx="60" cy="30" rx="26" ry="30" fill="#ffc75e"/></svg>':i===0?'<span class="seed"></span>'+b('放进土坑',46,'hole'):b(i===1?'盖上泥土':'滴一点水',p+1,'hole')))+'</div>'+row(i<3?b('重选种子',2):i===3?b('等待出苗 →',49,'gold'):b('领取印章','win(0,68)','gold'))}
if(p<=53){let i=p-50;return (i===1?'<div class=drought></div>':i===3?'<div class=flood></div>':'')+rain([0,5,52,165][i])+head('小雨量实验室',['选择雨量，看看持续一段时间会怎样。','土干了，叶子打蔫。菌丝能找到的水也少了。','土壤湿润，根可以呼吸，菌丝也能帮忙吸水。','土缝灌满水，根缺氧，菌根的工作也可能受影响。'][i])+flow([2,0,5,4][i])+row(map(3,j=>b(['少雨','适量','连续大雨'][j],51+j,i===j+1?'on':''))+ (i===2?b('领取印章','win(1,68)','gold'):b('让根喝够水，又能呼吸','msg(\'试试适量的雨水。\')')))}
if([54,61,64].includes(p))return panel('<h2>'+pages[p]+'</h2>'+tasks[[54,58,61,64].indexOf(p)]+b('开始挑战 →',p+1,'gold'))
if(p<58)return quiz(p-55,false)
if(p<61)return head('连接菌丝',tasks[1])+(p>58?flow(2):'')+hot('孢子',p===58?59:"msg('已经出发了')",80,70)+hot('菌丝',p===59?60:"msg('先找到起点，再向根走')",55,54)+hot('根尖',p===60?'win(3,68)':"msg('还差一段菌丝')",30,36)
if(p<64)return head('养分送到哪里？',p===62?'把叶子做的糖送给伙伴。':'把菌丝找到的磷送给伙伴。')+flow(p===62?1:3)+row(b('植物根部',p===63?'win(4,68)':"msg('糖从植物出发哦')")+b('真菌',p===62?63:"msg('磷从菌丝出发哦')"))
return quiz(p-65,true)}

function camera(){return panel('<h2>'+pages[p]+' · 原型演示</h2>仅本机预览，不保存画面。图像和手势由按钮模拟。'+(p===70?row(map(3,i=>tile(i,'pick('+i+',71)'))):'<div style="position:relative"><video autoplay muted playsinline></video>'+(p===71?hot(pages[7+a]+' · '+pages[13+a*3],13+a*3,50,30):p===73?rain(60):p===74?'<div class="sprout" style="position:absolute;bottom:0;left:33%;width:34%;height:80%;background:white">'+spec(a)+'</div>':'')+'</div>'+row(b('允许相机预览','openCam()')+b('关闭','stopCam()')))+row(p<72?b('手动选择标本',70,'cta')+b('结构观察',13+a*3):b('模拟挥手',73,'cta')+b('模拟托举',74,'cta')))}
function stopCam(){stream?.getTracks().forEach(t=>t.stop());stream=null}
async function openCam(){let v=$('video');stopCam();try{let s=await navigator.mediaDevices.getUserMedia({video:true});if(!v.isConnected)return s.getTracks().forEach(t=>t.stop());stream=v.srcObject=s}catch{msg('相机不可用，请检查权限或用下方按钮模拟。')}}
function legacy(){
p=Number(location.hash.slice(1))||0;if(!pages[p])p=0
a=Number(sessionStorage.choice??1)
if(p<69||p===70)stopCam()
document.body.className=p===4||p===5||p>=35&&p<=43||p>=45&&p<=53||p>=58&&p<=63?'soil':p<4||p>=44?'scene':p>=28&&p<=31?'dark':''
let m=$('main')
if(p>=1&&p<=5||p>=28&&p<=31||p===68){window.scrollTo(0,0);return}
if(p>=44&&p<=49){
 document.body.className=p===44?'campRev':'gardenRev'
 m.replaceChildren()
 window.scrollTo(0,0)
 return
}
m.innerHTML=p<6?intro():p<35?atlas():p<44?lesson():p<69?game():camera()
if(stream&&$('video'))$('video').srcObject=stream
if(p===45){let el=$('.seed');el.onpointerdown=e=>{let x=e.clientX,y=e.clientY;el.setPointerCapture(e.pointerId);el.onpointermove=t=>el.style.translate=(t.clientX-x)+'px '+(t.clientY-y)+'px';el.onpointerup=t=>{el.onpointermove=null;if(el.dataset.rotating){el.style.translate='';return}let r=$('.hole').getBoundingClientRect();el.style.translate='';if(t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom)go(46);else msg('拖进虚线圈，或点一下土坑。')}}}
window.scrollTo(0,0)}

function seedling(i){
let leaves=['M110 105Q48 120 32 54Q98 40 110 105M110 87Q122 18 190 35Q184 96 110 87','M110 138Q83 48 5 80Q90 39 110 112Q135 50 214 52Q140 76 110 138M110 109Q88 45 108 5Q119 38 110 109','M110 95L29 54L110 86L58 16L110 82L112 5L115 85L173 16L120 89L204 57L112 98'][i]
return '<svg viewBox="0 0 220 260" width="210"><path fill="#875330" d="M0 158Q110 124 220 158V260H0Z"/><path fill="none" stroke="#fff0bf" stroke-width="4" d="M110 147Q99 174 116 207L109 245M108 173L68 204 55 224M115 200L146 212 157 231"/><path stroke="#54702d" stroke-width="7" d="M110 148V83"/><path fill="#91b538" stroke="#446524" stroke-width="3" d="'+leaves+'"/></svg>'
}
