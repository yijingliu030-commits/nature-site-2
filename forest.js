const scriptFile=src=>new Promise((resolve,reject)=>{const el=document.createElement('script');el.onload=resolve;el.onerror=reject;el.src=src;document.head.append(el)})
let engine
async function initHands(){
 if(!window.handAssets)await scriptFile('vendor/data.js')
 if(!window.HandLandmarker)await scriptFile('vendor/vision.js')
 const bytes=i=>Uint8Array.from(atob(handAssets[i]),c=>c.charCodeAt(0))
 const url=URL.createObjectURL(new Blob([bytes(0)],{type:'application/wasm'}))
 try{return await HandLandmarker.createFromOptions({wasmLoaderPath:'vendor/vision_wasm_internal.js',wasmBinaryPath:url},{canvas:document.createElement("canvas"),baseOptions:{modelAssetBuffer:bytes(1)},runningMode:'VIDEO',numHands:1})}finally{URL.revokeObjectURL(url)}
}
pages.push('个人主页','立体种子')
const faces=Array.from({length:4},(_,i)=>`<span class="portrait p${i}" role="img" aria-label="${['卷发','林间帽','小花','眼镜'][i]}"></span>`),face=()=>/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(localStorage.portrait)?'<img class="portrait" alt="头像" src="'+localStorage.portrait+'">':faces[+localStorage.face||0],seen=new Set(JSON.parse(localStorage.seen||'[]'))
let current=0,cleanup=()=>{},move=()=>{},weather,changeSeed
function oldHome(){
 return `<div class="woods"><div class="intro"><div class="k">✦　7—9 岁 · 地下生态探索</div>
 <h1>树根下面<br><span>藏着一座看不见的城市。</span></h1>
 <p>树根和真菌在地下手拉手。菌丝能帮树根寻找水和养分，树也会把叶子做的食物分给真菌。</p>
 ${b('开始探索　→',1,'cta')} ${b('直接去玩',72)}</div>
 ${map(32,i=>'<i style="left:'+Math.random()*98+'%;top:'+(45+Math.random()*54)+'%;animation-delay:-'+i*.4+'s"></i>')}
 ${hot('认识乳菇',10,15,65)+hot('种子小屋',2,85,65)+hot('向下看看 ↓',"$('.below').scrollIntoView({behavior:'smooth'})".replace("$('.below')","document.querySelector('.below')"),50,86)}</div>
 <div class="below"><small>01　/　根尖的邻居</small><h2>谁在土里搭起了网？</h2><p>点开一株植物，认识它的真菌伙伴。</p>
 ${row(map(3,i=>tile(i,32+i,pages[i+7]+' × '+pages[i+10])))}</div>
 <div class="deep"><div><small>02　/　地下交换站</small><h2>跟着一滴水去旅行</h2><p>沿着细细的菌丝，看看水怎样来到根边。</p>${b('跟着菌丝走 →',37,'gold')} ${b('试试手势天气',72)}</div></div>`
}
function profile(){
 return panel('<small>我的森林通行证</small><h2>'+face()+' <span id="nickname"></span></h2>'+row(map(4,i=>b(faces[i],'delete localStorage.portrait;localStorage.face='+i+';draw()',face()===faces[i]?'on':''))+b(L('上传头像','Upload'),'uploadFace()'))+row('<input maxlength="12" placeholder="给自己取个昵称">'+b('保存昵称',"saveName()",'cta'))+(localStorage.grown?'已养成一株小苗':'')+'<hr>发现标本　'+seen.size+' / 6'+row(map(6,i=>b(pages[i+7],i+7,seen.has(i)?'on':'')))+'森林印章　'+marks.size+' / 6'+row(map(6,i=>b((marks.has(i)?'★ ':'○ ')+games[i],starts[i])))+b('继续探索 →',Number(localStorage.last)||6,'cta'))
}
function saveName(){localStorage.nick=$('input').value.trim()||'小小博物家';draw();msg('昵称已保存')}
function oldWheelBook(){
 return '<small>FIELD GUIDE　 /　 自然观察册</small><h2>森林图鉴</h2><div class="belt">'+map(6,i=>b(spec(i),'selectSpec('+i+')','sample'))+'</div><h2 id="which"></h2>'+row(b('←','move(-1)')+'<span id="count"></span>'+b('→','move(1)'))+'左右滑动或滚动选择，点中央标本查看详情。'+row(b('菌根切面',28)+b('进入图鉴 →','go(current+7)','cta')+b('AR 观察',69))
}
function selectSpec(i){if(i===current)go(i+7);else move(order.indexOf(i)-order.indexOf(current))}
function belt(){
 let lock=0,start=0,suppress=false,el=$('.belt')
 move=d=>{
 current=order[(order.indexOf(current)+d+6)%6]
 el.querySelectorAll('button').forEach((e,i)=>{
 let u=(order.indexOf(i)-order.indexOf(current)+9)%6-3
 const prev=e.style.getPropertyValue('--u')
 if(u===-3 && Number(prev)>0)u=3
 if(prev && Math.abs(Number(prev)-u)>3){
   e.getAnimations().forEach(a=>a.cancel())
   e.style.transition='none'
   if(!low())e.animate([
    {transform:'translate3d(calc(-50% + '+Math.sign(u)*60+'vw),-50%,0) scale(0)'},
    {transform:'translate3d(calc(-50% + '+u*20+'vw),-50%,0) scale('+[1,.68,.46][Math.abs(u)]+')'}
   ],{duration:340,easing:'cubic-bezier(.22,.7,.25,1)'})
 }else e.style.transition=''
 e.style.setProperty('--u',u);e.style.setProperty('--s',[1,.68,.46,0][Math.abs(u)]);e.style.zIndex=3-Math.abs(u);e.inert=Math.abs(u)===3;e.ariaLabel=pages[i+7]})
 $("#caption").textContent=facts[current];$("#which").textContent=pages[current+7];$('#count').textContent='0'+(order.indexOf(current)+1)+'　/　06'}
 move(0)
 el.onwheel=e=>{if(!p&&Math.abs(e.deltaY)>Math.abs(e.deltaX))return;e.preventDefault();let v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Date.now()>lock&&Math.abs(v)>3){move(Math.sign(v));lock=Date.now()+380}}
 el.onpointerdown=e=>{start=e.clientX;suppress=false;e.target.setPointerCapture(e.pointerId)}
 el.onpointerup=e=>{if(Math.abs(e.clientX-start)>35){suppress=true;move(Math.sign(start-e.clientX))}}
 el.onclick=e=>{if(suppress){e.stopPropagation();suppress=false}}
 el.addEventListener('click',e=>{if(suppress){e.stopPropagation();suppress=false}},true)
 document.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)}
}
function oldObserve(){
 let i=p===76?a:p<13?p-7:[13,16,19,22,24,26].filter(n=>n<=p).length-1
 current=i;seen.add(i);localStorage.seen=JSON.stringify([...seen])
 const strip='<div class="strip">'+map(6,j=>b(spec(j)+pages[7+j],7+j,i===j?'chosen':''))+'</div>'
 const seed=b('立体种子','pick('+i%3+',76)',p===76?'on':''),ar=b('AR 观察','pick('+i%3+',69)','cta')
 if(p===76)return strip+'<section><aside>'+b('‹ 图鉴目录',6)+map(3,j=>b(pages[7+j],'pick('+j+',76)',j===a?'on':''))+'</aside><div><canvas width="800" height="800"></canvas>'+row(b('－','lens(.8)')+b('复位','lens(0)')+b('＋','lens(1.25)')+b('移动','panMode(this)'))+'</div><article><small>种子形态 · 立体示意</small><h2>'+pages[7+a]+'种子</h2>'+['细小的种子带着绒毛，能随风飘走。','金黄色的玉米粒，靠近尖端的地方藏着胚。','薄薄的小翅膀，让松树种子在空中打着转落下。'][a]+'<p>拖动旋转，滚轮或双指缩放。点“移动”可平移。</p>'+b('种下它 →',45,'cta')+ar+'</article></section>'
 return strip+atlas().replace('</aside>',seed+'</aside>').replace('</article>',ar+'</article>').replace("zoom(-.25)","lens(.8)").replace("zoom(.25)","lens(1.25)").replace('</section>','</section><small>拖动标本移动 · 滚轮或双指缩放 · 双击复位</small>')
}

