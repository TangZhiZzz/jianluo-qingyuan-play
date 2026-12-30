import{$ as cn,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P,Q as _,R,S,T,U as x,V as ee,W,X as te,Y as ne,Z as re,_ as ie,a as ae,at as oe,b as se,c as ce,ct,d as ue,dt,et as C,f as et,g as ln,h as de,i as an,it,j as at,k as ot,l as sn,lt,m as le,n as ut,nt,o as en,ot as w,p as tn,q as nn,r as rn,rt,s as on,st,t as e,tt,u as un,ut as b,v as dn,w as er,x as tr,y as nr,z as rr}from"./game-l2dG_iN1.js";import{n as ir,r as ar,t as E}from"./art-BIzPp0rH.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function D(e,t){let n=document.createElement(`canvas`);n.width=Math.max(...e.map(e=>e.length)),n.height=e.length;let r=n.getContext(`2d`);return e.forEach((e,n)=>[...e].forEach((e,i)=>{e!==`.`&&(r.fillStyle=t[e],r.fillRect(i,n,1,1))})),n}var or={"#":`#10132b`,h:`#252845`,b:`#535884`,l:`#9398b4`,s:`#ffb188`,f:`#ffe3b2`,w:`#fffbea`,c:`#a1e8dc`,j:`#39cdbb`,t:`#158a90`,d:`#155670`,r:`#fc4137`,a:`#aa2538`,g:`#ffc255`,y:`#fff2a3`},sr=`.........####..........,........#hbbh#.........,.......#hblbhh#...g....,.......#hhhhh#..gy.....,.......#arrggggg.......,......##hhhhh###.......,.....#hbbbbhhhhh#......,....#hblbbhhhhhhh#.....,...#hhbbhhhhhhhhhh#....,...#hhhhh#hhhffhhh#....,..#hhhhhhffhffffhh#....,..#hbhhff##ffff##h#....,..#hhhhsf##ffff##f#....,.#hhhh#ssfafffffss#....,.#hhbhh#sfffffff##.....,.#hhh##aarrggraa#......,#hh##wcww#jyg#wcw#.....,#h##wwwcwctjt#wwww#....,#h#wwwc#cwct#dcwwww#...,.#cwwcc#ddgggd#ccww#...,.#ctjt#ttagartt#tjt#...,..#df#cwjtdtjwc#fs#....,...##cwwjtdtjwwc##.....,...#cwwjtdddtjwwc#.....,..#cwjjtd###dtjjwc#....,..#jttd##...##dttj#....,...####.......####.....`.split(`,`);function cr(e,t){let n=[...sr],r=[0,0,-1,0,1,0][e];for(let e=0;e<2;e++){let t=Array(23).fill(`.`);for(let n of[7+r,13-r])t.splice(n,3,...e?`###`:`#d#`);n.push(t.join(``))}for(let t=0;t<10;t++){let r=Math.round(4+Math.sin(t*.56+e*1.1)*1.4+(9-t)*.22);for(let e=0;e<2;e++){let i=[...n[r+e]];i[t]===`.`&&(i[t]=e?`a`:`r`),n[r+e]=i.join(``)}}return t&&(n[15]=`.#hhh##aarrggraa#...ff.`,n[16]=`#hh##wcww#jyg#wcw##.ff.`,n[17]=`#h##wwwcwctjt#wwwwwgfs#`,n[18]=`#h#wwwc#cwct#dcwwccg##.`,n[19]=`.#cwwcc#ddgggd#####....`,n[20]=`.#ctjt#ttagartt#.......`,n[21]=`..#df#cwjtdtjwc#.......`),D(n,or)}var lr=Array.from({length:6},(e,t)=>cr(t,!1)),ur=Array.from({length:6},(e,t)=>cr(t,!0)),dr=D([`....w....`,`...cww...`,`...cww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...tcw...`,`...tjc...`,`g..tjt..g`,`.gyyyyyg.`,`...ggg...`,`...#r#...`,`...#a#...`,`...#r#...`,`....g....`,`...rr....`,`..ar.....`],or),ei=[[`........`,`.....###`,`...##bba`,`..#bbaaa`],[`#.......`,`##......`,`#b##.###`,`.#ba#aaa`],[`..##....`,`.#ab#...`,`#abb#..#`,`#aa#.##a`],[`.....###`,`...##bba`,`..#bbaaa`,`.#baaaaa`],[`.......#`,`..#...#b`,`.#b#.#bb`,`.#bb#baa`],[`....#...`,`#..#b#..`,`#b#ba##a`,`#baaaaaa`],[`..###...`,`.#byb#..`,`.#bab###`,`..#aaaaa`],[`......##`,`....##bb`,`..##baaa`,`.#bbbbbb`],[`.......#`,`......#b`,`.....#ba`,`..###baa`],[`#......#`,`#b#...#b`,`#bb###bb`,`.#bbaaaa`]],ti=[[`..#bbaaa`,`.#baaaaa`,`.#aaaaaa`,`#aaa####`,`#aa##yy#`,`#aa##yy#`,`#aaa####`,`.#aaaaaa`,`..##dddd`,`....####`],[`..#aaaaa`,`##baaaaa`,`#bbba###`,`.#aa##yy`,`..#a##rr`,`...#a###`,`..#baaaf`,`.#baaadd`,`.###d###`,`...##...`],[`..#bbbbb`,`.#bggaaa`,`#bba####`,`#ba#ggrr`,`.#a##yy#`,`#bbba##a`,`#abbgafa`,`.#daaadd`,`..##dd##`,`...###..`]],ni=D([`......w..`,`.....ww..`,`....wcw..`,`...wccw..`,`..wcccw..`,`..wccjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcttw..`,`..wcttw..`,`..wcttw..`,`.gyyyyyg.`,`.ggyyygg.`,`...#r#...`,`...#a#...`,`...#r#...`,`...#a#...`,`...ggg...`,`....g....`],or),ri=[[`#102c2b`,`#3a8263`,`#88bb60`,`#ffdf9c`,`
.........y..
...y....yyy.
..yyy....a..
...a...b.a.b
.b.a.b.aba.a
..baa..aaab.
.baaaa.aaa..
..ddddd.dd..`],[`#0d292b`,`#206349`,`#519459`,`#b2ca6b`,`
.....b.....
....byb....
....bab....
...babab...
..baaaabb..
....bab....
..babaabb..
.baaadaabb.
...baabb...
..baadabbb.
.baaddaaaa.
aaaaaddaaaa
....ddd....
....ddd....`],[`#66402d`,`#40705a`,`#77a560`,`#f1b355`,`
.....yy....
....yby....
....baa....
....baa..b.
.b..baa..ba
ba..baa..ba
ba..baabbaa
bbaabaa.dd.
.ddabaa....
....baa....
....bad....
..adddda...`],[`#26233a`,`#55566e`,`#888ba6`,`#caa580`,`
...bbbb...
..bbaaaa..
.bbaaaada.
.baaayaad.
.baaaydad.
.bayyyyad.
.baaaydad.
.baaaydad.
.baaaaaad.
.baaaadad.
baaaaddaaa
adddddddda`],[`#345876`,`#548aca`,`#96daf4`,`#e1ffff`,`
......y....
.....yyb...
.....ybb...
.b..byba...
.yb.byba..b
.ybbbyba.yb
.bbabybabyb
..babbabbyb
..babaaaab.
...aadaaa..
..bdddddab.`],[`#2e1b2e`,`#663341`,`#c04a30`,`#ff9c38`,`
.....bb....
..aa.byba..
.aadadybda.
aaddabyyada
dadabyaabda
ddbbbaadbdd
.adyaaddda.
..aabbbyyb.
.....aadbba`],[`#203623`,`#487338`,`#8fb340`,`#d494ec`,`
.......bb....
......byyb...
.....bybbbb..
.....addaad..
..yy...aa....
.bbyb..aa..b.
bybbbbaaa.b..
.ddad.aaaba..
...aa..aaba..
..baaaaabaa..
.aadddddda...`],[`#262e3a`,`#635b59`,`#a68b69`,`#ddc397`,`
.bbyyyyyba.
.baabbbbad.
..baaaada..
..baybada..
..baaaada..
..badbada..
..bdabada..
..baabada..
..baabadd..
.bbbbbbbaa.
baaaaadaaaa
ddddddddddd`],[`#291838`,`#5d3a85`,`#ac66c9`,`#efafef`,`
.....y.....
....ybb....
...ybbba...
..ybaabba..
.bbaaaabba.
..baaaaba..
...baaba...
....baa....
.....a.....
...........
.bbadadabb.
..addddda..`],[`#251627`,`#711f37`,`#bc3041`,`#ff8846`,`
b.........b
ab.......ba
aba.....baa
.abba.aaba.
..aaaadaa..
..ddbybdd..
.bdabbbadb.
.aadayadaa.
..adabada..
...addda...
..abaaaab..
.aaadddaaa.`]],ii=ri.map(([e,t,n,r,i])=>D(i.trim().split(`
`),{d:e,a:t,b:n,y:r})),ai=D([`...#########...`,`..#yyyyyyyyy#..`,`.#yggrrrrgggy#.`,`#ygyrraharrgyg#`,`#yggraaaarrggg#`,`#yyyyyyyyyyyyg#`,`#aaaggyyyggaaa#`,`#grrgy###ygrrg#`,`#grrggy#yggrrg#`,`#graaagggaarag#`,`#yyyyggggggggg#`,`.#############.`],{"#":`#381d2b`,y:`#fff098`,g:`#e69c32`,r:`#bb4227`,a:`#762932`,h:`#fd7644`}),oi=D([`......w......`,`.....wwa.....`,`....wwaab....`,`...wwaaabb...`,`..wwaacaabb..`,`.wwaacccaabb.`,`..waacccaab..`,`...waacaab...`,`....waaab....`,`..g..wab..g..`,`..gg..a..gg..`,`.ggggggggggg.`,`..ddddddddd..`,`.aggggggggga.`,`ddddddddddddd`],{w:`#efffff`,a:`#74ffec`,b:`#21a5ac`,c:`#eefebe`,g:`#e6bb67`,d:`#284359`});function si(e,t,n,r,i){let[a,o,s,c]=ri[t];if(i%21==0){let i=ii[t],a=t===1?4:3;e.fillStyle=`#081a2444`,e.beginPath(),e.ellipse(n,r,19,6,0,0,Math.PI*2),e.fill(),e.drawImage(i,n-Math.floor(i.width*a/2),r-i.height*a+4,i.width*a,i.height*a)}else e.fillStyle=a+`63`,e.fillRect(n,r,10+i%9,3),e.fillStyle=s+`99`,[0,1,6].includes(t)?(e.fillRect(n+3,r-6,3,7),e.fillRect(n+8,r-3,3,5)):(e.fillRect(n+3,r-2,t===2?17:6,2),e.fillStyle=o,e.fillRect(n+9,r+1,5,3)),i%7==0&&(e.fillStyle=c+`bb`,e.fillRect(n,r-6,4,4),e.fillRect(n+9,r-9,3,3))}var ci=[`.........g
.....g..gy
.....yg.gy
.....gygyg
.....gggrr
....##gggg
...#bbaaaa
..#bfbaaaa
..#bbaaaaa
.#bbaaaaaa
.#aaa##aaa
#aaad#y#aa
#aaaa##aaa
#arraaaa##
#aaaaaaadd
.#daaaaadd
..#ddddddd
...#######`,`.##.......
.#b##.....
.#abg#...#
.#arbb###a
.#drdaabba
..#daabbab
.##aabaaaa
#baadddaad
.#abad#ryd
..#abd##ya
.#baaabbff
#baabbff##
.#aabbf###
..#dadfbbd
...#ddf#r#
....#dff##
.....##bbf
.......###`,`.........#
........#g
.......#gr
.#..#..#aa
#b##b#..#d
#abba#..#a
#bad#..##a
.#da#.#baa
..#da#agaa
..#da#d#yy
..#dd#da##
.#a##daagf
#a#..#dafa
.#.##a#ddd
..#aa#.#gg
.#dd#..#da
.#.#....##
.........#`,`.........g
....g...gy
....gg.gyg
....gggggr
...#bbbbbb
..#bffffff
..#bffffff
..#bf###ff
..#b#rrr##
..#b#ryr#b
...#b###b#
....#ffbf#
..##d#f#f#
.#ggad#bbb
#gbbad####
#bddadgggy
#ddaadrgyr
.###dddggg`,`.........f
..f...f.fb
..bf.fbfbb
..bffbbaab
...bbbaaaa
...#aaabbb
.f.#ad##ff
.bb#daaddd
.fbb#babfb
fbbaa#bafb
baaaa#dbab
aadad#ddbd
adaad##add
ddda#bb#da
#dd#baab#a
..#baad#da
..#dad#..#
..####....`,`.g......g.
.gr..r.grg
.ryr.rryrg
.#grgrggra
..#adarada
..#dadadaa
.g#daadgda
rgraad##gy
grdad#rr##
raadaaaadr
raadgaaf##
addaraf#rg
#daaafd#ry
.#dd#dadrr
..##daddaa
...#dggdda
....#rrddd
.....#####`,`..###.....
.#bba#....
#byyba##..
#by#yaaa##
#bbbaabbba
.#aaaabaag
..#adadaaa
..#ad##add
..#badyy##
...#aaabba
.##daabaff
#baaa#daaa
#baad#ddda
.#dd#baa#b
.#aa#bad#b
.#ba#da#.#
..###a#..#
....##....`,`..g......g
..yg....gy
..ggg..gya
...gag#gba
...#aagaba
...#dabgba
...#daagga
..##ddaaaa
.#ga##dddd
#gbaad#rry
#gaaad##dd
#agggaddag
#adddaddag
.#dd#addag
..##gaaddd
...#dagggg
...#ddaggr
...#######`,`.........b
....b...ba
...ba..bad
..ba..ba#.
.ba.#ba##.
.a.#ba####
#.baaabbba
#baabffffb
#dabffrrrf
#daafrr#ry
.#baafrrrf
..#baafffb
...#daabbb
..ba.###dd
..a...#bad
.......#ba
........#b
.........a`,`#........g
#b#.....gy
#ba#...gyr
#dab##ggra
.#daabgaar
..#ddaaaaa
..#aaarrar
.#baad##ag
#abadd#ry#
#baaad##ry
#ad#aafdd#
#a#.#afd#r
##.#daf#ry
..#addad#r
.#da##daad
.#d#..#dgg
.##....#dd
........##`],li=[[`#529be4`,`#a9faff`],[`#6684a5`,`#aecfdf`],[`#994970`,`#eb8a7e`],[`#625285`,`#d6c6ad`],[`#278ac8`,`#72def4`],[`#82333a`,`#ff8146`],[`#609239`,`#d2ed52`],[`#354b79`,`#889acc`],[`#803abe`,`#e27df6`],[`#85224e`,`#f15756`]];function ui(e){let[t,n]=li[e];return D(ci[e].split(`
`).map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#140f24`,d:`#352342`,a:t,b:n,r:`#fc473b`,g:`#f9a232`,y:`#fff077`,f:`#fff6de`})}var O=2*Math.PI,di=D([`....r..`,`...rr..`,`...ro.r`,`.r.oorr`,`.rroyor`,`rooyyor`,`roywwyo`,`.oywyo.`,`..oyo..`],{r:`#eb4735`,o:`#ff9431`,y:`#ffe369`,w:`#ffffdc`}),ea=[`#30e3c7`,`#ffb744`].map(e=>D([`...w...`,`..wwc..`,`.wllcc.`,`wllcccd`,`.lccdd.`,`..cdd..`,`...d...`],{w:`#fffcec`,l:`#bdffec`,c:e,d:`#155a68`}));function ta(e,t,n,r){let i=r?10:7;e.drawImage(ea[+r],Math.round(t)-i,Math.round(n)-i,i*2,i*2)}function k(e,t,n,r,i=0,a=O){e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,i,a),e.stroke()}function na(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<8;i++){let a=i%2?r*.24:r;e.lineTo(t+Math.cos(i*O/8)*a,n+Math.sin(i*O/8)*a)}e.closePath(),e.fill()}function ra(e,t,n,r){let i=n?`#ce8cff`:`#32f6df`,a=n?`#ffeaff`:`#eaffff`,o=n?3:6;if(e.globalAlpha*=Math.min(1,(1-r)*2.4),n&&e.scale(-1,1),e.rotate(-.7+2.6*(1-(1-r)**2)),k(e,t,i+`aa`,2),!n){k(e,t*.91,`#e5fff783`,1);for(let n=0;n<24;n++)e.rotate(O/24),e.fillStyle=n%4?`#abfff699`:`#ffe49f`,e.fillRect(t-4,-1,n%4?5:10,2)}for(let n=0;n<o;n++){e.rotate(O/o);let n=O/o*.9;e.beginPath(),e.arc(0,0,t-3,-n,0);for(let r=0;r<=14;r++){let i=r/14,a=-n*i,o=t-3-Math.min(18,t*.16)*(1-i);e.lineTo(o*Math.cos(a),o*Math.sin(a))}e.fillStyle=i+`85`,e.fill(),k(e,t-4,a,3,-n*.65,0);let r=Math.min(46,t*.46);e.save(),e.translate(t-9,0),e.rotate(2.91),e.drawImage(dr,-r*.2,-r*.68,r*.4,r),e.restore(),na(e,t-3,0,5,a)}}function ia(e,t,n,r,i,a){e.save(),e.translate(t,n),e.globalAlpha=Math.min(1,a*4),e.beginPath(),e.arc(0,0,r,0,O),e.fillStyle=`#ff591015`,e.fill(),k(e,r,`#ff924488`,2);for(let n=0;n<9;n++){let a=n*2.4+t,o=(i*1.8+n*.36)%1,s=r*(.28+n*.08),c=12+Math.sin(o*Math.PI)*11;e.drawImage(di,Math.cos(a)*s-c*.4,Math.sin(a)*s-c*.7-o*6,c*.8,c)}e.restore()}function aa(e,t){switch(t.kind){case 1:ra(e,t.radius,t.echo,1-t.life/.35);break;case 4:{let n=1-t.life/.32,r=t.radius*(1-(1-n)**3);e.globalAlpha*=1-n,k(e,r,`#ff5c2b`,9),k(e,r,`#fff1ac`,3);for(let t=0;t<10;t++){e.rotate(O/10);let n=r*(t%2?.62:.91);e.fillStyle=`#ff9838`,e.fillRect(n-18,-3,20,6),e.fillStyle=`#fff6b1`,e.fillRect(n,-2,7,4)}break}case 5:{let n=Math.hypot(t.b-t.x,t.a-t.y),r=Math.max(4,Math.ceil(n/18));e.rotate(Math.atan2(t.b-t.y,t.a-t.x)),e.globalAlpha*=Math.min(1,t.life*6),e.beginPath(),e.moveTo(0,0);for(let i=1;i<r;i++){let a=n*i/r,o=Math.sin(i*21+Math.floor(t.life*24)+t.x)*10;e.lineTo(a,o),i%4==2&&(e.lineTo(a+9,o*2),e.lineTo(a+16,o*2-2),e.moveTo(a,o))}e.lineTo(n,0),e.lineJoin=`round`,e.lineWidth=8,e.strokeStyle=`#945dff99`,e.stroke(),e.lineWidth=2.5,e.strokeStyle=`#e4ffff`,e.stroke(),na(e,n,0,11,`#fef8ff`);break}case`hit`:{let n=1-t.life/.17;e.globalAlpha*=1-n,e.rotate(t.angle);for(let t=-1;t<=1;t++)e.save(),e.rotate(t*.85),e.fillStyle=t?`#89fff4`:`#fffac7`,e.fillRect(3+n*22,-2,12*(1-n),4),e.restore();na(e,0,0,13*(1-n),`#fcffe6`);break}case`pulse`:{let n=1-t.life/.44;e.globalAlpha*=1-n,k(e,24+n*35,t.color,2);for(let r=0;r<8;r++){let i=O*r/8;na(e,Math.cos(i)*32,Math.sin(i)*24-n*38,5,t.color)}break}case`strike`:{let n=1-t.life/.23;if(e.globalAlpha*=1-n,e.rotate(t.angle),t.length)e.fillStyle=`#ffb6586b`,e.fillRect(-t.length,-t.r,t.length*2,t.r*2),e.fillStyle=`#ffedbe`,e.fillRect(-t.length,-3,t.length*2,6);else{k(e,t.r,`#ff8742`,6),t.inner&&k(e,t.inner,`#ffda82`,4);for(let r=0;r<12;r++)e.rotate(O/12),e.fillStyle=`#ffda82`,e.fillRect(t.inner+(t.r-t.inner)*n,-2,12,4)}}}}function oa(e,t,n,r){e.save(),e.rotate(t);for(let t=0;t<3;t++)e.rotate(O/3),k(e,n,r,2,0,1.42),na(e,n,0,5,r);e.restore()}var A=e=>document.querySelector(e),j=document.querySelector(`canvas`),M=j.getContext(`2d`),N=Math.PI*2,g,F,I,sa=()=>({w:g,h:F}),L=!1,ca=`qingyuan.intro.v1`;function la(){if(L){L=!1,A(`small`).hidden=!0,A(`small`).textContent=``;try{localStorage.setItem(ca,`1`)}catch{}}}var ua=()=>L;function da(){L||(A(`small`).textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动投刀`:`WASD 移动 · P 暂停`),j.width=innerWidth,j.height=innerHeight,I=Math.min(1.4,Math.max(.63,Math.min(j.width/650,j.height/600))),g=j.width/I,F=j.height/I,M.imageSmoothingEnabled=!1}da();function v(e,t,n,r,i){M.fillStyle=i,M.fillRect(Math.round(e),Math.round(t),n,r)}function z(e,t,n,r,i){M.fillStyle=i,M.beginPath(),M.ellipse(e,t,n,r,0,0,N),M.fill()}var eo=[[`..###..`,`..#W#..`,`###W###`,`#WWWWW#`,`###W###`,`..#W#..`,`..###..`],[`...W...`,`.WWWWW.`,`WAAWAAW`,`WAAWAAW`,`.WAAAW.`,`..WWW..`,`...W...`],[`...WW..`,`..WW...`,`..WW...`,`.WWWWW.`,`...WW..`,`..WW...`,`..W....`],[`...W...`,`.W.W.W.`,`..WWW..`,`WWWWWWW`,`..WWW..`,`.W.W.W.`,`...W...`]].map((e,t)=>D(e,{"#":m[t].color,A:m[t].color,W:`#fffbea`})),to=[[`#...........#`,`w#.........#w`,`wf#..g.g..#fw`,`wff##gag##ffw`,`.wfaagagaaaw.`,`.#agaaaaaga#.`,`.##w#aaa#w##.`,`#aa#r###r#aa#`,`.#aa#####aa#.`,`..#wf#f#fw#..`,`..#a#####a#..`,`.#dd#...#dd#.`],[`.......g.w...`,`........ggg..`,`......##.g...`,`....#ff#.....`,`...#aaaaa#...`,`..#awwaaga#..`,`.#awgaaagaa#.`,`.#aa##a##aa#.`,`.#ag#w#w#ga#.`,`.#adgagagad#.`,`..#dagggad#..`,`...#ddadd#...`,`....#####....`],[`.....#g#.....`,`....#aba#....`,`...#abaad#...`,`..#abaaaad#..`,`..#a#####a#..`,`.#a#bw#wb#a#.`,`.#a#######a#.`,`..#badgadb#..`,`g..#dagaad..g`,`.gggwwwwwggg.`,`..#aa#g#aa#..`,`.#da#...#ad#.`,`#dd#.....#dd#`]].map((e,t)=>D(e,{"#":`#221830`,a:[`#eba337`,`#fa442c`,`#a372f5`][t],w:`#fffbea`,d:`#493458`,b:`#e5acff`,f:`#ffe3a3`,r:`#ff411b`,g:`#ffd558`})),no=lr[0];function ro(e){let t=b[e].themeId,n=Math.round(420*j.clientHeight/j.clientWidth),r=document.createElement(`canvas`);r.width=420,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#08152c`),a.addColorStop(.48,b[e].ground),a.addColorStop(.69,b[e].accent),a.addColorStop(1,`#102d35`),i.fillStyle=a,i.fillRect(0,0,420,n);function o(e,t,n,r,a){i.fillStyle=a,i.fillRect(Math.floor(e),Math.floor(t),Math.ceil(n),Math.ceil(r))}for(let e=1;e<125;e++)o(e*137%420,e*e*31%Math.ceil(n*.47),1,1,`#fff7cb88`);let s=Math.min(41,n*.14);for(let e=3;e>=0;e--)i.beginPath(),i.arc(313,n*(n>590?.42:.36),s+e*6,0,N),i.fillStyle=e?`#ffe8ac12`:`#ffedba`,i.fill();for(let e=0;e<17;e++)o(e*71%420,n*(.3+e%6*.05),20+e%5*12,1+e%3,`#fbdca62b`);for(let e=0;e<4;e++)for(let t=0;t<420;t++){let r=n*(.46+e*.088+.068*Math.sin(t*.045+e*4)+.04*Math.cos(t*.094+e)+.013*Math.cos(t*.27)+.05*Math.cos((t-210)*.023));o(t,r,1,n,[`#507e84`,`#30596a`,`#183e50`,`#0a2837`][e])}let c=n*.605,l=`#103341`;for(let e=35;e<150;e++){let t=Math.max(0,Math.abs(e-93)-19);o(e,c+t*1.5+Math.sin(e*.35)*2,1,n,l)}i.save(),i.translate(93,c);let u=Math.min(1,n/420);i.scale(u,u),i.translate(-93,-c),o(82,c-54,23,60,l);for(let e=0;e<4;e++){let t=c-10-e*17,n=29-e*4;o(93-n*.58,t-14,n*1.16,17,l);for(let e=-n;e<=n;e++){let r=Math.round(10*(1-Math.abs(e)/n)**2+Math.max(0,Math.abs(e)-n+5)*.7);o(93+e,t-10-r,1,4,l),o(93+e,t-11-r,1,1,`#629194`)}for(let e=-1;e<=1;e++)o(92+e*6,t-6,2,4,`#ffd277`);for(let e of[-1,1])o(91+e*(n-4),t-7,3,5,`#ff8952`)}o(92,c-95,2,26,l),o(91,c-91,4,4,`#f5cd81`),i.restore();for(let e=0;e<15;e++)o(e*83%420,n*(.47+e*.013),22+e*3,2,`#9fdfcb29`);i.fillStyle=b[e].ground+`42`,i.fillRect(0,0,420,n);function d(e,t,n){o(e-1,t-n,2,n,`#071f29`);for(let r=0;r<8;r++){let i=(r+2)*n*.022;o(e-i,t-n+r*n*.105,i*2,n*.14,`#071f29`)}}for(let e=0;e<32;e++){let t=e*97%420;Math.abs(t-210)>90&&d(t,n*.84,n*(.13+e%9*.016))}for(let e=0;e<420;e++)o(e,n*.71+Math.abs(e-210)*.15+Math.sin(e*.12)*2,1,n,`#081e28`);for(let e=0;e<5;e++)o(168+e*4,n*.71+e*4,84-e*8,4,[`#82a49b`,`#37626a`,`#274955`,`#153440`,`#0b2531`][e]);let f=Math.min(5,Math.max(1,Math.floor(n*.25/no.height)));i.imageSmoothingEnabled=!1;let p=ii[t];for(let e of[-1,1])for(let t=0;t<4;t++){let r=210+e*(88+t*35),a=Math.round(f*(.55+t*.16));i.drawImage(p,r-a*6,n*.71+Math.abs(r-210)*.15+4-p.height*a,p.width*a,p.height*a)}i.save(),i.translate(210,Math.floor(n*.71));for(let e of[-1,1])i.save(),i.translate(e*f*14,-f*13),i.rotate(e*.32),i.drawImage(dr,-3*f,-8*f,6*f,15*f),i.restore();i.drawImage(no,-11*f,-no.height*f,no.width*f,no.height*f),i.restore(),M.setTransform(1,0,0,1,0,0),M.imageSmoothingEnabled=!1,M.drawImage(r,0,0,j.width,j.height)}var io=document.createElement(`canvas`),ao=``,oo=0,so=0;function co(e,t,n){let{p:r,map:i,en:a,loot:o,fx:s,warns:c,t:l,k:u,xp:d,need:f,l:p,boss:h,notice:P,until:_}=e;M.setTransform(I,0,0,I,0,0),M.save(),M.translate(Math.round(g/2-r.x),Math.round(F/2-r.y));let R=Math.floor(r.x-g/2),S=Math.floor(r.y-F/2),T=[i.themeId,i.ground,g,F].join(`/`);if(T!==ao||Math.abs(R-oo-304)>300||Math.abs(S-so-304)>300){oo=R-304,so=S-304,ao=T;let e=Math.ceil(g)+608,t=Math.ceil(F)+608;(io.width!==e||io.height!==t)&&(io.width=e,io.height=t);let n=io.getContext(`2d`);n.setTransform(1,0,0,1,-oo,-so),n.fillStyle=i.ground,n.fillRect(oo,so,e,t);for(let e=Math.floor(oo/56)-1;e<(oo+io.width)/56+1;e++)for(let t=Math.floor(so/56)-1;t<(so+io.height)/56+1;t++){let r=Math.abs(Math.sin(e*171+t*47+1)*78431)|0,a=e*56+r%41,o=t*56+r%31;r%4==0&&(n.fillStyle=`#0c243015`,n.beginPath(),n.ellipse(a,o,27,11,0,0,N),n.fill()),si(n,i.themeId,a,o,r)}}M.drawImage(io,oo,so),function(e,t,n,r,i,a,o){let s=[0,1,3,4,7].includes(t),c=t===2?85:12,l=t===4?42:s?18:-22,u=(e,t)=>(e%t+t)%t;e.save(),e.fillStyle=ri[t][3];for(let s=0;s<32;s++){let d=n*(.65+s%5*.1)+s*13,f=r-a/2+u(s*237+n*c+Math.sin(d)*12-r*.32,a),p=i-o/2+u(s*s*73+n*l-i*.32,o);e.globalAlpha=.32+.22*Math.sin(d),e.fillRect(Math.round(f),Math.round(p),t===2?10:3,t===5?5:2)}e.restore()}(M,i.themeId,l,r.x,r.y,g,F);for(let t of e.fires)ia(M,t.x,t.y,e.fireRadius,l,t.until-l);for(let e of s)(e.kind===1||e.kind===4||e.kind===`strike`)&&(M.save(),M.translate(e.x,e.y),c.length&&e.kind!==`strike`&&(M.globalAlpha=.54),aa(M,e),M.restore());if(e.trial===`guard`&&(z(0,0,24,24,`#63ffe866`),M.drawImage(oi,-23,-36+Math.round(Math.sin(l*3)*2),46,59),v(-24,28,48,5,`#20152f`),v(-24,28,e.stone*4,5,`#67ffe6`)),e.chest){M.save(),M.translate(e.chest.x,e.chest.y);for(let e=0;e<4;e++){let t=(e/4+l*.8)%1;v(Math.sin(e*7+t)*23,-9-t*28,3,3,`#ffea83`)}z(0,10,23,7,`#16232499`),M.drawImage(ai,-23,-21,46,36),M.restore()}for(let t of c){let n=1-t.life/t.duration;M.save(),M.translate(t.x,t.y),M.rotate(t.angle),M.lineWidth=2,M.strokeStyle=`#ffe9c3`,M.fillStyle=e.castId>=10?`#c343ff70`:`#ff253964`,M.beginPath(),t.length?M.rect(-t.length,-t.r,t.length*2,t.r*2):(M.arc(0,0,t.r,0,N),t.inner&&(M.moveTo(t.inner,0),M.arc(0,0,t.inner,0,N,!0))),M.fill(`evenodd`),M.stroke(),M.clip(`evenodd`),M.fillStyle=t.life<.22?`#ffd76dca`:`#ff602697`,t.length?M.fillRect(-t.length,-t.r*n,t.length*2,t.r*2*n):(M.beginPath(),M.arc(0,0,t.inner+(t.r-t.inner)*n,0,N),M.fill()),M.restore()}for(let e of o)Math.abs(e.x-r.x)>g/2+24||Math.abs(e.y-r.y)>F/2+24||(z(e.x,e.y,8,8,`#48fdda44`),ta(M,e.x,e.y,e.v>=5));for(let t of e.bolts){for(let e=1;e<=3;e++)z(t.x-t.dx*e*7,t.y-t.dy*e*7,7-e,7-e,`#d893ff88`);z(t.x,t.y,10,10,`#cc89ff88`),z(t.x,t.y,6,6,`#f5caff`)}for(let n of a){let r=n.special;if(r&&r.wind>0){if(M.save(),M.translate(n.x,n.y),M.rotate(Math.atan2(r.dy,r.dx)),M.strokeStyle=r.kind===2?`#e8bcff`:`#ffd682`,M.lineWidth=2,M.fillStyle=`#ff482c55`,r.kind===1)M.beginPath(),M.arc(0,0,100,0,N),M.fill(),M.stroke(),z(0,0,100*(1-r.wind/.9),100*(1-r.wind/.9),`#ff643e77`);else{let e=r.kind===0?28:16,t=r.kind===0?320:600;r.kind===2&&(M.fillStyle=`#a855ff55`),M.fillRect(0,-e,t,2*e),M.setLineDash([7,6]),M.strokeRect(0,-e,t,2*e)}M.restore()}let i=n.r;if(n.type===3&&(z(n.x,n.y,52,52,`#ff522744`),M.save(),M.translate(n.x,n.y),oa(M,l*(e.rage?3:1),57,e.rage?`#ff6840`:`#ffd269`),M.restore()),r&&r.dash>0){M.save(),M.translate(n.x,n.y),M.rotate(Math.atan2(r.dy,r.dx));for(let e=-1;e<=1;e++)v(-42-Math.abs(e)*9,e*8,38,3,`#ffe5a288`);M.restore()}z(n.x,n.y+i*.7,i,5,`#11202788`),M.globalAlpha=n.hit>0?.55:1;let a=Math.abs(Math.sin(l*(n.type===1?10:5)+n.x*.02)),o=Math.round(i*(n.type===3?1.12:1.24)),s=Math.round(o*(.94+a*.09));M.drawImage(r?to[r.kind]:t[n.type],Math.round(n.x-o),Math.round(n.y+i-s*2-a*4),o*2,s*2),n.type===2&&(v(n.x-20,n.y-46,40,5,`#160c27`),v(n.x-19,n.y-45,38*n.hp/n.max,3,`#ffcb62`)),M.globalAlpha=1,n.type<2&&e.field.until[3]>l&&(v(n.x-i,n.y-i,2*i,2*i,`#85dbff66`),M.drawImage(eo[3],n.x-7,n.y-i-9,14,14))}for(let t of e.field.drops){let e=m[t.kind].color,n=t.y+Math.sin(l*4)*3;M.globalAlpha=t.expires-l<5?.7+.3*Math.sin(l*10):1,M.save(),M.translate(t.x,n),oa(M,-l,20,e),M.restore(),z(t.x,n,18,18,e+`44`),z(t.x,n,14,14,e),z(t.x,n,12,12,`#102638`),M.drawImage(eo[t.kind],Math.round(t.x-10),Math.round(n-10),21,21),M.globalAlpha=1}for(let[t,n,i]of[[e.field.until[2],`#ffb947`,1],[e.rangeUntil,`#a1dcff`,-1]])if(t>l)for(let e=0;e<3;e++)v(r.x+i*(21+e*3),r.y+12-(l*40+e*14)%42,3,6,n);e.field.until[1]>l&&(M.strokeStyle=`#60ffce`,M.lineWidth=3,M.beginPath(),M.arc(r.x,r.y-3,31,0,N),M.fillStyle=`#52ffd824`,M.fill(),M.stroke()),z(r.x,r.y+20,24,7,`#08252d99`),M.save(),M.translate(r.x,r.y);let x=e.swords.length>0;M.scale(x&&!r.walk&&Math.sign(Math.cos(e.swords[0].angle))||r.face,1);let ee=l*(r.walk?13:3);M.translate(0,Math.round(Math.sin(ee)*1.5)),M.save(),M.translate(19,-5),M.rotate(.38),e.swords.length||M.drawImage(ni,-8,-20,16,40),M.restore(),r.inv>0&&Math.sin(l*38)>0&&(M.globalAlpha=.55),M.drawImage((x?ur:lr)[Math.floor(ee)%(r.walk?lr.length:2)],-22,-37,46,58),M.restore();for(let e of s)if(e.kind!==1&&e.kind!==4&&e.kind!==`strike`){if(M.save(),M.translate(e.x,e.y),e.kind===6){let t=1-(e.life/.32)**2,n=(r.x-e.x)*t,i=(r.y-e.y)*t;M.strokeStyle=`#65ffdc99`,M.lineWidth=2,M.beginPath(),M.moveTo(n*.84,i*.84),M.lineTo(n,i),M.stroke(),v(n-3,i-3,6,6,`#abffea`)}if(e.kind===3){M.globalAlpha=e.life/.17,M.rotate(.35);for(let e=0;e<4;e++)M.rotate(N/4),v(3,-2,26,4,`#ffb02e`),v(2,-1,20,2,`#ffffbc`)}(e.kind===5||e.kind===`hit`||e.kind===`pulse`)&&aa(M,e),e.kind===0&&(M.rotate(e.a),M.globalAlpha=e.life/.32,v((.32-e.life)*100,0,10,4,`#ffdc8c`),v((.32-e.life)*100,0,4,3,`#fffbea`)),M.restore()}for(let t of e.swords)M.save(),M.translate(t.x,t.y),M.rotate(t.angle+Math.PI/2),M.drawImage(ni,-8,-20,16,40),M.restore();M.textAlign=`center`,M.lineJoin=`round`;for(let e of r.numbers){let t=.62-e.life,n=e.y-64*t;M.globalAlpha=Math.min(1,e.life*4),M.font=`900 `+(e.crit?23+Math.round(9*Math.max(0,1-t*7)):16)+`px system-ui`,M.fillStyle=e.crit?`#ffda51`:`#fffbe7`,M.strokeStyle=e.crit?`#79350e`:`#162234`,M.lineWidth=4;let r=e.n+(e.crit?`!`:``);M.strokeText(r,e.x,n),M.fillText(r,e.x,n)}if(M.restore(),M.save(),M.setTransform(1,0,0,1,0,0),M.font=`bold 13px system-ui`,e.chest){let t=(e.chest.x-r.x)*I,n=(e.chest.y-r.y)*I,i=j.width/2,a=j.height/2,o=Math.abs(t)>i||Math.abs(n)>a,s=Math.max(1,Math.abs(t)/Math.max(1,i-51),Math.abs(n)/Math.max(1,a-(n<0?163:94))),c=Math.ceil(e.chest.expires-l);M.save(),M.textAlign=`center`,o?(M.translate(i+t/s,a+n/s),v(-43,-21,86,42,`#101c2cf2`),M.save(),M.translate(-28,0),M.rotate(Math.atan2(n,t)),M.fillStyle=`#ffda74`,M.beginPath(),M.moveTo(10,0),M.lineTo(-7,-8),M.lineTo(-3,0),M.lineTo(-7,8),M.fill(),M.restore(),M.fillStyle=`#ffdf8b`,M.fillText(`宝箱`,10,-4)):(M.translate(Math.max(42,Math.min(j.width-42,i+t)),a+n+(n+a<150?22*I+14:-22*I-14)),v(-39,-11,78,22,`#101c2cdd`)),M.fillStyle=c<=5?`#ff9778`:`#ffe69d`,M.font=`bold 12px system-ui`,M.fillText(c+`秒后消失`,o?11:0,o?13:4),M.restore()}let W=0;if(e.rangeUntil>l){let t=j.height-40-W++*30;v(10,t,91,26,`#071c29dc`),M.fillStyle=`#ffe69d`,M.fillText(`范围 `+Math.ceil(e.rangeUntil-l)+`s`,20,t+18)}if(e.field.until.forEach((e,t)=>{if(e<=l)return;let n=j.height-40-W++*30;v(10,n,91,26,`#071c29dc`),M.fillStyle=m[t].color,M.fillText(m[t].name+` `+Math.ceil(e-l)+`s`,20,n+18)}),M.restore(),r.combo>=2){M.save(),M.setTransform(1,0,0,1,0,0);let e=j.width-126,t=j.height-67;v(e,t,110,44,`#071c29dd`),M.fillStyle=r.combo>=50?`#ffac54`:`#ffe299`,M.font=`bold 16px system-ui`,M.textAlign=`center`,M.fillText(r.combo+` 连斩`,e+55,t+23),v(e+8,t+32,94*(r.comboEnd-l)/3,4,`#6df4cc`),M.restore()}A(`#level`).textContent=`Lv.`+p;let te=`生命 ${r.hp} / ${r.max}`,ne=A(`#life`);ne.textContent!==te&&(ne.textContent=te),A(`#hp`).style.width=r.hp/r.max*100+`%`;let re=e.maxed?`已满级`:`经验 ${d} / ${f}`,ie=A(`#xp-value`);ie.textContent!==re&&(ie.textContent=re),A(`#xp`).style.width=e.maxed?`100%`:Math.min(100,d/f*100)+`%`,A(`#kills`).textContent=String(u),A(`#banner`).hidden=l>=_||n!=`run`,A(`#banner`).textContent=P||``,A(`#boss`).hidden=!h||n==`end`,h&&(A(`#boss span`).textContent=(e.endless?`第 `+(e.cleared+1)+` 轮`:i.king)+(e.showdown?` · 决战`:e.rage?` · 狂暴`:``)+`　`+Math.ceil(Math.max(0,h.hp))+` / `+h.max,A(`#cast`).textContent=c.length?at[e.castId]+` · `+Math.min(...c.map(e=>e.life)).toFixed(1)+`s`:`追击中`,A(`#boss em`).style.width=Math.max(0,h.hp/h.max*100)+`%`);let ae=Math.max(0,Math.ceil((e.trial?60:180)-l));if(e.trial&&(A(`#stage`).textContent=e.trial===`hunt`?`限时歼灭 · `+u+`/100`:`灵石耐久 · `+e.stone+`/12`),e.endless&&(A(`#stage`).textContent=`无尽试炼 · 第 `+(e.cleared+1)+` 轮`),A(`#time`).textContent=e.endless?Math.floor(l/60)+`:`+String(Math.floor(l%60)).padStart(2,`0`):e.duel?l.toFixed(1)+` 秒`:h?`首领战`:`0`+Math.floor(ae/60)+`:`+String(ae%60).padStart(2,`0`),L){let e=A(`small span`),t=l<4?innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 小刀自动攻击`:`WASD 移动 · 小刀自动攻击`:l<8?`靠近青色晶石，拾取经验`:`升级时从三张卡中选一项`;e.textContent!==t&&(e.textContent=t)}A(`small`).hidden=l>(L?12:7)||n!=`run`||!A(`small`).textContent}var lo=`qingyuan.sound.v1`,uo=`qingyuan.volume.v1`,B=!0,es=75;function ts(){return es}try{let e=Number(localStorage.getItem(uo)??75);Number.isInteger(e)&&e>=0&&e<=100&&(es=e),B=localStorage.getItem(lo)!==`off`}catch{}var V,H,ns,rs=new Map,is={critical:.19,combo:.45,threat:.4,dash:.25,bolt:.24,stone:.35,smash:.24,stage:.1,shot:.16,impact:.16,blast:.32,echo:.2,chain:.32,slash:.32,xp:.21,warning:.38,elite:.35,pickup:.24,kill:.2,hurt:.24},as;function os(){if(B&&window.AudioContext)try{if(!V){let e=new AudioContext;H=e.createGain(),(as=e.createGain()).connect(H),H.gain.value=es*.006;let t=e.createDynamicsCompressor();t.threshold.value=-17,t.knee.value=9,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,H.connect(t).connect(e.destination),ns=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let n=ns.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;V=e}V.state!==`running`&&V.resume().catch(()=>{})}catch{B=!1}}function U(e){let t=V;if(!B||!t||document.hidden||t.state!==`running`)return;let n=t.currentTime;if(n-(rs.get(e)??-1)<(is[e]??.05))return;rs.set(e,n),ls=!0,(e===`warning`||e===`rage`||e===`threat`)&&(as.gain.cancelAndHoldAtTime?as.gain.cancelAndHoldAtTime(n):as.gain.cancelScheduledValues(n),as.gain.linearRampToValueAtTime(.28,n+.015),as.gain.setValueAtTime(.28,n+.42),as.gain.linearRampToValueAtTime(1,n+.65));let r=[`shot`,`slash`,`kill`,`xp`,`critical`,`impact`,`chain`,`blast`,`echo`,`combo`].includes(e)?as:H;function i(e,i,a,o,s=0,c=!1){let l=n+s,u=t.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(o,l+Math.min(.02,a*.15)),u.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(r);let d=c?t.createBufferSource():t.createOscillator(),f;if(`buffer`in d){d.buffer=ns;let e=t.createBiquadFilter();e.type=`bandpass`,e.Q.value=1.2,d.connect(e).connect(u),f=e.frequency}else d.connect(u),f=d.frequency;f.setValueAtTime(e,l),f.exponentialRampToValueAtTime(i,l+a),d.start(l),d.stop(l+a)}switch(e){case`sort`:for(let e=0;e<3;e++)i(960+e*210,530,.06,.085,e*.045);break;case`stage`:case`reroll`:i(420,1800,.13,.19,0,!0),i(1700,400,.14,.12,.065,!0);break;case`pause`:i(560,220,.14,.11);break;case`resume`:i(260,670,.14,.09);break;case`speed`:i(450,1320,.095,.08);break;case`select`:i(490,1240,.12,.09),i(1780,1730,.28,.055,.035);break;case`equip`:i(370,120,.095,.18),i(2300,1530,.14,.15,.03,!0);break;case`lock`:i(660,230,.056,.11),i(420,180,.065,.14,.054);break;case`forge`:i(140,60,.22,.25),i(2700,1100,.24,.25,0,!0),i(1750,1690,.5,.115,.05),i(3180,3140,.34,.04,.06);break;case`scrap`:for(let e=0;e<4;e++)i(2100-e*270,320,.14,.17,.045*e,!0);break;case`reward`:case`spend`:for(let t=0;t<(e===`reward`?4:2);t++)i(2080-t*95,1800-t*92,.15,.07,.05*t),i(3500,2e3,.06,.1,.05*t,!0);break;case`error`:i(235,125,.18,.13),i(200,115,.15,.095,.11);break;case`sweep`:i(2400,180,.35,.26,0,!0),i(1580,1510,.34,.085,.16);break;case`heal`:i(390,910,.26,.1),i(1300,1400,.18,.05,.1);break;case`shield`:i(152,420,.23,.16),i(1230,1190,.45,.06,.025);break;case`freeze`:i(3500,570,.5,.2,0,!0),i(1870,1880,.37,.075);break;case`frenzy`:i(130,380,.24,.18),i(380,2400,.31,.19,.03,!0);break;case`critical`:i(2250,430,.11,.17,0,!0),i(760,310,.085,.07);break;case`combo`:i(170,65,.25,.19),i(770,1560,.24,.08,.04);break;case`threat`:i(270,600,.23,.13),i(480,380,.18,.07,.12);break;case`dash`:i(2300,100,.34,.27,0,!0);break;case`bolt`:i(1280,350,.19,.08),i(2200,480,.2,.13,0,!0);break;case`stone`:i(270,86,.31,.23),i(2200,800,.3,.14,0,!0);break;case`smash`:i(105,32,.38,.29),i(820,95,.3,.3,0,!0);break;case`appear`:i(1530,1520,.42,.085),i(1840,1790,.31,.06,.12);break;case`round`:i(360,1060,.34,.14),i(2070,1700,.33,.05,.12);break;case`impact`:i(330,110,.09,.08),i(2300,710,.06,.09,0,!0);break;case`chain`:for(let e=0;e<3;e++)i(4100-e*640,750,.09,.18,e*.043,!0);break;case`blast`:i(120,42,.32,.22),i(970,130,.38,.24,0,!0);break;case`echo`:i(510,3300,.18,.14,0,!0),i(1620,940,.18,.041,.03);break;case`warning`:i(490,860,.23,.22),i(1640,1430,.28,.09,.06),i(1450,1250,.22,.12,.04,!0);break;case`rage`:i(165,50,.58,.42),i(120,440,.46,.4,0,!0),i(360,72,.32,.22,.14,!0);break;case`elite`:i(220,54,.28,.32),i(900,190,.23,.34,0,!0),i(1650,1300,.27,.055,.05);break;case`chest`:i(280,100,.11,.26,0,!0),i(1140,1120,.43,.14,.05),i(2490,2440,.32,.06,.09);break;case`click`:i(760,410,.065,.12);break;case`shot`:i(1900,480,.14,.14,0,!0),i(940,540,.086,.032,.018);break;case`slash`:i(2700,190,.29,.26,0,!0),i(190,75,.16,.12,.035),i(1220,740,.19,.052);break;case`kill`:i(300,75,.1,.115);break;case`hurt`:i(190,45,.31,.36),i(940,90,.22,.28,0,!0);break;case`xp`:i(820,1160,.09,.046);break;case`pickup`:i(630,1260,.17,.14),i(1770,1760,.28,.065,.08);break;case`start`:i(230,2100,.35,.24,0,!0),i(920,913,.45,.09,.1);break;case`boss`:i(135,42,.85,.48),i(800,100,.48,.33,0,!0);break;case`awaken`:i(310,1850,.32,.17),i(2020,1680,.46,.11,.09);break;case`upgrade`:i(520,1350,.24,.17),i(1560,1550,.48,.12,.12);break;case`win`:i(380,1200,.32,.18),i(1050,1045,.85,.21,.16),i(2100,2090,.64,.09,.17);break;case`loss`:i(360,70,.85,.28),i(780,120,.46,.25,0,!0)}}var ss=()=>B?`音效 · 开`:`音效 · 关`;function cs(){B=!B;try{localStorage.setItem(lo,B?`on`:`off`)}catch{}os(),V&&H.gain.setTargetAtTime(B?es*.006:0,V.currentTime,.008),B&&U(`click`)}for(let e of[`pointerdown`,`touchend`,`keydown`,`click`])document.addEventListener(e,os,{capture:!0,passive:!0});var ls=!1;document.addEventListener(`click`,()=>{ls=!1},!0),document.addEventListener(`click`,e=>{!ls&&e.target instanceof Element&&e.target.closest(`button`)&&U(`click`)}),document.addEventListener(`visibilitychange`,()=>{V&&H.gain.setTargetAtTime(document.hidden||!B?0:es*.006,V.currentTime,.012)});var us=`qingyuan.ambience.v1`,ds=!0;try{ds=localStorage.getItem(us)!==`off`}catch{}var ec=()=>`环境声 · `+(ds?`开`:`关`),tc=[[520,.12,.039],[310,.095,.049],[850,.17,.037],[220,.08,.055],[1150,.135,.035],[125,.21,.065],[405,.09,.04],[650,.15,.042],[930,.11,.034],[165,.16,.061]],nc,rc;function ic(e){rc?.(),rc=void 0;let t=V;if(!t||!B||!ds||e===void 0||document.hidden)return;let[n,r,i]=tc[e];if(!nc){nc=t.createBuffer(1,t.sampleRate*4,t.sampleRate);let e=nc.getChannelData(0),n=319;for(let t=0;t<e.length;t++)n=Math.imul(n,1664525)+0x3c6ef35f>>>0,e[t]=n/0x80000000-1}let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=nc,a.loop=!0,o.type=`bandpass`,o.frequency.value=n,o.Q.value=.7;let c=t.createOscillator(),l=t.createGain();c.frequency.value=r,l.gain.value=n*.35,c.connect(l).connect(o.frequency),s.gain.value=0,s.gain.setTargetAtTime(i,t.currentTime,.24),a.connect(o).connect(s).connect(H),a.start(),c.start(),rc=()=>{s.gain.setTargetAtTime(0,t.currentTime,.025),a.stop(t.currentTime+.15),c.stop(t.currentTime+.15)}}var ac=[`看到脚下红圈后，沿任一方向跑出边界。`,`向长条的两侧移动，沿着长条跑很难躲开。`,`落点排成一线，向队列侧面移动。`,`躲开中心圆，停在外环内侧的空隙。`,`沿斜线移动，同时离开横竖两条红带。`,`避开中心，朝外围两处落点之间的空隙走。`,`从花瓣之间穿出，别停在中央。`,`沿两条斜线之间的空隙离开交叉点。`,`站在两条红环之间，等红环消退。`,`斜向离开中心，在外环内侧停下。`,`横向离开中线，停在两条红带之间。`,`先出中心圈，再停在第一条红环内侧。`,`沿两条红带的夹角向外跑，避开交叉点。`];function oc(e,t=T(e).zones){let n=t.map(({x:e,y:t,angle:n,r,length:i,inner:a})=>{if(i)return`<rect x="${e-i}" y="${t-r}" width="${i*2}" height="${r*2}" transform="rotate(${n*180/Math.PI} ${e} ${t})"/>`;let o=n=>`M${e-n},${t} a${n},${n} 0 1,0 ${2*n},0 a${n},${n} 0 1,0 ${-2*n},0`;return`<path fill-rule="evenodd" d="${o(r)+(a?o(a):``)}"/>`}).join(``),r=[0,Math.PI/2,Math.PI/4,Math.PI/5,Math.PI/6].flatMap(e=>[106,80,145,65,125,170].map(t=>({x:Math.cos(e)*t,y:Math.sin(e)*t}))).find(e=>t.every(t=>!p(t,e))&&Array.from({length:8},(t,n)=>({x:e.x+12*Math.cos(n*Math.PI/4),y:e.y+12*Math.sin(n*Math.PI/4)})).every(e=>t.every(t=>!p(t,e)))),i=r?`<circle cx="${r.x}" cy="${r.y}" r="12" fill="#78ffce" stroke="#103e32" stroke-width="4"/>`:``,a=Math.max(210,...t.filter(e=>!e.length).map(e=>Math.abs(e.y)+e.r+12)),o=Math.max(330,a*1.3);return`<svg class="attackMap" aria-label="${at[e]}预警示意" viewBox="${-o} ${-a} ${o*2} ${a*2}" role="img"><g fill="#ff62495c" stroke="#ff9c82" stroke-width="3">${n}</g><circle r="10" fill="#fff" stroke="#102232" stroke-width="3"/>${i}</svg>`}function sc(e,t,n){let r=T(t),i=r.player;e.innerHTML=`<div class="manual drill"><h2>${at[t]} · 躲避练习</h2>
 <p>点击落脚点或用 WASD、方向键移动</p>
 ${oc(t,r.zones)}
 <div class="legend"><b>绿点为建议位置</b>　以脚下白点判定</div>
 <p class="tip" role="status">准备</p><p>${ac[t]}</p>
 <button id="again">重新练习</button><button id="backGuide">返回图鉴</button></div>`;let a=e.querySelector(`svg`),o=a.viewBox.baseVal,s=a.querySelector(`circle`);a.insertAdjacentHTML(`beforeend`,`<image href="${lr[0].toDataURL()}" width="74" height="74" x="-37" y="-69"/>`);let c=a.querySelector(`image`);a.append(s),s.setAttribute(`r`,`6`);let l=Array.from(a.querySelector(`g`).children),u=e.querySelector(`.tip`),d=new AbortController,{signal:f}=d,p=0,m=performance.now(),h=1.5,P,_=new Set,R=()=>{d.abort(),cancelAnimationFrame(p)};e.addEventListener(`close`,R,{signal:f}),e.querySelector(`#again`).onclick=()=>{R(),sc(e,t,n)},e.querySelector(`#backGuide`).onclick=()=>{R(),n()},a.onpointerdown=e=>{let t=a.getScreenCTM();t&&(P=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse()))},window.addEventListener(`keydown`,e=>{[`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.code)&&(e.preventDefault(),P=void 0,_.add(e.code))},{signal:f}),window.addEventListener(`keyup`,e=>_.delete(e.code),{signal:f}),window.addEventListener(`blur`,()=>_.clear(),{signal:f}),document.addEventListener(`visibilitychange`,()=>{m=performance.now(),_.clear()},{signal:f});let S=(e,t)=>Number(_.has(e)||_.has(t));function x(t){if(!e.open)return R();let n=Math.max(0,(t-m)/1e3);if(m=t,document.hidden){p=requestAnimationFrame(x);return}if(h>0){if((h-=n)>0){u.textContent=`准备 · `+Math.ceil(h)+` 秒`,p=requestAnimationFrame(x);return}n=-h,U(`warning`)}let a=P?.x??i.x+1e3*(S(`KeyD`,`ArrowRight`)-S(`KeyA`,`ArrowLeft`)),d=P?.y??i.y+1e3*(S(`KeyS`,`ArrowDown`)-S(`KeyW`,`ArrowUp`)),f=(e,t)=>Math.max(-t+14,Math.min(t-14,e)),_=r.step(n,f(a,o.width/2)-i.x,f(d,o.height/2)-i.y);for(let e of[c,s])e.setAttribute(`transform`,`translate(${i.x} ${i.y})`);if(_){let e=_===`safe`;return u.textContent=e?`成功躲避 · 全部落点已避开`:`被击中 · 试试绿点附近`,U(e?`upgrade`:`hurt`),e&&l.forEach(e=>e.setAttribute(`opacity`,`0.15`)),R()}let T=1/0;r.zones.forEach((e,t)=>{e.life<=0?l[t].setAttribute(`opacity`,`0.15`):(T=Math.min(T,e.life),l[t].setAttribute(`fill-opacity`,String(1-e.life/e.duration*.7)))}),u.textContent=`距下一击 `+T.toFixed(1)+` 秒`,p=requestAnimationFrame(x)}p=requestAnimationFrame(x)}var cc={damage:`M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,delay:`M2 6h8M2 10h5M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,radius:`M12 2v5m0 10v5M2 12h5m10 0h5M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M11 12h2`,count:`M12 21V3l-2 4m2-4 2 4M8 18 3 7l4 2M16 18l5-11-4 2`,speed:`M2 8h12a3 3 0 1 0-3-3M5 12h14a2 2 0 1 0-2-2M2 16h11a3 3 0 1 1-3 3`,pickup:`M5 4v10a7 7 0 0 0 14 0V4h-4v10a3 3 0 0 1-6 0V4ZM5 9h4m6 0h4`,crit:`M12 2l2 7 7-4-5 7 6 4-8-1-2 7-2-7-8 1 6-4-5-7 7 4Z`,hp:`M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5ZM8 12h8m-4-4v8`,lightning:`M14 2 4 14h7l-1 8 10-13h-7Z`,fire:`M10 2c1 7-7 8-5 15 2 7 14 6 14-3l-2-6-2 4Q15 5 10 2ZM12 13q-6 7 0 8 5 0 0-8Z`,wind:`M4 13A8 8 0 1 1 8 19M2 8l2 5 5-2M7 16q12-10 9-4l-5 5`,shield:`M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6`},lc=[`#8bdcff`,`#ffad79`,`#77ebca`];function uc([,,e,t,{name:n,stat:a,before:o,after:s}],{p:c,l}){let u=s-o,d={damage:[`基础攻击`,l<5?`提高小刀伤害`:`小刀和已学技能伤害一起提升`],delay:[`间隔（毫秒）`,`小刀冷却缩短 `+Math.round(-u/o*100)+`%`],radius:[c.ranks[2]?`剑阵基础半径`:`小刀基础射程`,c.ranks[2]?`同步扩大小刀与其他技能范围`:`扩大小刀与技能范围，不开启剑阵`],count:[`每轮小刀`,`每把小刀攻击一个不同目标`],speed:[`移动速度`,`加快移动，便于躲避预警`],pickup:[`吸取范围`,`吸取更远的经验和道具，不含宝箱`],crit:[`暴击率`,`暴击造成双倍伤害，上限 80%`],hp:[`当前生命`,`立即恢复 `+u+` 点，不增加生命上限`]}[a],f=e=>a===`radius`&&!c.ranks[2]?220+(e-94)/2:a===`delay`?Math.round(e*1e3):a===`crit`?+(e*100).toFixed(1)+`%`:e,p;return l>=5&&t&&!c.combos.learned.has(t.id)&&(p=c.ranks[i.indexOf(t)]>0?(l>=10?`选后激活`:`10 级激活`)+t.name:`可搭配`+t.name),{name:l<5?{剑锋:`刀锋`,疾剑:`快刀`,踏风:`移速`,聚灵:`拾取`,剑意:`暴击`,回春:`恢复`}[n]??n:a===`radius`&&!c.ranks[2]?`攻击范围`:n,tag:r[e],icon:a,color:er[e],metric:d[0],value:f(o)+` → `+f(s),detail:d[1],note:p}}function dc({p:e,l:t,radius:n,chainRange:r,fireRadius:a},o){let{id:s,name:c,cards:l}=i[o],u=e.ranks[o]+1,d=e.combos.learned.has(s),f=e.combos.active.has(s),p=o===0&&e.delay<=.12||o===2&&e.radius>=290?l[1]:l[0],m=f?`组合已激活`:d?t>=10?`选后激活组合`:`10 级自动激活`:`还需`+p,h=[[`每发射 3 轮`,`最多 `+u*3+` 跳`,`弹射距离 ${r}，每跳造成攻击力的 100%`,`弹射上限再加 2 跳`],[`小刀击杀时`,`范围爆炸`,`爆炸半径 ${a}，造成攻击力的 `+u*60+`% 伤害`,`留下 2 秒火域，每半秒造成攻击力的 30% 伤害`],[e.ranks[2]?`剑阵发动后`:`开启剑阵`,`追加 `+u+` 斩`,`半径 ${n}，近敌触发剑阵，追加斩击每次 100%`,`追加斩击对精英和首领增伤 30%`]][o];return{name:c,tag:`第 `+u+` 重`,color:lc[o],icon:s,metric:h[0],value:h[1],detail:h[2],note:m,bonus:h[3]}}function el(e,t,n,r){let i=document.querySelector(`#forge`);function a(o=``){se(e);let s=le(e,t),c=n?ie(e).map(({name:e,count:t,goal:n,gold:r,done:i})=>({label:e+` `+t+`/`+n,reward:r+` 金币`,done:i,ready:t>=n})):dn.map((n,r)=>({label:(r+1)*10+` 星`,reward:n,done:!!(e.chapters[t]&1<<r),ready:s>=(r+1)*10}));i.innerHTML=(n?`<h2>每日任务</h2><p>本机午夜重置 · 修改系统时间会影响进度</p>`:`<h2>第 `+(t+1)+` 章 · ★ `+s+`/30</h2><progress value="`+s+`" max="30"></progress>`)+c.map(({label:e,reward:t,done:r,ready:i},a)=>(n&&a===3?`<h2>永久成就</h2>`:``)+`<div class="prizeRow"><span>`+e+`<br><b>`+t+`</b></span><button data-prize="`+a+`" `+(r||!i?`disabled`:``)+`>`+(r?`已领取`:i?`领取`:`未达成`)+`</button></div>`).join(``)+`<p role="status">`+o+`</p><button id="closeProgress">返回</button>`,i.querySelectorAll(`[data-prize]`).forEach((i,o)=>{i.onclick=()=>{let i=n?ln(e,o):de(e,t,o);U(i?`reward`:`error`),r(),a(i?`已领取 `+c[o].reward:`未领取，请检查进度、库存或本地存储`)}}),i.querySelector(`#closeProgress`).onclick=()=>i.close()}a(),i.showModal()}var tl=`<svg class="pixel-art" aria-hidden="true" viewBox="0 0 32 32" style="stroke:none" shape-rendering="crispEdges"><path fill="#4e2b26" d="M8 3h6v2h4V3h6v4h-2v4h2v3h3v4h2v9h-3v2H6v-2H3v-9h2v-4h3v-3h2V7H8z"/><path fill="#c27325" d="M10 5h3v2h6V5h3v2h-2v5h2v3h3v4h2v7H5v-7h2v-4h3v-3h2V7h-2z"/><path fill="#f9b937" d="M11 12h9v3h3v4h2v4H7v-5h2v-3h2z"/><path fill="#ffe990" d="M10 15h3v2h-3v2H8v-2h2zM14 16h5v2h2v4h-2v2h-5v-2h-2v-4h2z"/><path fill="#bc6923" d="M15 19h3v2h-3z"/><path fill="#ee6046" d="M10 9h12v3H10z"/></svg>`;function nl({gold:e,diamonds:t}){return`<div class="wallet"><b>金币 ${e}</b><b class="diamonds">◆ 钻石 ${t}</b></div>`}var y={enabled:!1,auto:`off`,invincible:!1};function rl(e){return`⚡ ${un(e)}/100`}function il(e,t,n){let r=document.querySelector(`#forge`),i=t.items.find(t=>t.on&&t.slot===e),a=t.mats[e],o=`该部位未穿戴装备`;if(i){let n=rt(i);if(o=_(i)+` Lv.`+i.level,n){let r={...i,grade:i.grade+1},c=e===3?`%`:``,l=[n.gold>t.gold?`${n.gold-t.gold} 金币`:``,n.qty>a?`${C[e]} ×${n.qty-a}`:``].filter(Boolean);o+=` → ${_(r)}<br>${W[e]} +${s(i)}${c} → +${s(r)}${c}<br>需 ${n.gold} 金币 · ${C[e]} ×${n.qty}<br><b>${l.length?`还缺 `+l.join(`、`):`可以升品`}</b>`}else o+=` · 已达最高品质`}r.innerHTML=`${ir[e]}<h2 style="color:${ar[e]}">${C[e]}</h2><p>持有 <b>${a}</b> 个　·　用于${w[e]}升品</p><p class="forgePlan">${o}</p><p>分解${w[e]}、领取星级宝箱或在商城购买可获得。</p>${i?`<button id="viewWorn">查看装备</button>`:``}<button id="backPack">返回背包</button>`,i&&(r.querySelector(`#viewWorn`).onclick=()=>n(i)),r.querySelector(`#backPack`).onclick=()=>r.close(),r.showModal()}function al(e,t,r,i){let a=n(e,t),{items:o,total:c,subtotal:l}=a,u=e.diamonds-c,d=o.length?o:n({items:[],diamonds:0},t).items,p=nt(cn(e.items).stats()),m=nt(cn([...e.items.filter(e=>!d.some(t=>t.slot===e.slot)),...d.map(e=>({...e,on:!0}))]).stats()),h=m-p;r.innerHTML=`<h2>${t===4?`赤霄套装`:_(d[0])} · Lv.60</h2>
 <div class="relicList">${d.map(e=>`<div>${E[e.slot][3]}<span><b>${_(e)}</b> · ${W[e.slot]} +${s(e)}${e.slot===3?`%`:``}<br>固定词条 · ${W[e.affix]} +${x[e.affix]}${e.affix===3?`%`:``}</span></div>`).join(``)}</div>
 ${o.length?`<p>穿戴后战力 ${p} → ${m}（${h>0?`+`:``}${h}）<br>购买后锁定入包，需自行穿戴</p>
 <p>${t===4?`仅购买缺少的 `+o.length+` 件<br>`:``}${l>c?`套装八折 · 节省 `+(l-c)+` 钻石<br>`:``}共需 <b>${c} 钻石</b> · ${u>=0?`购买后剩余 `+u:`还差 `+-u} 钻石</p>
 ${u<0?`<p>挑战关卡、领取章节奖励可获得钻石</p>`:``}
 <button id="payRelics" ${u<0?`disabled`:``}>${u<0?`钻石不足`:`确认购买`}</button>`:`<p>已拥有同词条的 60 级或更高等级赤霄装备</p>`}<button id="cancelRelics">返回商城</button>`,r.querySelector(`#cancelRelics`).onclick=()=>r.close();let P=r.querySelector(`#payRelics`);P&&(P.onclick=()=>{if(!r.open||!P.isConnected)return;let n=f(e,t,a,e.saveGear);U(n?`spend`:`error`),r.close(),i(n?`已扣 ${c} 钻石 · ${o.length} 件赤霄装备已锁定入包`:`购买失败，未扣除钻石`)}),r.showModal()}function ol(e,t,r=``){let i=e.querySelector(`.goods`)?.scrollTop??0,a=C.map((e,t)=>`<button data-buy="${t}" style="--tone:${ar[t]}" title="${w[t]}升品">
 ${ir[t]}<strong>${e}</strong><b>10 金币</b></button>`);a.push(`<button id="exchange" style="--tone:#83e5ff"><svg viewBox="0 0 32 32" class="pixel-art" aria-hidden="true" shape-rendering="crispEdges" style="stroke:none"><path fill="#a45c1d" d="M14 3h12l-6 10h7L9 31l3-11H5Z"/><path fill="#ffca47" d="M14 2h10l-7 11h8L11 27l3-9H6Z"/><path fill="#fff6ac" d="M15 3h5l-7 12H9Z"/></svg><strong>体力 +${ae.amount}</strong><b class="diamonds">${ae.price} 钻石</b></button>`),a.push(`<button id="buyGoldBag" style="--tone:#ffcf69">${tl}<strong>金币袋</strong><b class="diamonds">${rr.price} 钻石</b></button>`),a.unshift(function(e){let t=n(e,4),r=t.items.length;return`<button data-relic="4" class="relicSet"><span><strong>${r===4?`赤霄四件套`:r?`补齐赤霄套装`:`赤霄套装`} · Lv.60</strong><br>${r===4?`四件八折`:r>1?`余下 `+r+` 件享八折`:r?`还差 1 件`:`已集齐`} ${r?`<b class="diamonds">${t.total} 钻石</b>`:``}</span><span class="relicIcons">${E.map(e=>e[3]).join(``)}</span></button>`+ee.map((t,r)=>`<button data-relic="${r}">${E[r][3]}<strong>${_({slot:r,level:60,grade:3,on:!1})}</strong><span>Lv.60</span><b class="diamonds">${n(e,r).items.length?t+` 钻石`:`已拥有`}</b></button>`).join(``)}(t)),e.innerHTML=`<div id="shop"><div class="shopHead"><h1>修行商城</h1>${nl(t)}</div>
 <div class="goods" role="region" tabindex="0" aria-label="商城商品">${a.join(``)}</div>
 <div role="status">${r||`装备购入后自动锁定，前往背包穿戴`}${t.saved?``:`<br>存储不可用，购买仅本次有效`}</div></div>`,e.querySelector(`.goods`).scrollTop=i;let s=document.querySelector(`#forge`);for(let n of e.querySelectorAll(`[data-relic]`))n.onclick=()=>al(t,Number(n.dataset.relic),s,n=>ol(e,t,n));e.querySelector(`#exchange`).onclick=()=>{let n=ce(t);s.innerHTML=`<h2>兑换体力</h2><p>消耗 ${ae.price} 钻石，获得 ${ae.amount} 点体力</p><p>持有 ${t.diamonds} 钻石 · 当前体力 ${t.energy}<br>可超过 100 点，达到 100 点后暂停自然恢复</p><p>手动通关 +5，首通额外 +10<br>首次三星 +15，章末首通再加 30</p><button id="confirmExchange" ${n?`disabled`:``}>${n||`确认兑换`}</button><button id="cancelExchange">返回</button>`,s.querySelector(`#cancelExchange`).onclick=()=>s.close(),s.querySelector(`#confirmExchange`).onclick=()=>{if(!s.open)return;let n=on(t);U(n?`spend`:`error`),s.close(),ol(e,t,n?`已补充 ${ae.amount} 点体力 · 当前体力 ${t.energy}`:ce(t))},s.showModal()};for(let n of e.querySelectorAll(`[data-buy],#buyGoldBag`))n.onclick=()=>{let r=Number(n.dataset.buy),i=n.id===`buyGoldBag`,a=i?rr.price:10,c=i?`钻石`:`金币`,u=i?t.diamonds:t.gold,d=Math.floor(u/a),f=i?`金币袋`:C[r];s.innerHTML=`${i?tl:ir[r]}<h2>购买${f}</h2><p>${i?`背包使用后获得 `+rr.value+` 金币`:w[r]+`升品`} · 每个 ${a} ${c}</p>
 <div class="quantity"><button id="minus" aria-label="减少数量">−</button><input aria-label="购买数量" id="qty" type="number" inputmode="numeric" min="1" max="${d}" value="1"><button id="plus" aria-label="增加数量">＋</button><button id="maxBuy">最大</button></div>
 <p id="total"></p><button id="pay">确认购买</button><button id="cancelBuy">取消</button>`;let p=s.querySelector(`#qty`),m=e=>s.querySelector(`#`+e);function h(){let e=p.valueAsNumber,t=Number.isSafeInteger(e)&&e>0&&e<=d;m(`pay`).disabled=!t,m(`minus`).disabled=!(e>1),m(`plus`).disabled=!(e<d),m(`maxBuy`).disabled=!d,s.querySelector(`#total`).textContent=t?`共 ${e*a} ${c} · 购买后剩余 ${u-e*a} ${c}`:!d||e>d?c+`不足`:`请输入正整数`}p.oninput=h,m(`minus`).onclick=()=>{p.stepDown(),h()},m(`plus`).onclick=()=>{p.stepUp(),h()},m(`maxBuy`).onclick=()=>{p.value=String(d),h()},m(`cancelBuy`).onclick=()=>s.close(),m(`pay`).onclick=()=>{let n=p.valueAsNumber;s.open&&(i?o(t,n):l(t,r,n))&&(U(`spend`),t.saveGear(),s.close(),ol(e,t,`已购买 ${f} × ${n}，已放入背包`))},h(),s.showModal()}}var G=e(()=>localStorage),{items:K,stars:q}=G,{stats:sl,worn:cl}=cn(K),J=A(`section`),ll=Math.random,Y=`home`,X,ul,dl={},Z=null,eu=()=>dt(q),tu=e=>String(e+1).padStart(2,`0`),nu=e=>`★`.repeat(e)+`☆`.repeat(3-e);function ru(e){e&&!y.enabled&&nr(G,`elite`);let t=it(X.idx,e,ll),n=d(X.idx,e);G.gold+=n,X.p.gold+=n,K.push(t),G.saveGear();let r=_(t)+` Lv.`+t.level;return X.p.found.push(t),r+` · 金币 +`+n}var Q=eu(),iu=document.querySelectorAll(`#tabs button`);iu[0].onclick=uu,function(e,t,n){let r=[];document.addEventListener(`click`,t=>{e.contains(t.target)||(r.length=0)},!0),e.onclick=()=>{let e=performance.now();for(;r.length&&e-r[0]>2e3;)r.shift();r.push(e),r.length===1&&t(),r.length===5&&(r.length=0,y.enabled=!0,n())}}(iu[1],$,()=>function(e,t){let n=document.querySelector(`#gm`);un(e);let r=[`金币`,`钻石`,`体力`,...C],i=[e.gold,e.diamonds,e.energy,...e.mats];n.innerHTML=`<div class="row"><h2>GM 面板</h2><button id="gmClose">关闭</button></div>
 <button id="immune" role="switch" aria-checked="${y.invincible}">无敌模式<span aria-hidden="true"></span></button>
 <h3>自动吸取</h3>
 <div class="gmRow">${[[`off`,`关闭`],[`xp`,`仅经验`],[`all`,`经验和道具`]].map(([e,t])=>`<button data-auto="${e}" aria-pressed="${y.auto===e}">${t}</button>`).join(``)}</div>
 <p>关闭面板后设置仍生效，刷新后关闭</p>
 <h3>修改存档资源</h3>
 <div class="gmRow"><select aria-label="资源" id="gmResource">${r.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}</select>
 <input aria-label="目标数量" id="gmAmount" type="number" inputmode="numeric" min="0" step="1"><button id="gmSave">保存数量</button></div>
 <p role="status"></p><button id="gmReset">退出 GM 并恢复正常战斗</button>`;let a=e=>n.querySelector(`#`+e),o=n.querySelectorAll(`[data-auto]`);for(let e of o)e.onclick=()=>{y.auto=e.dataset.auto;for(let t of o)t.setAttribute(`aria-pressed`,String(e===t))};a(`immune`).onclick=()=>{y.invincible=!y.invincible,a(`immune`).setAttribute(`aria-checked`,String(y.invincible))};let s=n.querySelector(`#gmResource`),c=n.querySelector(`#gmAmount`),l=n.querySelector(`[role=status]`);function u(){let e=s.selectedIndex;c.value=String(i[e]),c.max=String(e===2?2**53-1:999999999),l.textContent=`当前 ${r[e]} ${i[e]} · 保存会覆盖原数量`}s.onchange=u,u(),a(`gmSave`).onclick=()=>{let t=s.selectedIndex,n=c.valueAsNumber;!Number.isSafeInteger(n)||n<0||n>Number(c.max)?l.textContent=`请输入 0 到 `+c.max+` 之间的整数`:(t===0?e.gold=n:t===1?e.diamonds=n:t===2?(e.energy=n,e.energyAt=Date.now()):e.mats[t-3]=n,e.saveGear(),i[t]=n,l.textContent=`${r[t]} 已设为 ${n}${e.saved?``:`（仅本次有效）`}`)},a(`gmClose`).onclick=()=>n.close(),a(`gmReset`).onclick=()=>{y.enabled=!1,y.auto=`off`,y.invincible=!1,n.close()},n.onclose=t,n.showModal()}(G,$)),iu[2].onclick=au;function au(){dd(`shop`,``,``,[]),ol(J,G)}function ou(e){U(`stage`),Q=Math.max(0,Math.min(b.length-1,Q+e)),uu()}function su(e=``){let t=A(`#forge`),{total:n,max:r,next:i,count:a,gold:o,qty:s}=an(G);t.innerHTML=`<h2>星级宝箱</h2><b>★ ${n} / ${r}</b>
 <p>每关只计最高星级，每 5 星解锁一箱</p>
 <p>通关得 1 星，剩余生命超过一半得 2 星<br>满血通关得 3 星</p>
 <progress value="${n}" max="${r}"></progress>
 <p>${i>r?`已解锁全部宝箱`:`距离 `+i+` 星宝箱还差 `+(i-n)+` 星`}</p>
 <p>每箱 100 金币 · 四种升品材料各 2 个</p>
 ${a?`<p>可领 ${a} 箱，共 ${o} 金币<br>四种升品材料各 ${s} 个</p><button id="claimStars">一键领取</button>`:``}
 <p role="status">${e}${G.saved?``:` 本地存储不可用，进度仅本次有效`}</p>
 <button id="backStars">返回</button>`,a&&(A(`#claimStars`).onclick=()=>{if(!ut(G))return U(`error`),su(`领取失败，请检查库存上限`);U(`reward`),uu(),su(`已领取 ${o} 金币，四种材料各 ${s} 个`)}),A(`#backStars`).onclick=()=>t.close(),t.open||t.showModal()}function cu(e){return e?(e/1e3).toFixed(2)+` 秒`:`暂无记录`}function lu(){let e=Q,t=b[e],n=A(`#forge`);n.innerHTML=`<img class="kingPortrait" alt="" src="${ui(t.themeId).toDataURL()}"><h2>首领挑战 · 第 ${tu(e)} 关</h2>
 <p>${t.king} · ${at[t.attackId]}</p>
 <b>最快击杀　${cu(G.bestDuels[e])}</b>
 <p>直接迎战首领，跳过妖潮和精英护卫<br>入场消耗 5 体力，胜利全额返还</p>
 <p>金币 +${d(e,!1)} · Lv.${t.level} ${w[e%4]}（${t.challenge.bossGrade===2?`玄`:`碧`}品及以上）<br>不计星级，不发放钻石</p>
 <button id="fightBoss">开始挑战</button><button id="backDuel">返回</button>`,A(`#fightBoss`).onclick=()=>{n.close(),ld(e,!0)},A(`#backDuel`).onclick=()=>n.close(),n.showModal()}function uu(){let e=an(G);dd(`home`,``,``,[]),ro(Q);let{name:n,king:r,attackId:i,level:a,challenge:o}=b[Q],s=Q>eu();se(G);let c=Math.floor(Q/10),l=le(G,c),u=ot(Q),f=[10,20,30].filter((e,t)=>l>=e&&!(G.chapters[c]&1<<t)).length,p=ie(G).some(e=>!e.done&&e.count>=e.goal);J.innerHTML=`<main><button id="endless">∞ 无尽</button><button id="soundToggle">${ss()}</button><div class="picker">
 <button id="prev" aria-label="上一关" ${Q===0?`disabled`:``}>‹</button>
 <div><div class="brand">${b[Q].chapter} · ${o.label} · 第 ${tu(Q)} 关 / ${b.length}</div><h1>${n}</h1>
 <div class="enemy"><button id="guide">${r} · ${at[i]}　图鉴 ›</button></div><b>${s?`尚未解锁`:nu(q[Q])}</b>${!s&&q[Q]?`<button id="duel">首领挑战 ›</button>`:``}</div>
 <button id="next" aria-label="下一关" ${Q===b.length-1?`disabled`:``}>›</button></div>
 <div class="journal"><button id="chapter" class="${f?`ready`:``}">本章 ★ ${l}/30${f?` · `+f+` 可领`:``}</button><button id="tasks" class="${p?`ready`:``}">任务成就${p?` •`:``}</button>${u&&!s&&q[Q]?`<button id="trial">`+t[u].name+`</button>`:``}</div>
 <div class="dropInfo"><span>Lv.${a}</span>${tt(Q).map((e,t)=>`<span class="lootIcon" title="${w[e]}">${E[e][t===0?o.bossGrade:0]}${t===0?o.kind===`final`?`<em>保底玄品</em>`:`<em>首领必掉</em>`:``}<span>${w[e]}</span></span>`).join(``)}<b>金币 +${d(Q,!1)}</b></div>
 <div class="dock"><div class="stats">${sl().map((e,t)=>`<span>`+W[t]+` <b>`+e+(t===3?`%`:``)+`</b></span>`).join(``)}</div>
 <nav><button id="starChest" class="${e.count?`ready`:``}"><svg aria-hidden="true" viewBox="0 0 24 22" shape-rendering="crispEdges"><path fill="#522c22" stroke="#ffdb81" stroke-width="2" d="M2 20V6l4-4h12l4 4v14Z"/><path fill="#da7432" d="M4 6h16v4H4zm0 7h16v5H4z"/><path fill="#ffdc79" d="M5 4h2v16H5zm12 0h2v16h-2zM1 10h22v2H1z"/><path fill="#fff1ac" d="M9 9h6v6H9z"/><path fill="#653622" d="M11 11h2v3h-2z"/></svg><span>★ ${e.total}<br>${e.count?e.count+` 箱可领`:`星级宝箱`}</span></button><button id="go" ${s?`disabled`:``}>${s?`通关第 `+tu(Q-1)+` 关解锁`:q[Q]?`再次挑战`:`开始挑战`}${s?``:` · ⚡5`}</button><button id="sweep"><span id="energy">${rl(G)}</span><br>${q[Q]===3?`扫荡`:`三星扫荡`}</button></nav>
 <div class="note">${G.saved?o.rule:`本地存储不可用，进度仅本次有效`}</div></div></main>`,!s&&q[Q]&&(A(`#duel`).onclick=lu),A(`#chapter`).onclick=()=>el(G,c,!1,uu),A(`#tasks`).onclick=()=>el(G,c,!0,uu),u&&!s&&q[Q]&&(A(`#trial`).onclick=()=>{let e=A(`#forge`);e.innerHTML=`<h2>${t[u].name}</h2><p>${t[u].goal}</p><p>免费试玩 · 不计星级与任务，不发放奖励</p><button id="beginTrial">开始试炼</button><button id="exitTrial">返回</button>`,A(`#beginTrial`).onclick=()=>{e.close(),ld(Q,!1,!1,u)},A(`#exitTrial`).onclick=()=>e.close(),e.showModal()}),A(`#endless`).onclick=rd,A(`#sweep`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`),r=e.stars[t]===3,i=b[t],a=tn(t);function o(c=``){n.innerHTML=`<h2>第 ${t+1} 关 · 扫荡</h2>
 <p id="remaining"></p>
 ${r?`<p>每次消耗 5 体力，不返还 · 奖励 80%<br>每次 ${a.gold} 金币 · Lv.${i.level} 装备<br>首领和 ${a.elites} 名精英各有 80% 概率掉落<br>五连固定获得 ${4*(a.elites+1)} 件装备</p>`:`<p>本关三星通关后解锁扫荡</p>`}
 <div role="status">${c}</div>
 ${r?[1,5].map(e=>`<button data-sweep="${e}">扫荡 ${e} 次 · ⚡${e*5}</button>`).join(``)+`<br>`:``}
 <button id="closeSweep">返回</button>`,n.querySelector(`#closeSweep`).onclick=()=>n.close();for(let r of n.querySelectorAll(`[data-sweep]`))r.onclick=()=>{if(!n.open||!r.isConnected)return;let i=Number(r.dataset.sweep),a=et(e,t,i);U(a?`sweep`:`error`),o(a?`<b>金币 +${a.gold} · ${a.items.length?`已入包 `+a.items.length+` 件装备`:`未掉落装备`}</b><div class="earned sweepLoot">${a.items.map(e=>`<div style="color:${nn[e.grade]}">${E[e.slot][e.grade]}${_(e)}</div>`).join(``)}</div>${e.saved?``:`本地存储不可用，仅本次有效`}`:`本次扫荡未完成，请检查体力或金币上限`)};s()}function s(){let t=Date.now(),r=un(e,t),i=Math.ceil((sn-(t-e.energyAt))/1e3);n.querySelector(`#remaining`).textContent=`体力 ${r}/100 · ${r>=100?`自然恢复已暂停`:Math.floor(i/60)+`:`+String(i%60).padStart(2,`0`)+` 后恢复 1 点`}`;for(let e of n.querySelectorAll(`[data-sweep]`))e.disabled=r<Number(e.dataset.sweep)*5;document.querySelector(`#energy`).textContent=rl(e)}o(),n.showModal();let c=setInterval(s,1e3);n.addEventListener(`close`,()=>clearInterval(c),{once:!0})}(G,Q),A(`#soundToggle`).onclick=()=>{cs(),A(`#soundToggle`).textContent=ss()},A(`#guide`).onclick=()=>function(e){let t=document.querySelector(`#forge`),n=ui(e.themeId).toDataURL();function r(i){t.innerHTML=`<div class="manual"><img class="kingPortrait" src="${n}" alt=""><h2>${e.king}</h2><p>${e.name} · 第 ${e.level} 关</p>
<div class="moves">${[e.attackId,10,11,12].map(e=>`<button data-move="${e}" aria-pressed="${i===e}">${at[e]}</button>`).join(``)}</div>
${oc(i)}
<div class="legend">白点为起点　<span>红色为危险区</span>　<b>绿点可躲避</b></div>
<p class="tip">${ac[i]}</p>
<p>半血后会使用后三招。实际落点以预警为准。</p><button id="train">免费练习此招</button><button id="closeGuide">返回主页</button></div>`,t.querySelectorAll(`[data-move]`).forEach(e=>e.onclick=()=>{U(`stage`),r(Number(e.dataset.move)),t.querySelector(`[aria-pressed="true"]`).focus({preventScroll:!0})}),t.querySelector(`#train`).onclick=()=>sc(t,i,()=>r(i)),t.querySelector(`#closeGuide`).onclick=()=>t.close()}r(e.attackId),t.showModal()}(b[Q]),A(`#starChest`).onclick=()=>su(),A(`#prev`).onclick=()=>ou(-1),A(`#next`).onclick=()=>ou(1),A(`#go`).onclick=()=>ld(Q);let m=null;A(`main`).onpointerdown=e=>m=e.clientX,A(`main`).onpointerup=e=>{m!=null&&Math.abs(e.clientX-m)>55&&ou(e.clientX<m?1:-1),m=null}}function du(e,t,n=e?K.indexOf(e):-1){return e?`<button class="tile" data-item="${n}" ${e.locked?`data-locked="true"`:``} style="--ink:${nn[e.grade]}">${e.locked?`<span class="lockMark" aria-label="已锁定">🔒</span>`:``}${E[e.slot][e.grade]}<span>${_(e)}<span class="itemLevel">Lv.${e.level}</span><span class="itemBonus">${W[e.slot]} +${s(e)}${e.slot===3?`%`:``}</span></span></button>`:t===void 0?`<div class="empty"></div>`:`<div class="empty">`+w[t]+` · 空</div>`}function ed(e){let{slot:t}=e,n=rt(e),r={...e,grade:e.grade+1},i=ct(G,e,!0),a=R(G,e),o=i.target.grade>e.grade,c=A(`#forge`),l=t===3?`%`:``;c.innerHTML=`${E[e.slot][e.grade]}<h2 style="color:${nn[e.grade]}">${_(e)} · Lv.${e.level}</h2>
 <p>${e.on?`已穿戴`:`背包中`}　${W[t]} +${s(e)}${l}</p>
 ${e.affix===void 0?`<button id="inscribe">免费补录词条 · 仅一次</button>`:`<p>词条 · `+W[e.affix]+` +`+x[e.affix]+(e.affix===3?`%`:``)+`</p>`}
 ${function(e){let t=sl(),n=sl(e),r=cl(e.slot);function i(e,t,n,r=``){let i=Math.round((n-t)*10)/10;return`<div><span>${e}</span><span>${t}${r} → ${n}${r}</span><strong class="${i>0?`gain`:i<0?`loss`:``}">${i===0?`持平`:(i>0?`+`:``)+i+(r?`%`:``)}</strong></div>`}return`<div class="compare"><div>${e.on?`卸下后`:`当前穿戴 · `+(r?_(r)+` Lv.`+r.level:`空位`)}</div>${W.map((r,a)=>a===e.slot||t[a]!==n[a]?i(r,t[a],n[a],a===3?`%`:``):``).join(``)}${i(`战斗力`,nt(t),nt(n))}</div>`}(e)}
 ${n?`<p>升至 <b>${_(r)}</b>　${W[t]} ${s(e)}${l} → ${s(r)}${l}</p>
 <p>金币 ${G.gold} / ${n.gold}　${C[t]} ${G.mats[t]} / ${n.qty}</p>
 ${o?`<p>一键升至 <b>${_(i.target)}</b><br>共需 ${i.gold} 金币 · ${C[t]} ×${i.qty}</p>`:`<p>金币或材料不足</p>`}
 ${a?`<button id="fillGear" ${G.gold<a.total?`disabled`:``}>补齐并升品 · ${a.total} 金币${G.gold<a.total?`（差 `+(a.total-G.gold)+`）`:``}</button><br>`:``}
 <button id="upgradeGear" ${o?``:`disabled`}>升品</button><button id="upgradeMax" ${o?``:`disabled`}>一键升品</button><br>`:`<p>已达最高品质</p>`}
 <button id="lockGear" aria-pressed="${!!e.locked}">${e.locked?`解锁`:`锁定`}</button><button id="toggleGear">${e.on?`卸下`:`穿戴`}</button><button id="closeForge">返回</button>`,a&&(A(`#fillGear`).onclick=()=>{c.innerHTML=`<h2>确认升至${_(r)}</h2><p class="forgePlan">补购 ${C[t]} ×${a.qty} · ${a.purchase} 金币<br>升品 · ${a.forge} 金币<br>共花费 ${a.total} 金币，剩余 ${G.gold-a.total} 金币</p><p>消耗已有${C[t]} ×${G.mats[t]} 和补购材料</p><button id="buyForge">确认补齐并升品</button><button id="cancelForge">取消</button>`,A(`#cancelForge`).onclick=()=>ed(e),A(`#buyForge`).onclick=()=>{P(G,e,a.total,G.saveGear)?(U(`forge`),$(),ed(e)):(U(`error`),A(`#buyForge`).textContent=`未扣款，点击重试`)}});function u(){G.saveGear(),c.close(),$()}if(n){let t=t=>{te(G,e,t)&&(U(`forge`),u())};A(`#upgradeGear`).onclick=()=>t(!1),A(`#upgradeMax`).onclick=()=>t(!0)}e.affix===void 0&&(A(`#inscribe`).onclick=()=>{re(e)&&(G.saveGear()?(U(`forge`),$(),ed(e)):(delete e.affix,U(`error`),A(`#inscribe`).textContent=`保存失败，点击重试`))}),A(`#lockGear`).onclick=()=>{U(`lock`),e.locked=!e.locked,G.saveGear(),$(),ed(e),A(`#lockGear`).focus({preventScroll:!0})},A(`#toggleGear`).onclick=()=>{U(`equip`),st(K,e),u()},A(`#closeForge`).onclick=()=>c.close(),c.open||c.showModal()}function td(){let{remove:e,gains:t}=oe(K),n=A(`#forge`);n.innerHTML=`<h2>分解 ${e.length} 件装备</h2><p>保留已锁定、已穿戴及各部位最强的装备。</p>
 <div class="scrap">${e.map(e=>`<span style="color:${nn[e.grade]}">${_(e)} Lv.${e.level}</span>`).join(``)}</div>
 <p>${t.map((e,t)=>e?C[t]+` +`+e:``).filter(Boolean).join(`　`)||`没有可分解的装备`}</p>
 ${e.length?`<button id="confirmScrap">确认分解</button>`:``}<button id="cancelScrap">返回</button>`,e.length&&(A(`#confirmScrap`).onclick=()=>{U(`scrap`),u(G),G.saveGear(),n.close(),$()}),A(`#cancelScrap`).onclick=()=>n.close(),n.showModal()}function $(){let e=J.querySelector(`.nine`)?.scrollTop??0,t=Y===`bag`?J.scrollTop:0;dd(`bag`,``,``,[]);let n=K.flatMap((e,t)=>e.on?[]:[du(e,void 0,t)]),r=n.length;G.mats.forEach((e,t)=>{e>0&&n.push(`<button data-material="${t}" class="tile material" style="--ink:${ar[t]}">${ir[t]}<span>${C[t]}</span><b>×${e}</b></button>`)});let i=n.length-r;G.goldBags&&n.unshift(`<button id="goldBag" class="tile material" style="--ink:#ffcf69">${tl}<span>金币袋</span><b>×${G.goldBags}</b></button>`);let a=G.saved?n.length?``:`背包为空，挑战精英和首领可获得装备`:`存储不可用，装备仅本次有效`,o=Math.max(9,Math.ceil(n.length/3)*3);for(;n.length<o;)n.push(du());J.innerHTML=`<article id="pack"><div class="loadout"><div class="row"><strong>沈回雪 <span id="power">战力 ${nt(sl())}</span></strong></div>${nl(G)}
 <div class="wear">${du(cl(0),0)}${du(cl(1),1)}<div class="portrait"><button id="viewStats">查看属性</button><img alt="沈回雪" src="${no.toDataURL()}"></div>${du(cl(2),2)}${du(cl(3),3)}</div>
 <div class="gearActions"><button id="best">一键穿戴</button><button id="salvage">一键分解</button><button id="organize">一键整理</button></div></div>
 <div class="inventory"><div class="row"><strong>我的背包</strong><span>装备 <b>${r}</b> 件　材料 <b>${i}</b> 种</span></div>
 <div class="nine" tabindex="0" role="region" aria-label="背包物品">${n.join(``)}</div>
 <div class="hint">${a}</div></div></article>`,G.goldBags&&(A(`#goldBag`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`);function r(r){n.open&&(c(e,r)?(U(`reward`),nr(e,`use`,r),e.saveGear(),n.close(),t()):(U(`error`),n.querySelector(`[role=status]`).textContent=`金币数量超出上限`))}n.innerHTML=`${tl}<h2>金币袋 ×${e.goldBags}</h2><p>每袋可开出 ${rr.value} 金币</p><p role="status"></p><button id="useOne">使用 1 个</button>${e.goldBags>1?`<button id="useAll">全部使用（+${e.goldBags*rr.value}）</button>`:``}<button id="backBag">返回</button>`,n.querySelector(`#useOne`).onclick=()=>r(1);let i=n.querySelector(`#useAll`);i&&(i.onclick=()=>r(e.goldBags)),n.querySelector(`#backBag`).onclick=()=>n.close(),n.showModal()}(G,$)),A(`#viewStats`).onclick=()=>{let e=document.querySelector(`#forge`);e.innerHTML=`<h2>沈回雪 · 人物属性</h2><p>战斗力 <b>${nt(sl())}</b></p><div class="values">${sl().map((e,t)=>`<div>${W[t]}<b>${e}${t===3?`%`:``}</b></div>`).join(``)}</div><button>返回背包</button>`,e.querySelector(`button`).onclick=()=>e.close(),e.showModal()};for(let e of J.querySelectorAll(`[data-material]`))e.onclick=()=>{il(Number(e.dataset.material),G,ed)};A(`#best`).onclick=()=>{U(`equip`),ne(K),G.saveGear(),$()},A(`#salvage`).onclick=td,A(`.nine`).scrollTop=e,A(`#organize`).onclick=()=>{U(`sort`),K.sort((e,t)=>t.grade-e.grade||t.level-e.level||e.slot-t.slot),G.saveGear(),A(`.nine`).scrollTop=0,$()};for(let e of J.querySelectorAll(`[data-item]`))e.onclick=()=>ed(K[Number(e.dataset.item)]);J.scrollTop=t}function nd(e){return Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`)}function rd(){let e=A(`#forge`);e.innerHTML=`<h2>无尽试炼</h2><b>最长生存　${nd(G.survival)}</b>
 <p>青翠草原 · 每轮迎战 90 秒怪潮<br>击败首领恢复 25% 生命，下一轮敌人更强</p>
 <p>免费入场 · 使用当前装备<br>不发放金币、装备、钻石或星级</p>
 <p>${y.enabled?`GM 练习局，不计入纪录`:`按游戏时间计时，倒下或主动结算时记录成绩`}</p>
 <button id="beginEndless">开始试炼</button><button id="backEndless">返回</button>`,A(`#backEndless`).onclick=()=>e.close(),A(`#beginEndless`).onclick=()=>{e.close(),ld(0,!1,!0)},e.showModal()}function id(e,t=``){dd(`end`,``,``,[]),J.innerHTML=`<article id="result" class="${t}">
    <div class="report">${e}</div>
    <div class="resultActions"><button id="returnHome">返回主页</button></div>
  </article>`,A(`#returnHome`).onclick=uu}function ad(){Y===`pause`&&U(`round`);let{p:e,t,k:n,cleared:r,l:i}=X.state,a=Math.floor(t),o=!y.enabled&&a>G.survival;o&&(G.survival=a,G.saveGear()),id(` <div class="place">无尽试炼 · 第 ${r+1} 轮</div>
 <h1>${o?`刷新纪录`:`试炼结束`}</h1>
 <div class="medals lit">${nd(a)}</div>
 <b>最长生存　${nd(G.survival)}</b>
 <div class="metrics"><div>击败首领<strong>${r}</strong></div><div>斩妖<strong>${n}</strong></div><div>最高连斩<strong>${e.bestCombo}</strong></div><div>等级<strong>${i}</strong></div></div>
 <p>${y.enabled?`GM 练习局，不计入纪录`:G.saved?`本次试炼未消耗体力`:`存储不可用，纪录仅本次有效`}</p>`)}function od(e){U(e?`win`:`loss`);let{trial:n}=X.state;if(n){let{k:r,t:i,stone:a,p:o}=X.state,s=e?`试炼成功`:o.hp?a<=0?`灵石被毁`:`挑战超时`:`角色倒下`;id(`<div class="place">${t[n].name}</div>
      <h1>${s}</h1>
      <p>${nd(i)} · 斩妖 ${r}${n===`guard`?` · 耐久 `+a:``}</p>
      <p>免费试炼，不计主线奖励</p>`,e?`won`:`lost`);return}if(X.state.endless)return ad();y.enabled||(nr(G,`kills`,X.state.k),e&&!X.state.duel&&nr(G,`win`),G.saveGear());let r=e?ue(G):0,{idx:i,map:a,p:o,l:s,t:c,k:l,duel:u}=X.state,d=Math.max(1,Math.round(c*1e3)),f=u&&e&&(!G.bestDuels[i]||d<G.bestDuels[i]);f&&(G.bestDuels[i]=d,G.saveGear());let p=lt(e,o.hp,o.max),{gained:m,total:h,max:P,next:R,count:S,gold:T,qty:x,diamonds:ee,parts:W}=u?{...an(G),gained:0,diamonds:0,parts:[]}:rn(G,i,p),te=!u&&e&&i<b.length-1;te&&(Q=i+1);let ne={妖群接触:`沿怪群外围走，避开包围`,首领接触:`绕到首领侧面，保持距离`,首领招式:`在首领图鉴练习躲避红区`,幽弓手:`横向移动躲开紫色飞弹`,爆炎怪:`在爆炸前离开预警圈`,冲锋兽:`向冲锋路线两侧移动`},re=Object.keys(o.losses).sort((e,t)=>o.losses[t]-o.losses[e])[0],ie=o.losses[re]&&(!e||p<3)?`<div class="recap">主要失血 · ${re} −${Math.round(o.losses[re])} 生命<br>${ne[re]}</div>`:``,ae=u?(f?`刷新纪录 · `:``)+`最快击杀 `+cu(G.bestDuels[i]):e?p===3?`满血通关`:p===2?`满血通关可得 3 星`:`生命超过一半得 2 星，满血得 3 星`:`整理装备后再战，已获得的奖励会保留`,oe=Math.floor(c/60)+`:`+String(Math.floor(c%60)).padStart(2,`0`);if(id(`
    <div class="place">第 ${tu(i)} 关 · ${a.name}</div>
    <h1>${u?e?`首领击破`:`挑战失败`:e?te?`挑战成功`:`百关全通`:`挑战失败`}</h1>
    ${e&&!u?`<div class="medals" aria-label="${p} 星">${[1,2,3].map(e=>`<span class="${e<=p?`lit`:``}">★</span>`).join(``)}</div>`:``}
    <div class="resultHint">${ae}<br>${e?`通关返还体力 +${r}`:`消耗体力 5`} · 当前 ${rl(G)}</div>${ie}
    <div class="metrics">${[[`用时`,u?c.toFixed(2)+`s`:oe],[`斩妖`,l],[`最高连斩`,o.bestCombo],[`等级`,s]].map(([e,t])=>`<div>${e}<strong>${t}</strong></div>`).join(``)}</div>
    ${function(e){let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]);if(!t.length)return``;let n=t.reduce((e,[,t])=>e+t,0);return`<details class="damageReport"><summary>首领伤害 · ${n}　${t[0][0]}最高</summary>
${t.map(([e,t])=>`<div><span>${e}</span><meter aria-label="${e}伤害占比" value="${t}" max="${n}"></meter><b>${t}</b><span>${(100*t/n).toFixed(1)}%</span></div>`).join(``)}
<p>按实际扣血统计，焚心印含爆炸与火域。</p></details>`}(o.bossDamage)}
    <div class="prizes">
    <div class="row"><strong>战利品</strong><b>金币 +${o.gold}</b></div>
    ${ee?`<div class="diamondReward"><div class="row"><strong>◆ 钻石 +${ee}</strong>持有 ${G.diamonds}</div>${W.map(([e,t])=>e+` +`+t).join(` · `)}</div>`:``}
    <div class="earned">${o.found.map(e=>`<div style="color:${nn[e.grade]}">${E[e.slot][e.grade]}<span>${_(e)}<br>Lv.${e.level}</span></div>`).join(``)}</div>
    <div class="row"><span>${o.found.length?`已入背包 · `+o.found.length+` 件`:`本局未掉落装备`}</span><span>持有金币 <span id="endGold">${G.gold}</span></span></div>
    </div>
    <div id="chestProgress" ${u?`hidden`:``}>
    <div class="row"><b>累计 ★ ${h}/${P}${m?` (+`+m+`)`:``}</b><span>本关最佳 ${nu(q[i])}</span></div>
    <progress max="5" value="${h===P?5:h%5}"></progress>
    ${h===P?`宝箱全部解锁`:`距下一箱还差 `+(R-h)+` 星`}
    </div>
    ${G.saved?``:`<b>进度仅本次有效</b>`}
    `,e?`won`:`lost`),S&&!u){let e=document.createElement(`button`);e.id=`endClaim`,e.textContent=`领取 ${S} 箱 · ${T} 金币及材料`,e.onclick=()=>{let t=document.createElement(`p`);t.setAttribute(`role`,`status`);let n=ut(G);U(n?`reward`:`error`),t.textContent=n?`已领 ${T} 金币，四种材料各 ${x} 个${G.saved?``:`（仅本次有效）`}`:`领取失败，请检查库存上限`,A(`#endGold`).textContent=String(G.gold),e.replaceWith(t)},A(`#chestProgress`).append(e)}}var sd=1,cd=0;A(`#speed`).onclick=function(){Y===`run`&&function(e){U(`speed`),sd=e,A(`#speed`).textContent=e+`×`}(sd===4?1:sd*2)};function ld(e,n=!1,r=!1,i){if((!i||ot(e)===i&&q[e]&&!n&&!r)&&(!n||q[e])&&!(Y!==`home`||e>eu())){if(!i&&!r&&!en(G)){U(`error`);let e=A(`#forge`);e.innerHTML=`<h2>体力不足</h2><p>挑战需要 5 点体力，通关后返还。</p><p>当前 ${rl(G)} · 每 5 分钟恢复 1 点</p><button id="energyShop">前往商城</button><button id="leaveEnergy">返回</button>`,A(`#energyShop`).onclick=()=>{e.close(),au()},A(`#leaveEnergy`).onclick=()=>e.close(),e.showModal()}else r||(Q=e),function(e){L=e;try{L=e&&!localStorage.getItem(ca)}catch{}let t=A(`small`);L?(t.innerHTML=`<span></span><button id="skipIntro">跳过</button>`,A(`#skipIntro`).onclick=la):t.textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动投刀`:`WASD 移动 · P 暂停`}(!n&&!r&&!i),cd=0,X=a(e,sl(),ru,ll,U,i??(r?`endless`:n?`duel`:`normal`)),U(`start`),X.setHits(ef),i?X.announce(t[i].goal):!n&&X.map.challenge.kind!==`normal`&&X.announce(X.map.challenge.rule),ul=function(e){let t=b[e];return[...[t.enemy,`#ed5840`,`#705294`].map((e,n)=>function(e,t,n,r){return D([...ei[e],...ti[t]].map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#170f29`,a:n,b:r,g:`#ffae3e`,d:`#37244d`,y:`#fff7ad`,r:`#ff532f`,f:`#fff4dc`})}(t.themeId,n,e,[t.accent,`#ffab55`,`#c4a0fa`][n])),ui(t.themeId)]}(e),A(`#stage`).textContent=(n?`首领挑战 · `:``)+`第 `+tu(e)+` 关 · `+b[e].name,r&&(A(`#stage`).textContent=`无尽试炼 · 第 1 轮`),ud()}}function ud(){Y===`pause`&&U(`resume`),ic(X.map.themeId),Y=`run`,J.dataset.mode=`run`,J.hidden=!0,Z=null}function dd(e,t,n,r){ic();for(let t of iu)t.dataset.page===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`);J.scrollTop=0,J.classList.remove(`evolve`),Y=e,J.dataset.mode=e,Z=null,J.hidden=!1,J.innerHTML=`<h1>`+t+`</h1><p>`+n+`</p>`,r.forEach(([e,t])=>{let n=document.createElement(`button`);n.textContent=e,n.onclick=t,J.append(n)})}var ef=!0;function tf(e,t,n,r){dd(`up`,e,t,[]),n.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`skillCard`,n.style.setProperty(`--tone`,e.color),n.innerHTML=function(e,t){let{name:n,tag:r,icon:i,metric:a,value:o,detail:s,note:c,bonus:l}=e;return`<span class="cardTop"><kbd>${t+1}</kbd>${r}</span>
