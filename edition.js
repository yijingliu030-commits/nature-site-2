const field='images/field/',photos=['Popu3','Maiz4','Pinu3','Lact0','Arbu1','Piso0'],micro=['Ecto0','Arbu1','plate.jpg'],order=[0,3,1,4,2,5]
const pic=(f,alt='')=>'<img draggable="false" src="'+(Number.isInteger(f)&&f<15?'images/hd/':field)+f+(String(f).includes('.')?'':'.png')+'" alt="'+alt+'">'
const species=['黑杨 · Populus nigra','玉米 · Zea mays','马尾松 · Pinus massoniana','近似种对照 · Lactarius zonarius','根内的丛枝 · 荧光显微图','豆马勃属 · Pisolithus arhizus']
const facts=['风吹过河岸，叶片来回摆动。看看叶柄连接叶片的位置，再沿树干往下找细根。','茎顶的雄花撒出花粉。玉米须是雌花的一部分，花粉落在上面，受精后才会形成籽粒。','针叶通常两根一束。树干外面有厚厚的树皮，地下的短根能与真菌相遇。','伞盖下方一片片薄薄的菌褶能产生孢子。土里的菌丝才是和树根接触的部分。野外的蘑菇不能随便尝。','丛枝像一棵倒映在细胞里的小树。许多细枝让它和植物有更多地方交换养分。','切开子实体，里面有像豆子一样的小室。孢子成熟后，内部会逐渐变成粉末。']
const tip=['实拍中看分叉的根尖。包在外面的菌丝形成菌套，细胞间的部分需要看切片。','绿色发亮的小枝是经过标记的丛枝。在根里，它们并不会发出这种光。','论文图版里，H 指细胞间的哈蒂氏网，ih 指进入细胞的菌丝。点击放大找一找。']
const credit='<a href="sources.html" target="_blank">照片出处</a>'
const title=(n,t)=>'<div class="folio">✳　'+n+'　／　菌根观察志</div><h2>'+t+'</h2>'
const growth=(i,s)=>pic(i+[6,9,12,12][s])
function jump(id){document.getElementById(id).scrollIntoView({behavior:'smooth'})}
function home(){return `<div class="cover">
 <div class="land"></div><div class="upper"></div><div class="headline"><div class="folio">森 林 自 然 课　 ·　 第 01 期　 /　 菌 根</div><h1>树根下面<em>藏着一座看不见的城市。</em></h1></div>
 <div class="invitation"><p>脚下的泥土里，谁把水送到树根？<br>跟着一根菌丝，去拜访森林里的小邻居。</p>${b('翻开第一章　↓',"jump('story')",'sunny')}</div><div class="tear"></div></div>
 <div class="spread" id="story">${title('01','一棵树的两份工作')}<div class="twins">
 <figure>${pic('lake.jpg')}<figcaption>地上　 /　叶片收集阳光</figcaption></figure>
 <figure>${pic('Ecto4')}<figcaption>地下　 /　菌丝伸向土壤</figcaption></figure></div>
 <p>叶子借着阳光制造糖，根从土里吸水。有些真菌会和根紧紧长在一起，组成<span>菌根</span>。真菌可以得到含碳的食物，植物有时能得到更多的水和磷。环境变了，双方得到的好处也会变。</p>
 ${b('去地下看一看 ↘',4,'cta')}</div>
 <div class="collection">${wheelBook()}</div>
 <div class="scope">${title('03','把根尖放到显微镜下')}<div id="scopeBody"></div></div>
 <div class="exchange">${title('04','地下交换站')}
 ${['阳光怎样变成食物？','菌丝能走多远？','养分总是越多越好吗？'].map((q,i)=>`<details name="flow" ${i?'':'open'}><summary>0${i+1}　${q}</summary><div>${flow([1,3,7][i])}<article>${[steps[0]+steps[1],steps[2]+steps[3],steps[6]+steps[7]][i]}${b('分步观察 →',[35,37,41][i])}</article></div></details>`).join('')}</div>
 <div class="outro"><div class="tear"></div><div>${title('05','轮到你照顾森林了')}<p>用手掌下一场雨，或帮菌丝找到一条路。</p>${b('去实验营 →',44,'sunny')} ${b('手势天气',72)}</div></div><footer>${credit}　·　${b('回到页首 ↑','scrollTo(0,0)')}</footer>`}
