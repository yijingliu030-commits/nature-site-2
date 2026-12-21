function lightScene(){
 const avatar=$('header .avatar')
 avatar.innerHTML='<span class="visitor"></span>';avatar.setAttribute('aria-label',L('个人主页','Profile'))
 $('main').innerHTML=`<div class="reel"><div class="cinema">
 <div class="grove"><button class="caps" aria-label="${L('认识乳菇','Explore milkcaps')}" onclick="go(10)"></button>
 </div>
 <div class="shade"></div><div class="lightfield"></div>
 <div class="invitation"><small>${L('面向 7—9 岁　·　地下生态科普','AGES 7–9　·　LIFE UNDERGROUND')}</small>
 <h1>${L('树根下面<br><span>藏着一座看不见的城市</span>','Under the roots<br><span>lies an invisible city</span>')}</h1>
 <p>${L('真菌帮树根吸收水和矿物质，树把糖分分享给真菌。<br>这份地下友谊，已经延续了约四亿年。','Fungi bring water and minerals. Trees share sugars.<br>This partnership goes back 400 million years.')}</p>
 ${b(L('走进森林','Enter the forest'),"enterGrove()",'begin')}</div>
 <div class="dust">${map(148,i=>'<i style="left:'+((i%15+Math.random())*6.65)+'%;top:'+((Math.floor(i/15)+Math.random())*9.95)+'%;animation-delay:-'+(Math.random()*13)+'s"></i>')}</div>
 ${point(4,'看看地下',65,80)+point(3,'寻找植物',61,33)}</div></div>
 <section id="story"><div class="mailCopy"><small>${L('林间来信','Forest mail')}　 /　 01</small>
 <h2>${L('小小探险家，<br>你有一封来自森林的信！','Little explorer,<br>the forest sent you a letter!')}</h2>
 <p>${L('你拨开落叶，一滴水从叶尖滑下来，正好落在信封上。<br>快打开它，看看森森想告诉你什么吧……','A drop of dew lands on an envelope. Open it to see what SenSen has to say.')}</p>
 <button class="sealed" onclick="unfoldEnvelope(this)" aria-label="${L('打开森森的信','Open the letter')}"></button></div>
 <div class="bank"><button class="dew" aria-label="${L('让露珠落下','Drop the dew')}"></button></div></section>
 <section class="fieldBook"><div class="entry"><h2>${L('把发现带<span>回森林</span>','Bring your discoveries<br>back to the forest')}</h2>
 <p>${L('跟随森森的研究手记，记录旅途中的发现，<br>把森林里植物与真菌的奇妙故事收集起来吧！','Collect your discoveries with SenSen and record the stories of plants and fungi.')}</p>${b(L('我的研究手记　›','My field notes　›'),68,'begin')}</div></section><footer>${credit}</footer>`
 const stage=$('.cinema')
 for(const el of document.querySelectorAll('#story,.fieldBook,footer'))el.hidden=true
 let raf=0,lx=0,ly=0
 stage.onpointermove=e=>{
 if(e.pointerType==='touch')return
 lx=e.clientX;ly=e.clientY
 if(raf)return
 raf=requestAnimationFrame(()=>{
  raf=0
  const r=stage.getBoundingClientRect()
  stage.style.setProperty('--x',(lx-r.left)+'px')
  stage.style.setProperty('--y',(ly-r.top)+'px')
 })
 }
 $('.dew').onclick=e=>{
 const el=e.currentTarget
 if(el.classList.contains('fall'))return
 el.classList.add('fall');el.onanimationend=()=>el.classList.remove('fall')
 }
 const book=$('.book')
 book.onclick=()=>sceneSwitch('.fieldBook')
 for(const section of document.querySelectorAll('#story,.fieldBook')){
 section.prepend(Object.assign(document.createElement('button'),{className:'backHome',textContent:L('‹ 森林首页','‹ Forest home'),onclick:()=>go(0)}))
 }
 cleanup=()=>{}
}
function sceneSwitch(sel){
 const next=$(sel)
 if(!next)return
 for(const el of document.querySelectorAll('.reel,#story,.fieldBook'))el.hidden=el!==next
 document.body.classList.add('insideForest')
 $('footer').hidden=sel!=='.fieldBook'
 window.scrollTo(0,0)
 const envelope=next.querySelector('.sealed')
 if(envelope&&!low())envelope.animate([
  {opacity:0,translate:'0 28px',scale:'.85',rotate:'-5deg'},
  {opacity:1,translate:'0 -4px',scale:'1.025',rotate:'1deg',offset:.76},
  {translate:'0 0',scale:'1',rotate:'0deg'}
 ],{duration:490,easing:'ease-out'})
 next.querySelector('button').focus({preventScroll:true})
}
function enterGrove(){sceneSwitch('#story')}
function unfoldEnvelope(button){
 if(low())return readForestMail()
 if(button.classList.contains('opening'))return
 button.classList.add('opening')
 button.innerHTML='<i class="mailLid"><i></i></i><i class="mailInsert"></i><i class="mailPocket"></i>'
 const lid=button.firstChild,paper=lid.nextSibling
 const hinge=angle=>'perspective(980px) rotate3d(.988,-.155,0,'+angle+'deg)'
 lid.animate([{transform:hinge(0)},{transform:hinge(94),offset:.5},{transform:hinge(163),offset:.87},{transform:hinge(157)}],
  {duration:720,easing:'cubic-bezier(.35,0,.28,1)',fill:'forwards'})
 const pull=paper.animate([{transform:'rotate(-9deg) translateY(0)'},{transform:'rotate(-9deg) translateY(-58%)'}],
  {duration:540,delay:435,easing:'cubic-bezier(.23,.62,.31,1)',fill:'both'})
 const reset=()=>{button.replaceChildren();button.classList.remove('opening')}
 pull.onfinish=()=>{
  if(!button.isConnected||button.closest('[hidden]'))return reset()
  readForestMail()
  document.querySelector('dialog.openedMail[open]').addEventListener('close',reset,{once:true})
 }
}
function readForestMail(){
 const d=document.createElement('dialog')
 d.className='openedMail'
 d.innerHTML=`<div class="sheet"><button class="shut" aria-label="${L('收信','Close')}">×</button><img alt="" src="images/sprout.png"><h2>${L('亲爱的小小探索家：','Dear little explorer,')}</h2>
 <p>${L('你知道吗？森林的泥土下面，藏着一个我们平时看不见的奇妙世界。<br>植物的根与细细的菌丝悄悄相遇，成为特别的伙伴。植物分享自己制造的养分，真菌帮助植物寻找土壤中的矿质养分。<br>这种奇妙的联系，叫作<b>菌根共生</b>。<br>我是森森，快跟我一起去发现地下世界的秘密吧！','A hidden world lies beneath the forest floor. Roots meet tiny fungal threads. Plants share sugars and fungi help them find minerals. This partnership is called mycorrhizal symbiosis. Come explore with me!')}</p>
 <aside>${L('—— 你的森林伙伴 · 森森','— Your friend, SenSen')}</aside><button class="explore">${L('开启探索　›','Explore　›')}</button></div>`
 document.body.append(d);d.showModal()
 const a=d.firstChild
 a.querySelector('.shut').onclick=()=>d.close()
 a.querySelector('.explore').onclick=()=>{
 if(a.inert)return
 a.inert=true
 const finish=()=>{if(d.open){d.close();go(1)}}
 if(low())return finish()
 const roll=document.createElement('i');roll.className='rollEdge';a.append(roll)
 roll.animate([{top:'0%',opacity:0},{top:'10%',opacity:1,offset:.1},{top:'92%',opacity:1,offset:.92},{top:'100%',opacity:0}],{duration:1100,fill:'both'})
 a.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}],{duration:1100,fill:'both'}).onfinish=finish
 }
 d.onclose=()=>d.remove()
 d.onclick=e=>{if(e.target===d)d.close()}
 let drag
 a.onpointerdown=e=>{if(!e.target.closest('button')){drag=e;a.setPointerCapture(e.pointerId)}}
 a.onpointermove=e=>{
 if(low()||!drag)return
 const r=d.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
 const bound=n=>Math.max(-45,Math.min(45,n))
 a.style.transform=(drag?'translate('+bound(e.clientX-drag.clientX)+'px,'+bound(e.clientY-drag.clientY)+'px) ':'')+'rotateY('+x*14+'deg) rotateX('+(-y*14)+'deg) rotate('+x*5+'deg)'
 a.style.setProperty('--fold',50+x*85+'%')
 }
 a.onpointerleave=a.onpointerup=a.onpointercancel=()=>{drag=null;a.style.transform='';a.style.removeProperty('--fold')}
}
