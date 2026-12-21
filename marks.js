function marker(id){
 let grid=[16,23,9,14],s='<svg viewBox="0 0 9 9"><rect width="9" height="9" fill="white"/><rect x="1" y="1" width="7" height="7"/>'
 for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(grid[(id>>(8-y*2))&3]&(16>>x))s+='<rect fill="white" x="'+(2+x)+'" y="'+(2+y)+'" width="1" height="1"/>'
 return s+'</svg>'
}
document.querySelector('section').innerHTML=[119,342,777].map((n,i)=>'<article><img src="images/field/'+i+'.png"><h2>'+['杨树','玉米','马尾松'][i]+'</h2>'+marker(n)+'</article>').join('')
