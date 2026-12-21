(()=>{
const host=document.createElement('sen-companion'),root=host.attachShadow({mode:'open'})
document.body.append(host)
const $=s=>root.getElementById(s),on=(s,f)=>$(s).onclick=f,hide=(s,v=true)=>$(s).hidden=v
root.innerHTML=`<link rel="stylesheet" href="sensen/ui.css"><link rel="stylesheet" href="vendor/board.css">
<div id="dock" hidden><button id="actor" aria-label="森森，点击打开聊天，拖动或用方向键移动">${window.SenModel||'<img width="100%" src="sensen/cover.svg" alt="森森">'}</button><button id="ask">问问森森</button><button id="opts" aria-label="森森设置">···</button><button id="mini" aria-label="收起森森">−</button><div id="bubble" role="status" hidden></div>
<div id="menu" hidden><button id="reduce"></button><button id="sound">关闭语音</button><button id="auto">关闭主动提示</button><button id="away">暂时隐藏</button></div></div>
<button id="return" hidden>森森</button>
<section id="panel" aria-label="森森学习手记" hidden>
<div id="top"><div id="portrait"></div><div id="name">${EN?'SenSen':'森森'}<small id="status">AI 学习助手</small></div><button id="fold">收起</button><button id="close" aria-label="关闭对话">✕</button></div>
<div id="log" role="log"></div>
<div id="tips"></div>
<div id="controls"><button id="mic">语音输入</button><button id="read">朗读</button><button id="retry">重新生成</button><button id="clear">清空</button><button id="stop" hidden>停止生成</button></div>
<div id="voice" hidden><button id="pause">暂停</button><button id="end">停止朗读</button>音量<input id="vol" aria-label="音量" type="range" value="75"></div>
<form id="form"><input id="query" maxlength="360" autocomplete="off" placeholder="有什么好奇的问题？问问森森吧！"><button id="send">发送</button></form>
<div id="hint" role="status">别填写姓名、学校、电话或地址哦。</div></section>`
const dock=$('dock'),actor=$('actor'),panel=$('panel'),log=$('log'),query=$('query'),motion=window.SenModel&&window.SenMotion?SenMotion(root):{act(){},hide(){},random(){},stop(){},reduce(){},aim(){}}
if(!window.SenModel||!window.SenMotion)console.warn('森森动画资源缺失')
let pendingLine,x,y,drag,muted=false,noTip=false,reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,mini=false,away=false,tipTime,ready=false,history=[],pending,last='',reading,rec,previous='',turn=0
const hint=s=>$('hint').textContent=s
const clamp=(a,b,c)=>Math.max(b,Math.min(a,c))
function place(){
 if(dock.hidden)return
 let w=dock.offsetWidth,h=dock.offsetHeight,X=x??innerWidth-w-20,Y=y??innerHeight-h-20
 if(x==null){
 const targets=Array.from(document.querySelectorAll('main button,main input,main a,main canvas,main h2,main .plate,header button')).map(el=>el.getBoundingClientRect())
 const options=document.body.classList.contains("workspace")?[[8,Y]]:[[X,Y],[12,Y],[X,innerHeight*.43],[12,innerHeight*.43],[X,95],[12,95]]
 const cost=([l,t])=>targets.reduce((s,r)=>s+Math.max(0,Math.min(l+w,r.right)-Math.max(l,r.left))*Math.max(0,Math.min(t+h,r.bottom)-Math.max(t,r.top)),0)
 ;[X,Y]=options.sort((a,b)=>cost(a)-cost(b))[0]
 }
 X=clamp(X,4,innerWidth-w-4);Y=clamp(Y,5,innerHeight-h-5)
 Object.assign(dock.style,{left:X+'px',top:Y+'px',bottom:'auto',right:'auto'})
 for(const id of ['bubble','menu'])Object.assign($(id).style,{right:X>innerWidth/2?'0':'auto',left:X>innerWidth/2?'auto':'0',bottom:Y>175?'calc(100% + 6px)':'auto',top:Y>175?'auto':'calc(100% + 6px)'})
}
function tip(s,ms=2800){
 if(noTip||dock.hidden||!$('menu').hidden)return
 clearTimeout(tipTime);$('bubble').textContent=s;hide('bubble',false);tipTime=setTimeout(()=>hide('bubble'),ms)
}
function visibility(){
 hide('dock',mini||away||!panel.hidden);hide('return',!mini&&!away)
 $('return').textContent=away?'✧':'森森';$('return').ariaLabel='重新显示森森'
 motion.hide(host.hasAttribute("home")||document.hidden||mini||away);place()
}
document.addEventListener('visibilitychange',visibility)
window.addEventListener('resize',place)
let wait
window.addEventListener('scroll',()=>{if(x==null){clearTimeout(wait);wait=setTimeout(place,130)}},{passive:true})
actor.onpointerdown=e=>{
 if(!panel.hidden)return
 let r=dock.getBoundingClientRect()
 drag={dx:e.clientX,dy:e.clientY,l:r.left,t:r.top};actor.setPointerCapture(e.pointerId)
}
actor.onpointermove=e=>{
 if(!drag)return
 let dx=e.clientX-drag.dx,dy=e.clientY-drag.dy
 if(Math.hypot(dx,dy)>5||drag.moved){drag.moved=true;x=drag.l+dx;y=drag.t+dy;hide('bubble');hide('menu');place();motion.act('dragging',250,1)}
}
const jelly=document.createElement('span')
jelly.id='jelly'
jelly.innerHTML='<img src="images/sprout.png" alt="森森" draggable="false"><i></i><i></i>'
actor.append(jelly)
let spring
function lookHome(){
 jelly.style.setProperty('--lookX','0%')
 jelly.style.setProperty('--lookY','0%')
}
actor.onpointerenter=e=>{
 if(reduced||drag||!panel.hidden||e.pointerType==='touch')return
 spring?.cancel()
 spring=jelly.animate(['none','scale(1.075,.91)','translateY(-8%) scale(.95,1.07)','scale(1.045,.96)','translateY(-3%) scale(.985,1.025)','none'].map(transform=>({transform})),{duration:580,easing:'ease-in-out'})
}
actor.addEventListener('pointermove',e=>{
 if(reduced||drag||!panel.hidden||e.pointerType==='touch')return
 const r=actor.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.62
 const d=Math.max(.32,Math.hypot(dx,dy))
 jelly.style.setProperty('--lookX',dx/d*59+'%')
 jelly.style.setProperty('--lookY',dy/d*30+'%')
})
actor.onpointerleave=lookHome
actor.onpointerup=()=>{const tap=drag&&!drag.moved;drag=null;if(tap){spring?.cancel();$('ask').click()}}
actor.onpointercancel=()=>drag=null
actor.onclick=e=>{if(!e.detail&&panel.hidden)$('ask').click()}
actor.onkeydown=e=>{
 if(e.key.startsWith('Arrow')&&panel.hidden){e.preventDefault();x=dock.offsetLeft+(e.key==='ArrowRight'?16:e.key==='ArrowLeft'?-16:0);y=dock.offsetTop+(e.key==='ArrowDown'?16:e.key==='ArrowUp'?-16:0);place()}
}
on('opts',()=>{hide('bubble');hide('menu',!$('menu').hidden)})
on('mini',()=>{mini=true;hide('menu');visibility()})
on('away',()=>{away=true;hide('menu');visibility()})
on('return',()=>{mini=away=false;visibility();motion.act('wave')})
function reduce(){motion.reduce(reduced);$('reduce').textContent=reduced?'开启动效':'关闭动效'}
reduce();on('reduce',()=>{reduced=!reduced;reduce()})
on('auto',()=>{noTip=!noTip;$('auto').textContent=noTip?'开启主动提示':'关闭主动提示'})
function tips(items=SenContext().questions){
 $('tips').replaceChildren()
 for(const q of items){
 let el=document.createElement('button');el.textContent=q;el.onclick=()=>{if(!pending){query.value=el.textContent;query.focus()}};$('tips').append(el)
 }}
function line(s,cls=''){let el=document.createElement('p');el.className=cls;el.textContent=s;log.append(el);log.scrollTop=log.scrollHeight;return el}
const queryLight=forestLight(query);queryLight(false);query.onfocus=()=>queryLight(true);query.onblur=()=>queryLight(!!pending)
function controls(){
 const busy=!!pending;queryLight(busy||root.activeElement===query)
 hide('stop',!busy);$('query').disabled=$('send').disabled=busy||!!rec
 $('retry').disabled=busy||!last||!!rec
 $('read').disabled=busy||!history.length||muted||!!rec
 $('mic').disabled=muted||busy
}
const api=location.protocol==='file:'?'http://127.0.0.1:18787':''
function forestAnswer(q,h){
 if(EN)return /fung|root|tree/i.test(q)?'Fungal threads help roots take up water and minerals. Plants provide sugars in return.':'Try asking about roots and fungi.'
 const topic=/它|那|还|为什么呢/.test(q)?q+' '+(h.at(-2)?.content||''):q
 const i=['杨树|杨叶','玉米|须根','马尾松|松针','乳菇|菌褶','丛枝|囊泡','彩色豆马勃'].findIndex(r=>new RegExp(r).test(topic))
 if(i>=0)return facts[i]+' '+bio[i]
 if(/种子|发芽/.test(topic))return '种子吸收水分后，在适宜的温度和充足的氧气下，胚根通常最先长出来。你可以在种子盒中对比三种幼苗。'
}
let deviceAI=false
async function status(){
 try{const info=await(await fetch(api+'/api/status',{signal:AbortSignal.timeout(2100)})).json();ready=info.ready===true&&(!api||info.local===true)}catch{ready=false}
 deviceAI=false
 if(!ready&&window.LanguageModel){
 try{
 deviceAI=await LanguageModel.availability({outputLanguage:EN?'en':'zh'})==='available'
 if(deviceAI){$('status').textContent='设备端 AI · 森森';hint('回答由本机 AI 生成，请和老师核对。');return}
 }catch{}
 }
 if(!ready){$('status').textContent='本地图鉴 · AI 未连接';hint('可查询树根、真菌、光合作用和探索路线。');return}
 $('status').textContent=ready?'森林 AI 学习助手':'AI服务尚未连接'
 if(!ready)hint('请让大人启动森森服务并配置密钥。')
}
on('ask',()=>{
 lookHome()
 hide('bubble');hide('menu');spring?.cancel();hide('panel',false);$('portrait').append(actor);visibility();controls();status()
 if(!log.children.length)line('你现在在「'+pages[p]+'」。想从哪里开始观察呢？')
 if(!$('tips').children.length)tips()
 motion.act('headTilt',900);query.focus({preventScroll:true})
})
function close(fold){
 stopVoice();cancel();hide('panel');dock.prepend(actor);mini=fold&&!!p;visibility();motion.act('wave');$(mini?'return':'actor').focus({preventScroll:true})
}
on('close',()=>close(false));on('fold',()=>close(true))
root.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){if(!panel.hidden)close(false);else hide('menu')}})
const valid=(s,list,f)=>typeof s==='string'&&list.split(' ').includes(s)?s:f
function cancel(){if(pending)pendingLine?.remove();turn++;pending?.abort();pending=null;motion.stop();controls()}
on('stop',()=>{cancel();hint('已停止，随时可以重新提问。')})
on('clear',()=>{stopVoice();cancel();history=[];last='';log.replaceChildren();query.value='';controls();tips();hint('对话已清空。')})
async function ask(q,retry=false){
 if(!q||pending||rec)return
 if(!ready){await status();if(panel.hidden||pending)return}
 if(/1[3-9]\d{9}|@|我(叫|住在|的学校是|的名字是)|我的(电话|微信|住址)/.test(q))return hint('先去掉名字和联系方式再问吧。')
 stopVoice()
 const id=++turn,ac=pending=new AbortController(),timer=setTimeout(()=>ac.abort(),45000)
 const msg={role:'user',content:q}
 if(retry&&history.at(-2)?.content===q)history.splice(-2)
 last=q;query.value='';controls();line(q,'q')
 if(!ready&&deviceAI){
 const waitLine=pendingLine=line('森森正在想一想…')
 let session
 try{
 session=await LanguageModel.create({signal:ac.signal,initialPrompts:[{role:'system',content:'你是森森，面向7至9岁儿童，只回答森林植物、真菌和生态问题。用简短的中文解释，不索要个人信息，不建议食用野生菌。首页点走进森林再点信封进入地图。'}]})
 const reply=await session.prompt(q,{signal:ac.signal})
 if(id!==turn)return
 waitLine.textContent=reply;history.push(msg,{role:'assistant',content:reply});return
 }catch{
 waitLine.remove()
 if(id!==turn)return
 $('status').textContent='本地图鉴 · AI 未连接';hint('设备模型暂不可用，切换到本地图鉴。')
 }finally{session?.destroy();clearTimeout(timer);if(id===turn){pending=null;controls();log.scrollTop=log.scrollHeight}}
 }
 if(!ready){
 clearTimeout(timer);pending=null;const matches=[
 [/光合|阳光|糖分/,'叶片借助阳光，把水和二氧化碳变成糖，还会放出氧气。树会把一部分糖送到根部，分享给真菌。'],
 [/菌根|共生|地下|树根|合作/,'菌根是植物根和真菌一起形成的结构。细细的菌丝伸到根够不到的地方，帮助植物吸收水和矿质养分，植物则分享光合作用产生的糖。'],
 [/真菌|蘑菇|菌丝|乳菇/,'蘑菇是真菌的一部分。你看到的是能产生孢子的子实体。藏在土里的一根根细线叫菌丝，它们能吸收养分。'],
 [/植物|观察|开始|探索|地图|信|怎么玩/,'点“走进森林”，再点带火漆印的信封。读完信，点“开启探索”，可以先去树冠选一株植物，看看叶子和根。'],
 [/你好|森森|你是谁/,'你好，我是森森！你可以问我“蘑菇是植物吗”或“树根下面有什么”。']]
 const text=forestAnswer(q,history)||matches.find(([re])=>re.test(q))?.[1]||'本地图鉴还没有收录这个问题。试试下面的提问吧。'
 line(text);history.push(msg,{role:'assistant',content:text});tips(['树根下面有什么？','蘑菇是植物吗？','怎么开始探索？']);controls();return
 }
 const answer=pendingLine=line('森森正在想一想…')
 hint('AI 也会出错，重要的事请和老师一起确认。')
 motion.act('nod',330,3);setTimeout(()=>{if(id===turn&&pending)motion.act('thinking',45000,3)},330)
 try{
 const res=await fetch(api+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language:EN?'en':'zh',context:SenContext().context,messages:[...history.slice(-10),msg]}),signal:ac.signal})
 if(!res.ok)throw Error(res.status)
 const reader=res.body.pipeThrough(new TextDecoderStream()).getReader()
 let buf='',final
 for(;;){
 let {value='',done}=await reader.read();if(id!==turn)return
 buf+=value
 const lines=buf.split('\n');buf=done?'':lines.pop()
 for(let s of lines.filter(Boolean)){
 let data=JSON.parse(s)
 if(typeof data.partial==='string'){answer.textContent=data.partial;motion.act('speaking',3000,4);log.scrollTop=log.scrollHeight}
 if(typeof data.answer==='string')final=data
 }
 if(done)break
 }
 if(!final)throw Error()
 answer.textContent=final.answer;history.push(msg,{role:'assistant',content:final.answer})
 const anim=valid(final.animation,'idle wave jump nod headTilt thinking speaking magnifier showBook clap celebrate encourage confused','speaking')
 const emotion=valid(final.emotion,'neutral happy curious thinking surprised encourage confused','neutral')
 const effect=valid(final.effect,'none goldSparkle leafGlow myceliumGlow waterParticle softHalo','none')
 const subject=final.answer
 const gesture=anim!=='idle'&&anim!=='speaking'?anim:/蘑菇|真菌/.test(subject)?'mushroom':/植物|叶片/.test(subject)?'showBook':'speaking'
 const light=effect!=='none'?effect:/菌根|菌丝/.test(subject)?'myceliumGlow':/水分|水滴/.test(subject)?'waterParticle':/光合作用/.test(subject)?'leafGlow':'none'
 motion.act(gesture,2600,4,light,emotion)
 const qs=Array.isArray(final.suggestedQuestions)?final.suggestedQuestions.filter(s=>typeof s==='string'&&s.length<=40).slice(0,3):[]
 tips(qs.length?qs:undefined)
 }catch(e){
 if(id!==turn){answer.remove();return}
 answer.textContent=e.message==='429'?'请稍等一分钟，我们再来想一想。':(forestAnswer(q,history)||'森林里的信号好像暂时迷路了，请再试一次吧。')
 motion.act('confused',1800,4)
 }finally{clearTimeout(timer);if(id===turn){pending=null;controls();log.scrollTop=log.scrollHeight}}
}
$('form').onsubmit=e=>{e.preventDefault();ask(query.value.trim())}
on('retry',()=>ask(last,true))
const synth=window.speechSynthesis,Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
function stopVoice(){
 if(rec){const r=rec;rec=null;r.abort()}
 if(reading){reading=null;synth.cancel();motion.stop()}
 hide('voice');$('pause').textContent='暂停';$('mic').textContent='语音输入';controls()
}
on('sound',()=>{muted=!muted;stopVoice();$('sound').textContent=muted?'开启语音':'关闭语音'})
on('mic',()=>{
 if(rec)return stopVoice()
 if(!Recognition)return hint('浏览器不支持语音输入，可以打字哦。')
 if(!confirm(EN?'Your browser may process speech online. Ask an adult first. Do not say personal details. Start once?':'浏览器可能使用在线语音识别。请先征得大人同意，不要说个人信息。开始一次语音输入吗？'))return
 stopVoice()
 const r=rec=new Recognition();r.lang=EN?'en-US':'zh-CN';r.continuous=false;controls();$('mic').textContent='结束录音'
 r.onresult=e=>{if(rec===r){query.value=e.results[0][0].transcript.slice(0,360);hint('请检查文字，确认后再点发送。')}}
 r.onerror=()=>{if(rec===r)hint('没有听清或麦克风未获授权，请打字。')}
 r.onend=()=>{if(rec===r){rec=null;$('mic').textContent='语音输入';controls()}}
 try{r.start()}catch{stopVoice();hint('麦克风不可用，请打字。')}
})
on('read',()=>{
 if(!synth)return hint('浏览器不支持朗读，可以继续看文字。')
 stopVoice()
 const v=reading=new SpeechSynthesisUtterance(history.at(-1).content)
 v.lang=EN?'en-US':'zh-CN';v.rate=.9;v.volume=$('vol').value/100
 v.onstart=()=>{if(reading===v){motion.stop();motion.act('reading',180000,5);hide('voice',false)}}
 v.onend=v.onerror=e=>{if(reading===v){stopVoice();if(e.type==='error')hint('朗读暂不可用。')}}
 synth.speak(v)
})
on('pause',()=>{if(synth.paused){synth.resume();motion.act('reading',180000,5);$('pause').textContent='暂停'}else{synth.pause();motion.stop();$('pause').textContent='继续'}})
on('end',stopVoice);$('vol').onchange=()=>{if(reading)$('read').click()}
let count=seen.size
function page(){
 host.setAttribute('home','');motion.hide(true)
 actor.ariaLabel='森森，点击提问，拖动移动'
 if(p===0&&(mini||away)){mini=away=false;visibility()}

 if(seen.size>count){count=seen.size;motion.act("showBook",1800,2,"leafGlow");tip("手记里又多了一位森林伙伴！")}
 const c=SenContext()
 if(previous!==c.context){previous=c.context;tips(c.questions);if(!history.length&&!pending&&log.firstChild)log.firstChild.textContent='你现在在「'+pages[p]+'」。想从哪里开始观察呢？'}
 requestAnimationFrame(place)
}
new MutationObserver(page).observe(document.querySelector('main'),{childList:true})
new MutationObserver(()=>{
 const s=document.querySelector('output').textContent
 if(!s)return
 if(/stamp collected|seedling has grown|Note saved|印章|长大啦|已记录|手记已保存|保存成功/.test(s)){motion.act('celebrate',2000,2);tip('观察得真仔细！')}
 else if(p>=45&&p<=67){motion.act('encourage',1550,2);tip('再找找画面里的小线索吧。')}
}).observe(document.querySelector('output'),{childList:true})
root.querySelector('link').onload=place
visibility();page()
if(!sessionStorage.senHello){sessionStorage.senHello='1';motion.act('wave',2300);tip('你好呀，小小研究员！我是森森，你有什么好奇的问题吗？我们一起寻找答案吧！',6500)}
})()
