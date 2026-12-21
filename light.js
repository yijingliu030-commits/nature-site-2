const still=matchMedia('(prefers-reduced-motion: reduce)')
const low=()=>still.matches
const islands='<img class="island" alt="树冠、苔藓与地下根系的微缩景观" src="images/botanical/island.png">'
const legend='<div class="keys"><span>●　含碳食物 → 真菌</span><span>●　水和矿质养分 → 根</span><small>微光用来标出路线，真实的菌丝不一定发光。</small></div>'
const bio=[
'河岸的湿润土壤适合许多杨树。春天，细小的种子借着绒毛随风旅行。',
'玉米喜欢阳光和温暖的土壤。一颗玉米粒里有胚，也有给幼苗准备的食物。',
'温暖的山坡上，松树的种子藏在球果鳞片之间，展开的小翅膀帮助它们乘风旅行。',
'林地里，子实体散出孢子。土中的菌丝遇到合适的根尖，能在外面织成菌套。',
'田土里的孢子萌发出菌丝。它们靠近根，在根皮层的细胞里长出丛枝，帮助植物得到磷。',
'在松林里，子实体成熟后会散出孢子。不同菌株遇到松根，形成的结构可能不同。']
expl[0]='菌丝在细根外织出一层菌套。还有一些沿着细胞间的缝隙生长，织成哈蒂氏网。'
expl[1]='菌丝进入根皮层细胞，分出许多小枝，叫丛枝。植物的膜仍包着小枝，双方在这里交换养分。'
expl[2]='根外有菌套，细胞之间有哈蒂氏网，一些菌丝还会进入细胞里。'
function readCard(v,status,active){
 let detector=new AR.Detector(),c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),hits=0,last=-1
 c.width=560;c.height=Math.round(560*v.videoHeight/v.videoWidth)
 function scan(){
 if(!active())return
 try{ctx.drawImage(v,0,0,c.width,c.height)
 let match=detector.detect(ctx.getImageData(0,0,c.width,c.height)).map(m=>[119,342,777].indexOf(m.id)).find(n=>n>=0)
 if(match==null){hits=0;status.textContent='未识别 · 对准整张黑白标记，或手动选植物'}
 else{hits=match===last?hits+1:1;last=match;if(hits>=2){if(a!==match)changeSeed(match);status.textContent='已识别 '+pages[7+match]+' · 点标注看结构'}}}
 catch{status.textContent='无法读取画面，请手动选择';return}
 setTimeout(scan,220)}
 scan()
}
function point(n,label,x,y){
 return '<button class="beacon" style="left:'+x+'%;top:'+y+'%" onclick="enterScene(this,'+n+')" aria-label="'+label+'"><i></i><span>'+label+'</span></button>'
}
function enterScene(e,n){
 if(n===6&&e.closest('.mapview'))current=0
 go(n)
}
function clue(i){
 if(i===2){document.querySelector('.letterBox')?.close();go(1);return}
 let d=document.querySelector('.letterBox')
 if(!d){d=document.createElement('dialog');d.className='letterBox';document.body.append(d);d.onclose=()=>d.remove();d.showModal()}
 d.innerHTML='<small>来自泥土深处　 ·　 '+(i+1)+' / 2</small><h2>'+['你能找到我吗？','三条小线索'][i]+'</h2><p>'+['小小研究员，你好！今天我在树根旁捡到一颗露珠。想把它送上树梢，可我没有脚。你愿意帮我找一条路吗？','背面有三幅小画。一片叶子，一顶像伞的小帽子，还有一团比头发更细的线。线的另一头，会连着谁呢？'][i]+'</p>'+row(b('收起信纸','this.closest(\'dialog\').close()')+b(i?'打开地图':'翻到背面','clue('+(i+1)+')','begin'))
}
function journal(){
 return '<div class="notebook"><div><small>小小自然研究员　/　观察记录</small><h2>我的研究手记</h2><p>已看过 '+seen.size+' 份标本　·　获得 '+marks.size+' 枚印章</p>'+row(order.map(i=>b(spec(i)+pages[7+i],i+7,seen.has(i)?'found':'unseen')).join(''))+'</div><div><h3>今天发现了什么？</h3><select aria-label="记录对象" onchange="loadNote()">'+map(6,i=>'<option value="'+i+'" '+(i===current?'selected':'')+'>'+pages[i+7]+'</option>')+'</select><textarea maxlength="300" placeholder="我发现……" aria-label="观察内容"></textarea>'+row(b('保存在本机','saveNote()','cta')+b('再去观察','go(7+Number(document.querySelector(\'select\').value))'))+'</div></div>'+row(map(6,i=>b((marks.has(i)?'✦ ':'○ ')+games[i],starts[i],marks.has(i)?'on':'')))
}
function loadNote(){$('textarea').value=localStorage['fieldNote'+$('select').value]||''}
function saveNote(){localStorage['fieldNote'+$('select').value]=$('textarea').value;msg('✦　手记已保存')}
function draw(){
 document.querySelectorAll('dialog').forEach(d=>d.close())
 const dest=Number(location.hash.slice(1))
 document.querySelector('.bootRev')?.remove()
 routeVisit(dest)
 if(dest>=35&&dest<=43&&p>=35&&p<=43&&$(".rootMap")){p=dest;document.body.dataset.page=p;refreshLesson();return}
 if(dest!==p){refIndex=-1;$('output').textContent=''}
 if(dest!==p&&dest>=7&&dest<=27)format=dest<13?2:0
 renderEdition()
 document.documentElement.classList.toggle('quiet',low())
 let m=$('main')
 $('header .row').insertAdjacentHTML('afterbegin',b(EN?'中文':'EN','language()','language'))
 $('.book').textContent='研究手记'
 if(!p)lightScene()
 else {$('header .avatar').innerHTML='<span class="visitor"></span>';$('header .avatar').ariaLabel=L('个人主页','Profile')}
 if(p===1){document.body.className='expedition';m.innerHTML=title('01','森林探索地图')+'<p>点亮一个光环，开始你的观察。</p><div class="mapview">'+islands+point(6,'树冠 · 选植物',45,22)+point(3,'林地 · 看标本',74,56)+point(2,'种子 · 去播种',25,52)+point(4,'地下 · 找菌丝',50,80)+'</div>'}
 if(p===4||p===5){
 document.body.className='understory'
 m.innerHTML='<div class="soilTrip"><article>'+title('地下观察',p===4?'泥土下的细线':'一条根，两位伙伴')+'<p>'+(p===4?'粗粗的线是根，细细的线是菌丝。试着点一点根边的光环，看看它们在哪里碰头。':'菌丝长到根边，包住根尖，或伸进根里。它和根组成了菌根。菌丝能钻进根够不到的土缝。')+'</p>'+b(p===4?'跟着菌丝走 →':'放大根尖 →',p===4?5:28,'sunny')+'</article><svg viewBox="0 0 600 410" fill="none" stroke="#ffebae" stroke-width="1.4">'+map(16,j=>'<path style="animation-delay:'+j*.08+'s" d="M265 178 q'+(j*7-60)+' '+(j*2)+' '+(j*24-155)+' '+(j%2?-1:1)*(j*9+22)+'t'+(j*11-80)+' 43"/>')+'</svg>'+point(p===4?5:35,p===4?'根与菌丝':'交换养分',69,57)+'<div class="keys"><small>发光的细线是观察提示，真实的菌丝不一定发光。</small></div></div>'
 }
 if(p===68){document.body.className='paper';m.innerHTML=journal();loadNote()}
 
 if(p===73||p===74){weather(p===73?2:1);$('.tools h2').textContent=p===73?'连续降雨会怎样？':'一直晴天会怎样？'}
 if(p===72)$('.tools').insertAdjacentHTML('beforeend',row(b('连续降雨',73)+b('持续晴天',74)))
 if(p>=69&&p<=71)cardDesk()
 if(p===3)plantDesk(0)
 $('header .avatar').innerHTML=face()
 if((p>=4&&p<=5)||(p>=35&&p<=43)||(p>=58&&p<=63)){
 document.body.classList.add('underground')
 if(p>=35&&p<=43){
 document.body.classList.add('rootLesson')
 m.insertAdjacentHTML('beforeend','<div class="keys"><span>⬢ '+L('糖','Sugar')+'</span><span>◆ '+L('磷','Phosphorus')+'</span><span><i class="waterDrop"></i> '+L('水','Water')+'</span><small>'+L('发光路线为过程示意，真实菌丝不一定发光。','Illuminated paths illustrate the process.')+'</small></div>')
 }else if(p>=58)m.insertAdjacentHTML('beforeend',legend)
 }
 document.querySelectorAll('main button,main a').forEach(el=>{if(el.textContent.trim().length>1)for(let child of el.childNodes)if(child.nodeType===3)child.textContent=child.textContent.replace(/[↗↘→↓‹]/g,'').trim()})
 revise();forestExtras();stagePanels(m);
 if(p===1)warmMap()
 if(low())document.querySelectorAll('svg').forEach(e=>e.pauseAnimations())
}
// Decode the two first views during idle time without blocking a click.
const mapCache=[]
function warmMap(){
 if(mapCache.length)return
 const urls=['ar/0.png']
 for(let i=0;i<6;i++)urls.push('images/field/'+i+'.png')
 const next=()=>{
  if(!urls.length)return
  const img=new Image()
  img.fetchPriority='low'
  img.src=urls.shift()
  mapCache.push(img)
  img.decode().catch(()=>{}).then(()=>{if(p===1)idle();else mapCache.length=0})
 }
 const idle=()=>window.requestIdleCallback?requestIdleCallback(next,{timeout:600}):setTimeout(next,60)
 idle()
}
onhashchange=draw;onpagehide=()=>cleanup();draw()