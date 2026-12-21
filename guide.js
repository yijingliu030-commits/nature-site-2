const EN=localStorage.forestLang==='en',L=(cn,en)=>EN?en:cn
function language(){localStorage.forestLang=EN?'zh':'en';location.reload()}
const plants=[
['Poplar','Populus spp.','杨柳科 · 杨属|Salicaceae · Populus','落叶乔木|Deciduous tree','外生菌根|Ectomycorrhiza',
'杨树是一种生长较快的树木，拥有高大的树干和茂密的树叶。它不仅能够利用阳光制造养分，还能通过地下根系与一些真菌建立联系，形成菌根。|Poplars grow fast, with tall trunks and leafy crowns. Their leaves use sunlight to make food. Underground, their roots can team up with fungi to form mycorrhizas.',
'树冠由枝条和叶片组成，能接收阳光。/叶片常呈三角形、卵形或近圆形，因种类而异。/树干支撑整棵树，运输水分和养分。/树皮保护树干内部。/根系吸收水分和矿质养分，也是真菌与树相遇的地方。|The leafy crown catches sunlight./Leaves may be triangular, oval or nearly round./The trunk supports the tree and carries water and nutrients./Bark protects the trunk./Roots take up water and minerals and meet fungi.',
'喜欢充足的阳光，许多杨树生长较快，能适应温带的季节变化。不同种类对水分和土壤的要求不同。|Many poplars thrive in full sun and adapt to temperate seasons. Their soil and water needs vary.',
'河流沿岸、平原、温带林地和人工林。|Riverbanks, plains, temperate woods and plantations.',
'种子萌发/幼苗生长/根系扩展/枝叶生长/形成成熟树木/开花结实|Germination/Seedling growth/Roots spread/Branches and leaves grow/Mature tree/Flowers and fruit',
'叶片与叶脉/树干与树皮/枝条与树冠/主根与侧根/细根与根尖/根部菌根结构|Leaves and veins/Trunk and bark/Branches and crown/Main and side roots/Fine roots and tips/Mycorrhizas',
'杨树根旁藏着许多肉眼看不见的真菌伙伴，它们能帮杨树从土壤中获取养分。|Tiny fungal partners hidden around roots can help poplars get nutrients from soil.',
'杨树为动物提供栖息空间，参与碳循环，树根和微生物伙伴也参与土壤生态过程。|Poplars shelter animals and take part in the carbon cycle. Roots and microbes help cycle nutrients in soil.'],
['Maize / Corn','Zea mays L.','禾本科 · 玉蜀黍属|Poaceae · Zea','一年生草本植物|Annual grass','内生菌根（丛枝菌根）|Arbuscular mycorrhiza',
'玉米是我们生活中常见的农作物。它拥有直立的茎、细长的叶片和发达的根系。在玉米根部的细胞中，有时会住着一些特别的真菌伙伴。|Maize is a familiar crop with a tall stalk, long leaves and many roots. Some root cells can host special fungal partners.',
'细长的叶片上有明显的平行叶脉。/直立的茎秆有明显的节。/顶部的雄花产生花粉。/雌花长在叶腋附近，授粉受精后长出籽粒。/许多籽粒排列成果穗。/多种根组成发达的须根系统。|Long leaves have parallel veins./The upright stalk has nodes./Tassels at the top release pollen./Female flowers grow near leaf joints. Kernels form after fertilization./Rows of kernels fill the ear./Several kinds of roots make a fibrous system.',
'喜欢温暖、阳光充足的环境，需要适量的水分和矿质养分。|Maize needs warmth, sunshine, water and minerals.',
'农田、平原和阳光充足、适宜耕作的土壤。|Sunny fields and plains with suitable soil.',
'种子萌发/幼苗生长/拔节生长/抽雄吐丝/授粉结实/籽粒成熟|Germination/Seedling growth/Stalk elongation/Tassels and silks/Pollination and seed set/Ripe kernels',
'玉米种子/叶片与平行叶脉/茎秆与茎节/雄花与雌花/玉米果穗/须根系统/根部皮层细胞/丛枝菌根结构|Kernel/Leaves and parallel veins/Stalk and nodes/Male and female flowers/Ear/Fibrous roots/Root cortex cells/Arbuscules',
'玉米根里可能藏着像迷你小树一样的丛枝，是植物与真菌交换养分的地方。|Tiny tree-like arbuscules inside roots are places where fungi and plants exchange nutrients.',
'玉米是重要的粮食作物。它的根和微生物一起参与农田养分循环。|Maize feeds people. Its roots and microbes help recycle nutrients on farms.'],
['Masson Pine','Pinus massoniana Lamb.','松科 · 松属|Pinaceae · Pinus','常绿针叶乔木|Evergreen conifer','通常形成外生菌根，特定菌株及培养条件下也可形成内外生菌根。|Usually ectomycorrhizal. Certain strains and conditions can lead to ectendomycorrhizas.',
'马尾松是一种常绿针叶树木，拥有细长的松针和坚硬的松果。在地下，马尾松的根系可以与真菌建立共生关系，帮助它适应不同的土壤环境。|Masson pine is an evergreen tree with slender needles and hard cones. Fungal partners can help its roots adapt to different soils.',
'细长的松针通常两针一束。/高大直立的树干支撑树冠。/树皮粗糙，有许多裂纹。/松果里会形成种子。/种子有种翅，能借风传播。/根系伸进土壤，吸收水分和矿质养分。|Long needles usually grow in pairs./A tall trunk supports the crown./Bark is rough and cracked./Seeds develop in cones./Wings help seeds travel on the wind./Roots absorb water and minerals.',
'喜欢阳光和温暖的气候，能在一些较贫瘠的酸性土壤中生长。|It likes warmth and sunshine and can grow in some nutrient-poor acidic soils.',
'亚热带山地、丘陵、松树林和适宜的酸性土壤。|Subtropical mountains, hills and pine woods with suitable acidic soil.',
'种子萌发/幼苗生长/根系扩展/松针生长/形成成熟松树/产生球果与种子|Germination/Seedling growth/Roots spread/Needles grow/Mature pine/Cones and seeds',
'松针与针叶束/树干与树皮/松果与种子/主根与侧根/细根与根尖/根外菌丝/菌根内部结构|Needles and bundles/Trunk and bark/Cones and seeds/Main and side roots/Fine roots and tips/External hyphae/Inside mycorrhizas',
'在特定条件下，一些真菌的菌丝既能包裹根部，也能伸进根部皮层细胞。|Under certain conditions, fungi can both wrap roots and grow into cells of the root cortex.',
'马尾松是我国南方重要的森林树种，为生物提供栖息地，帮助保持水土并参与森林养分循环。|An important tree in southern China, it shelters wildlife, protects soil and helps cycle nutrients.']]
const splitLang=s=>s.split('|')[+EN]||s
const refs=[[538,2240,'illinoiswildflowers.info'],[901,1880,'topagrar.com'],[1089,1694,'wexthuset.com'],[1032,1748,'frontiersin.org'],[1190,1590,'mdpi.com'],[890,1890,'tandfonline.com'],[743,2037,'cotswoldseeds.com'],[960,1817,'tursar.ru'],[910,1870,'pilzbestimmer.de']]
const detailViews=[[750, 2031, "叶形", "Leaf shape"], [750, 2031, "叶脉", "Veins"], [963, 1818, "树皮", "Bark"], [774, 2094, "松针", "Needles"], [994, 1874, "球果", "Cone"], [962, 1818, "菌柄", "Stipe"], [979, 1801, "侧面", "Side"], [963, 1818, "菌盖群", "Caps"], [774, 2094, "细胞", "Cells"], [911, 1832, "荧光", "Fluorescence"], [964, 1817, "分枝", "Branching"], [537, 2244, "剖面", "Section"], [910, 1871, "内部", "Interior"], [750, 2031, "外壁", "Outer wall"]]
refs.push(...detailViews.map(([a,b])=>[a+2,b-2,L('形态对照','Comparison')]))
// Standalone photographs only. Never enlarge tiles from the composite boards.
const fieldDetails={
 100:{file:'Popu3',cn:'树形',en:'Tree form'},
 121:{file:'Maiz11',cn:'叶片',en:'Leaf'},
 127:{file:'Maiz3',cn:'果穗',en:'Ear'},
 147:{file:'Pinu1',cn:'树皮',en:'Bark'}
}
const galleryPhotos=[[9,10,11,100],[121,127,0,1,5,6],[12,13,147],[7,8,16],[5,6,17,18],[20,21,22]]
function photoLabel(i){
 if(fieldDetails[i])return L(fieldDetails[i].cn,fieldDetails[i].en)
 return i>=9?detailViews[i-9][EN?3:2]:L(['雄花','须根','花序','菌丝','丛枝','囊泡','显微','菌盖','菌褶'][i],['Tassel','Roots','Flowers','Hyphae','Arbuscules','Vesicle','Micro','Cap','Gills'][i])
}
function photoTags(i){
 const labels={
 3:[[3,6,'一','A'],[53,6,'二','B'],[3,55,'三','C'],[53,55,'四','D'],[40,9,'菌丝','Hyphae'],[12,57,'囊泡','Vesicles']],
 4:[[4,10,'一','A'],[29,10,'二','B'],[54,10,'三','C'],[79,10,'四','D'],[38,17,'丛枝','Arb'],[63,18,'囊泡','Ves'],[63,76,'菌丝','Hyph'],[87,76,'菌丝','Hyph']],
 5:[[87,24,'根','Root'],[12,60,'囊泡','Vesicle'],[20,71,'菌丝','Hyphae']],
 6:[[36,20,'丛枝','Arbuscule']]
 }
 return (labels[i]||[]).map(([x,y,c,e])=>'<span class="photoTag" style="min-width:'+(c.length===1&&c!=='根'?7:i===4?10:i===3?14:i===6?25:19)+'%;left:'+x+'%;top:'+y+'%">'+L(c,e)+'</span>').join('')
}
let refIndex=-1
function fieldShot(n){
 const scroll=$('.folioPane').scrollTop
 refIndex=n;format=0;draw()
 $('.folioPane').scrollTop=scroll
}
function guide(i,k,f,label){
 const data=plants[i]?.map(splitLang),j=i%3,part=p>=13,other=(i+3)%6,items=galleryPhotos[i]
 const n=items.includes(refIndex)?refIndex:({10:8,13:9,14:11,16:121,17:127,18:1,19:12,20:147,22:7,23:8,25:6,26:22,27:21})[p]??-1
 const plate=format===0&&fieldDetails[n],ref=format===0&&refs[n]
 const src=plate?'images/clear/field/'+plate.file+'.webp':ref?'images/clear/refs/'+n+'.webp':format===2?'images/hd/'+i+'.png':'images/clear/field/'+f+'.webp'
 const fold=(title,body,open=false)=>'<details '+(open?'open':'')+'><summary>'+title+'</summary>'+body+'</details>'
 const lines=s=>s.split('/').map((q,t,all)=>'<div class="datum">'+(all.length>1?'<i>0'+(t+1)+'</i>':'')+q+'</div>').join('')
 const names=L('中文名称 英文名称 学名 植物分类 植物类型 共生类型','Mandarin English-name Scientific-name Classification Growth-form Association').split(' ')
 const info=data?fold(L('基本信息','Key facts'),[L(pages[i+7],['Yáng shù','Yù mǐ','Mǎ wěi sōng'][i]),...data.slice(0,5)].map((v,t)=>'<div class="datum"><span>'+names[t].replace('-',' ')+'</span><b>'+v+'</b></div>').join(''),true)+data.slice(6).map((s,t)=>fold(L(['形态特征','生长习性','生长环境','生长过程','重点观察结构','趣味知识','生态价值'][t],['Form','Growth habits','Habitat','Life cycle','Look closely','Did you know?','Ecological role'][t]),lines(s))).join(''):fold(L('生长与繁殖','Growth and reproduction'),'<p class="growthText">'+bio[i]+'</p>',true)
 const org=data?data[1]:['Lactarius insulsus','Glomeromycotina','Pisolithus tinctorius'][i-3]
 const icons=['M3 10L12 3L21 10V21H14V14H10V21H3Z','M4 18Q1 4 21 3Q22 22 6 19M3 22L15 10','M3 6L12 2L21 6L12 10ZM3 12L12 16L21 12M3 18L12 22L21 18','M4 7H20M4 17H20M7 4L4 7L7 10M17 14L20 17L17 20','M3 6H21V19H3ZM8 10V15M6 12H10M16 12H17','M12 6Q5 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M12 2A4 4 0 1 0 12 10A4 4 0 1 0 12 2M4 22Q4 12 12 12Q20 12 20 22Z','M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10']
 const icon=t=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+icons[t]+'"/></svg>'
 return `<div id="desk">
 <div class="rail">${[0,6,28,35,44,68,75].map((v,t)=>b(icon(t)+['森林首页','自然图鉴','结构探索','共生奥秘','趣味互动','研究手记','个人主页'][t],v,t===1?'sel':'')).join('')}
 <div class="progress">${pic(i)}<b>${L('我的标本','My specimens')}</b><progress value="${seen.size}" max="6"></progress>${seen.size} / 6</div></div>
 <div class="bench"><div class="bar"><h3>${L(i<3?'植物志':'真菌志',i<3?'Flora':'Fungi')}</h3>${b('图鉴目录',6)}${b(EN?'中文':'EN','language()')}</div>
 <div class="samples">${map(6,t=>b('<img draggable="false" alt="" src="images/clear/thumb/'+t+'.webp">'+pages[t+7],'showPage('+(7+t)+')',i===t?'sel':''))}</div>
 <div class="surface"><div id="stage">${format===1?'<canvas class="model"></canvas>':'<div id="sheet"><img draggable="false" alt="'+(plate?photoLabel(n):pages[p])+'" src="'+src+'">'+(ref?photoTags(n):'')+'</div><div id="glass" hidden></div>'}</div>
 <div class="rack">${b(icon(7),'magnify()','mag')+b('＋','lens(1.2)')+b('−','lens(.83)')+b('↺','lens(0)')+(format===1?b('移动','panMode(this)'):'')}</div>
 <div class="modes">${[2,0,1].map(t=>b(['野外实拍','立体观察','标本'][t],t===0?'fieldShot('+items[0]+')':'setFormat('+t+')',format===t?'sel':'')).join('')}</div></div>
 <div class="legendText">${plate?photoLabel(n)+L(' · 实拍对照',' · Photo'):ref?photoLabel(n)+' · '+L(((n>=3&&n<=6)||(n>=17&&n<=19))?'显微对照，宿主未核实':'实拍对照，物种待核实',((n>=3&&n<=6)||(n>=17&&n<=19))?'Microscopy · host unverified':'Photo · species unverified'):label}　·　${L(format===1?'拖动旋转':'长按或按 Option 环绕观察',format===1?'Drag to rotate':'Hold to spin this image')}</div>
 <div class="parts">${b('整体','showPage('+(7+i)+')',part?'':'sel')+map(i<3?3:2,t=>b(pages[k+t],'showPage('+(k+t)+')',p===k+t?'sel':''))+b('立体种子','pick('+j+',76)')}</div></div>
 <div class="folioPane"><small>0${i+1}　/　06</small><h2>${pages[p]}</h2><em>${org}</em>
 <div class="tags"><span>${L(i<3?'植物':'真菌',i<3?'Plant':'Fungus')}</span><span>${j===2?L('依条件而异','Varies by conditions'):types[j]}</span></div>
 <p>${part?(p===24&&format===0?'照片中染成蓝色的是囊状结构。有些丛枝菌根真菌用它储存养分。孢子则可以萌发出新的菌丝。':detail[p-13]):data?data[5]:facts[i]}</p>
 <small>${L('实拍与显微对照','Reference photos')}</small><div class="refs">${items.map(t=>b(photoLabel(t),'fieldShot('+t+')',format===0&&t===n?'sel':'')).join('')}</div>
 ${info}${fold(L('共生关系','Partnership'),expl[j]+(j===2?cave:''),!data)}
 ${b(pic(other)+L('共生伙伴','Partner')+' · '+pages[other+7],32+j,'match')}
 ${b('AR 观察','pick('+j+',69)')+b('记下发现',68)+credit}</div></div>`
}
let magnify
function deskViewer(){
 document.body.className='workspace'
 let stage=$('#stage'),sheet=$('#sheet'),img=$('#sheet img'),glass=$('#glass'),mag=$('.mag')
 const labels=L(['放大镜','放大','缩小','复位'],['Magnifier','Zoom in','Zoom out','Reset'])
 document.querySelectorAll('.rack button').forEach((el,i)=>{if(labels[i])el.title=el.ariaLabel=labels[i]})
 if(format===1){magnify=()=>{setFormat(2);magnify()};return model(current)}
 let x=0,y=0,scale=1,active=false,drag,timer
 // Keep each photo and its annotations in the same coordinate system.
 const photoMode=img.src.includes('/clear/')
 const media=document.createElement('div')
 if(photoMode){
  media.style.cssText='position:absolute;overflow:hidden'
  media.append(...sheet.childNodes)
  sheet.append(media)
  sheet.style.background='#fff'
 }
 function size(){
  if(!img.naturalWidth)return
  const w=img.naturalWidth,h=img.naturalHeight
  const fit=Math.min(1,(stage.clientWidth-14)/365,(stage.clientHeight-14)/360)
  if(fit<=0)return
  const width=365*fit,height=360*fit
  const k=photoMode?Math.max(width/w,height/h):.95*Math.min(stage.clientWidth/w,stage.clientHeight/h)
  sheet.style.width=(photoMode?width:w*k)+'px'
  sheet.style.height=(photoMode?height:h*k)+'px'
  if(photoMode){
   Object.assign(media.style,{width:w*k+'px',height:h*k+'px',left:(width-w*k)/2+'px',top:(height-h*k)/2+'px'})
   media.style.setProperty('--tag',width*47/1280+'px')
   for(const tag of media.querySelectorAll('.photoTag')){
    const pos=tag.dataset.pos??(tag.dataset.pos=parseFloat(tag.style.left))
    const pad=parseFloat(tag.style.minWidth)/2+1
    const inset=50*(1-width/(w*k))+pad
    tag.style.left=Math.max(inset,Math.min(100-inset,pos))+'%'
   }
  }
  Object.assign(img.style,{width:w*k+'px',left:'0px',top:'0px'})
 }
 function paint(){sheet.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'}
 const layered=img.src.includes('/clear/')
 const focusAt=forestLoupe(stage,glass,layered?sheet:img,layered)
 function centerLens(){
  if(!active)return
  glass.style.opacity=''
  const r=stage.getBoundingClientRect()
  focusAt(r.x+r.width/2,r.y+r.height/2,true)
 }
 magnify=()=>{active=!active;glass.hidden=!active;mag.classList.toggle('sel',active);mag.ariaPressed=active;centerLens()}
 lens=d=>{if(!d){x=y=0;scale=1;if(active)magnify()}else scale=Math.max(.5,Math.min(5,scale*d));paint();if(active){centerLens()}}
 img.onload=()=>{size();centerLens()};size()
 let ro=new ResizeObserver(()=>{size();centerLens()});ro.observe(stage)
 stage.oncontextmenu=e=>e.preventDefault()
 stage.onwheel=e=>{e.preventDefault();lens(e.deltaY>0?.92:1.08)}
 stage.onpointerdown=e=>{
 stage.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]
 if(active)return focusAt(...drag)
 if(e.target===img)timer=setTimeout(()=>{
 orbitSpec(current)
 },420)
 }
 stage.onpointermove=e=>{if(active)return focusAt(e.clientX,e.clientY);if(!drag)return
 let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>4)clearTimeout(timer)
 x+=dx;y+=dy;drag=[e.clientX,e.clientY];paint()}
 stage.onpointercancel=stage.onpointerup=()=>{drag=null;clearTimeout(timer)}
 cleanup=()=>{ro.disconnect();clearTimeout(timer)}
}