function wheelBook(){return title('02','植物与真菌图鉴')+'<div class="belt">'+map(6,i=>b(spec(i)+'<span>'+pages[7+i]+'</span>','selectSpec('+i+')','sample'))+'</div>'+row(b('←','move(-1)')+'<span id="count"></span>'+b('→','move(1)'))+'<h3 id="which"></h3><div id="caption"></div>'+row(b('打开标本 →','go(current+7)','cta')+b('AR 观察',69))}
function scope(i){
 $('#scopeBody').innerHTML=row(map(3,j=>b(types[j],'scope('+j+')',i===j?'on':'')))+'<div class="scopegrid"><article><small>01　看位置</small>'+expl[i]+rootSketch(i)+'</article><button class="circle" onclick="large('+i+')">'+pic(micro[i])+'<span>＋ 放大实拍</span></button><article><small>02　找证据</small>'+tip[i]+(i===2?cave:'')+b('认识这组伙伴 →',32+i,'cta')+'</article></div>'+credit
}
function large(i){
 let d=document.createElement('dialog');document.body.append(d)
 d.innerHTML='<div>'+b('－','lens(.75)')+b('复位','lens(0)')+b('＋','lens(1.33)')+b('关闭 ×','this.closest(\'dialog\').close()','cta')+'</div><div class="plate">'+pic(micro[i])+'</div>'+tip[i]
 styleScope(d,i);d.onclose=()=>d.remove();d.showModal();z=1;setupGlass(d)
}
function camp(){
 return title('06','森林实验营')+'<p>选一张野外任务签。每完成一项，就能收集一枚印章。</p><div class="trail">'+map(6,i=>b('<i>0'+(i+1)+(marks.has(i)?' ✓':'')+'</i>'+pic([7,'lake.jpg',3,'Ecto4',1,'Arbu1'][i])+'<strong>'+games[i]+'</strong><span>'+['埋下一粒种子','选一场合适的雨','找出地下搭档','让根尖连上网','给养分指路','猜猜菌丝在哪'][i]+'</span>',starts[i],'ticket'))+'</div>'+row(b('手势天气实验 →',72,'sunny')+b('AR 植物观察',69,'cta')+b('我的印章　'+marks.size+' / 6',68))
}
let format=2
function observe(){
 if(p===76)return seedDesk(oldObserve().replace('种子形态 · 立体示意','种子形态 · 三维复原').replace('<p>拖动旋转','<div class="stages">'+map(3,j=>'<div>'+pic(6+a+j*3)+['种子','露根','幼苗'][j]+'</div>')+'</div><p>拖动旋转'))
 let i=p<13?p-7:[13,16,19,22,24,26].filter(n=>n<=p).length-1
 current=i;seen.add(i);localStorage.seen=JSON.stringify([...seen])
 let k=[13,16,19,22,24,26][i],local=p>=13,part=p-k
 let f=local?['Popu1','Popu3','Ecto0','Maiz11','Maiz3','Ecto4','Pinu2','Pinu1','Ecto0','Lact0','Lact0','Arbu3','Arbu1','Piso0','Piso0'][p-13]:photos[i]
 let view=format===1?'<canvas class="model"></canvas>':'<div class="plate">'+pic(format===2?i:f)+'</div>'
 let label=format===1?(i===4?'孢子与菌丝':'整体形态')+' · 三维示意，拖动旋转':format===2?'写实复原 · 非实拍':local?['杨絮与叶片','黑杨树形','外生根尖对照','玉米幼苗','玉米果穗','根与菌丝对照','马尾松枝叶','树皮','外生根尖对照','近似种','近似种','根内囊状结构对照，非孢子','丛枝荧光图','豆马勃属','豆马勃属'][p-13]:species[i]
 return guide(i,k,f,label)
}
function setFormat(j){format=j;draw()}
function showPage(j){format=j<13?2:0;go(j)}
function viewer(){if(p===76){document.body.className='workspace';return oldViewer()}return deskViewer()}

