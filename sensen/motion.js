window.SenMotion=(root)=>{
const names='wave jump headTilt spin magnifier cloak shy hip heart compass mushroom clap blow encourage look rise shake thinking surprised stretch showBook celebrate butterfly sprout dance'.split(' ')
const get=id=>root.querySelector('#'+id),set=(id,v)=>get(id).setAttribute('transform',v),show=(el,on)=>el.setAttribute('display',on?'inline':'none')
const around=(x,y,v)=>'translate('+x+' '+y+') '+v+' translate('+(-x)+' '+(-y)+')',sin=Math.sin
let pool=[],last=0,start=-5000,until=0,state='',priority=0,fx='',mood='',active=performance.now(),next=active+7000,x=0,y=0,hover=false,small=false,off=false,prev=0,blink=3000,wasStill=false
function act(n,ms=1800,rank=1,e='',m=''){
 const t=performance.now()
 if(t<until&&rank<priority)return
 state=n;start=t;until=t+ms;priority=rank;fx=e;mood=m;wasStill=false
}
function random(){
 const now=performance.now()
 active=now
 if(priority>=3&&now<until)return
 if(now-last<450){if(state!=='surprise')act('surprise',1600,2,'goldSparkle');last=now;return}
 last=now
 if(!pool.length)pool=names.slice()
 let i=Math.floor(Math.random()*pool.length)
 if(pool[i]===state&&pool.length>1)i=(i+1)%pool.length
 act(pool.splice(i,1)[0],1750,2)
}
function frame(t){
 if(off||document.hidden)return
 requestAnimationFrame(frame)
 if(t-prev<40||small&&wasStill&&t<until)return
 prev=t
 if(t>until&&state){state='';priority=0;fx=mood='';wasStill=false}
 if(small&&wasStill)return
 if(!state&&!hover&&!small&&t>next&&t-active<58000){next=t+10500+Math.random()*14000;act(['look','stretch','compass','cloak','headTilt','rise','bag','sky'][Math.floor(Math.random()*8)],2300,0)}
 const n=state||(!hover&&t-active>60000?'sleep':hover?'hover':'idle'),u=small?.77:(t-start)/1000,K=small?1:Math.max(0,Math.min(1,u*5,(until-t)/300)),w=sin(u*9),b=small?0:sin(t/740),talk=n==='reading'||n==='speaking'||priority===4&&mood!==''
 if(t>blink+146)blink=t+2200+Math.random()*4100
 let L=30,R=-30,H=0,Y=0,X=0,S=1,P=-1,A=166,B=114,E=fx,F=0,C=0,D=0,M=hover?1:.66
 switch(n){
 case 'wave':R=-135+w*29;H=-7;break
 case 'jump':case 'surprise':Y=-16*Math.abs(sin(u*5));L=120;R=-125;F=w*5;E='goldSparkle';break
 case 'headTilt':H=13;M=1;R=-72;break
 case 'spin':S=Math.cos(Math.min(1,u/1.45)*Math.PI*2);X=5*w;L=R=-75;break
 case 'magnifier':R=-163;P=3;A=124;B=104;H=4;M=.35;break
 case 'cloak':L=83+w*13;C=13*w;R=-84;break
 case 'shy':L=-150;R=150;H=5*w;break
 case 'hip':L=-44;R=44;H=-9;break
 case 'heart':L=-80;R=80;P=4;A=100;B=147;break
 case 'compass':R=47;H=11;P=1;A=114;B=157;D=19*w;break
 case 'mushroom':P=2;R=-122;B=107;break
 case 'clap':L=-75+17*w;R=-L;E='goldSparkle';break
 case 'blow':M=.5;E='goldSparkle';R=-90;H=-8;break
 case 'encourage':L=125+w*14;R=-L;Y=-5*Math.abs(w);break
 case 'bag':L=-17;C=5*w;H=8;break
 case 'sky':H=-10;Y=-4;R=-89;E='goldSparkle';break
 case 'look':X=10*sin(u*4);H=X*.69;break
 case 'rise':Y=-7;L=65;R=-65;F=6;break
 case 'shake':H=4*w;C=15*w;break
 case 'thinking':L=-133;R=133;M=.25;H=4*b;break
 case 'surprised':L=79;R=-79;M=1.2;Y=-5;break
 case 'stretch':L=150;R=-150;Y=-7;H=-8;break
 case 'showBook':P=5;A=99;B=159;L=-54;R=54;H=7;break
 case 'celebrate':P=6;L=115;R=-118;Y=-8*Math.abs(w);E='goldSparkle';break
 case 'butterfly':P=7;A=148+26*sin(u*4);B=68+12*w;H=-11;R=-132+w*13;break
 case 'sprout':P=0;A=116;B=20;E='leafGlow';break
 case 'dance':L=85+w*50;R=-85+w*50;X=w*8;F=7*w;H=-11*w;break
 case 'confused':R=-155;H=10;M=.32;break
 case 'nod':Y=3*w;H=w*3;break
 case 'sleep':H=10;M=.18;break
 case 'reading':case 'speaking':R=-62+w*17;H=b*3;break
 case 'dragging':L=88;R=-88;F=6*w
 }
 if(E==='myceliumGlow')P=8
 if(E==='leafGlow'&&n==='showBook'){P=9;A=163;B=100}
 if(E==='leafGlow'&&P<0)P=0
 if(talk)M=.7+.36*w
 if(n==='hover')H=-4
 if(mood==='curious'||mood==='confused')H+=7
 const closed=n==='sleep'||n==='shy'||(!small&&t>blink)
 show(get('lids'),closed||n==='stretch'||mood==='happy'&&w>.4)
 show(get('eyes'),get('lids').getAttribute('display')==='none')
 set('rig',around(100,195,'translate('+X*K+' '+(b*1.3+Y*K)+') scale('+(1+(S-1)*K)+' '+(1+.009*b+(hover?.018:0))+')'))
 set('head',around(100,130,'rotate('+(H*(state?K:1)+x*5+b*1.6)+') translate('+x*2+' '+y*2+')'))
 set('hat',around(100,98,'rotate('+(b+C*K*.6)+')'))
 set('sprout','rotate('+(b*6+K*C)+')')
 set('cloak',around(100,130,'rotate('+(b*(hover?4:2)+C*K)+')'))
 set('satchel',around(88,148,'rotate('+(b*3+K*(C+X))+')'))
 set('charm',around(107,145,'rotate('+(b*5+D*K)+')'))
 set('foot','translate(0 '+F*K+')');set('toe','translate(0 '+(n==='rise'?F:-F)*K+')')
 set('eyes',around(100,105,'translate('+(x*2+X*K*.23)+' '+y*1.6+') scale('+(n==='surprised'||mood==='surprised'?1.23:1)+')'))
 set('mouth',around(100,111,'scale('+(n==='blow'||n==='surprised'?.55:1)+' '+M+')'))
 for(let side of [1,-1])set(side===1?'left':'right','translate('+(100-35*side)+' 141) rotate('+(30*side+b*3+((side===1?L:R)-30*side)*(n==='dragging'?1:K))+')')
 set('tool','translate('+A+' '+B+') scale('+K+')')
 Array.from(get('tool').children).forEach((el,i)=>show(el,i===P))
 const glow=get('ring')
 show(glow,E==='softHalo'||n==='celebrate')
 glow.setAttribute('rx',42+u%1*30);glow.setAttribute('opacity',1-u%1)
 Array.from(get('fx').children).forEach((el,i)=>{
 const dots=n==='thinking',a=t/1200+i*2.4,r=small?0:(t/1000+i*.43)%1
 el.setAttribute('d',E==='waterParticle'?'M0 -7C-12 9 12 9 0 -7':dots?'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0':'M0 -6Q0 0 5 0Q0 0 0 6Q0 0 -5 0Q0 0 0 -6')
 el.setAttribute('fill',E==='waterParticle'?'#98e4ff':'#ffe5a0')
 el.setAttribute('transform','translate('+(dots?86+i*14:n==='blow'?108+r*80:100+Math.cos(a)*87)+' '+(dots?10+2*sin(i+u*4):n==='blow'?117-r*40:113+sin(a)*81)+') scale('+(dots?(i<3?.67:0):(.5+.45*sin(a*3))*(E&&E!=='none'?1.2:i<3?.5:0))+')')
 })
 wasStill=true
}
requestAnimationFrame(frame)
return{act,random,stop(){until=0;wasStill=false},aim(a,b,h){x=small?0:a;y=small?0:b;hover=h;if(h)active=performance.now()},reduce(v){small=v;wasStill=false},hide(v){if(off!==v){off=v;if(!v&&!document.hidden)requestAnimationFrame(frame)}}}
}
