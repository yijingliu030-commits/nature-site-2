;(()=>{
 const tip=document.createElement('div')
 tip.id='readingTip'
 tip.hidden=true
 document.body.append(tip)
 const hide=()=>tip.hidden=true
 for(const name of ['pointerdown','click','scroll','hashchange','resize','keydown'])addEventListener(name,hide,true)
 const han=/\p{Script=Han}/u
 addEventListener('contextmenu',e=>{
   if(e.target.closest('textarea,input,select,[contenteditable=true]'))return
   const x=e.clientX,y=e.clientY
   const caret=document.caretPositionFromPoint?.(x,y)
   const range=caret?null:document.caretRangeFromPoint?.(x,y)
   const node=caret?.offsetNode||range?.startContainer
   if(node?.nodeType!==3)return
   const pos=caret?.offset??range.startOffset
   const r=document.createRange()
   for(const i of [pos,pos-1]){
     const char=node.data[i]
     if(!char||!han.test(char))continue
     r.setStart(node,i);r.setEnd(node,i+1)
     const rect=r.getBoundingClientRect()
     if(x<rect.left||x>rect.right||y<rect.top-2||y>rect.bottom+2)continue
     e.preventDefault();e.stopPropagation()
     const before=node.data.slice(0,i).match(/\p{Script=Han}+$/u)?.[0]||''
     const after=node.data.slice(i).match(/^\p{Script=Han}+/u)[0]
     const syllables=pinyinPro.pinyin(before+after,{type:'array'})
     const label=document.createElement('span')
     label.textContent=syllables[Array.from(before).length]
     tip.replaceChildren(label,char);tip.hidden=false
     tip.style.left=Math.max(5,Math.min(innerWidth-tip.offsetWidth-5,rect.left+(rect.width-tip.offsetWidth)/2))+'px'
     tip.style.top=(rect.top>tip.offsetHeight+10?rect.top-tip.offsetHeight-8:rect.bottom+8)+'px'
     break
   }
 },true)
})()