<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${cc[i]}"/></svg>
<strong>${n}</strong>
<span class="statChange">${a}<b>${o}</b></span>
<span class="skillDetail">${s}</span>
${c?`<span class="synergy"><b>${c}</b>${l??``}</span>`:``}`}(e,t),n.onclick=()=>{Y===`up`&&n.isConnected&&r(t)},J.append(n)})}function nf(){let e=X;tf(`战场宝箱`,`三选一 · 立即生效，持续 15 秒`,h.map((e,t)=>({name:h[t][0],icon:[`shield`,`delay`,`radius`][t],tag:`15 秒`,color:lc[t],metric:[`受到伤害`,`小刀攻速`,`攻击范围`][t],value:[`完全免疫`,`提升 100%`,`扩大 50%`][t],detail:[`抵挡所有伤害，不恢复已损生命`,`小刀发射间隔减半，与狂暴不叠加`,`扩大小刀射程和所有功法范围，不影响吸取`][t]})),t=>{e===X&&e.chooseChest(t)&&ud()})}function rf(e=!1){if(!X)return;let{map:n}=X;if(Y==`run`){e||U(`pause`),dd(`pause`,`剑落青原`,function(){let{p:e,radius:t,swordRange:n,chainRange:r,fireRadius:a}=X.state;return`暴击 `+Math.round(e.crit*100)+`% · 经验和道具吸取范围 ${e.pickup}<br>小刀射程 ${n}<br>${e.ranks[2]?`剑阵半径 ${t}<br>`:``}${e.ranks[0]?`弹射距离 ${r}<br>`:``}${e.ranks[1]?`爆炸半径 ${a}<br>`:``}`+(i.map(({id:t,name:n,cards:r,effect:i},a)=>e.ranks[a]?n+` ×`+e.ranks[a]+` · `+(e.combos.active.has(t)?`已激活 · `+i:e.combos.learned.has(t)?`10 级激活`:`待选 `+r.join(`/`)):``).filter(Boolean).join(`<br>`)||(X.state.duel?`单刀挑战`:`5 级学习第一个技能`))}()+(X.state.trial?`<br>`+t[X.state.trial].goal:X.state.endless?`<br>无尽试炼 · 已击败首领 `+X.state.cleared+` 次`:`<br>击败`+n.king+`通关 · 中途退出不返还体力`),[[`继续战斗`,ud],[ss(),()=>{cs(),Y=`run`,rf(!0)}],[ec(),()=>{(function(){ds=!ds;try{localStorage.setItem(us,ds?`on`:`off`)}catch{}})(),Y=`run`,rf(!0)}],[`伤害数字 · `+(ef?`开`:`关`),()=>{ef=!ef,X.setHits(ef),Y=`run`,rf(!0)}],X.state.endless?[`结束试炼并结算`,ad]:[`退出到主界面`,uu]]);let r=document.createElement(`label`);r.className=`volume`,r.innerHTML=`音量 <input type="range" min="0" max="100" step="5" value="${ts()}" aria-label="音效音量"><output>${ts()}%</output>`;let a=r.querySelector(`input`);a.oninput=()=>{(function(e){if(Number.isFinite(e)){es=Math.min(100,Math.max(0,Math.round(e)));try{localStorage.setItem(uo,String(es))}catch{}V&&B&&H.gain.setTargetAtTime(es*.006,V.currentTime,.012)}})(a.valueAsNumber),r.querySelector(`output`).value=ts()+`%`},a.onchange=()=>U(`pickup`),J.querySelectorAll(`button`)[1].after(r)}else Y==`pause`&&ud()}function af(){Y!==`up`&&U(`upgrade`);let{p:e,l:t}=X.state,n=S.find(e=>e>t);if(S.includes(t))return function(){let e=X.state,{p:t,l:n}=e;tf(n===5?`学习第一个技能`:`功法进化`,n===5?`三选一 · 只有回风斩会开启剑阵`:`第 ${n} 级 · 选一门功法，重复选择可强化<br>10 级起，拥有对应搭配卡即可激活组合`,i.map((t,n)=>dc(e,n)),e=>{U(`select`),t.ranks[e]++,ud(),X.announce(i[e].name+` · 第`+t.ranks[e]+`重`),X.awaken()}),J.classList.add(`evolve`)}();let r=tr(e),a=X.state;tf(`境界提升`,t<5?`强化基础属性 · 5 级学习第一个技能`:ua()?`对比升级前后的数值，点选一张生效`:`第 ${t} 级 · 选择一项强化${n?` · `+n+` 级功法进化`:``}`,r.map(e=>uc(e,a)),e=>{U(`select`),la(),r[e][1](),X.awaken(),ud()});let o=document.createElement(`button`);o.id=`reroll`,o.textContent=`刷新 · 剩余 `+e.rerolls+` 次`,o.disabled=e.rerolls===0,o.onclick=()=>{e.rerolls>0&&(U(`reroll`),e.rerolls--,af())},J.append(o)}A(`#pause`).onclick=()=>rf(),window.onkeydown=e=>{document.querySelector(`dialog[open]`)||(Y===`home`&&[`ArrowLeft`,`ArrowRight`].includes(e.code)?ou(e.code===`ArrowLeft`?-1:1):(dl[e.code]=1,e.repeat||([`KeyP`,`Escape`].includes(e.code)?rf():Y==`up`&&J.querySelectorAll(`button:not(#reroll)`)[e.key-1]?.click())))},window.onkeyup=e=>dl[e.code]=0,window.onblur=()=>{dl={},Y==`run`&&rf()},j.onpointerdown=e=>{j.setPointerCapture(e.pointerId),Z={x:e.clientX,y:e.clientY,a:0,b:0}},j.onpointermove=e=>{Z&&(Z.a=e.clientX-Z.x,Z.b=e.clientY-Z.y)},j.onpointerup=j.onpointercancel=()=>Z=null,uu();var of=0;function sf(e){if(Y===`run`){let t=Math.min(.04,(e-of)/1e3),n=sa();for(let e=0;e<sd;e++){X.p.invincible=y.invincible,y.auto!==`off`&&X.state.t>=cd&&(cd=X.state.t+.35,y.auto===`xp`?X.collectScreenXP(n):X.collectScreen(n));let e=X.tick(t,n,{keys:dl,stick:Z},t/sd);if(e){e===`upgrade`?af():e===`chest`?nf():od(e===`won`);break}}co(X.state,ul,Y)}of=e,requestAnimationFrame(sf)}requestAnimationFrame(sf),addEventListener(`resize`,()=>{da(),Y===`home`?ro(Q):X&&co(X.state,ul,Y)}),function(){let e=document.querySelector(`meta[name="game-version"]`)?.content;if(!e)return;let t=document.querySelector(`#update`),n=!1,r=0,i=``;async function a(){if(!(document.hidden||n||Date.now()<r)){n=!0;try{let n=await fetch(`./version.json?t=`+Date.now(),{cache:`no-store`,signal:AbortSignal.timeout(8e3)});if(!n.ok)return;let{version:r}=await n.json();if(typeof r!=`string`||!r)return;i=r,t.hidden=i===e}catch{}finally{n=!1}}}document.querySelector(`#refreshGame`).onclick=()=>{let e=new URL(location.href);e.searchParams.set(`v`,i),location.replace(e.href)},document.querySelector(`#later`).onclick=()=>{t.hidden=!0,r=Date.now()+3e5},document.addEventListener(`visibilitychange`,a),window.addEventListener(`online`,a),window.addEventListener(`pageshow`,a),setInterval(a,6e4)}(),setInterval(()=>{Y===`home`&&(A(`#energy`).textContent=rl(G))},15e3);