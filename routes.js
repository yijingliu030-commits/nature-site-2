// All coordinates follow the illustration at 850 × 425. The image and paths share one SVG viewport.
const rootRoutes={
 down:'M219 58 Q251 43 274 66 C278 79 270 111 276 130 Q282 154 289 178 C298 201 352 197 371 208 S393 242 424 234 Q440 228 466 244 T505 255',
 up:'M106 272 Q110 243 134 226 C159 208 184 210 214 203 Q248 192 268 168 Q282 149 275 122 L275 68 Q285 49 318 39',
 deep:'M229 351 Q246 325 240 299 C240 276 282 249 289 220 Q295 193 280 159 L275 126 Q277 109 274 91 L250 76',
 right:'M625 321 C590 315 559 303 550 277 Q540 258 505 255 Q484 256 466 244 Q443 227 424 234 C390 243 388 225 371 208 Q349 199 333 201 Q300 195 289 178 L277 139',
 fungus:'M761 237 L751 236 742 232 Q731 228 724 227 L709 227 699 233 688 234 681 232 676 229 662 216 Q652 219 643 221 L628 218 617 219 609 221 602 224 592 227 578 229 565 228 551 227 543 228 Q524 232 505 255',
 branch:'M371 208 Q390 195 404 188 Q423 179 445 182 L456 181 467 185 473 189 487 191 501 188 511 193 525 203 540 206 548 203 561 202 L572 201 586 204 594 201 604 194 612 188 625 182 643 182 Q651 182 662 216'

}
function rootArt(i,rainLevel){
 const {down,up,deep,right,fungus,branch}=rootRoutes
 const gold='#ffcf4c',blue='#59dcff',mint='#79ffb5'
 const halo=(x,y,c,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".25"><animate attributeName="opacity" values=".13;.5;.13" dur="2.8s" repeatCount="indefinite"/></circle>`
 function stream(d,c,n=4,s=6){
 const symbol=c===blue?'<path d="M0-6 C-1-3-8 3 0 5 C8 3 1-3 0-6Z"/><path d="M-2 1q0 2 2 2" fill="none" stroke="white"/>':c===mint?'<path d="M0-4 4 0 0 4-4 0Z"/>':'<path d="M-4 0-2-3.5H2L4 0 2 3.5H-2Z"/>'
 return `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.2" opacity=".56"/>`+map(n,k=>`<g fill="${c}"><circle r="8" fill="url(#aura)"/><g stroke="#fffad9" stroke-width=".6">${symbol}</g><animateMotion path="${d}" dur="${s}s" begin="-${s*k/n}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.94;1" dur="${s}s" begin="-${s*k/n}s" repeatCount="indefinite"/></g>`)
 }
 function grow(d,at,width){
 return `<path d="${d}" stroke="#fff4a7" stroke-width="${width}" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"><animate attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes="0;${at};${at+.31};1" dur="7s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.87;1" dur="7s" repeatCount="indefinite"/></path>`
 }
 const net=()=>grow(branch,.02,.88)+[
 'M445 182 L453 179 464 178 473 175 481 171 497 172 511 172 522 175 532 175 545 182 549 189 552 199 561 202',
 'M487 191 L493 199 504 201 514 202 526 211 535 215 545 224',
 'M561 202 L568 199 575 194 580 188 588 195 594 201',
 'M662 216 L666 207 670 201 674 192 680 188 686 187 697 187 703 184 710 176',
 'M662 216 L660 205 654 199 650 190 655 183 664 185 670 191',
 'M674 192 L675 184 679 180 685 170 692 166 701 167 707 162',
 'M662 216 L676 229 681 232 688 234 699 233 709 227 724 227 742 232 751 236 761 237',
 'M742 232 L747 220 751 210 756 205 768 201 776 200 782 192',
 'M761 237 L771 234 778 228 789 224 802 225 813 220'
 ].map((d,j)=>grow(d,.10+j*.063,.58)).join('')
 const defs='<defs><radialGradient id="aura"><stop stop-color="#fff" stop-opacity=".88"/><stop offset="1" stop-color="#ffec99" stop-opacity="0"/></radialGradient></defs>'
 // The fruiting body and the hyphae share the roots' illustration coordinates.
 const link='M506 149 Q508 157 511 172 L522 175 532 175 545 182 549 189 552 199 561 202 Q562 214 561 219 L551 225 543 228 Q524 232 505 255'
 const partner=`<g class="fungalPartner">
 <g fill="none" stroke="#ffdb82" stroke-linecap="round" stroke-linejoin="round" opacity=".68">
 <path d="${link}" stroke-width=".78"/>
 <path d="${fungus}" stroke-width=".52"/>
 <path d="M511 172 L497 172 481 171 473 175 464 178 453 179 445 182 435 178 424 176 410 173
 M511 172 L517 166 522 160 532 162 543 156 549 155 555 147
 M532 162 L538 167 545 182 M545 182 L544 175 543 169 549 166 555 166 563 168
 M561 202 L548 203 540 206 534 214 526 218 518 230
 M561 202 L572 201 586 204 594 201 604 194 612 188" stroke-width=".48"/>
 </g>
  <g fill="#fff6ce" font-size="9" stroke="#302314" stroke-width="2.7" paint-order="stroke" text-anchor="middle">
 <text x="569" y="213">${L('菌丝','Hyphae')}</text>
 <text x="493" y="273">${L('菌根','Mycorrhiza')}</text></g></g>`
 const uptake='M594 234 Q567 225 543 228 Q524 232 505 255'+right.split('505 255')[1]
 if(rainLevel!=null){
 const n=[3,1,5,2][rainLevel],speed=[6,12,5,9][rainLevel]
 return defs+partner+stream(uptake,blue,n,speed+2)+stream(up,blue,n,speed)+stream(right,blue,n,speed+1)+stream(deep,blue,n,speed+2)
 }
 const labels=[[208,86,'叶片制糖'],[192,130,'糖向下运送'],[568,146,'菌丝分枝'],[683,252,'土壤中的磷'],[159,169,'水分上行'],[375,145,'双向交换'],[551,148,'磷充足'],[575,153,'菌丝连接'],[143,117,'落叶分解']]
 const [x,y,t]=labels[i]
 const art=[
 ()=>halo(103,42,gold,18)+['M104 42L222 53','M104 42L254 25','M104 42L252 78'].map(d=>stream(d,gold,3,4)).join('')+halo(252,26,gold,12)+halo(223,54,gold,9),
 ()=>stream(down,gold),
 net,
 ()=>stream(fungus,mint)+stream('M505 255'+right.split('505 255')[1],mint),
 ()=>stream(up,blue)+stream(deep,blue,3,7),
 ()=>stream(down,gold)+stream(up,blue)+stream(fungus,mint)+stream('M505 255'+right.split('505 255')[1],mint,3,5)+stream('M505 255 Q524 232 543 228 L594 234',gold,2,3),
 ()=>map(18,k=>halo(527+Math.sin(k*27)*67,224+Math.cos(k*12)*51,mint,3))+stream(fungus,mint,1,10),
 ()=>net()+grow('M761 237 L775 228 782 219 791 212 803 199 807 190 815 185 823 181',.35,1.1),
 ()=>'<g fill="#dc8734"><path d="M-8 0 Q0-11 8 0 Q0 10-8 0"/><path d="M-9 0H7" stroke="#744625"/><animateMotion path="M222 54 Q152 64 184 88 T150 131" dur="5s" repeatCount="indefinite"/></g>'+stream('M150 131 Q132 157 150 181 L183 176 Q236 169 275 133',mint,3)
 ][i]()
 return defs+partner+art+`<g transform="translate(${x} ${y})"><rect x="-47" y="-12" width="94" height="24" rx="12" fill="#102c21ed" stroke="#ffdf8d" stroke-width=".6"/><text y="4" text-anchor="middle" fill="#ffe397" font-size="12">${L(t,['Leaf sugars','Sugar flow','Branching','Phosphorus','Water uptake','Exchange','High P','Network','Leaf decay'][i])}</text></g>`
}
const forestReading=[
 ['叶子从哪里得到原料？','叶片上有许多叫作气孔的小开口，空气里的二氧化碳可以从这里进入。根吸收的水沿茎里的导管向上走，最后来到叶片。','叶绿体里的叶绿素能吸收光能。植物利用这些能量制糖，同时释放氧气。糖有的用来生长，有的会变成淀粉储存起来。','找一找金色光点落在哪几片叶子上。夜里没有阳光，植物还能用白天存下来的糖呼吸。'],
 ['为什么树根也能吃到糖？','埋在土里的根很少见到阳光，却要不停地长出新细胞。叶子制造的糖可以变成蔗糖，沿着韧皮部里的筛管送到根。','根细胞用这些糖获得能量。和根一起生活的真菌也能从植物那里得到含碳的养分，用来长出更多菌丝。','从叶柄开始追踪金色六边形。它经过树干后，在哪条侧根转了弯？'],
 ['菌丝和小树根怎么分？','树根是植物的一部分，菌丝是真菌的一部分。菌丝比许多根毛还细，能挤进土粒之间狭小的空隙。','菌丝从尖端不断向前长，沿途还会长出侧枝。许多分枝连成菌丝网，让真菌接触到离根更远的土壤。','先找粗的浅棕色侧根，再看细亮线从哪里分叉。试着沿一条细线找到它的末端。'],
 ['土里的磷怎样到达根？','植物生长需要磷。土壤里的磷常常和土粒结合在一起，能溶在水里、被吸收的部分有限，移动也很慢。','菌丝可以伸到根还没到达的地方，吸收溶解的磷酸盐，再把磷运回根部。植物的细胞会在双方接触的地方接收它。','跟着绿色菱形从土壤往回走。想一想，根附近的磷被吸收之后，长长的菌丝有什么用？'],
 ['水怎么从地下爬到叶尖？','根从湿润的土里吸水，有些菌根真菌也能帮助植物获得水分。水进入根后，会沿木质部里的导管向上移动。','叶子里的水从气孔散到空气中，这叫蒸腾。导管里的水彼此相连，叶片失水时能牵引下面的水继续上升。','从蓝色水滴的起点往上看。根和叶之间，哪一段路是几条水流都要经过的？'],
 ['两位伙伴在哪里交换？','真菌靠近根后，双方会形成很大的接触面。例如，丛枝菌根真菌会在根细胞内形成像小树一样的分枝。','植物的膜包在分枝外面，把双方隔开。磷等养分可以经过这里进入植物，植物也能为真菌提供含碳的食物。','比较金色六边形和蓝色水滴的方向。再找绿色菱形，它最先出现在哪里？'],
 ['磷越多，合作越紧密吗？','菌丝能帮根找到磷，但植物也要拿出一部分自己制造的食物来支持真菌生长。不同的土壤里，这份交换的效果会不同。','如果根附近已经有充足的磷，有些植物会减少对菌根真菌的投入。水分、光照和伙伴的种类也会影响结果。','数一数绿色光点，再看有多少菱形沿菌丝移动。土里有多少磷，和实际运回多少磷，是两件事。'],
 ['两株植物能连在一起吗？','有些真菌能和不止一株植物形成菌根。当同一片菌丝连着不同植物的根，就形成了共同菌根网络。','科学家可以给某些物质做标记，再追踪它们去了哪里。发现两株植物相连，还不能说明它们一定会互相送食物。','顺着亮线从幼树往右找，看看它经过几处分叉。哪些线连到了别的根，哪些只伸进土壤？'],
 ['落叶去了哪里？','落叶里还留着植物生长时积累的物质。土壤里的小动物会把叶片撕碎，许多细菌和分解真菌会继续分解这些碎片。','其中一部分养分会重新回到土壤，根和菌丝又能吸收利用。分解落叶的真菌和与根合作的真菌，常常是不同的成员。','看落叶落在哪里，再跟着绿色菱形走一段。下次在树下观察时，找找完整的叶片和只剩叶脉的叶片。']
]
