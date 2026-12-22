function seedDesk(content){
 current=a
 const box=document.createElement('div'),old=document.createElement('div')
 box.innerHTML=guide(a,13+a*3,photos[a],'')
 old.innerHTML=content
 const find=s=>box.querySelector(s)
 find('.bar h3').textContent=L('种子志','Seeds')
 find('#stage').replaceChildren(old.querySelector('canvas'))
 find('.rack').replaceChildren(...old.querySelector('.row').children)
 find('.modes').remove()
 find('.parts').innerHTML=map(3,j=>b(pages[j+7]+'种子','pick('+j+',76)',j===a?'sel':''))
 find('.legendText').textContent=L('三维示意 · 长按旋转一周，拖动调整角度','Hold for a full turn · Drag to rotate')
 find('.folioPane').innerHTML=old.querySelector('article').innerHTML
 return box.innerHTML
}
function spinOnce(c){
 c.spinStop?.()
 let start=performance.now(),last=0,id
 c.spinStop=()=>cancelAnimationFrame(id)
 function move(now){
 if(!c.isConnected)return
 const t=Math.min(1,(now-start)/3900),angle=Math.PI*(1-Math.cos(t*Math.PI))
 c.turn((angle-last)/(c.classList.contains('model')?.011:.013),0);last=angle
 if(t<1)id=requestAnimationFrame(move)
 }
 id=requestAnimationFrame(move)
}
function holdSpin(el,fn){
 let timer,x,y
 el.addEventListener('pointerdown',e=>{
 el.spinStop?.();clearTimeout(timer);x=e.clientX;y=e.clientY
 timer=setTimeout(()=>{if(el.isConnected)fn()},430)
 })
 el.addEventListener('pointermove',e=>{if(e.buttons&&Math.hypot(e.clientX-x,e.clientY-y)>6){clearTimeout(timer);el.spinStop?.()}})
 for(const name of ['pointerup','pointercancel','pointerleave'])el.addEventListener(name,()=>clearTimeout(timer))
}
function growTransition(plant,prior,step){
 if(low()||!prior)return
 if(prior){
 plant.append(prior)
 prior.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>prior.remove()
 }
 plant.firstElementChild.animate([{opacity:0,scale:step?'.78':'.94'},{opacity:1,scale:'1'}],{duration:1000,easing:'ease-out'})
}
function rootSketch(i){
 const threads=i===1?'':"M9 92Q62 86 112 93T211 93T308 92 M112 39Q106 70 112 93T110 149 M209 38Q215 72 210 93T211 148"
 const branch=i===2?"M210 92Q217 112 242 112T262 134M240 112L251 103M242 112L250 124":i===0?'':"M148 35Q151 61 163 82M154 65L171 53L181 49M166 57V49M158 73L175 66L189 71M175 66L186 58M161 78L181 79"
 return `<svg class="chart" viewBox="0 0 340 205" role="img" aria-label="${types[i]}，金色为菌丝，浅绿色为根细胞">
 <defs><radialGradient id="cellGlow${i}"><stop stop-color="#fffdeb"/><stop offset="1" stop-color="#cdda9e"/></radialGradient></defs><path class="sheath" d="M10 42Q113 27 268 40C345 43 349 137 271 145Q153 159 10 145" fill="#d8c09a" stroke="#e69732" stroke-width="${[14,1,6][i]}"/>
 ${map(6,k=>`<g transform="translate(${14+98*(k%3)} ${45+49*Math.floor(k/3)})"><path d="M1 9Q7 0 36 2T88 4Q100 12 92 39Q86 49 48 44T4 42Z" fill="url(#cellGlow${i})" stroke="#85985b" stroke-width="2"/><ellipse cx="17" cy="22" rx="8" ry="6" fill="#96aa70"/></g>`)}
 <g stroke="#bc5e1d" stroke-width="3.5" stroke-linecap="round" fill="none">
 ${(`M2 12Q47 13 70 36L93 43M54 25L80 12M281 40Q307 14 338 13M298 27L307 3M282 144Q311 153 338 135 ${threads} ${branch}`).split("M").slice(1).map((line,j)=>`<path class="hypha" style="animation-delay:${j*.13}s" pathLength="1" d="M${line}"/>`).join("")}</g>
 <circle r="5" fill="#fff8af" stroke="#ce7733"><animateMotion dur="5s" repeatCount="indefinite" path="${['M9 92Q62 86 112 93T211 93T308 92','M148 35Q151 61 163 82L181 79','M9 92Q62 86 112 93T210 92Q217 112 242 112T262 134'][i]}"/></circle>
 <text x="170" y="188" font-size="16" fill="#425c30" text-anchor="middle">${L('浅绿 · 根细胞　 橙色 · 菌丝','Green · cells   Orange · hyphae')}</text></svg>`
}
function styleScope(d,i){
 d.className='lensBox'
 d.firstChild.insertAdjacentHTML('afterbegin','<button class=glassBtn aria-pressed=false>'+L('放大镜','Lens')+'</button>')
 const plate=d.querySelector('.plate'),photo=plate.firstChild
 const zoom=document.createElement('div')
 zoom.className='specimen';zoom.append(photo);plate.append(zoom)
 if(!i)zoom.insertAdjacentHTML('beforeend','<span class="rootTip">'+L('分叉的根尖','Root tip')+'</span>')
 const footer=document.createElement('div');footer.className='insight'
 footer.innerHTML='<img src="images/sprout.png" alt="森森">'+tip[i]
 d.lastChild.replaceWith(footer)
}
function wind(node,areas){
 if(!node||low())return
 const url=getComputedStyle(node).backgroundImage
 for(const [x,y,w,h] of areas){
 const leaf=document.createElement('i')
 leaf.className='leafWind'
 leaf.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-image:${url};background-size:${10000/w}% ${10000/h}%;background-position:${100*x/(100-w)}% ${100*y/(100-h)}%;animation-delay:-${x%4}s`
 node.append(leaf)
 }
}
function forestExtras(){
 const bar=$('#desk .bar')||$('header .row')
 bar.append(soundSwitch('music'),soundSwitch('fx'))
 if(!p){
 wind($('.grove'),[[91,19,9,19],[91,38,9,17],[68,80,11,17],[34,69,11,18],[78,65,13,17],[34,53,13,15],[59,59,10,14]])
 wind($('.bank'),[[54,21,14,17],[18,58,14,17],[22,14,27,40],[70,0,25,30],[76,57,19,24]])
 }
 document.querySelectorAll('.seedcard,.belt .sample,.samples button,.stages img,.nursery img,.play .seed,.play>img').forEach(el=>{
 let held=false
 el.oncontextmenu=e=>e.preventDefault()
 el.addEventListener('pointerdown',()=>{held=false;delete el.dataset.rotating})
 holdSpin(el,()=>{held=true;el.dataset.rotating="true";if(el.matches('.sample,.samples button'))orbitSpec([...el.parentNode.children].indexOf(el));else if(el.matches('.seedcard')){pick([...el.parentNode.children].indexOf(el),76);addEventListener('hashchange',()=>{const c=$('#stage canvas');if(c?.turn)spinOnce(c)},{once:true})}else rotateOriginal(el.querySelector('img,svg')||el)})
 el.addEventListener('click',e=>{if(held&&e.detail){e.preventDefault();e.stopImmediatePropagation()}},true)
 })
 const model=p===76?null:$("#stage canvas")
 if(model)holdSpin(model,()=>spinOnce(model))
}
function rotateOriginal(el){
 el.turnAnimation?.cancel()
 el.turnAnimation=el.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:1600,easing:'ease-in-out'})
}
let audioForest,musicBus,beatTimer,beat=0
const sounds={music:localStorage.bgm==='on',fx:localStorage.fx!=='off'}
function tone(hz,duration,volume,bus,delay=0){
 const t=audioForest.currentTime+delay,osc=audioForest.createOscillator(),gain=audioForest.createGain()
 osc.frequency.value=hz;osc.connect(gain);gain.connect(bus)
 gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(volume,t+Math.min(.28,duration*.15));gain.gain.exponentialRampToValueAtTime(.00001,t+duration)
 osc.start(t);osc.stop(t+duration)
}
function musicBeat(){
 const base=[48,45,41,43,48,40,41,43][Math.floor(beat/8)%8],hz=n=>440*2**((n-69)/12)
 if(!(beat%4))tone(hz(base),4.5,.06,musicBus)
 const n=[12,19,24,26,19,24,31,19,12,24,19,31,26,24,19,7][beat%16]
 tone(hz(base+n),2.9,.037,musicBus)
 beat++
}
function activateSound(){
 if(!(window.AudioContext||window.webkitAudioContext))return
 audioForest??=new (window.AudioContext||window.webkitAudioContext)()
 if(audioForest.state!=='running')audioForest.resume()
 if(sounds.music&&!beatTimer&&!document.hidden){
 musicBus=audioForest.createGain();musicBus.connect(audioForest.destination);musicBeat();beatTimer=setInterval(musicBeat,650)
 }else if((!sounds.music||document.hidden)&&beatTimer){
 clearInterval(beatTimer);beatTimer=null;musicBus.gain.setTargetAtTime(0,audioForest.currentTime,.09)
 const old=musicBus;setTimeout(()=>old.disconnect(),700)
 }
}
function soundSwitch(key){
 const el=document.createElement('button'),music=key==='music'
 el.className='soundToggle'
 function label(){
 el.textContent=(music?L('音乐','Music'):L('音效','SFX'))+' '+(sounds[key]?L('开','On'):L('关','Off'))
 el.setAttribute('aria-pressed',sounds[key])
 }
 el.onclick=()=>{sounds[key]=!sounds[key];localStorage[music?'bgm':'fx']=sounds[key]?'on':'off';label();activateSound();if(!music&&sounds.fx)playEffect(el)}
 label();return el
}
document.addEventListener('visibilitychange',()=>{if(audioForest)activateSound()})
let noteIndex=0,lastHover=-Infinity
window.addEventListener('pointerover',e=>{
 if(!sounds.fx||audioForest?.state!=='running'||e.pointerType!=='mouse')return
 const button=e.target.closest('button.cta,button.poster')
 if(!button||button.disabled||button.contains(e.relatedTarget)||performance.now()-lastHover<110)return
 lastHover=performance.now()
 tone(1047,.115,.045,audioForest.destination)
})
function playEffect(button){
 if(!sounds.fx)return
 activateSound()
 if(!audioForest)return
 const notes=button.matches('.cta,.poster')?[330,494,659]:button.matches('.dew')?[988,1480,1175]:button.matches('.sealed,.begin,.explore,.gold')?[392,494,587,784]:button.id==='actor'?[660,988,880]:button.closest('nav')?[392,587]:[[523,784],[587,880],[659,988],[784,1047]][noteIndex++%4]
 notes.forEach((freq,i)=>{
 tone(freq,.42,.14,audioForest.destination,i*.075)
 tone(freq*2,.17,.032,audioForest.destination,i*.075)
 })
}
window.addEventListener('click',e=>{
 const button=e.composedPath().find(n=>n.tagName==='BUTTON')
 if(!button||!e.isTrusted)return
 if(sounds.music)activateSound()
 if(!button.classList.contains('soundToggle'))playEffect(button)
},true)

function uploadFace(){
 const file=document.createElement('input')
 file.type='file';file.accept='image/jpeg,image/png,image/webp'
 file.onchange=async()=>{
  if(!file.files[0])return
  const image=new Image(),url=URL.createObjectURL(file.files[0])
  try{
   image.src=url;await image.decode()
   const c=document.createElement('canvas'),size=Math.min(image.width,image.height)
   c.width=c.height=240
   const ctx=c.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,240,240)
   ctx.drawImage(image,(image.width-size)/2,(image.height-size)/2,size,size,0,0,240,240)
   localStorage.portrait=c.toDataURL('image/jpeg',.9);draw()
  }catch{msg(L('无法保存，请换一张图片','Unable to save this image'))}
  finally{URL.revokeObjectURL(url)}
 }
 file.click()
}
function plantDesk(i){
 document.body.className='treePage'
 $('main').innerHTML=`<article><small>${L('树冠观察','Canopy')}　 /　0${i+1}</small><h2>${pages[7+i]}</h2>
 ${row(map(3,k=>b(pages[7+k],'plantDesk('+k+')',k===i?'on':'')))}
 <p>${facts[i]}</p>${b(L('观察种子','Seed'),'pick('+i+',76)','cta')} ${b(L('认识共生伙伴','Meet its partner'),32+i)}</article>
 <a href="ar/${i}.png" target="_blank"><img src="ar/${i}.png" alt="${pages[7+i]}结构图"><span>${L('查看高清结构图','Open full diagram')}</span></a>`
}
function cardDesk(){
 document.body.className='kiviPage'
 const url='https://www.kivicube.cn/6bc92892-607f-49b3-be0d-1393cf3061ae/ryizizqzxhq2uembyhqtbqwqnd5k3fxc/index.html'
 const cards=[['corn',L('玉米','Corn')],['pine',L('马尾松','Masson pine')],['poplar',L('杨树','Poplar')]]
 const steps=[
 [L('扫一扫','Scan a code'),L('用手机或 iPad 打开微信，扫下方小程序码。','Use WeChat on your phone or iPad.')],
 [L('打开 AR 图鉴','Open the AR guide'),L('等场景打开，允许手机或 iPad 使用相机。','Wait for the scene and allow camera access on that device.')],
 [L('对准识别卡','Scan the card'),L('选一张卡，让整张卡出现在镜头里！','Fit the whole card in the frame to see the roots!')]]
 $('main').innerHTML=`<div class="kivi">
 <h2>${L('AR 植物图鉴','AR plant guide')}</h2>
 <ol>${steps.map(([title,desc],i)=>`<li><b>${i+1}</b><strong>${title}</strong>${desc}</li>`).join('')}</ol>
 <div class="kiviBody">
 <div class="kiviScan"><div class="kiviCodes">
 <div><div class="miniCode" role="img" aria-label="${L('微信小程序码','WeChat mini program code')}"></div>${L('微信小程序','WeChat mini program')}</div>
 <div><img class="webCode" src="ar/kivi/qr.png" alt="KiviCube">${L('微信或相机扫码','WeChat or camera')}</div>
 <a class="kiviMobile" href="${url}" target="_blank" rel="noopener noreferrer">${L('在手机或 iPad 上打开 AR','Open AR on this device')}</a>
 </div>
 <button class="arPlay"><svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor" aria-hidden="true" style="vertical-align:-1px;margin-right:6px"><path d="M1 1l9 5-9 5z"/></svg>${L('预览 AR 效果','Preview AR')}</button></div>
 <button class="cornView" type="button"><img src="ar/kivi/corn.jpg" alt="${cards[0][1]}"><span>${L('点我放大识别卡','Enlarge the card')}</span></button>
 </div>
 <div class="kiviDownloads">${cards.map(([key,title],i)=>`<div class="cardPick">
 <button type="button" aria-pressed="${i===0}"><img alt="" src="ar/kivi/${key}.jpg"><span>${title}<small>${L('可扫描','Ready to scan')}</small></span></button>
 <a href="ar/kivi/${key}.jpg" download="${title}-AR.jpg" aria-label="${L('下载','Download ')}${title}">↓ ${L('下载','Save')}</a></div>`).join('')}</div>
 <dialog class="kiviZoom arFilm" aria-label="${L('AR 效果预览','AR preview')}"><video playsinline controls preload="none" src="ar/kivi/preview.mp4"></video><button aria-label="${L('关闭','Close')}">×</button></dialog>
 <dialog class="kiviZoom"><img src="ar/kivi/corn.jpg" alt="${cards[0][1]}"><button aria-label="${L('关闭','Close')}">×</button></dialog>
 </div>`
 // Local files have opaque origins. Use embedded original JPEGs for offline downloads.
 if(location.protocol==='file:'){
   const bind=()=>document.querySelectorAll('.kiviDownloads a').forEach((el,i)=>el.href=window.kiviFiles[cards[i][0]])
   if(window.kiviFiles)bind()
   else {
     const script=document.createElement('script')
     script.src='ar/kivi/files.js'
     script.onload=bind
     document.head.append(script)
   }
 }
 const zoom=$('.kiviZoom:not(.arFilm)'),film=$('.arFilm'),video=film.querySelector('video')
 const choices=document.querySelectorAll('.cardPick button')
 choices.forEach((btn,i)=>btn.onclick=()=>{
   choices.forEach(el=>el.setAttribute('aria-pressed',el===btn))
   const [key,title]=cards[i]
   for(const img of [$('.cornView img'),zoom.querySelector('img')]){
     img.src='ar/kivi/'+key+'.jpg'
     img.alt=title
   }
   $('.kivi li:last-child strong').textContent=L('对准'+title+'卡','Scan the '+title+' card')
 })
 choices[0].click()
 $('.arPlay').onclick=()=>{film.showModal();video.play().catch(()=>{})}
 film.onclick=e=>{if(e.target!==video)film.close()}
 film.onclose=()=>{video.pause();video.currentTime=0}
 $('.cornView').onclick=()=>zoom.showModal()
 zoom.onclick=()=>zoom.close()
}
function setupGlass(d){
 const plate=d.querySelector('.plate'),photo=plate.querySelector('img'),btn=d.querySelector('.glassBtn'),obj=photo.parentNode
 const lens=document.createElement('div');lens.className='glassDisk';lens.hidden=true;plate.append(lens)
 const fit=()=>{plate.style.setProperty('--ratio',photo.naturalWidth/photo.naturalHeight)}
 if(photo.complete)fit();else photo.onload=fit
 let x=0,y=0,drag
 const focus=forestLoupe(plate,lens,photo,false)
 function show(e){
  if(lens.hidden)return
  if(e)return focus(e.clientX,e.clientY)
  lens.style.opacity=''
  const q=plate.getBoundingClientRect()
  focus(q.left+q.width/2,q.top+q.height/2,true)
 }
 btn.onclick=()=>{lens.hidden=!lens.hidden;btn.setAttribute('aria-pressed',!lens.hidden);show()}
 function paint(){obj.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';show()}
 lensControl()
 function lensControl(){
  const controls=d.querySelectorAll('button')
  ;[.75,0,1.33].forEach((f,i)=>controls[i+1].onclick=()=>{if(!f){x=y=0;z=1}else z=Math.min(6,Math.max(1,z*f));if(z===1)x=y=0;paint()})
 }
 plate.onpointerdown=e=>{plate.setPointerCapture(e.pointerId);drag=[e.clientX-x,e.clientY-y];show(e)}
 plate.onpointermove=e=>{
  if(!lens.hidden)return show(e)
  if(!drag)return
  const clamp=(v,w)=>Math.min(w*(z-1)/2,Math.max(-w*(z-1)/2,v))
  x=clamp(e.clientX-drag[0],plate.clientWidth);y=clamp(e.clientY-drag[1],plate.clientHeight);paint()
 }
 plate.onpointerup=plate.onpointercancel=()=>drag=null
}