let lens,panMode
function oldViewer(){
 const canvas=$('#stage canvas')||$('.observe canvas'),el=canvas||$('.plate'),obj=el.firstElementChild,points=new Map()
 let x=0,y=0,angle=.25,tilt=0,scale=canvas?1:z,pan=!canvas
 function render(){
 if(!canvas){obj.style.translate=x+'px '+y+'px';obj.style.scale=scale;return}
 const ctx=canvas.getContext('2d');ctx.setTransform(canvas.width/800,0,0,canvas.height/800,0,0);ctx.clearRect(0,0,800,800);ctx.save();ctx.translate(400+x*800/el.clientWidth,400+y*800/el.clientWidth);ctx.scale(scale,scale)
 const {sin,cos,PI}=Math
 function proj(X,Y,Z){let u=X*cos(angle)+Z*sin(angle),v=Z*cos(angle)-X*sin(angle);return [u,Y*cos(tilt)-v*sin(tilt),Y*sin(tilt)+v*cos(tilt)]}
 function vertex(j,k){
 let u=j*PI/30,v=k*PI/32,r=sin(u)*(1+(a===1?.36:-.25)*cos(u)),Y=-cos(u)
 return proj(r*cos(v)*[84,239,120][a],Y*[174,258,155][a]+[103,0,141][a],r*sin(v)*[65,128,73][a])
 }
 function line(pts,color,w){ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
 if(a!==1)for(let j=-100;j<=100;j++){
 let v=j/100
 line(mapPoints(26,k=>{let u=k/25;return proj(v*(a?85:164)*sin(u*2.55)+u*80,-u*(a?329:292)+Math.sin(j*46)*24*u,cos(j)*u*46)}),a?'#b9753299':'#fffbebba',a?2:3)}
 let faces=[]
 for(let j=0;j<30;j++)for(let k=0;k<64;k++){
 let pts=[vertex(j,k),vertex(j+1,k),vertex(j+1,k+1),vertex(j,k+1)],[[X,Y,Z],[l,m,n],[q,r,s]]=pts
 let u=(m-Y)*(s-Z)-(n-Z)*(r-Y),v=(n-Z)*(q-X)-(l-X)*(s-Z),w=(l-X)*(r-Y)-(m-Y)*(q-X)
 let light=(w*.68-u*.36-v*.61)/Math.max(.01,Math.hypot(u,v,w))
 faces.push([Z,pts,'hsl('+[30,41,23][a]+' '+[50,97,54][a]+'% '+([34,48,24][a]+light*28+Math.sin(k*9)*2)+'%)'])}
 faces.sort((a,b)=>a[0]-b[0]).forEach(([,pts,c])=>{line(pts,c,1.8);ctx.fillStyle=c;ctx.fill()});ctx.restore()
 }
 const mapPoints=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 panMode=e=>{pan=!pan;e.textContent=pan?'旋转':'移动'}
 lens=d=>{if(!d){x=y=tilt=0;angle=.25;scale=1}else scale=Math.max(.5,Math.min(4,scale*d));render()}
 if(canvas){canvas.width=canvas.height=Math.round(800*Math.min(2,devicePixelRatio));canvas.turn=(dx,dy)=>{angle+=dx*.013;tilt+=dy*.013;render()};holdSpin(canvas,()=>spinOnce(canvas))}
 el.onwheel=e=>{e.preventDefault();lens(e.deltaY<0?1.08:.92)}
 el.ondblclick=()=>lens(0)
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
 el.onpointerup=el.onpointercancel=e=>points.delete(e.pointerId)
 el.onpointermove=e=>{let old=points.get(e.pointerId);if(!old)return
 let dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
 if(points.size>1){let t=[...points.values()].find(t=>t!==old),dist=u=>Math.hypot(t.clientX-u.clientX,t.clientY-u.clientY);lens(dist(e)/Math.max(1,dist(old)))}
 else if(pan){x+=dx;y+=dy}else{angle+=dx*.013;tilt+=dy*.013}
 points.set(e.pointerId,e);render()}
 render()
}
function lab(ar){
 return `<svg width="0" height="0" style="position:absolute"><filter id="clearPaper" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -6 -6 -6 18 0"/></filter></svg><div class="studio"><video autoplay muted playsinline></video><div id="effect"></div><div id="plant"></div>
 <div class="signal" role="status">相机未开启 · 画面仅在本机处理</div>
 <div class="tools"><small>${ar?'AR 辅助观察 · 植物识别卡':'森林实验室　/　手势天气'}</small><h2>${ar?'植物观察台':'照顾小种子'}</h2>
 ${row(map(3,j=>b(pages[j+7],'changeSeed('+j+')','species')))}
 <div id="guide"></div>
 ${ar?'<label class="upload">导入本组图片<input hidden type="file" accept="image/*"></label><small>可选透明 PNG，本次打开有效。请对准植物卡黑白标记。</small>':row(b('握拳 晴','weather(1)')+b('张掌 雨','weather(2)')+b('抖指 大雨','weather(3)'))+'<small>按顺序保持每个手势约 2 秒，也可点击切换。游戏时间已加快。</small>'}
 ${row(b(ar?'开启相机':'开启手势识别','startLive()','cta')+b('关闭','endLive()'))}
 ${b(ar?'去手势实验 →':'重新播种',ar?72:'changeSeed(a)')}</div></div>`
}
let startLive,endLive,imports={}
function setupLab(ar){
 let v=$('video'),status=$('.signal'),plant=$('#plant'),fx=$('#effect'),info=$('#guide'),epoch=0,clock=0,mode=0,step=0,water=55,held=0,problem='',lastFrame=0,lost=0,prev,history=[],candidate=0,count=0
 changeSeed=j=>{
 a=j;sessionStorage.choice=a;document.querySelectorAll('.species').forEach((e,i)=>e.classList.toggle('on',i===j))
 if(ar){
 plant.innerHTML='<div class="floating">'+(imports[a]?'<img src="'+imports[a]+'">':spec(a))+map(3,i=>b(pages[13+a*3+i],'explain('+i+')','label l'+i))+'</div>'
 info.innerHTML='<strong>'+pages[7+a]+' × '+pages[10+a]+'</strong><p id="part">'+desc[a]+'</p><small>'+(a===2?cave:expl[a])+'</small>'+b('观察菌根切面',29+a)
 window.explain=i=>$('#part').textContent=detail[3*a+i]
 }else{mode=-1;held=step=0;water=55;problem='';weather(0);update()}
 }
 if(ar)$('.upload input').onchange=e=>{let file=e.target.files[0];if(file){if(imports[a])URL.revokeObjectURL(imports[a]);imports[a]=URL.createObjectURL(file);changeSeed(a)}}
 weather=n=>{if(mode===n)return;mode=n;held=0;fx.closest('.studio').dataset.weather=n;document.querySelectorAll('.tools button[onclick^="weather"]').forEach((el,j)=>el.classList.toggle('on',j+1===n));fx.className='sky sky'+n;fx.innerHTML=n===1?'<div class="sun"></div>':n?rain(n===2?65:215):''}
 function update(){
 let message=problem||['先握拳，让阳光照一照。','张开手掌，下一场小雨。','再握拳，迎接新叶！','成功！小苗长出了新叶。'][step]
 info.innerHTML='<strong>'+message+'</strong><br>土壤水分　'+Math.round(water)+'%<progress max="100" value="'+water+'"></progress>晴 → 小雨 → 晴　'+step+' / 3<progress max="3" value="'+(step+Math.min(.99,held/10))+'"></progress>'
 let key=step+problem+a
 if(plant.dataset.state!==key){plant.dataset.state=key;const prior=plant.firstElementChild;plant.innerHTML='<div class="nursery">'+(growth(a,step))+'</div>';plant.style.setProperty('--growth',[.54,.64,.80,1][step]);growTransition(plant,prior,step);plant.style.filter=problem?'sepia(1) brightness(.8)':''}
 $('.studio').style.setProperty('--moist',water/100);$('.studio').classList.toggle('wet',water>=90)
 }
 function tick(){
 if(!mode)return
 water=Math.min(100,Math.max(0,water+[0,-1,1.2,3][mode]))
 if(water<=10||water>=90){problem=water<=10?'干旱了！张掌补水。':'洪涝了！握拳晒一晒。';step=held=0}
 else if(problem){if(water>=38&&water<=64)problem=''}
 else if(step===3)held=0
 else if(mode===[1,2,1][step]){if(++held>=10){held=0;step++;if(step===3){localStorage.grown='1';weather(0);msg('小苗长大啦！')}}}
 else held=0
 update()
 }
 changeSeed(a);if(!ar)clock=setInterval(tick,200)
 endLive=()=>{epoch++;stopCam();v.srcObject=null;status.textContent='相机已关闭 · 可以使用按钮';if(!ar)weather(0)}
 cleanup=()=>{clearInterval(clock);endLive()}
 startLive=async()=>{
 endLive();let id=epoch;status.textContent='请允许相机访问…'
 try{
 const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:ar?'environment':'user',width:{ideal:1920},height:{ideal:1080}},audio:false})
 if(epoch!==id){s.getTracks().forEach(t=>t.stop());return}
 v.srcObject=stream=s;await v.play()
 if(ar){readCard(v,status,()=>epoch===id);return}
 status.textContent='正在加载本地识别模型…';engine??=await initHands()
 function frame(now){
 if(id!==epoch)return
 if(now-lastFrame>80&&v.readyState>=2){
 lastFrame=now
 try{let hand=engine.detectForVideo(v,performance.now()).landmarks[0]
 if(!hand){if(++lost>12){weather(0)};status.textContent='请把一只手完整放入画面';history=[];prev=null;count=0}
 else{
 lost=0;let dist=(i,j)=>Math.hypot(hand[i].x-hand[j].x,hand[i].y-hand[j].y),size=dist(0,9)
 let fingers=[8,12,16,20],open=fingers.filter(i=>dist(i,0)>dist(i-2,0)*1.16).length
 let pos=fingers.flatMap(i=>[(hand[i].x-hand[9].x)/size,(hand[i].y-hand[9].y)/size])
 let motion=prev?Math.hypot(...pos.map((x,i)=>x-prev[i])):0;prev=pos;history.push(motion);if(history.length>7)history.shift()
 let n=open===0?1:open>=2&&history.filter(v=>v>.21).length>=3?3:open>=3?2:0
 count=n===candidate?count+1:1;candidate=n
 if(count>=3&&n)weather(n)
 status.textContent=['请张掌或握拳','握拳 · 晴天','张掌 · 小雨','抖指 · 大雨'][n]
 }}catch{status.textContent='识别不可用，请使用天气按钮';return}}
 requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 }catch{status.textContent=stream?'模型未启动，请使用按钮':'相机不可用，请检查权限或用按钮体验'}
 }
}