// Both specimen viewers sample the same point that the lens is moving over.
function forestLoupe(host,disc,source,layer){
 let x,y,tx,ty,frame=0,copy
 function drawLens(){
  frame=0
  if(disc.hidden||!host.isConnected)return
  const r=source.getBoundingClientRect()
  if(!r.width||!r.height)return
  const h=host.getBoundingClientRect(),radius=disc.clientWidth/2
  const zoom=2.15
  const more=!low()&&Math.hypot(tx-x,ty-y)>.4
  x=more?x+(tx-x)*.42:tx
  y=more?y+(ty-y)*.42:ty
  const u=radius-(x-r.left)*zoom,v=radius-(y-r.top)*zoom
  disc.style.left=x-h.left+'px'
  disc.style.top=y-h.top+'px'
  if(layer){
   if(!copy){
    copy=source.cloneNode(true)
    copy.removeAttribute('id')
    copy.className='magnified'
    disc.replaceChildren(copy)
   }
   copy.style.transform='translate('+u+'px,'+v+'px) scale('+zoom*r.width/source.offsetWidth+')'
  }else{
   disc.style.backgroundImage='url("'+source.src+'")'
   disc.style.backgroundSize=r.width*zoom+'px '+r.height*zoom+'px'
   disc.style.backgroundPosition=u+'px '+v+'px'
  }
  if(more)frame=requestAnimationFrame(drawLens)
 }
 function focus(a,b,reset=false){
  if(disc.hidden)return
  tx=a;ty=b
  if(reset||x==null){x=a;y=b;copy=null}
  if(!frame)frame=requestAnimationFrame(drawLens)
 }
 host.addEventListener('pointerleave',e=>{if(!host.hasPointerCapture(e.pointerId))disc.style.opacity='0'})
 host.addEventListener('pointerenter',()=>disc.style.opacity='')
 return focus
}