window.forestMeshes=[]
function plantAsset(i){
 if(window.forestMeshes[i])return Promise.resolve(window.forestMeshes[i])
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='meshes/'+i+'.js'
  script.onload=()=>{script.remove();resolve(window.forestMeshes[i])}
  script.onerror=reject
  document.head.append(script)
 })
}
function model(i){
 const T=window.THREE,c=$('.model');let r
 try{r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch{setFormat(2);msg('本机三维加速不可用，已切换透明标本');return}
 r.setPixelRatio(Math.min(2,devicePixelRatio));const side=Math.min(900,Math.max(420,c.clientWidth));r.setSize(side,side,false)
 const scene=new T.Scene(),g=new T.Group(),cam=new T.PerspectiveCamera(37,1,.05,60),sun=new T.DirectionalLight(0xffebc5,2.8),V=(...v)=>new T.Vector3(...v)
 cam.position.z=9.7;sun.position.set(-3,6,4);scene.add(g,sun,new T.HemisphereLight(0xfffcde,0xc6a485,1.8))
 let seed=1024,rand=()=>((seed=seed*16807%2147483647)/2147483647),groups={},up=V(0,1,0)
 function piece(shape,color,v,s,dir){
 let key=shape+color,list=groups[key]??={shape,color,m:[]},o=new T.Object3D()
 o.position.copy(v);o.scale.set(...s);if(dir)o.quaternion.setFromUnitVectors(up,dir.clone().normalize());o.updateMatrix();list.m.push(o.matrix)}
 function stem(x,y,r,col){let dir=y.clone().sub(x);piece('rod',col,x.clone().lerp(y,.5),[r,dir.length(),r],dir)}
 function roots(v,n,depth,col,size){
 for(let j=0;j<n;j++){
 let an=rand()*6.28,d=V(Math.cos(an),-rand()-.3,Math.sin(an)).multiplyScalar(size)
 let end=v.clone().add(d);stem(v,end,(i===4?.007:.013)*depth,col);if(depth>1)roots(end,3,depth-1,col,size*.54)}}
 if(i<3){
  c.setAttribute('aria-busy','true')
  plantAsset(i).then(parts=>{
   if(!c.isConnected)return
   const unpack=(data,type)=>{const s=atob(data),bytes=new Uint8Array(s.length);for(let j=0;j<s.length;j++)bytes[j]=s.charCodeAt(j);return new type(bytes.buffer)}
   for(const [color,v,f] of parts){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(new Float32Array(unpack(v,Int16Array)),3))
    geo.setIndex(new T.BufferAttribute(unpack(f,Uint16Array),1))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:parseInt(color,16),side:T.DoubleSide,roughness:.78}))
    mesh.scale.setScalar(.000094);g.add(mesh)
   }
   paint();c.removeAttribute('aria-busy')
  }).catch(()=>{if(c.isConnected){setFormat(2);msg('模型加载失败，请检查 meshes 文件夹')}})
 }else{
  // Continuous, irregular surfaces with fine variation in the cuticle.
  function surface(profile,color,wave,arc=Math.PI*2){
   const geo=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),144,0,arc)
   const pos=geo.attributes.position,colors=[],base=new T.Color(color)
   for(let j=0;j<pos.count;j++){
    const x=pos.getX(j),z=pos.getZ(j),y=pos.getY(j),a=Math.atan2(x,z),r=Math.hypot(x,z)
    const ripple=Math.sin(5*a+y)*.45+Math.sin(9*a+1)*.3+Math.cos(3*a)*.6
    const s=1+wave*ripple
    pos.setXYZ(j,x*s,y+wave*r*ripple,z*s)
    const tint=.82+.12*Math.cos(24*r+3*ripple*wave)+rand()*.22
    colors.push(base.r*tint,base.g*tint,base.b*tint)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
   g.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.79})))
  }
  if(i===3){
   surface([[0,-1.83],[.31,-1.8],[.39,-1.61],[.33,-.45],[.42,.12],[.65,.36],[0,.4]],0xe7b780,.034)
   const cap=Array.from({length:55},(_,j)=>{let t=j/54;return [2*t,.78+.55*Math.sin(t*t*2.65)-.2*t]})
   surface([...cap,[1.98,.72],[1.87,.69],[1,.47],[.38,.16],[0,.16]],0xcf783a,.042)
   for(let j=0;j<145;j++){
    const a=j*6.283/145,r=1+.042*(.45*Math.sin(5*a+.7)+.3*Math.sin(9*a+1)+.6*Math.cos(3*a))
    const point=(d,y)=>V(d*r*Math.sin(a),y+d*(r-1),d*r*Math.cos(a))
    stem(point(.37,.14),point(1,.42),.021,0xe6ab70)
    stem(point(1,.42),point(1.9,.67),.018,0xf5cd91)
   }
   roots(V(0,-1.72,0),8,3,0xcaa576,.21)
  }else if(i===4){
   function hypha(start,dir,depth){
    let p=start
    for(let j=0;j<6;j++){
     const q=p.clone().addScaledVector(dir,.115).add(V(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(.12))
     stem(p,q,.013*depth,0xc29c61);p=q
    }
    if(depth>1)for(let j of [-1,1])hypha(p,dir.clone().add(V(j*.8,rand()-.5,rand()-.5)).normalize(),depth-1)
    else{
     const s=.105+rand()*.23
     piece('ball',[0xd58a24,0xe9ae42,0xaa5e1a][Math.floor(rand()*3)],p,[s,s*1.12,s])
     for(let k=0;k<75;k++){
      const n=V(rand()-.5,rand()-.5,rand()-.5).normalize();n.y*=1.12
      piece('ball',0x985b22,p.clone().addScaledVector(n,s),[.012,.012,.012])
     }
    }
   }
   for(let j=0;j<5;j++)hypha(V(0,0,0),V(Math.sin(j*1.26),Math.cos(j*1.26),rand()-.5),3)
  }else{
   const profile=Array.from({length:61},(_,k)=>{let a=Math.PI*k/60;return [1.56*Math.sin(a)*(1-.17*Math.cos(a)),-1.86*Math.cos(a)]})
   surface(profile,0x87502c,.065,Math.PI)
   // The lathe covers x >= 0. Pack the exposed meridian, leaving a rim.
   const section=new T.Mesh(new T.CircleGeometry(1,96),new T.MeshStandardMaterial({color:0x50331e,side:T.DoubleSide}))
   section.scale.set(1.33,1.65,1);section.rotation.y=-Math.PI/2;g.add(section)
   for(let j=0;j<2700;j++){
    const y=rand()*3.42-1.71,z=(rand()-.5)*3.25
    if(z*z/(1.405+.128*y)**2+y*y/2.95>1)continue
    const size=.034+rand()*.058
    const palette=y>.74+rand()*.4?[0xd9af6e,0xba863f,0x89582d]:[0x462a1b,0x6a4121,0x302119,0x94653d,0xb29467]
    piece('ball',palette[j%palette.length],V(-rand()*.043,y,z),[size,size*1.13,size])
   }
   roots(V(0,-1.7,0),10,3,0x714525,.36)
   g.rotation.y=.97
  }
 }
 for(let {shape,color,m} of Object.values(groups)){let geo=shape==='rod'?new T.CylinderGeometry(.65,1,1,7):new T.SphereGeometry(1,shape==='ball'?16:8,8),mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color,roughness:.76}),m.length);m.forEach((mat,k)=>mesh.setMatrixAt(k,mat));g.add(mesh)}
 c.turn=(dx,dy)=>{g.rotation.y+=dx*.011;g.rotation.x+=dy*.011;paint()};g.rotation.x=i===3?-.28:.08;const paint=()=>r.render(scene,cam);let pan=false
 panMode=e=>{pan=!pan;e.textContent=pan?'旋转':'移动'}
 lens=d=>{if(!d){g.position.set(0,0,0);g.rotation.set(i===3?-.28:.08,i===5?.97:0,0);cam.zoom=1}else cam.zoom=Math.max(.55,Math.min(7,cam.zoom*d));cam.updateProjectionMatrix();paint()}
 c.onwheel=e=>{e.preventDefault();lens(e.deltaY<0?1.1:.91)}
 c.onpointerdown=e=>{c.spinStop?.();c.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY;c.onpointermove=t=>{let dx=t.clientX-x,dy=t.clientY-y;x=t.clientX;y=t.clientY;if(pan){g.position.x+=dx*.01/cam.zoom;g.position.y-=dy*.01/cam.zoom}else{g.rotation.y+=dx*.011;g.rotation.x+=dy*.011}paint()}}
 c.onpointercancel=c.onpointerup=()=>c.onpointermove=null;paint()
 cleanup=()=>{g.traverse(o=>{o.geometry?.dispose();o.material?.dispose();o.dispose?.()});r.dispose();r.forceContextLoss()}
}
function renderEdition(){
 previous()
 let m=$('main')
 if(!p){belt();scope(0)}
 if(p===6||!p){$('.belt').insertAdjacentHTML('afterend','<small class="hint">左右滑动选择写实复原标本，点开查看实拍。</small>')}
 
 if(p===1){document.body.classList.add('pathway')}
 if(p>=28&&p<=31){document.body.className='study';m.innerHTML=title('03','菌丝藏在哪里？')+'<div id="scopeBody"></div>'+row(b('对比三种结构','compareRoots()')+b('试试辨认 →',65,'cta'));scope(Math.max(0,p-29))}
if(p===2)m.innerHTML=title('01','一粒种子的旅行')+row(map(3,i=>b(pic(i+6)+'<br>'+pages[7+i]+'种子','pick('+i+',76)','seedcard')))
 document.body.dataset.page=p
}

function compareRoots(){
 $('#scopeBody').innerHTML='<div class="trio">'+map(3,i=>b(pic(micro[i])+types[i]+chart(i)+'<p>'+expl[i]+'</p>','scope('+i+')'))+'</div>'
}