function previous(){
 cleanup();cleanup=()=>{};document.onkeydown=null
 p=+location.hash.slice(1)||0;if(!pages[p])p=0
 a=Number(sessionStorage.choice??1)
 const m=$('main'),kind=p===0?'landing':p===6?'catalog':p>=7&&p<=27||p===76?'observe':p===75?'passport':p>=69?'laboratory':''
 if(p&&p!==75)localStorage.last=p
 if(!kind)legacy()
 else{
 document.body.className=kind
 m.innerHTML=!p?home():p===6?wheelBook():p===75?profile():kind==='observe'?observe():p<72?'':lab(false)
 if(p===6)belt()
 if(p===75)$('#nickname').textContent=localStorage.nick||'小小博物家'
 if(kind==='observe')viewer()
 if(kind==='laboratory'&&p>=72)setupLab(p<72)
 window.scrollTo(0,0)
 }
 $('header').innerHTML='<nav>'+map(5,i=>b(['森林首页','自然图鉴','结构探索','共生奥秘','趣味互动'][i],[0,6,28,35,44][i],i===(p<6?0:p<13||p===76?1:p<35?2:p<44?3:4)?'on':''))+'</nav>'+row(b('☆ 探索手记',68,'book')+b(face()+'<span hidden>个人主页</span>',75,'avatar'))
}

