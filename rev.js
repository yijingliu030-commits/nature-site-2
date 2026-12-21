const study=JSON.parse(localStorage.forestDiary||'{"days":{},"visits":[]}');
let lastTick=Date.now(),activeAt=lastTick, forestIntroRev=true
function dayKey(d=new Date()){return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function tick(){
 const now=Date.now(),day=dayKey()
 if(!document.hidden&&now-activeAt<90000)study.days[day]=(study.days[day]||0)+Math.min(6000,now-lastTick)
 lastTick=now
 localStorage.forestDiary=JSON.stringify(study)
 if($('#duration'))$('#duration').textContent=duration()
}
function duration(){const s=Math.floor(Object.values(study.days).reduce((x,y)=>x+y,0)/1000);return Math.floor(s/60)+' 分 '+s%60+' 秒'}
setInterval(tick,5000)
for(const ev of ['keydown','pointermove','pointerdown','scroll'])addEventListener(ev,()=>activeAt=Date.now(),{passive:true})
document.addEventListener('visibilitychange',()=>lastTick=activeAt=Date.now())
addEventListener('pagehide',tick)
function routeVisit(n){
 if(!pages[n]||n===p)return
 if(history.state?.forestPage!==n)history.replaceState({forestPage:n,previous:p,camp:p===44||p>=45&&p<=67||[2,69,70,71,76].includes(p)&&sessionStorage.campRoute==="1",seed:Number(sessionStorage.choice??1)},'')
 else sessionStorage.choice=history.state.seed
 sessionStorage.campRoute=history.state?.camp?'1':'0'
 study.visits.unshift([Date.now(),n]);study.visits.length=Math.min(100,study.visits.length);tick()
}
function previousForest(){
 if((p>=7&&p<=27)||(p===76&&!history.state?.camp)){go(6);return}
 if((p>=45&&p<=68)||(p>=72&&p<=74)||([2,76,69,70,71].includes(p)&&history.state?.camp)){
   location.replace('#44')
   return
 }
 if(history.state?.previous!=null)history.back();else go(0)}
function orbitSpec(i){
 if(p!==7+i){location.hash=7+i;addEventListener('hashchange',()=>orbitSpec(i),{once:true});return}
 if(format!==1)setFormat(1)
 const c=$('canvas.model');if(c?.turn)spinOnce(c)
}
addEventListener('keydown',e=>{
 if(e.repeat||$('dialog[open]')||e.composedPath()[0].matches?.('input,textarea'))return
 if(e.key==='Alt'&&(p>=6&&p<=12))orbitSpec(p===6?current:p-7)
 if(e.key==='Alt'&&p===76&&$('#stage canvas')?.turn)spinOnce($('#stage canvas'))
})
function refreshLesson(){
 const tmp=document.createElement('template');tmp.innerHTML=lesson()
 const svg=$('.rootMap'),fresh=tmp.content.firstChild
 svg.replaceChildren(...fresh.childNodes);svg.setAttribute('aria-label',pages[p]);svg.setCurrentTime(0)
 if(!low())svg.unpauseAnimations()
 for(const sel of ['.note','.row'])$('main '+sel).replaceWith(tmp.content.querySelector(sel))
 science()
}
function science(){
 const svg=$('.rootMap'),note=$('main .note'),info=document.createElement('p')
 const [question,first,second,look]=forestReading[p-35]
 info.hidden=true
 info.innerHTML='<strong>'+question+'</strong><span>'+first+'</span><span>'+second+'</span><span><b>观察一下　</b>'+look+'</span>'
 const hint=document.createElement('small');note.append(info,hint)
 note.setAttribute('aria-expanded','false')
 function toggle(){
  const before=note.getBoundingClientRect()
  note.getAnimations({subtree:true}).filter(a=>a.id==='disclose').forEach(a=>a.cancel())
  const open=info.hidden
  info.hidden=!open
  note.setAttribute('aria-expanded',String(open))
  hint.textContent=open?'− 收起科普':'＋ 查看科普'
  note.scrollTop=0
  if(open||low())svg.pauseAnimations()
  else svg.unpauseAnimations()
  if(low())return
  const after=note.getBoundingClientRect()
  note.animate([{width:before.width+'px',height:before.height+'px',overflow:'hidden'},
   {width:after.width+'px',height:after.height+'px',overflow:'hidden'}],
   {id:'disclose',duration:open?285:185,easing:'cubic-bezier(.2,.78,.25,1)'})
  if(open)revealParts([...info.children,hint],130)
 }
 hint.textContent='＋ 查看科普'
 for(const el of [note,...svg.querySelectorAll('g:has(rect)')]){
 el.setAttribute('role','button');el.tabIndex=0;el.onclick=toggle;el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();toggle()}}
 }
}
function revCamp(m){
 document.body.className='campRev'
 m.innerHTML='<div class="campTitle"><h2>森林实验营</h2>'+row(b('手势天气',72)+b('AR 观察',69)+b('印章 '+marks.size+' / 6',68))+'</div><button class="poster"><img></button><div class="choices">'+map(6,i=>b('<img src="images/fast/'+i+'.webp">'+games[i]+(marks.has(i)?' ✓':''),starts[i]))+'</div>'
 const hero=m.querySelector('.poster'),items=m.querySelectorAll('.choices button')
 const scenes=Array.from(items,(_,i)=>{
  const box=document.createElement('template')
  box.innerHTML=campDemo(i)
  box.content.querySelectorAll('img,image').forEach(node=>{
   const img=new Image()
   img.src=node.getAttribute('src')||node.getAttribute('href')
   img.decode().catch(()=>{})
  })
  return Array.from(box.content.children)
 })
 let fade
 function show(i){
  if(hero.dataset.i==i)return
  hero.dataset.i=i
  hero.replaceChildren(...scenes[i])
  hero.ariaLabel='开始'+games[i]
  hero.onclick=()=>go(starts[i])
  items.forEach((x,j)=>x.classList.toggle('chosen',i===j))
  fade?.cancel()
  if(!low())fade=hero.animate([{opacity:.88,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:170,easing:'ease-out'})
 }
 items.forEach((el,i)=>el.onpointerenter=el.onfocus=()=>show(i));show(0)
}
function gardenPic(n){return '<img draggable="false" alt="" src="images/fast/'+n+'.webp">'}
function sowView(m){
 const i=p-45,j=a%3
 document.body.className='gardenRev'
 m.innerHTML='<small>种植日记　0'+(i+1)+' / 05</small><h2>'+pages[7+j]+' · '+pages[p]+'</h2><div class="sowTip">'+['拖动种子到土坑，也可以点一下土坑。','把松松的土盖在种子上。','让水慢慢渗进土里。','种子吸足水，第一条小根向下伸。','嫩芽向上，幼根在土里展开。'][i]+'</div><div class="bed"><div class="tileSoil t'+[0,0,1,1,1][i]+'"></div>'+(i===0?'<div class="pit"></div>'+gardenPic(j+6):i<3?(i===1?gardenPic(j+6):'')+'<div class="tileSoil soilFill t'+i+'"></div>':gardenPic(j+(i===3?9:12)))+'</div>'+row(b('重选种子',2)+b(['放进土坑','盖上松土','浇一点水','等待出苗','领取印章'][i],'','cta'))
 const bed=m.querySelector('.bed'),btn=m.querySelector('.cta'),seed=bed.querySelector('img')
 let busy=false
 function act(){
 if(busy)return;const height=bed.clientHeight;busy=true;btn.disabled=true;bed.classList.add('working')
 if(!low()&&(i===1||i===2))for(let k=0;k<(i===1?28:14);k++){
 let dot=document.createElement('i');bed.append(dot);dot.style.left=50+(Math.random()-.5)*(i===1?32:9)+'%'
 const fall=height*(i===1?.67-k*.011:.39)
 dot.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.25},{transform:'translateY('+fall+'px)',opacity:0}],{duration:530,delay:k*(i===1?28:52),fill:'both'}).onfinish=()=>dot.remove()
 }
 setTimeout(()=>{if(!bed.isConnected)return;if(i===4){localStorage.grown=1;win(0,68)}else go(p+1)},low()?20:i<3?1550:580)
 }
 btn.onclick=act;bed.onclick=e=>{if(!bed.dragged)act();bed.dragged=false};bed.onpointerdown=e=>{bed.dragged=false}
 if(i===0)seed.onpointerdown=e=>{if(e.button!==0)return;
 if(busy)return
 const box=bed.getBoundingClientRect(),start=seed.getBoundingClientRect()
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
 seed.setPointerCapture(e.pointerId)
 seed.onpointermove=t=>{
 const x=clamp(t.clientX-e.clientX,box.left-start.left,box.right-start.right)
 const y=clamp(t.clientY-e.clientY,box.top-start.top,box.height*.60+box.top-start.top-start.height/2)
 seed.style.translate=x+'px '+y+'px'
 }
 seed.onpointercancel=()=>{seed.onpointermove=null;seed.style.translate=''}
 seed.onpointerup=t=>{seed.onpointermove=null;bed.dragged=Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)>6;const r=bed.getBoundingClientRect()
 const hit=Math.abs(t.clientX-r.x-r.width/2)<r.width*.18&&t.clientY>r.y+r.height*.46&&t.clientY<r.bottom
 if(hit&&bed.dragged){
 const current=seed.getBoundingClientRect()
 seed.style.transition='none'
 seed.style.left=(current.left-r.left)+'px'
 seed.style.bottom=(r.bottom-current.bottom)+'px'
 seed.style.translate=''
 void seed.offsetWidth
 seed.style.transition='left .45s ease,bottom .45s ease,rotate .45s ease'
 seed.style.left=seed.style.bottom=''
 }else seed.style.translate=''
 if(hit)act()}
 }
}
function diary(m){
 const dates=Array.from({length:84},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-83);return dayKey(d)})
 const max=Math.max(60000,...dates.slice(-7).map(k=>study.days[k]||0))
 const panel=m.querySelector('.panel')
 const box=document.createElement('div');box.className='diary'
 box.innerHTML='<h3>学习足迹</h3><div class="metrics"><div>累计学习<strong id="duration">'+duration()+'</strong></div><div>探索天数<strong>'+Object.keys(study.days).length+' 天</strong></div><div>森林印章<strong>'+marks.size+' / 6</strong></div></div><h4>近七天 · 分钟</h4><div class="week">'+dates.slice(-7).map(k=>'<div>'+((study.days[k]||0)/60000).toFixed(1)+'<i style="height:'+Math.max(2,(study.days[k]||0)/max*65)+'px"></i>'+k.split('-').slice(1).join('/')+'</div>').join('')+'</div><h4>近十二周</h4><div class="heat">'+dates.map(k=>'<i title="'+k+' · '+Math.round((study.days[k]||0)/1000)+' 秒" style="opacity:'+(study.days[k]?Math.min(1,.4+study.days[k]/900000):.09)+'"></i>').join('')+'</div><h4>最近浏览　'+b('导出记录','exportDiary()')+'</h4>'+study.visits.slice(1,5).map(([time,n])=>b(pages[n]+'　'+new Date(time).toLocaleTimeString(),n)).join('')
 const layout=document.createElement('div');layout.className='profileGrid';layout.append(panel,box);m.append(layout);studyChart(box,dates)
}
function exportDiary(){
 const link=document.createElement('a');link.download='森林学习记录.json';link.href=URL.createObjectURL(new Blob([JSON.stringify({...study,marks:[...marks],seen:[...seen],visits:study.visits.map(([time,n])=>[new Date(time).toLocaleString(),pages[n]])},null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
function revise(){
 const m=$('main')
 if(p===44)revCamp(m)
 if(p>=45&&p<=49)sowView(m)
 if(p===75)diary(m)
 if(p>=35&&p<=43)science()
 const nav=$('.rail')||$('header nav')
 if(nav&&(p||history.state?.previous!=null)){
 nav.insertAdjacentHTML('afterbegin','<div class="trailNav"><button class="returnBtn" aria-label="返回上一页" onclick="previousForest()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-8 8 8 8"/></svg></button></div>')
 }
 if(forestIntroRev&&!p&&!low()){
 const splash=document.createElement('div');splash.className='bootRev';splash.innerHTML='森境微光<i></i>';document.body.append(splash);setTimeout(()=>splash.remove(),1050)
 }
 forestIntroRev=false
}
function campDemo(i){
 const hints=['把种子放进土坑，盖上土，浇一点水。','调节雨量，让根喝到刚好的水。','找一找，谁和杨树是地下伙伴？','从孢子出发，沿着菌丝连到根尖。','把糖送给真菌，把磷送回树根。','看看橙色的菌丝长在细胞的什么位置。']
 const art=(k,x,y,w,h)=>'<image href="images/fast/demo'+k+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'
 const line=(d,color='#bc7020')=>'<path class="traceDemo" d="'+d+'" pathLength="1" stroke="'+color+'" stroke-width="4" fill="none" stroke-linecap="round"/>'
 const drops=map(24,k=>'<i style="left:'+(20+k*37%60)+'%;animation-delay:'+(-k*.17)+'s"></i>')
 const demos=[
 ()=>'<span class="demoSoil"><span class="tileSoil"></span><span class="pit"></span>'+gardenPic(7)+'<span class="tileSoil t1"></span><span class="tileSoil t2"></span>'+gardenPic(13)+'</span>',
 ()=>'<span class="demoRain">'+gardenPic('demo0')+drops+'<em></em></span>',
 ()=>art(0,10,0,185,270)+art(3,350,15,120,110)+art(4,350,155,120,105)+line('M103 215 C230 242 227 58 350 69','#54834b')+'<text class="demoCheck" x="275" y="60" fill="#478147" font-size="42">✓</text>',
 ()=>art(4,5,80,115,115)+art(2,318,0,165,270)+line('M83 140 Q148 107 197 169 T303 190 T400 221')+line('M195 167 Q211 111 259 91 M241 102l5-29 M269 208l18 43 M147 138l18-43'),
 ()=>art(0,12,0,170,264)+art(3,350,85,140,135)+map(2,j=>{const d=j?'M373 205 Q250 270 100 198':'M100 100 Q270 15 370 152';return '<path d="'+d+'" stroke="#94a684" stroke-dasharray="4 6" fill="none" stroke-width="2"/><g><circle r="17" fill="'+(j?'#27896f':'#c37a16')+'"/><text y="5" text-anchor="middle" fill="white" font-size="15">'+(j?'磷':'糖')+'</text><animateMotion path="'+d+'" dur="3s" repeatCount="indefinite"/></g>'}),
 ()=>rootSketch(0)
 ]
 const scene=demos[i]()
 return '<span class="demoCopy"><strong>'+games[i]+'</strong><span>'+hints[i]+'</span><b>开始游戏　›</b></span><span class="demoArt demo'+i+'" aria-hidden="true">'+(i>=2&&i<=4?'<svg viewBox="0 0 500 275">'+scene+'</svg>':scene)+'</span>'
}

// Decode the first scene of each section while the menu is idle.
const gardenCache=[]
function warmGarden(){
 for(const name of ['earth','bed',7,13]){
  const img=new Image()
  img.fetchPriority='low'
  img.src='images/fast/'+name+'.webp'
  gardenCache.push(img)
  img.decode().catch(()=>{})
 }
}
warmGarden()

function studyChart(box,dates){
 const tip=document.createElement('div')
 tip.className='studyTip';tip.hidden=true;box.append(tip)
 for(const [selector,keys] of [['.week>div',dates.slice(-7)],['.heat i',dates]]){
  const cells=Array.from(box.querySelectorAll(selector))
  cells.forEach((el,j)=>{
   const key=keys[j],seconds=Math.floor((study.days[key]||0)/1000)
   const label=key.split('-').slice(1).join('/')+'　'+Math.floor(seconds/60)+' 分 '+seconds%60+' 秒'
   el.removeAttribute('title');el.setAttribute('aria-label',label)
   el.tabIndex=cells.length===7||j===cells.length-1?0:-1
   el.style.setProperty('--lag',(cells.length===7?j*44:j%21*18)+'ms')
   el.onpointerenter=el.onfocus=el.onclick=()=>{
    box.querySelector('.studyActive')?.classList.remove('studyActive')
    el.classList.add('studyActive')
    tip.textContent=label;tip.hidden=false
    const r=el.getBoundingClientRect(),b=box.getBoundingClientRect()
    tip.style.left=Math.max(10,Math.min(b.width-tip.offsetWidth-10,r.left-b.left+(r.width-tip.offsetWidth)/2))+'px'
    tip.style.top=r.top-b.top-tip.offsetHeight-7+'px'
   }
   el.onblur=el.onpointerleave=()=>{el.classList.remove('studyActive');tip.hidden=true}
   el.onkeydown=e=>{
    const d={ArrowRight:1,ArrowLeft:-1,ArrowUp:-21,ArrowDown:21}[e.key]
    if(d){e.preventDefault();e.stopPropagation();cells[j+d]?.focus()}
   }
  })
 }
}
function stagePanels(root){
 if(low()||root.querySelector('#desk'))return
 const panels=root.querySelectorAll('.intro,.headline,.sowTip,.rootTip,.tools,.mailCopy,.note,.panel,.diary,.notebook>div,.campTitle,.choices,.demoCopy,.demoArt,.keys,.row:not(.belt *),.soilTrip article')
 const enter=(el,delay,scale)=>{
  el.animate([{opacity:0,translate:'0 9px',scale},{opacity:1,translate:'0 0',scale:1}],
   {duration:290,delay,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'})
 }
 let n=0
 for(const el of panels){
  if(el.closest('.belt,svg')||el.matches('.row')&&el.closest('.intro,.headline,.sowTip,.rootTip,.tools,.mailCopy,.note,.panel,.diary,.notebook'))continue
  const delay=Math.min(4,n++)*48
  enter(el,delay,.985)
  Array.from(el.children).slice(0,10).forEach((child,i)=>{
   if(child.matches('h1,h2,h3,h4,p,small,.metrics,.row,details,strong,span'))enter(child,delay+75+Math.min(i,5)*32,1)
  })
 }
}

function revealParts(parts,delay=0){
 if(low())return
 parts.forEach((part,i)=>part.animate([
  {opacity:0,translate:'0 9px',scale:'.975'},
  {opacity:1,translate:'0 -1px',scale:'1.005',offset:.78},
  {opacity:1,translate:'0 0',scale:'1'}
 ],{id:'disclose',duration:260,delay:delay+Math.min(i,6)*65,easing:'ease-out',fill:'backwards'}))
}
// Only animate user-opened sections, including keyboard activation.
document.addEventListener('click',event=>{
 const summary=event.target.closest('summary')
 if(!summary||low())return
 const box=summary.parentElement
 if(box.tagName!=='DETAILS')return
 box.getAnimations({subtree:true}).filter(a=>a.id==='disclose').forEach(a=>a.cancel())
 if(box.open)return
 const height=box.offsetHeight
 requestAnimationFrame(()=>{
  if(!box.isConnected||!box.open)return
  box.animate([{height:height+'px',overflow:'hidden'},{height:box.offsetHeight+'px',overflow:'hidden'}],
   {id:'disclose',duration:260,easing:'cubic-bezier(.2,.8,.28,1)'})
  revealParts(Array.from(box.children).slice(1),45)
 })
},true)
