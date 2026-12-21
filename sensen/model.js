(()=>{
const gradients={cap:['#ffad78','#e35139','#a12119','#ff9862'],fur:['#fffdf0','#ffebd1','#d59e68','#ffdfa9'],face:['#fff5db','#ffe4bd','#c68953','#ffdea2'],leaf:['#e3e67d','#8ba343','#40551d','#becb56'],bag:['#cd9657','#995829','#512714','#b77b3c'],gold:['#fffedd','#ffdf70','#a56214','#ffe895'],eye:['#623421','#31160d','#120b06','#66361e'],pink:['#ff8975','#ffad8800']}
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const leaf='<path d="M0 0Q-8 -26 -46 -13Q-25 10 0 0" fill="url(#leaf)"/><path d="M0 0L-37 -12" stroke="#f6eba7" opacity=".7"/>'
const arm='<ellipse cy="17" rx="11" ry="23"/>'
const compass='<circle r="13" fill="url(#gold)"/><circle r="10" fill="#fff4c7" stroke="#986123"/><path d="M-5 -8L3 -1L5 8L-3 1Z" fill="#95501e"/><path d="M-7 4L7 -4" stroke="#c79130"/>'
const mush='<rect x="-4" y="-3" width="8" height="14" rx="4" fill="url(#fur)"/><path d="M-12 0C-11 -16 10 -16 12 0Q0 4 -12 0" fill="url(#cap)"/><circle cx="-4" cy="-6" r="2" fill="ivory"/>'
const props=[leaf,compass,mush,'<path stroke="#77462b" stroke-width="6" d="M0 12V31"/><circle r="15" stroke="#d9a04e" stroke-width="4" fill="#bef6ff88"/><path d="M-10 0Q-9 -9 0 -10" stroke="white" stroke-width="3" fill="none"/>','<path d="M0 7C-30 -6 -6 -21 0 -10C8 -22 28 -6 0 7" fill="url(#cap)"/>','<rect x="-17" y="-17" width="32" height="38" rx="4" fill="#617434" stroke="#f9d685" stroke-width="3"/><g transform="scale(.45) translate(22 7)">'+leaf+'</g>','<circle r="17" fill="url(#gold)"/><path d="M0 -12L3 -4L12 -4L5 2L7 10L0 6L-7 10L-5 2L-12 -4L-3 -4Z" fill="#627436"/>','<path fill="#ffed97" d="M0 0C-22 -32 -21 3 -9 0Q-14 18 0 2Q15 17 9 0C22 3 22 -32 0 0"/>','<path stroke="#fff6b8" stroke-width="2" fill="none" d="M0 -22Q5 3 -19 11M0 -6L15 7L16 16M-8 5L-5 19M10 3L23 0M0 0L1 19"/>','<circle r="11" fill="url(#gold)"/>'+repeat(10,i=>'<path d="M0 14V19" stroke="#ffeaa2" stroke-width="3" transform="rotate('+i*36+')"/>')]
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="100%" height="100%">
<defs>${Object.entries(gradients).map(([id,colors])=>'<radialGradient id="'+id+'" cx="'+(id==='pink'?'.5':'.36')+'" cy="'+(id==='pink'?'.5':'.32')+'" r="'+(id==='pink'?'.5':'.71')+'">'+colors.map((c,i)=>'<stop offset="'+([0,.56,.92,1][i]||0)+'" stop-color="'+c+'"/>').join('')+'</radialGradient>').join('')}
<pattern id="wool" width="28" height="31" patternUnits="userSpaceOnUse">${repeat(95,i=>'<path d="M'+(i*7.43%28)+' '+(i*i*.317%31)+'l.5 1" stroke="'+(i%2?'white':'#431909')+'" opacity=".16"/>')}</pattern>
<path id="dome" d="M17 95C3 62 49 23 96 22C147 19 188 60 183 91Q181 108 166 110Q104 61 32 113Q21 106 17 95"/>
</defs>
<ellipse cx="100" cy="205" rx="50" ry="6" fill="#36210e" opacity=".24"/>
<g id="rig" fill="url(#fur)">
<ellipse id="foot" cx="80" cy="190" rx="15" ry="16"/><ellipse id="toe" cx="119" cy="190" rx="15" ry="16"/>
<g id="cloak">${repeat(7,i=>'<g transform="translate(100 123) rotate('+(-45-i*15)+') scale(1.5 1.7)">'+leaf+'</g>')}</g>
<ellipse cx="100" cy="157" rx="41" ry="39"/><ellipse cx="100" cy="157" rx="41" ry="39" fill="url(#wool)"/>
<g id="head">
<g id="hat"><use href="#dome" fill="url(#cap)"/><use href="#dome" fill="url(#wool)"/>
${[[39,68,10,6,-52],[77,39,7,5,-25],[139,48,14,8,32],[115,63,4,3,0],[60,60,3,3,0],[166,75,5,4,35],[93,53,2,2,0],[50,79,3,2,0]].map(([x,y,w,h,a])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${a} ${x} ${y})"/>`).join('')}
<g transform="translate(93 28)"><g id="sprout">${leaf}<g transform="scale(-.65 .8) rotate(13)">${leaf}</g></g></g>
<ellipse cx="100" cy="97" rx="79" ry="25" fill="url(#face)"/>
${repeat(48,i=>{let t=i*Math.PI/24;return '<path d="M100 95Q'+(100+50*Math.cos(t))+' '+(87+17*Math.sin(t))+' '+(100+78*Math.cos(t))+' '+(97+24*Math.sin(t))+'" stroke="#a06029" opacity=".32" fill="none" stroke-width="1.6"/>'})}</g>
<path d="M56 112Q62 77 100 79Q139 78 144 112C151 149 48 149 56 112" fill="url(#face)"/>
<ellipse cx="73" cy="117" rx="15" ry="10" fill="url(#pink)"/><ellipse cx="127" cy="117" rx="15" ry="10" fill="url(#pink)"/>
<g id="eyes">${[82,118].map(x=>'<g transform="translate('+x+' 105)"><circle r="6.2" fill="url(#eye)"/><circle cx="-2" cy="-2" r="1.65" fill="white"/></g>').join('')}</g>
<path id="lids" d="M76 106q6 -7 12 0M112 106q6 -7 12 0" fill="none" stroke="#502516" stroke-width="2.6" display="none"/>
<g id="mouth"><path d="M93 110Q100 113 107 110Q106 122 100 122Q94 122 93 110" fill="#70281e"/><ellipse cx="100" cy="119" rx="4.4" ry="2.8" fill="#f38c78"/></g></g>
<path d="M68 131Q97 145 133 130Q128 147 101 148Q73 147 68 131" fill="url(#leaf)"/>
<path d="M104 143L78 179" stroke="#794526" stroke-width="7"/><circle cx="103" cy="143" r="7" fill="url(#gold)"/>
<g id="satchel"><g transform="translate(72 174) rotate(12)"><rect x="-21" y="-14" width="42" height="32" rx="7" fill="url(#bag)"/><rect x="-20" y="-14" width="40" height="17" rx="6" fill="url(#bag)" stroke="#703617"/><g transform="scale(.57)">${mush}</g></g></g>
<g id="charm"><path d="M107 145L118 163" stroke="#a67129" stroke-width="3"/><g transform="translate(119 164) scale(.78)">${compass}</g></g>
<g id="left" transform="translate(65 141) rotate(32)">${arm}</g><g id="right" transform="translate(135 141) rotate(-32)">${arm}</g>
<g id="tool">${props.map(f=>'<g display="none">'+f+'</g>').join('')}</g></g>
<ellipse id="ring" cx="100" cy="204" rx="42" ry="10" fill="none" stroke="#ffdf81" stroke-width="3" display="none"/><g id="fx" fill="#ffdf81">${repeat(7,i=>'<path d="M0 -6Q0 0 5 0Q0 0 0 6Q0 0 -5 0Q0 0 0 -6"/>')}</g></svg>`
window.SenModel=svg
})()
