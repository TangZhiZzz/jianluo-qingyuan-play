import{$ as n,A as rn,B as e,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N,O,P,Q,R,S,T,U,V,W as ee,X as te,Y as ne,Z as C,_ as re,a as ie,at as ae,b as oe,c as se,d as ce,et,f as ue,g as de,h as le,i as an,it,j as tn,k as nt,l as at,m as lt,n as st,nt as w,o as ct,ot,p as ut,q as dt,r as en,rt,s as nn,t,tt,u as on,v as sn,w as cn,x as ln,y as un,z}from"./game-DnUmr5qC.js";import{n as dn,r as er,t as tr}from"./art-BIzPp0rH.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function E(e,t){let n=document.createElement(`canvas`);n.width=Math.max(...e.map(e=>e.length)),n.height=e.length;let r=n.getContext(`2d`);return e.forEach((e,n)=>[...e].forEach((e,i)=>{e!==`.`&&(r.fillStyle=t[e],r.fillRect(i,n,1,1))})),n}var nr={"#":`#10132b`,h:`#252845`,b:`#535884`,l:`#9398b4`,s:`#ffb188`,f:`#ffe3b2`,w:`#fffbea`,c:`#a1e8dc`,j:`#39cdbb`,t:`#158a90`,d:`#155670`,r:`#fc4137`,a:`#aa2538`,g:`#ffc255`,y:`#fff2a3`},rr=`.........####..........,........#hbbh#.........,.......#hblbhh#...g....,.......#hhhhh#..gy.....,.......#arrggggg.......,......##hhhhh###.......,.....#hbbbbhhhhh#......,....#hblbbhhhhhhh#.....,...#hhbbhhhhhhhhhh#....,...#hhhhh#hhhffhhh#....,..#hhhhhhffhffffhh#....,..#hbhhff##ffff##h#....,..#hhhhsf##ffff##f#....,.#hhhh#ssfafffffss#....,.#hhbhh#sfffffff##.....,.#hhh##aarrggraa#......,#hh##wcww#jyg#wcw#.....,#h##wwwcwctjt#wwww#....,#h#wwwc#cwct#dcwwww#...,.#cwwcc#ddgggd#ccww#...,.#ctjt#ttagartt#tjt#...,..#df#cwjtdtjwc#fs#....,...##cwwjtdtjwwc##.....,...#cwwjtdddtjwwc#.....,..#cwjjtd###dtjjwc#....,..#jttd##...##dttj#....,...####.......####.....`.split(`,`);function ir(e,t){let n=[...rr],r=[0,0,-1,0,1,0][e];for(let e=0;e<2;e++){let t=Array(23).fill(`.`);for(let n of[7+r,13-r])t.splice(n,3,...e?`###`:`#d#`);n.push(t.join(``))}for(let t=0;t<10;t++){let r=Math.round(4+Math.sin(t*.56+e*1.1)*1.4+(9-t)*.22);for(let e=0;e<2;e++){let i=[...n[r+e]];i[t]===`.`&&(i[t]=e?`a`:`r`),n[r+e]=i.join(``)}}return t&&(n[15]=`.#hhh##aarrggraa#...ff.`,n[16]=`#hh##wcww#jyg#wcw##.ff.`,n[17]=`#h##wwwcwctjt#wwwwwgfs#`,n[18]=`#h#wwwc#cwct#dcwwccg##.`,n[19]=`.#cwwcc#ddgggd#####....`,n[20]=`.#ctjt#ttagartt#.......`,n[21]=`..#df#cwjtdtjwc#.......`),E(n,nr)}var ar=Array.from({length:6},(e,t)=>ir(t,!1)),or=Array.from({length:6},(e,t)=>ir(t,!0)),sr=E([`....w....`,`...cww...`,`...cww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...tcw...`,`...tjc...`,`g..tjt..g`,`.gyyyyyg.`,`...ggg...`,`...#r#...`,`...#a#...`,`...#r#...`,`....g....`,`...rr....`,`..ar.....`],nr),cr=[[`........`,`.....###`,`...##bba`,`..#bbaaa`],[`#.......`,`##......`,`#b##.###`,`.#ba#aaa`],[`..##....`,`.#ab#...`,`#abb#..#`,`#aa#.##a`],[`.....###`,`...##bba`,`..#bbaaa`,`.#baaaaa`],[`.......#`,`..#...#b`,`.#b#.#bb`,`.#bb#baa`],[`....#...`,`#..#b#..`,`#b#ba##a`,`#baaaaaa`],[`..###...`,`.#byb#..`,`.#bab###`,`..#aaaaa`],[`......##`,`....##bb`,`..##baaa`,`.#bbbbbb`],[`.......#`,`......#b`,`.....#ba`,`..###baa`],[`#......#`,`#b#...#b`,`#bb###bb`,`.#bbaaaa`]],lr=[[`..#bbaaa`,`.#baaaaa`,`.#aaaaaa`,`#aaa####`,`#aa##yy#`,`#aa##yy#`,`#aaa####`,`.#aaaaaa`,`..##dddd`,`....####`],[`..#aaaaa`,`##baaaaa`,`#bbba###`,`.#aa##yy`,`..#a##rr`,`...#a###`,`..#baaaf`,`.#baaadd`,`.###d###`,`...##...`],[`..#bbbbb`,`.#bggaaa`,`#bba####`,`#ba#ggrr`,`.#a##yy#`,`#bbba##a`,`#abbgafa`,`.#daaadd`,`..##dd##`,`...###..`]],ur=[[`#102c2b`,`#3a8263`,`#88bb60`,`#ffdf9c`,`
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
.aaadddaaa.`]],dr=ur.map(([e,t,n,r,i])=>E(i.trim().split(`
`),{d:e,a:t,b:n,y:r})),ei=E([`...#########...`,`..#yyyyyyyyy#..`,`.#yggrrrrgggy#.`,`#ygyrraharrgyg#`,`#yggraaaarrggg#`,`#yyyyyyyyyyyyg#`,`#aaaggyyyggaaa#`,`#grrgy###ygrrg#`,`#grrggy#yggrrg#`,`#graaagggaarag#`,`#yyyyggggggggg#`,`.#############.`],{"#":`#381d2b`,y:`#fff098`,g:`#e69c32`,r:`#bb4227`,a:`#762932`,h:`#fd7644`}),ti=E([`......w......`,`.....wwa.....`,`....wwaab....`,`...wwaaabb...`,`..wwaacaabb..`,`.wwaacccaabb.`,`..waacccaab..`,`...waacaab...`,`....waaab....`,`..g..wab..g..`,`..gg..a..gg..`,`.ggggggggggg.`,`..ddddddddd..`,`.aggggggggga.`,`ddddddddddddd`],{w:`#efffff`,a:`#74ffec`,b:`#21a5ac`,c:`#eefebe`,g:`#e6bb67`,d:`#284359`});function ni(e,t,n,r,i){let[a,o,s,c]=ur[t];if(i%21==0){let i=dr[t],a=t===1?4:3;e.fillStyle=`#081a2444`,e.beginPath(),e.ellipse(n,r,19,6,0,0,Math.PI*2),e.fill(),e.drawImage(i,n-Math.floor(i.width*a/2),r-i.height*a+4,i.width*a,i.height*a)}else e.fillStyle=a+`63`,e.fillRect(n,r,10+i%9,3),e.fillStyle=s+`99`,[0,1,6].includes(t)?(e.fillRect(n+3,r-6,3,7),e.fillRect(n+8,r-3,3,5)):(e.fillRect(n+3,r-2,t===2?17:6,2),e.fillStyle=o,e.fillRect(n+9,r+1,5,3)),i%7==0&&(e.fillStyle=c+`bb`,e.fillRect(n,r-6,4,4),e.fillRect(n+9,r-9,3,3))}var ri=[`.........g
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
........##`],ii=[[`#529be4`,`#a9faff`],[`#6684a5`,`#aecfdf`],[`#994970`,`#eb8a7e`],[`#625285`,`#d6c6ad`],[`#278ac8`,`#72def4`],[`#82333a`,`#ff8146`],[`#609239`,`#d2ed52`],[`#354b79`,`#889acc`],[`#803abe`,`#e27df6`],[`#85224e`,`#f15756`]];function ai(e){let[t,n]=ii[e];return E(ri[e].split(`
`).map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#140f24`,d:`#352342`,a:t,b:n,r:`#fc473b`,g:`#f9a232`,y:`#fff077`,f:`#fff6de`})}var D=2*Math.PI,oi=E([`....r..`,`...rr..`,`...ro.r`,`.r.oorr`,`.rroyor`,`rooyyor`,`roywwyo`,`.oywyo.`,`..oyo..`],{r:`#eb4735`,o:`#ff9431`,y:`#ffe369`,w:`#ffffdc`}),si=[`#30e3c7`,`#ffb744`].map(e=>E([`...w...`,`..wwc..`,`.wllcc.`,`wllcccd`,`.lccdd.`,`..cdd..`,`...d...`],{w:`#fffcec`,l:`#bdffec`,c:e,d:`#155a68`}));function ci(e,t,n,r){let i=r?10:7;e.drawImage(si[+r],Math.round(t)-i,Math.round(n)-i,i*2,i*2)}function h(e,t,n,r,i=0,a=D){e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,i,a),e.stroke()}function li(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<8;i++){let a=i%2?r*.24:r;e.lineTo(t+Math.cos(i*D/8)*a,n+Math.sin(i*D/8)*a)}e.closePath(),e.fill()}function ui(e,t,n,r){let i=n?`#ce8cff`:`#32f6df`,a=n?`#ffeaff`:`#eaffff`,o=n?3:6;if(e.globalAlpha*=Math.min(1,(1-r)*2.4),n&&e.scale(-1,1),e.rotate(-.7+2.6*(1-(1-r)**2)),h(e,t,i+`aa`,2),!n){h(e,t*.91,`#e5fff783`,1);for(let n=0;n<24;n++)e.rotate(D/24),e.fillStyle=n%4?`#abfff699`:`#ffe49f`,e.fillRect(t-4,-1,n%4?5:10,2)}for(let n=0;n<o;n++){e.rotate(D/o);let n=D/o*.9;e.beginPath(),e.arc(0,0,t-3,-n,0);for(let r=0;r<=14;r++){let i=r/14,a=-n*i,o=t-3-Math.min(18,t*.16)*(1-i);e.lineTo(o*Math.cos(a),o*Math.sin(a))}e.fillStyle=i+`85`,e.fill(),h(e,t-4,a,3,-n*.65,0);let r=Math.min(46,t*.46);e.save(),e.translate(t-9,0),e.rotate(2.91),e.drawImage(sr,-r*.2,-r*.68,r*.4,r),e.restore(),li(e,t-3,0,5,a)}}function di(e,t,n,r,i,a){e.save(),e.translate(t,n),e.globalAlpha=Math.min(1,a*4),e.beginPath(),e.arc(0,0,r,0,D),e.fillStyle=`#ff591015`,e.fill(),h(e,r,`#ff924488`,2);for(let n=0;n<9;n++){let a=n*2.4+t,o=(i*1.8+n*.36)%1,s=r*(.28+n*.08),c=12+Math.sin(o*Math.PI)*11;e.drawImage(oi,Math.cos(a)*s-c*.4,Math.sin(a)*s-c*.7-o*6,c*.8,c)}e.restore()}function ea(e,t){switch(t.kind){case 1:ui(e,t.radius,t.echo,1-t.life/.35);break;case 4:{let n=1-t.life/.32,r=t.radius*(1-(1-n)**3);e.globalAlpha*=1-n,h(e,r,`#ff5c2b`,9),h(e,r,`#fff1ac`,3);for(let t=0;t<10;t++){e.rotate(D/10);let n=r*(t%2?.62:.91);e.fillStyle=`#ff9838`,e.fillRect(n-18,-3,20,6),e.fillStyle=`#fff6b1`,e.fillRect(n,-2,7,4)}break}case 5:{let n=Math.hypot(t.b-t.x,t.a-t.y),r=Math.max(4,Math.ceil(n/18));e.rotate(Math.atan2(t.b-t.y,t.a-t.x)),e.globalAlpha*=Math.min(1,t.life*6),e.beginPath(),e.moveTo(0,0);for(let i=1;i<r;i++){let a=n*i/r,o=Math.sin(i*21+Math.floor(t.life*24)+t.x)*10;e.lineTo(a,o),i%4==2&&(e.lineTo(a+9,o*2),e.lineTo(a+16,o*2-2),e.moveTo(a,o))}e.lineTo(n,0),e.lineJoin=`round`,e.lineWidth=8,e.strokeStyle=`#945dff99`,e.stroke(),e.lineWidth=2.5,e.strokeStyle=`#e4ffff`,e.stroke(),li(e,n,0,11,`#fef8ff`);break}case`hit`:{let n=1-t.life/.17;e.globalAlpha*=1-n,e.rotate(t.angle);for(let t=-1;t<=1;t++)e.save(),e.rotate(t*.85),e.fillStyle=t?`#89fff4`:`#fffac7`,e.fillRect(3+n*22,-2,12*(1-n),4),e.restore();li(e,0,0,13*(1-n),`#fcffe6`);break}case`pulse`:{let n=1-t.life/.44;e.globalAlpha*=1-n,h(e,24+n*35,t.color,2);for(let r=0;r<8;r++){let i=D*r/8;li(e,Math.cos(i)*32,Math.sin(i)*24-n*38,5,t.color)}break}case`strike`:{let n=1-t.life/.23;if(e.globalAlpha*=1-n,e.rotate(t.angle),t.length)e.fillStyle=`#ffb6586b`,e.fillRect(-t.length,-t.r,t.length*2,t.r*2),e.fillStyle=`#ffedbe`,e.fillRect(-t.length,-3,t.length*2,6);else{h(e,t.r,`#ff8742`,6),t.inner&&h(e,t.inner,`#ffda82`,4);for(let r=0;r<12;r++)e.rotate(D/12),e.fillStyle=`#ffda82`,e.fillRect(t.inner+(t.r-t.inner)*n,-2,12,4)}}}}function ta(e,t,n,r){e.save(),e.rotate(t);for(let t=0;t<3;t++)e.rotate(D/3),h(e,n,r,2,0,1.42),li(e,n,0,5,r);e.restore()}var k=e=>document.querySelector(e),A=document.querySelector(`canvas`),j=A.getContext(`2d`),M=Math.PI*2,m,na,g,ra=()=>({w:m,h:na}),F=!1,ia=`qingyuan.intro.v1`;function aa(){if(F){F=!1,k(`small`).hidden=!0,k(`small`).textContent=``;try{localStorage.setItem(ia,`1`)}catch{}}}var oa=()=>F;function sa(){F||(k(`small`).textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动出剑`:`WASD 移动 · P 暂停`),A.width=innerWidth,A.height=innerHeight,g=Math.min(1.4,Math.max(.63,Math.min(A.width/650,A.height/600))),m=A.width/g,na=A.height/g,j.imageSmoothingEnabled=!1}sa();function I(e,t,n,r,i){j.fillStyle=i,j.fillRect(Math.round(e),Math.round(t),n,r)}function L(e,t,n,r,i){j.fillStyle=i,j.beginPath(),j.ellipse(e,t,n,r,0,0,M),j.fill()}var ca=[[`..###..`,`..#W#..`,`###W###`,`#WWWWW#`,`###W###`,`..#W#..`,`..###..`],[`...W...`,`.WWWWW.`,`WAAWAAW`,`WAAWAAW`,`.WAAAW.`,`..WWW..`,`...W...`],[`...WW..`,`..WW...`,`..WW...`,`.WWWWW.`,`...WW..`,`..WW...`,`..W....`],[`...W...`,`.W.W.W.`,`..WWW..`,`WWWWWWW`,`..WWW..`,`.W.W.W.`,`...W...`]].map((e,t)=>E(e,{"#":ot[t].color,A:ot[t].color,W:`#fffbea`})),la=[[`#...........#`,`w#.........#w`,`wf#..g.g..#fw`,`wff##gag##ffw`,`.wfaagagaaaw.`,`.#agaaaaaga#.`,`.##w#aaa#w##.`,`#aa#r###r#aa#`,`.#aa#####aa#.`,`..#wf#f#fw#..`,`..#a#####a#..`,`.#dd#...#dd#.`],[`.......g.w...`,`........ggg..`,`......##.g...`,`....#ff#.....`,`...#aaaaa#...`,`..#awwaaga#..`,`.#awgaaagaa#.`,`.#aa##a##aa#.`,`.#ag#w#w#ga#.`,`.#adgagagad#.`,`..#dagggad#..`,`...#ddadd#...`,`....#####....`],[`.....#g#.....`,`....#aba#....`,`...#abaad#...`,`..#abaaaad#..`,`..#a#####a#..`,`.#a#bw#wb#a#.`,`.#a#######a#.`,`..#badgadb#..`,`g..#dagaad..g`,`.gggwwwwwggg.`,`..#aa#g#aa#..`,`.#da#...#ad#.`,`#dd#.....#dd#`]].map((e,t)=>E(e,{"#":`#221830`,a:[`#eba337`,`#fa442c`,`#a372f5`][t],w:`#fffbea`,d:`#493458`,b:`#e5acff`,f:`#ffe3a3`,r:`#ff411b`,g:`#ffd558`})),ua=ar[0];function da(e){let t=w[e].themeId,n=Math.round(420*A.clientHeight/A.clientWidth),r=document.createElement(`canvas`);r.width=420,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#08152c`),a.addColorStop(.48,w[e].ground),a.addColorStop(.69,w[e].accent),a.addColorStop(1,`#102d35`),i.fillStyle=a,i.fillRect(0,0,420,n);function o(e,t,n,r,a){i.fillStyle=a,i.fillRect(Math.floor(e),Math.floor(t),Math.ceil(n),Math.ceil(r))}for(let e=1;e<125;e++)o(e*137%420,e*e*31%Math.ceil(n*.47),1,1,`#fff7cb88`);let s=Math.min(41,n*.14);for(let e=3;e>=0;e--)i.beginPath(),i.arc(313,n*(n>590?.42:.36),s+e*6,0,M),i.fillStyle=e?`#ffe8ac12`:`#ffedba`,i.fill();for(let e=0;e<17;e++)o(e*71%420,n*(.3+e%6*.05),20+e%5*12,1+e%3,`#fbdca62b`);for(let e=0;e<4;e++)for(let t=0;t<420;t++){let r=n*(.46+e*.088+.068*Math.sin(t*.045+e*4)+.04*Math.cos(t*.094+e)+.013*Math.cos(t*.27)+.05*Math.cos((t-210)*.023));o(t,r,1,n,[`#507e84`,`#30596a`,`#183e50`,`#0a2837`][e])}let c=n*.605,l=`#103341`;for(let e=35;e<150;e++){let t=Math.max(0,Math.abs(e-93)-19);o(e,c+t*1.5+Math.sin(e*.35)*2,1,n,l)}i.save(),i.translate(93,c);let u=Math.min(1,n/420);i.scale(u,u),i.translate(-93,-c),o(82,c-54,23,60,l);for(let e=0;e<4;e++){let t=c-10-e*17,n=29-e*4;o(93-n*.58,t-14,n*1.16,17,l);for(let e=-n;e<=n;e++){let r=Math.round(10*(1-Math.abs(e)/n)**2+Math.max(0,Math.abs(e)-n+5)*.7);o(93+e,t-10-r,1,4,l),o(93+e,t-11-r,1,1,`#629194`)}for(let e=-1;e<=1;e++)o(92+e*6,t-6,2,4,`#ffd277`);for(let e of[-1,1])o(91+e*(n-4),t-7,3,5,`#ff8952`)}o(92,c-95,2,26,l),o(91,c-91,4,4,`#f5cd81`),i.restore();for(let e=0;e<15;e++)o(e*83%420,n*(.47+e*.013),22+e*3,2,`#9fdfcb29`);i.fillStyle=w[e].ground+`42`,i.fillRect(0,0,420,n);function d(e,t,n){o(e-1,t-n,2,n,`#071f29`);for(let r=0;r<8;r++){let i=(r+2)*n*.022;o(e-i,t-n+r*n*.105,i*2,n*.14,`#071f29`)}}for(let e=0;e<32;e++){let t=e*97%420;Math.abs(t-210)>90&&d(t,n*.84,n*(.13+e%9*.016))}for(let e=0;e<420;e++)o(e,n*.71+Math.abs(e-210)*.15+Math.sin(e*.12)*2,1,n,`#081e28`);for(let e=0;e<5;e++)o(168+e*4,n*.71+e*4,84-e*8,4,[`#82a49b`,`#37626a`,`#274955`,`#153440`,`#0b2531`][e]);let f=Math.min(5,Math.max(1,Math.floor(n*.25/ua.height)));i.imageSmoothingEnabled=!1;let p=dr[t];for(let e of[-1,1])for(let t=0;t<4;t++){let r=210+e*(88+t*35),a=Math.round(f*(.55+t*.16));i.drawImage(p,r-a*6,n*.71+Math.abs(r-210)*.15+4-p.height*a,p.width*a,p.height*a)}i.save(),i.translate(210,Math.floor(n*.71));for(let e of[-1,1])i.save(),i.translate(e*f*14,-f*13),i.rotate(e*.32),i.drawImage(sr,-3*f,-8*f,6*f,15*f),i.restore();i.drawImage(ua,-11*f,-ua.height*f,ua.width*f,ua.height*f),i.restore(),j.setTransform(1,0,0,1,0,0),j.imageSmoothingEnabled=!1,j.drawImage(r,0,0,A.width,A.height)}var eo=document.createElement(`canvas`),to=``,no=0,ro=0;function io(e,t,n){let{p:r,map:i,en:a,loot:o,fx:s,warns:c,t:l,k:u,xp:d,need:f,l:p,boss:N,notice:O,until:P}=e;j.setTransform(g,0,0,g,0,0),j.save(),j.translate(Math.round(m/2-r.x),Math.round(na/2-r.y));let Q=Math.floor(r.x-m/2),R=Math.floor(r.y-na/2),S=[i.themeId,i.ground,m,na].join(`/`);if(S!==to||Math.abs(Q-no-304)>300||Math.abs(R-ro-304)>300){no=Q-304,ro=R-304,to=S;let e=Math.ceil(m)+608,t=Math.ceil(na)+608;(eo.width!==e||eo.height!==t)&&(eo.width=e,eo.height=t);let n=eo.getContext(`2d`);n.setTransform(1,0,0,1,-no,-ro),n.fillStyle=i.ground,n.fillRect(no,ro,e,t);for(let e=Math.floor(no/56)-1;e<(no+eo.width)/56+1;e++)for(let t=Math.floor(ro/56)-1;t<(ro+eo.height)/56+1;t++){let r=Math.abs(Math.sin(e*171+t*47+1)*78431)|0,a=e*56+r%41,o=t*56+r%31;r%4==0&&(n.fillStyle=`#0c243015`,n.beginPath(),n.ellipse(a,o,27,11,0,0,M),n.fill()),ni(n,i.themeId,a,o,r)}}j.drawImage(eo,no,ro),function(e,t,n,r,i,a,o){let s=[0,1,3,4,7].includes(t),c=t===2?85:12,l=t===4?42:s?18:-22,u=(e,t)=>(e%t+t)%t;e.save(),e.fillStyle=ur[t][3];for(let s=0;s<32;s++){let d=n*(.65+s%5*.1)+s*13,f=r-a/2+u(s*237+n*c+Math.sin(d)*12-r*.32,a),p=i-o/2+u(s*s*73+n*l-i*.32,o);e.globalAlpha=.32+.22*Math.sin(d),e.fillRect(Math.round(f),Math.round(p),t===2?10:3,t===5?5:2)}e.restore()}(j,i.themeId,l,r.x,r.y,m,na);for(let t of e.fires)di(j,t.x,t.y,e.fireRadius,l,t.until-l);for(let e of s)(e.kind===1||e.kind===4||e.kind===`strike`)&&(j.save(),j.translate(e.x,e.y),c.length&&e.kind!==`strike`&&(j.globalAlpha=.54),ea(j,e),j.restore());if(e.trial===`guard`&&(L(0,0,24,24,`#63ffe866`),j.drawImage(ti,-23,-36+Math.round(Math.sin(l*3)*2),46,59),I(-24,28,48,5,`#20152f`),I(-24,28,e.stone*4,5,`#67ffe6`)),e.chest){j.save(),j.translate(e.chest.x,e.chest.y);for(let e=0;e<4;e++){let t=(e/4+l*.8)%1;I(Math.sin(e*7+t)*23,-9-t*28,3,3,`#ffea83`)}L(0,10,23,7,`#16232499`),j.drawImage(ei,-23,-21,46,36),j.restore()}for(let t of c){let n=1-t.life/t.duration;j.save(),j.translate(t.x,t.y),j.rotate(t.angle),j.lineWidth=2,j.strokeStyle=`#ffe9c3`,j.fillStyle=e.castId>=10?`#c343ff70`:`#ff253964`,j.beginPath(),t.length?j.rect(-t.length,-t.r,t.length*2,t.r*2):(j.arc(0,0,t.r,0,M),t.inner&&(j.moveTo(t.inner,0),j.arc(0,0,t.inner,0,M,!0))),j.fill(`evenodd`),j.stroke(),j.clip(`evenodd`),j.fillStyle=t.life<.22?`#ffd76dca`:`#ff602697`,t.length?j.fillRect(-t.length,-t.r*n,t.length*2,t.r*2*n):(j.beginPath(),j.arc(0,0,t.inner+(t.r-t.inner)*n,0,M),j.fill()),j.restore()}for(let e of o)Math.abs(e.x-r.x)>m/2+24||Math.abs(e.y-r.y)>na/2+24||(L(e.x,e.y,8,8,`#48fdda44`),ci(j,e.x,e.y,e.v>1));for(let t of e.bolts){for(let e=1;e<=3;e++)L(t.x-t.dx*e*7,t.y-t.dy*e*7,7-e,7-e,`#d893ff88`);L(t.x,t.y,10,10,`#cc89ff88`),L(t.x,t.y,6,6,`#f5caff`)}for(let n of a){let r=n.special;if(r&&r.wind>0){if(j.save(),j.translate(n.x,n.y),j.rotate(Math.atan2(r.dy,r.dx)),j.strokeStyle=r.kind===2?`#e8bcff`:`#ffd682`,j.lineWidth=2,j.fillStyle=`#ff482c55`,r.kind===1)j.beginPath(),j.arc(0,0,100,0,M),j.fill(),j.stroke(),L(0,0,100*(1-r.wind/.9),100*(1-r.wind/.9),`#ff643e77`);else{let e=r.kind===0?28:16,t=r.kind===0?320:600;r.kind===2&&(j.fillStyle=`#a855ff55`),j.fillRect(0,-e,t,2*e),j.setLineDash([7,6]),j.strokeRect(0,-e,t,2*e)}j.restore()}let i=n.r;if(n.type===3&&(L(n.x,n.y,52,52,`#ff522744`),j.save(),j.translate(n.x,n.y),ta(j,l*(e.rage?3:1),57,e.rage?`#ff6840`:`#ffd269`),j.restore()),r&&r.dash>0){j.save(),j.translate(n.x,n.y),j.rotate(Math.atan2(r.dy,r.dx));for(let e=-1;e<=1;e++)I(-42-Math.abs(e)*9,e*8,38,3,`#ffe5a288`);j.restore()}L(n.x,n.y+i*.7,i,5,`#11202788`),j.globalAlpha=n.hit>0?.55:1;let a=Math.abs(Math.sin(l*(n.type===1?10:5)+n.x*.02)),o=Math.round(i*(n.type===3?1.12:1.24)),s=Math.round(o*(.94+a*.09));j.drawImage(r?la[r.kind]:t[n.type],Math.round(n.x-o),Math.round(n.y+i-s*2-a*4),o*2,s*2),n.type===2&&(I(n.x-20,n.y-46,40,5,`#160c27`),I(n.x-19,n.y-45,38*n.hp/n.max,3,`#ffcb62`)),j.globalAlpha=1,n.type<2&&e.field.until[3]>l&&(I(n.x-i,n.y-i,2*i,2*i,`#85dbff66`),j.drawImage(ca[3],n.x-7,n.y-i-9,14,14))}for(let t of e.field.drops){let e=ot[t.kind].color,n=t.y+Math.sin(l*4)*3;j.globalAlpha=t.expires-l<5?.7+.3*Math.sin(l*10):1,j.save(),j.translate(t.x,n),ta(j,-l,20,e),j.restore(),L(t.x,n,18,18,e+`44`),L(t.x,n,14,14,e),L(t.x,n,12,12,`#102638`),j.drawImage(ca[t.kind],Math.round(t.x-10),Math.round(n-10),21,21),j.globalAlpha=1}(e.field.until[2]>l||e.rangeUntil>l)&&(j.save(),j.translate(r.x,r.y),e.field.until[2]>l&&ta(j,l*3,35,`#ffb947`),e.rangeUntil>l&&ta(j,-l*2,42,`#a1dcff`),j.restore()),e.field.until[1]>l&&(j.strokeStyle=`#60ffce`,j.lineWidth=3,j.beginPath(),j.arc(r.x,r.y-3,31,0,M),j.fillStyle=`#52ffd824`,j.fill(),j.stroke()),L(r.x,r.y+20,24,7,`#08252d99`),j.save(),j.translate(r.x,r.y),j.strokeStyle=`#93ffebbb`,j.lineWidth=2,j.beginPath(),j.ellipse(0,18,27,9,0,0,M),j.stroke();let T=e.swords.length>0;j.scale(T&&!r.walk&&Math.sign(Math.cos(e.swords[0].angle))||r.face,1);let U=l*(r.walk?13:3);j.translate(0,Math.round(Math.sin(U)*1.5)),j.save(),j.translate(23,-9+Math.sin(l*4)*3),j.rotate(.38),e.swords.length||j.drawImage(sr,-8,-20,16,40),j.restore(),r.inv>0&&Math.sin(l*38)>0&&(j.globalAlpha=.55),j.drawImage((T?or:ar)[Math.floor(U)%(r.walk?ar.length:2)],-22,-37,46,58),j.restore();for(let e of s)if(e.kind!==1&&e.kind!==4&&e.kind!==`strike`){if(j.save(),j.translate(e.x,e.y),e.kind===6){let t=1-(e.life/.32)**2,n=(r.x-e.x)*t,i=(r.y-e.y)*t;j.strokeStyle=`#65ffdc99`,j.lineWidth=2,j.beginPath(),j.moveTo(n*.84,i*.84),j.lineTo(n,i),j.stroke(),I(n-3,i-3,6,6,`#abffea`)}if(e.kind===3){j.globalAlpha=e.life/.17,j.rotate(.35);for(let e=0;e<4;e++)j.rotate(M/4),I(3,-2,26,4,`#ffb02e`),I(2,-1,20,2,`#ffffbc`)}(e.kind===5||e.kind===`hit`||e.kind===`pulse`)&&ea(j,e),e.kind===0&&(j.rotate(e.a),j.globalAlpha=e.life/.32,I((.32-e.life)*100,0,10,4,`#ffdc8c`),I((.32-e.life)*100,0,4,3,`#fffbea`)),j.restore()}for(let t of e.swords)j.save(),j.translate(t.x,t.y),j.rotate(t.angle+Math.PI/2),j.drawImage(sr,-8,-20,16,40),j.restore();j.textAlign=`center`,j.lineJoin=`round`;for(let e of r.numbers){let t=.62-e.life,n=e.y-64*t;j.globalAlpha=Math.min(1,e.life*4),j.font=`900 `+(e.crit?23+Math.round(9*Math.max(0,1-t*7)):16)+`px system-ui`,j.fillStyle=e.crit?`#ffda51`:`#fffbe7`,j.strokeStyle=e.crit?`#79350e`:`#162234`,j.lineWidth=4;let r=e.n+(e.crit?`!`:``);j.strokeText(r,e.x,n),j.fillText(r,e.x,n)}if(j.restore(),j.save(),j.setTransform(1,0,0,1,0,0),j.font=`bold 13px system-ui`,e.chest){let t=(e.chest.x-r.x)*g,n=(e.chest.y-r.y)*g,i=A.width/2,a=A.height/2,o=Math.abs(t)>i||Math.abs(n)>a,s=Math.max(1,Math.abs(t)/Math.max(1,i-51),Math.abs(n)/Math.max(1,a-(n<0?163:94))),c=Math.ceil(e.chest.expires-l);j.save(),j.textAlign=`center`,o?(j.translate(i+t/s,a+n/s),I(-43,-21,86,42,`#101c2cf2`),j.save(),j.translate(-28,0),j.rotate(Math.atan2(n,t)),j.fillStyle=`#ffda74`,j.beginPath(),j.moveTo(10,0),j.lineTo(-7,-8),j.lineTo(-3,0),j.lineTo(-7,8),j.fill(),j.restore(),j.fillStyle=`#ffdf8b`,j.fillText(`宝箱`,10,-4)):(j.translate(Math.max(42,Math.min(A.width-42,i+t)),a+n+(n+a<150?22*g+14:-22*g-14)),I(-39,-11,78,22,`#101c2cdd`)),j.fillStyle=c<=5?`#ff9778`:`#ffe69d`,j.font=`bold 12px system-ui`,j.fillText(c+`秒后消失`,o?11:0,o?13:4),j.restore()}let V=0;if(e.rangeUntil>l){let t=A.height-40-V++*30;I(10,t,91,26,`#071c29dc`),j.fillStyle=`#ffe69d`,j.fillText(`范围 `+Math.ceil(e.rangeUntil-l)+`s`,20,t+18)}if(e.field.until.forEach((e,t)=>{if(e<=l)return;let n=A.height-40-V++*30;I(10,n,91,26,`#071c29dc`),j.fillStyle=ot[t].color,j.fillText(ot[t].name+` `+Math.ceil(e-l)+`s`,20,n+18)}),j.restore(),r.combo>=2){j.save(),j.setTransform(1,0,0,1,0,0);let e=A.width-126,t=A.height-67;I(e,t,110,44,`#071c29dd`),j.fillStyle=r.combo>=50?`#ffac54`:`#ffe299`,j.font=`bold 16px system-ui`,j.textAlign=`center`,j.fillText(r.combo+` 连斩`,e+55,t+23),I(e+8,t+32,94*(r.comboEnd-l)/3,4,`#6df4cc`),j.restore()}k(`#level`).textContent=`Lv.`+p;let ee=`生命 ${r.hp} / ${r.max}`,te=k(`#life`);te.textContent!==ee&&(te.textContent=ee),k(`#hp`).style.width=r.hp/r.max*100+`%`;let ne=e.maxed?`已满级`:`经验 ${d} / ${f}`,C=k(`#xp-value`);C.textContent!==ne&&(C.textContent=ne),k(`#xp`).style.width=e.maxed?`100%`:Math.min(100,d/f*100)+`%`,k(`#kills`).textContent=String(u),k(`#banner`).hidden=l>=P||n!=`run`,k(`#banner`).textContent=O||``,k(`#boss`).hidden=!N||n==`end`,N&&(k(`#boss span`).textContent=(e.endless?`第 `+(e.cleared+1)+` 轮`:i.king)+(e.showdown?` · 决战`:e.rage?` · 狂暴`:``)+`　`+Math.ceil(Math.max(0,N.hp))+` / `+N.max,k(`#cast`).textContent=c.length?it[e.castId]+` · `+Math.min(...c.map(e=>e.life)).toFixed(1)+`s`:`追击中`,k(`#boss em`).style.width=Math.max(0,N.hp/N.max*100)+`%`);let re=Math.max(0,Math.ceil((e.trial?60:180)-l));if(e.trial&&(k(`#stage`).textContent=e.trial===`hunt`?`限时歼灭 · `+u+`/100`:`灵石耐久 · `+e.stone+`/12`),e.endless&&(k(`#stage`).textContent=`无尽试炼 · 第 `+(e.cleared+1)+` 轮`),k(`#time`).textContent=e.endless?Math.floor(l/60)+`:`+String(Math.floor(l%60)).padStart(2,`0`):e.duel?l.toFixed(1)+` 秒`:N?`首领战`:`0`+Math.floor(re/60)+`:`+String(re%60).padStart(2,`0`),F){let e=k(`small span`),t=l<4?innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 飞剑自动攻击`:`WASD 移动 · 飞剑自动攻击`:l<8?`靠近青色晶石，拾取经验`:`升级时从三张卡中选一项`;e.textContent!==t&&(e.textContent=t)}k(`small`).hidden=l>(F?12:7)||n!=`run`||!k(`small`).textContent}var ao=`qingyuan.sound.v1`,oo=`qingyuan.volume.v1`,v=!0,b=75;function so(){return b}try{let e=Number(localStorage.getItem(oo)??75);Number.isInteger(e)&&e>=0&&e<=100&&(b=e),v=localStorage.getItem(ao)!==`off`}catch{}var B,y,co,lo=new Map,uo={critical:.19,combo:.45,threat:.4,dash:.25,bolt:.24,stone:.35,smash:.24,stage:.1,shot:.16,impact:.16,blast:.32,echo:.2,chain:.32,slash:.32,xp:.21,warning:.38,elite:.35,pickup:.24,kill:.2,hurt:.24},es;function ts(){if(v&&window.AudioContext)try{if(!B){let e=new AudioContext;y=e.createGain(),(es=e.createGain()).connect(y),y.gain.value=b*.006;let t=e.createDynamicsCompressor();t.threshold.value=-17,t.knee.value=9,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,y.connect(t).connect(e.destination),co=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let n=co.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;B=e}B.state!==`running`&&B.resume().catch(()=>{})}catch{v=!1}}function H(e){let t=B;if(!v||!t||document.hidden||t.state!==`running`)return;let n=t.currentTime;if(n-(lo.get(e)??-1)<(uo[e]??.05))return;lo.set(e,n),is=!0,(e===`warning`||e===`rage`||e===`threat`)&&(es.gain.cancelAndHoldAtTime?es.gain.cancelAndHoldAtTime(n):es.gain.cancelScheduledValues(n),es.gain.linearRampToValueAtTime(.28,n+.015),es.gain.setValueAtTime(.28,n+.42),es.gain.linearRampToValueAtTime(1,n+.65));let r=[`shot`,`slash`,`kill`,`xp`,`critical`,`impact`,`chain`,`blast`,`echo`,`combo`].includes(e)?es:y;function i(e,i,a,o,s=0,c=!1){let l=n+s,u=t.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(o,l+Math.min(.02,a*.15)),u.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(r);let d=c?t.createBufferSource():t.createOscillator(),f;if(`buffer`in d){d.buffer=co;let e=t.createBiquadFilter();e.type=`bandpass`,e.Q.value=1.2,d.connect(e).connect(u),f=e.frequency}else d.connect(u),f=d.frequency;f.setValueAtTime(e,l),f.exponentialRampToValueAtTime(i,l+a),d.start(l),d.stop(l+a)}switch(e){case`sort`:for(let e=0;e<3;e++)i(960+e*210,530,.06,.085,e*.045);break;case`stage`:case`reroll`:i(420,1800,.13,.19,0,!0),i(1700,400,.14,.12,.065,!0);break;case`pause`:i(560,220,.14,.11);break;case`resume`:i(260,670,.14,.09);break;case`speed`:i(450,1320,.095,.08);break;case`select`:i(490,1240,.12,.09),i(1780,1730,.28,.055,.035);break;case`equip`:i(370,120,.095,.18),i(2300,1530,.14,.15,.03,!0);break;case`lock`:i(660,230,.056,.11),i(420,180,.065,.14,.054);break;case`forge`:i(140,60,.22,.25),i(2700,1100,.24,.25,0,!0),i(1750,1690,.5,.115,.05),i(3180,3140,.34,.04,.06);break;case`scrap`:for(let e=0;e<4;e++)i(2100-e*270,320,.14,.17,.045*e,!0);break;case`reward`:case`spend`:for(let t=0;t<(e===`reward`?4:2);t++)i(2080-t*95,1800-t*92,.15,.07,.05*t),i(3500,2e3,.06,.1,.05*t,!0);break;case`error`:i(235,125,.18,.13),i(200,115,.15,.095,.11);break;case`sweep`:i(2400,180,.35,.26,0,!0),i(1580,1510,.34,.085,.16);break;case`heal`:i(390,910,.26,.1),i(1300,1400,.18,.05,.1);break;case`shield`:i(152,420,.23,.16),i(1230,1190,.45,.06,.025);break;case`freeze`:i(3500,570,.5,.2,0,!0),i(1870,1880,.37,.075);break;case`frenzy`:i(130,380,.24,.18),i(380,2400,.31,.19,.03,!0);break;case`critical`:i(2250,430,.11,.17,0,!0),i(760,310,.085,.07);break;case`combo`:i(170,65,.25,.19),i(770,1560,.24,.08,.04);break;case`threat`:i(270,600,.23,.13),i(480,380,.18,.07,.12);break;case`dash`:i(2300,100,.34,.27,0,!0);break;case`bolt`:i(1280,350,.19,.08),i(2200,480,.2,.13,0,!0);break;case`stone`:i(270,86,.31,.23),i(2200,800,.3,.14,0,!0);break;case`smash`:i(105,32,.38,.29),i(820,95,.3,.3,0,!0);break;case`appear`:i(1530,1520,.42,.085),i(1840,1790,.31,.06,.12);break;case`round`:i(360,1060,.34,.14),i(2070,1700,.33,.05,.12);break;case`impact`:i(330,110,.09,.08),i(2300,710,.06,.09,0,!0);break;case`chain`:for(let e=0;e<3;e++)i(4100-e*640,750,.09,.18,e*.043,!0);break;case`blast`:i(120,42,.32,.22),i(970,130,.38,.24,0,!0);break;case`echo`:i(510,3300,.18,.14,0,!0),i(1620,940,.18,.041,.03);break;case`warning`:i(490,860,.23,.22),i(1640,1430,.28,.09,.06),i(1450,1250,.22,.12,.04,!0);break;case`rage`:i(165,50,.58,.42),i(120,440,.46,.4,0,!0),i(360,72,.32,.22,.14,!0);break;case`elite`:i(220,54,.28,.32),i(900,190,.23,.34,0,!0),i(1650,1300,.27,.055,.05);break;case`chest`:i(280,100,.11,.26,0,!0),i(1140,1120,.43,.14,.05),i(2490,2440,.32,.06,.09);break;case`click`:i(760,410,.065,.12);break;case`shot`:i(1900,480,.14,.14,0,!0),i(940,540,.086,.032,.018);break;case`slash`:i(2700,190,.29,.26,0,!0),i(190,75,.16,.12,.035),i(1220,740,.19,.052);break;case`kill`:i(300,75,.1,.115);break;case`hurt`:i(190,45,.31,.36),i(940,90,.22,.28,0,!0);break;case`xp`:i(820,1160,.09,.046);break;case`pickup`:i(630,1260,.17,.14),i(1770,1760,.28,.065,.08);break;case`start`:i(230,2100,.35,.24,0,!0),i(920,913,.45,.09,.1);break;case`boss`:i(135,42,.85,.48),i(800,100,.48,.33,0,!0);break;case`awaken`:i(310,1850,.32,.17),i(2020,1680,.46,.11,.09);break;case`upgrade`:i(520,1350,.24,.17),i(1560,1550,.48,.12,.12);break;case`win`:i(380,1200,.32,.18),i(1050,1045,.85,.21,.16),i(2100,2090,.64,.09,.17);break;case`loss`:i(360,70,.85,.28),i(780,120,.46,.25,0,!0)}}var ns=()=>v?`音效 · 开`:`音效 · 关`;function rs(){v=!v;try{localStorage.setItem(ao,v?`on`:`off`)}catch{}ts(),B&&y.gain.setTargetAtTime(v?b*.006:0,B.currentTime,.008),v&&H(`click`)}for(let e of[`pointerdown`,`touchend`,`keydown`,`click`])document.addEventListener(e,ts,{capture:!0,passive:!0});var is=!1;document.addEventListener(`click`,()=>{is=!1},!0),document.addEventListener(`click`,e=>{!is&&e.target instanceof Element&&e.target.closest(`button`)&&H(`click`)}),document.addEventListener(`visibilitychange`,()=>{B&&y.gain.setTargetAtTime(document.hidden||!v?0:b*.006,B.currentTime,.012)});var as=`qingyuan.ambience.v1`,os=!0;try{os=localStorage.getItem(as)!==`off`}catch{}var ss=()=>`环境声 · `+(os?`开`:`关`),cs=[[520,.12,.039],[310,.095,.049],[850,.17,.037],[220,.08,.055],[1150,.135,.035],[125,.21,.065],[405,.09,.04],[650,.15,.042],[930,.11,.034],[165,.16,.061]],ls,us;function ds(e){us?.(),us=void 0;let t=B;if(!t||!v||!os||e===void 0||document.hidden)return;let[n,r,i]=cs[e];if(!ls){ls=t.createBuffer(1,t.sampleRate*4,t.sampleRate);let e=ls.getChannelData(0),n=319;for(let t=0;t<e.length;t++)n=Math.imul(n,1664525)+0x3c6ef35f>>>0,e[t]=n/0x80000000-1}let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=ls,a.loop=!0,o.type=`bandpass`,o.frequency.value=n,o.Q.value=.7;let c=t.createOscillator(),l=t.createGain();c.frequency.value=r,l.gain.value=n*.35,c.connect(l).connect(o.frequency),s.gain.value=0,s.gain.setTargetAtTime(i,t.currentTime,.24),a.connect(o).connect(s).connect(y),a.start(),c.start(),us=()=>{s.gain.setTargetAtTime(0,t.currentTime,.025),a.stop(t.currentTime+.15),c.stop(t.currentTime+.15)}}var ec=[`看到脚下红圈后，沿任一方向跑出边界。`,`向长条的两侧移动，沿着长条跑很难躲开。`,`落点排成一线，向队列侧面移动。`,`躲开中心圆，停在外环内侧的空隙。`,`沿斜线移动，同时离开横竖两条红带。`,`避开中心，朝外围两处落点之间的空隙走。`,`从花瓣之间穿出，别停在中央。`,`沿两条斜线之间的空隙离开交叉点。`,`站在两条红环之间，等红环消退。`,`斜向离开中心，在外环内侧停下。`,`横向离开中线，停在两条红带之间。`,`先出中心圈，再停在第一条红环内侧。`,`沿两条红带的夹角向外跑，避开交叉点。`];function tc(e,t=nt(e).zones){let n=t.map(({x:e,y:t,angle:n,r,length:i,inner:a})=>{if(i)return`<rect x="${e-i}" y="${t-r}" width="${i*2}" height="${r*2}" transform="rotate(${n*180/Math.PI} ${e} ${t})"/>`;let o=n=>`M${e-n},${t} a${n},${n} 0 1,0 ${2*n},0 a${n},${n} 0 1,0 ${-2*n},0`;return`<path fill-rule="evenodd" d="${o(r)+(a?o(a):``)}"/>`}).join(``),r=[0,Math.PI/2,Math.PI/4,Math.PI/5,Math.PI/6].flatMap(e=>[106,80,145,65,125,170].map(t=>({x:Math.cos(e)*t,y:Math.sin(e)*t}))).find(e=>t.every(t=>!ae(t,e))&&Array.from({length:8},(t,n)=>({x:e.x+12*Math.cos(n*Math.PI/4),y:e.y+12*Math.sin(n*Math.PI/4)})).every(e=>t.every(t=>!ae(t,e)))),i=r?`<circle cx="${r.x}" cy="${r.y}" r="12" fill="#78ffce" stroke="#103e32" stroke-width="4"/>`:``,a=Math.max(210,...t.filter(e=>!e.length).map(e=>Math.abs(e.y)+e.r+12)),o=Math.max(330,a*1.3);return`<svg class="attackMap" aria-label="${it[e]}预警示意" viewBox="${-o} ${-a} ${o*2} ${a*2}" role="img"><g fill="#ff62495c" stroke="#ff9c82" stroke-width="3">${n}</g><circle r="10" fill="#fff" stroke="#102232" stroke-width="3"/>${i}</svg>`}function nc(e,t,n){let r=nt(t),i=r.player;e.innerHTML=`<div class="manual drill"><h2>${it[t]} · 躲避练习</h2>
 <p>点击落脚点或用 WASD、方向键移动</p>
 ${tc(t,r.zones)}
 <div class="legend"><b>绿点为建议位置</b>　以脚下白点判定</div>
 <p class="tip" role="status">准备</p><p>${ec[t]}</p>
 <button id="again">重新练习</button><button id="backGuide">返回图鉴</button></div>`;let a=e.querySelector(`svg`),o=a.viewBox.baseVal,s=a.querySelector(`circle`);a.insertAdjacentHTML(`beforeend`,`<image href="${ar[0].toDataURL()}" width="74" height="74" x="-37" y="-69"/>`);let c=a.querySelector(`image`);a.append(s),s.setAttribute(`r`,`6`);let l=Array.from(a.querySelector(`g`).children),u=e.querySelector(`.tip`),d=new AbortController,{signal:f}=d,p=0,N=performance.now(),O=1.5,P,Q=new Set,R=()=>{d.abort(),cancelAnimationFrame(p)};e.addEventListener(`close`,R,{signal:f}),e.querySelector(`#again`).onclick=()=>{R(),nc(e,t,n)},e.querySelector(`#backGuide`).onclick=()=>{R(),n()},a.onpointerdown=e=>{let t=a.getScreenCTM();t&&(P=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse()))},window.addEventListener(`keydown`,e=>{[`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.code)&&(e.preventDefault(),P=void 0,Q.add(e.code))},{signal:f}),window.addEventListener(`keyup`,e=>Q.delete(e.code),{signal:f}),window.addEventListener(`blur`,()=>Q.clear(),{signal:f}),document.addEventListener(`visibilitychange`,()=>{N=performance.now(),Q.clear()},{signal:f});let S=(e,t)=>Number(Q.has(e)||Q.has(t));function T(t){if(!e.open)return R();let n=Math.max(0,(t-N)/1e3);if(N=t,document.hidden){p=requestAnimationFrame(T);return}if(O>0){if((O-=n)>0){u.textContent=`准备 · `+Math.ceil(O)+` 秒`,p=requestAnimationFrame(T);return}n=-O,H(`warning`)}let a=P?.x??i.x+1e3*(S(`KeyD`,`ArrowRight`)-S(`KeyA`,`ArrowLeft`)),d=P?.y??i.y+1e3*(S(`KeyS`,`ArrowDown`)-S(`KeyW`,`ArrowUp`)),f=(e,t)=>Math.max(-t+14,Math.min(t-14,e)),Q=r.step(n,f(a,o.width/2)-i.x,f(d,o.height/2)-i.y);for(let e of[c,s])e.setAttribute(`transform`,`translate(${i.x} ${i.y})`);if(Q){let e=Q===`safe`;return u.textContent=e?`成功躲避 · 全部落点已避开`:`被击中 · 试试绿点附近`,H(e?`upgrade`:`hurt`),e&&l.forEach(e=>e.setAttribute(`opacity`,`0.15`)),R()}let U=1/0;r.zones.forEach((e,t)=>{e.life<=0?l[t].setAttribute(`opacity`,`0.15`):(U=Math.min(U,e.life),l[t].setAttribute(`fill-opacity`,String(1-e.life/e.duration*.7)))}),u.textContent=`距下一击 `+U.toFixed(1)+` 秒`,p=requestAnimationFrame(T)}p=requestAnimationFrame(T)}var rc={damage:`M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,delay:`M2 6h8M2 10h5M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,radius:`M12 2v5m0 10v5M2 12h5m10 0h5M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M11 12h2`,count:`M12 21V3l-2 4m2-4 2 4M8 18 3 7l4 2M16 18l5-11-4 2`,speed:`M2 8h12a3 3 0 1 0-3-3M5 12h14a2 2 0 1 0-2-2M2 16h11a3 3 0 1 1-3 3`,pickup:`M5 4v10a7 7 0 0 0 14 0V4h-4v10a3 3 0 0 1-6 0V4ZM5 9h4m6 0h4`,crit:`M12 2l2 7 7-4-5 7 6 4-8-1-2 7-2-7-8 1 6-4-5-7 7 4Z`,hp:`M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5ZM8 12h8m-4-4v8`,lightning:`M14 2 4 14h7l-1 8 10-13h-7Z`,fire:`M10 2c1 7-7 8-5 15 2 7 14 6 14-3l-2-6-2 4Q15 5 10 2ZM12 13q-6 7 0 8 5 0 0-8Z`,wind:`M4 13A8 8 0 1 1 8 19M2 8l2 5 5-2M7 16q12-10 9-4l-5 5`,shield:`M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6`},ic=[`#8bdcff`,`#ffad79`,`#77ebca`];function ac([,,e,t,{name:n,stat:r,before:a,after:o}],{p:s,l:c}){let l=o-a,u={damage:[`基础攻击`,`飞剑、剑阵和功法伤害一起提升`],delay:[`间隔（毫秒）`,`飞剑冷却缩短 `+Math.round(-l/a*100)+`%`],radius:[`剑阵基础半径`,`回风斩同步扩大，飞剑、弹射、爆炸及火域范围 +`+l/2],count:[`每轮飞剑`,`每把飞剑攻击一个不同目标`],speed:[`移动速度`,`加快移动，便于躲避预警`],pickup:[`吸取范围`,`吸取更远的经验和道具，不含宝箱`],crit:[`暴击率`,`暴击造成双倍伤害，上限 80%`],hp:[`当前生命`,`立即恢复 `+l+` 点，不增加生命上限`]}[r],d=e=>r===`delay`?Math.round(e*1e3):r===`crit`?+(e*100).toFixed(1)+`%`:e,f;return t&&!s.combos.learned.has(t.id)&&(f=s.ranks[C.indexOf(t)]>0?(c>=10?`选后激活`:`10 级激活`)+t.name:`可搭配`+t.name),{name:n,tag:i[e],icon:r,color:O[e],metric:u[0],value:d(a)+` → `+d(o),detail:u[1],note:f}}function oc({p:e,l:t},n){let{id:r,name:i,cards:a}=C[n],o=e.ranks[n]+1,s=e.combos.learned.has(r),c=e.combos.active.has(r),l=n===0&&e.delay<=.12||n===2&&e.radius>=290?a[1]:a[0],u=c?`组合已激活`:s?t>=10?`选后激活组合`:`10 级自动激活`:`还需`+l,d=[[`每发射 3 轮`,`最多 `+o*3+` 跳`,`从首个目标弹射，每跳造成攻击力的 100%`,`弹射上限再加 2 跳`],[`飞剑击杀时`,`范围爆炸`,`对周围敌人造成攻击力的 `+o*60+`% 伤害`,`留下 2 秒火域，每半秒造成攻击力的 30% 伤害`],[`剑阵发动后`,`追加 `+o+` 斩`,`每斩对阵内敌人造成攻击力的 100% 伤害`,`追加斩击对精英和首领增伤 30%`]][n];return{name:i,tag:`第 `+o+` 重`,color:ic[n],icon:r,metric:d[0],value:d[1],detail:d[2],note:u,bonus:d[3]}}function sc(e,t,n,r){let i=document.querySelector(`#forge`);function a(o=``){cn(e);let s=sn(e,t),c=n?ln(e).map(({name:e,count:t,goal:n,gold:r,done:i})=>({label:e+` `+t+`/`+n,reward:r+` 金币`,done:i,ready:t>=n})):S.map((n,r)=>({label:(r+1)*10+` 星`,reward:n,done:!!(e.chapters[t]&1<<r),ready:s>=(r+1)*10}));i.innerHTML=(n?`<h2>每日任务</h2><p>本机午夜重置 · 修改系统时间会影响进度</p>`:`<h2>第 `+(t+1)+` 章 · ★ `+s+`/30</h2><progress value="`+s+`" max="30"></progress>`)+c.map(({label:e,reward:t,done:r,ready:i},a)=>(n&&a===3?`<h2>永久成就</h2>`:``)+`<div class="prizeRow"><span>`+e+`<br><b>`+t+`</b></span><button data-prize="`+a+`" `+(r||!i?`disabled`:``)+`>`+(r?`已领取`:i?`领取`:`未达成`)+`</button></div>`).join(``)+`<p role="status">`+o+`</p><button id="closeProgress">返回</button>`,i.querySelectorAll(`[data-prize]`).forEach((i,o)=>{i.onclick=()=>{let i=n?oe(e,o):un(e,t,o);H(i?`reward`:`error`),r(),a(i?`已领取 `+c[o].reward:`未领取，请检查进度、库存或本地存储`)}}),i.querySelector(`#closeProgress`).onclick=()=>i.close()}a(),i.showModal()}var cc=`<svg class="pixel-art" aria-hidden="true" viewBox="0 0 32 32" style="stroke:none" shape-rendering="crispEdges"><path fill="#4e2b26" d="M8 3h6v2h4V3h6v4h-2v4h2v3h3v4h2v9h-3v2H6v-2H3v-9h2v-4h3v-3h2V7H8z"/><path fill="#c27325" d="M10 5h3v2h6V5h3v2h-2v5h2v3h3v4h2v7H5v-7h2v-4h3v-3h2V7h-2z"/><path fill="#f9b937" d="M11 12h9v3h3v4h2v4H7v-5h2v-3h2z"/><path fill="#ffe990" d="M10 15h3v2h-3v2H8v-2h2zM14 16h5v2h2v4h-2v2h-5v-2h-2v-4h2z"/><path fill="#bc6923" d="M15 19h3v2h-3z"/><path fill="#ee6046" d="M10 9h12v3H10z"/></svg>`;function lc({gold:e,diamonds:t}){return`<div class="wallet"><b>金币 ${e}</b><b class="diamonds">◆ 钻石 ${t}</b></div>`}var x={enabled:!1,auto:`off`,invincible:!1};function uc(e){return`⚡ ${on(e)}/100`}function dc(e,t,n){let r=document.querySelector(`#forge`),i=t.items.find(t=>t.on&&t.slot===e),a=t.mats[e],o=`该部位未穿戴装备`;if(i){let n=ee(i);if(o=z(i)+` Lv.`+i.level,n){let r={...i,grade:i.grade+1},s=e===3?`%`:``,c=[n.gold>t.gold?`${n.gold-t.gold} 金币`:``,n.qty>a?`${V[e]} ×${n.qty-a}`:``].filter(Boolean);o+=` → ${z(r)}<br>${tn[e]} +${p(i)}${s} → +${p(r)}${s}<br>需 ${n.gold} 金币 · ${V[e]} ×${n.qty}<br><b>${c.length?`还缺 `+c.join(`、`):`可以升品`}</b>`}else o+=` · 已达最高品质`}r.innerHTML=`${dn[e]}<h2 style="color:${er[e]}">${V[e]}</h2><p>持有 <b>${a}</b> 个　·　用于${dt[e]}升品</p><p class="forgePlan">${o}</p><p>分解${dt[e]}、领取星级宝箱或在商城购买可获得。</p>${i?`<button id="viewWorn">查看装备</button>`:``}<button id="backPack">返回背包</button>`,i&&(r.querySelector(`#viewWorn`).onclick=()=>n(i)),r.querySelector(`#backPack`).onclick=()=>r.close(),r.showModal()}function el(e,t,n=``){let r=e.querySelector(`.goods`)?.scrollTop??0,i=V.map((e,t)=>`<button data-buy="${t}" style="--tone:${er[t]}" title="${dt[t]}升品">
 ${dn[t]}<strong>${e}</strong><b>10 金币</b></button>`);for(i.push(`<button id="exchange" style="--tone:#83e5ff"><svg viewBox="0 0 32 32" class="pixel-art" aria-hidden="true" shape-rendering="crispEdges" style="stroke:none"><path fill="#a45c1d" d="M14 3h12l-6 10h7L9 31l3-11H5Z"/><path fill="#ffca47" d="M14 2h10l-7 11h8L11 27l3-9H6Z"/><path fill="#fff6ac" d="M15 3h5l-7 12H9Z"/></svg><strong>体力 +${ie.amount}</strong><b class="diamonds">${ie.price} 钻石</b></button>`),i.push(`<button id="buyGoldBag" style="--tone:#ffcf69">${cc}<strong>金币袋</strong><b class="diamonds">${de.price} 钻石</b></button>`);i.length<20;)i.push(`<div class="shelfSlot" aria-hidden="true"></div>`);e.innerHTML=`<div id="shop"><div class="shopHead"><h1>修行商城</h1>${lc(t)}</div>
 <div class="goods" role="region" tabindex="0" aria-label="商城商品">${i.join(``)}</div>
 <div role="status">${n||`金币袋购买后请在背包中使用`}${t.saved?``:`<br>存储不可用，购买仅本次有效`}</div></div>`,e.querySelector(`.goods`).scrollTop=r;let a=document.querySelector(`#forge`);e.querySelector(`#exchange`).onclick=()=>{let n=se(t);a.innerHTML=`<h2>兑换体力</h2><p>消耗 ${ie.price} 钻石，获得 ${ie.amount} 点体力</p><p>持有 ${t.diamonds} 钻石 · 当前体力 ${t.energy}<br>可超过 100 点，达到 100 点后暂停自然恢复</p><p>手动通关 +5，首通额外 +10<br>首次三星 +15，章末首通再加 30</p><button id="confirmExchange" ${n?`disabled`:``}>${n||`确认兑换`}</button><button id="cancelExchange">返回</button>`,a.querySelector(`#cancelExchange`).onclick=()=>a.close(),a.querySelector(`#confirmExchange`).onclick=()=>{if(!a.open)return;let n=nn(t);H(n?`spend`:`error`),a.close(),el(e,t,n?`已补充 ${ie.amount} 点体力 · 当前体力 ${t.energy}`:se(t))},a.showModal()};for(let n of e.querySelectorAll(`[data-buy],#buyGoldBag`))n.onclick=()=>{let r=Number(n.dataset.buy),i=n.id===`buyGoldBag`,o=i?de.price:10,s=i?`钻石`:`金币`,c=i?t.diamonds:t.gold,l=Math.floor(c/o),u=i?`金币袋`:V[r];a.innerHTML=`${i?cc:dn[r]}<h2>购买${u}</h2><p>${i?`背包使用后获得 `+de.value+` 金币`:dt[r]+`升品`} · 每个 ${o} ${s}</p>
 <div class="quantity"><button id="minus" aria-label="减少数量">−</button><input aria-label="购买数量" id="qty" type="number" inputmode="numeric" min="1" max="${l}" value="1"><button id="plus" aria-label="增加数量">＋</button><button id="maxBuy">最大</button></div>
 <p id="total"></p><button id="pay">确认购买</button><button id="cancelBuy">取消</button>`;let d=a.querySelector(`#qty`),f=e=>a.querySelector(`#`+e);function p(){let e=d.valueAsNumber,t=Number.isSafeInteger(e)&&e>0&&e<=l;f(`pay`).disabled=!t,f(`minus`).disabled=!(e>1),f(`plus`).disabled=!(e<l),f(`maxBuy`).disabled=!l,a.querySelector(`#total`).textContent=t?`共 ${e*o} ${s} · 购买后剩余 ${c-e*o} ${s}`:!l||e>l?s+`不足`:`请输入正整数`}d.oninput=p,f(`minus`).onclick=()=>{d.stepDown(),p()},f(`plus`).onclick=()=>{d.stepUp(),p()},f(`maxBuy`).onclick=()=>{d.value=String(l),p()},f(`cancelBuy`).onclick=()=>a.close(),f(`pay`).onclick=()=>{let n=d.valueAsNumber;a.open&&(i?lt(t,n):le(t,r,n))&&(H(`spend`),t.saveGear(),a.close(),el(e,t,`已购买 ${u} × ${n}，已放入背包`))},p(),a.showModal()}}var W=t(()=>localStorage),{items:G,stars:K}=W,{stats:tl,worn:nl}=e(G),q=k(`section`),rl=Math.random,J=`home`,Y,il,al={},X=null,ol=()=>rt(K),sl=e=>String(e+1).padStart(2,`0`),cl=e=>`★`.repeat(e)+`☆`.repeat(3-e);function ll(e){e&&!x.enabled&&r(W,`elite`);let t=s(Y.idx,e,rl),n=N(Y.idx,e);W.gold+=n,Y.p.gold+=n,G.push(t),W.saveGear();let i=z(t)+` Lv.`+t.level;return Y.p.found.push(t),i+` · 金币 +`+n}var Z=ol(),ul=document.querySelectorAll(`#tabs button`);ul[0].onclick=_,function(e,t,n){let r=[];document.addEventListener(`click`,t=>{e.contains(t.target)||(r.length=0)},!0),e.onclick=()=>{let e=performance.now();for(;r.length&&e-r[0]>2e3;)r.shift();r.push(e),r.length===1&&t(),r.length===5&&(r.length=0,x.enabled=!0,n())}}(ul[1],$,()=>function(e,t){let n=document.querySelector(`#gm`);on(e);let r=[`金币`,`钻石`,`体力`,...V],i=[e.gold,e.diamonds,e.energy,...e.mats];n.innerHTML=`<div class="row"><h2>GM 面板</h2><button id="gmClose">关闭</button></div>
 <button id="immune" role="switch" aria-checked="${x.invincible}">无敌模式<span aria-hidden="true"></span></button>
 <h3>自动吸取</h3>
 <div class="gmRow">${[[`off`,`关闭`],[`xp`,`仅经验`],[`all`,`经验和道具`]].map(([e,t])=>`<button data-auto="${e}" aria-pressed="${x.auto===e}">${t}</button>`).join(``)}</div>
 <p>关闭面板后设置仍生效，刷新后关闭</p>
 <h3>修改存档资源</h3>
 <div class="gmRow"><select aria-label="资源" id="gmResource">${r.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}</select>
 <input aria-label="目标数量" id="gmAmount" type="number" inputmode="numeric" min="0" step="1"><button id="gmSave">保存数量</button></div>
 <p role="status"></p><button id="gmReset">退出 GM 并恢复正常战斗</button>`;let a=e=>n.querySelector(`#`+e),o=n.querySelectorAll(`[data-auto]`);for(let e of o)e.onclick=()=>{x.auto=e.dataset.auto;for(let t of o)t.setAttribute(`aria-pressed`,String(e===t))};a(`immune`).onclick=()=>{x.invincible=!x.invincible,a(`immune`).setAttribute(`aria-checked`,String(x.invincible))};let s=n.querySelector(`#gmResource`),c=n.querySelector(`#gmAmount`),l=n.querySelector(`[role=status]`);function u(){let e=s.selectedIndex;c.value=String(i[e]),c.max=String(e===2?2**53-1:999999999),l.textContent=`当前 ${r[e]} ${i[e]} · 保存会覆盖原数量`}s.onchange=u,u(),a(`gmSave`).onclick=()=>{let t=s.selectedIndex,n=c.valueAsNumber;!Number.isSafeInteger(n)||n<0||n>Number(c.max)?l.textContent=`请输入 0 到 `+c.max+` 之间的整数`:(t===0?e.gold=n:t===1?e.diamonds=n:t===2?(e.energy=n,e.energyAt=Date.now()):e.mats[t-3]=n,e.saveGear(),i[t]=n,l.textContent=`${r[t]} 已设为 ${n}${e.saved?``:`（仅本次有效）`}`)},a(`gmClose`).onclick=()=>n.close(),a(`gmReset`).onclick=()=>{x.enabled=!1,x.auto=`off`,x.invincible=!1,n.close()},n.onclose=t,n.showModal()}(W,$)),ul[2].onclick=dl;function dl(){id(`shop`,``,``,[]),el(q,W)}function eu(e){H(`stage`),Z=Math.max(0,Math.min(w.length-1,Z+e)),_()}function tu(e=``){let t=k(`#forge`),{total:n,max:r,next:i,count:a,gold:o,qty:s}=an(W);t.innerHTML=`<h2>星级宝箱</h2><b>★ ${n} / ${r}</b>
 <p>每关只计最高星级，每 5 星解锁一箱</p>
 <p>通关得 1 星，剩余生命超过一半得 2 星<br>满血通关得 3 星</p>
 <progress value="${n}" max="${r}"></progress>
 <p>${i>r?`已解锁全部宝箱`:`距离 `+i+` 星宝箱还差 `+(i-n)+` 星`}</p>
 <p>每箱 100 金币 · 四种升品材料各 2 个</p>
 ${a?`<p>可领 ${a} 箱，共 ${o} 金币<br>四种升品材料各 ${s} 个</p><button id="claimStars">一键领取</button>`:``}
 <p role="status">${e}${W.saved?``:` 本地存储不可用，进度仅本次有效`}</p>
 <button id="backStars">返回</button>`,a&&(k(`#claimStars`).onclick=()=>{if(!st(W))return H(`error`),tu(`领取失败，请检查库存上限`);H(`reward`),_(),tu(`已领取 ${o} 金币，四种材料各 ${s} 个`)}),k(`#backStars`).onclick=()=>t.close(),t.open||t.showModal()}function nu(e){return e?(e/1e3).toFixed(2)+` 秒`:`暂无记录`}function ru(){let e=Z,t=w[e],n=k(`#forge`);n.innerHTML=`<img class="kingPortrait" alt="" src="${ai(t.themeId).toDataURL()}"><h2>首领挑战 · 第 ${sl(e)} 关</h2>
 <p>${t.king} · ${it[t.attackId]}</p>
 <b>最快击杀　${nu(W.bestDuels[e])}</b>
 <p>直接迎战首领，跳过妖潮和精英护卫<br>入场消耗 5 体力，胜利全额返还</p>
 <p>金币 +${N(e,!1)} · Lv.${t.level} ${dt[e%4]}（${t.challenge.bossGrade===2?`玄`:`碧`}品及以上）<br>不计星级，不发放钻石</p>
 <button id="fightBoss">开始挑战</button><button id="backDuel">返回</button>`,k(`#fightBoss`).onclick=()=>{n.close(),nd(e,!0)},k(`#backDuel`).onclick=()=>n.close(),n.showModal()}function _(){let e=an(W);id(`home`,``,``,[]),da(Z);let{name:t,king:r,attackId:i,level:a,challenge:o}=w[Z],s=Z>ol();cn(W);let l=Math.floor(Z/10),u=sn(W,l),d=n(Z),f=[10,20,30].filter((e,t)=>u>=e&&!(W.chapters[l]&1<<t)).length,p=ln(W).some(e=>!e.done&&e.count>=e.goal);q.innerHTML=`<main><button id="endless">∞ 无尽</button><button id="soundToggle">${ns()}</button><div class="picker">
 <button id="prev" aria-label="上一关" ${Z===0?`disabled`:``}>‹</button>
 <div><div class="brand">${w[Z].chapter} · ${o.label} · 第 ${sl(Z)} 关 / ${w.length}</div><h1>${t}</h1>
 <div class="enemy"><button id="guide">${r} · ${it[i]}　图鉴 ›</button></div><b>${s?`尚未解锁`:cl(K[Z])}</b>${!s&&K[Z]?`<button id="duel">首领挑战 ›</button>`:``}</div>
 <button id="next" aria-label="下一关" ${Z===w.length-1?`disabled`:``}>›</button></div>
 <div class="journal"><button id="chapter" class="${f?`ready`:``}">本章 ★ ${u}/30${f?` · `+f+` 可领`:``}</button><button id="tasks" class="${p?`ready`:``}">任务成就${p?` •`:``}</button>${d&&!s&&K[Z]?`<button id="trial">`+et[d].name+`</button>`:``}</div>
 <div class="dropInfo"><span>Lv.${a}</span>${c(Z).map((e,t)=>`<span class="lootIcon" title="${dt[e]}">${tr[e][t===0?o.bossGrade:0]}${t===0?o.kind===`final`?`<em>保底玄品</em>`:`<em>首领必掉</em>`:``}<span>${dt[e]}</span></span>`).join(``)}<b>金币 +${N(Z,!1)}</b></div>
 <div class="dock"><div class="stats">${tl().map((e,t)=>`<span>`+tn[t]+` <b>`+e+(t===3?`%`:``)+`</b></span>`).join(``)}</div>
 <nav><button id="starChest" class="${e.count?`ready`:``}"><svg aria-hidden="true" viewBox="0 0 24 22" shape-rendering="crispEdges"><path fill="#522c22" stroke="#ffdb81" stroke-width="2" d="M2 20V6l4-4h12l4 4v14Z"/><path fill="#da7432" d="M4 6h16v4H4zm0 7h16v5H4z"/><path fill="#ffdc79" d="M5 4h2v16H5zm12 0h2v16h-2zM1 10h22v2H1z"/><path fill="#fff1ac" d="M9 9h6v6H9z"/><path fill="#653622" d="M11 11h2v3h-2z"/></svg><span>★ ${e.total}<br>${e.count?e.count+` 箱可领`:`星级宝箱`}</span></button><button id="go" ${s?`disabled`:``}>${s?`通关第 `+sl(Z-1)+` 关解锁`:K[Z]?`再次挑战`:`开始挑战`}${s?``:` · ⚡5`}</button><button id="sweep"><span id="energy">${uc(W)}</span><br>${K[Z]===3?`扫荡`:`三星扫荡`}</button></nav>
 <div class="note">${W.saved?o.rule:`本地存储不可用，进度仅本次有效`}</div></div></main>`,!s&&K[Z]&&(k(`#duel`).onclick=ru),k(`#chapter`).onclick=()=>sc(W,l,!1,_),k(`#tasks`).onclick=()=>sc(W,l,!0,_),d&&!s&&K[Z]&&(k(`#trial`).onclick=()=>{let e=k(`#forge`);e.innerHTML=`<h2>${et[d].name}</h2><p>${et[d].goal}</p><p>免费试玩 · 不计星级与任务，不发放奖励</p><button id="beginTrial">开始试炼</button><button id="exitTrial">返回</button>`,k(`#beginTrial`).onclick=()=>{e.close(),nd(Z,!1,!1,d)},k(`#exitTrial`).onclick=()=>e.close(),e.showModal()}),k(`#endless`).onclick=cu,k(`#sweep`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`),r=e.stars[t]===3,i=w[t],a=ut(t);function o(c=``){n.innerHTML=`<h2>第 ${t+1} 关 · 扫荡</h2>
 <p id="remaining"></p>
 ${r?`<p>每次消耗 5 体力，不返还 · 奖励 80%<br>每次 ${a.gold} 金币 · Lv.${i.level} 装备<br>首领和 ${a.elites} 名精英各有 80% 概率掉落<br>五连固定获得 ${4*(a.elites+1)} 件装备</p>`:`<p>本关三星通关后解锁扫荡</p>`}
 <div role="status">${c}</div>
 ${r?[1,5].map(e=>`<button data-sweep="${e}">扫荡 ${e} 次 · ⚡${e*5}</button>`).join(``)+`<br>`:``}
 <button id="closeSweep">返回</button>`,n.querySelector(`#closeSweep`).onclick=()=>n.close();for(let r of n.querySelectorAll(`[data-sweep]`))r.onclick=()=>{if(!n.open||!r.isConnected)return;let i=Number(r.dataset.sweep),a=ue(e,t,i);H(a?`sweep`:`error`),o(a?`<b>金币 +${a.gold} · ${a.items.length?`已入包 `+a.items.length+` 件装备`:`未掉落装备`}</b><div class="earned sweepLoot">${a.items.map(e=>`<div style="color:${P[e.grade]}">${tr[e.slot][e.grade]}${z(e)}</div>`).join(``)}</div>${e.saved?``:`本地存储不可用，仅本次有效`}`:`本次扫荡未完成，请检查体力或金币上限`)};s()}function s(){let t=Date.now(),r=on(e,t),i=Math.ceil((at-(t-e.energyAt))/1e3);n.querySelector(`#remaining`).textContent=`体力 ${r}/100 · ${r>=100?`自然恢复已暂停`:Math.floor(i/60)+`:`+String(i%60).padStart(2,`0`)+` 后恢复 1 点`}`;for(let e of n.querySelectorAll(`[data-sweep]`))e.disabled=r<Number(e.dataset.sweep)*5;document.querySelector(`#energy`).textContent=uc(e)}o(),n.showModal();let c=setInterval(s,1e3);n.addEventListener(`close`,()=>clearInterval(c),{once:!0})}(W,Z),k(`#soundToggle`).onclick=()=>{rs(),k(`#soundToggle`).textContent=ns()},k(`#guide`).onclick=()=>function(e){let t=document.querySelector(`#forge`),n=ai(e.themeId).toDataURL();function r(i){t.innerHTML=`<div class="manual"><img class="kingPortrait" src="${n}" alt=""><h2>${e.king}</h2><p>${e.name} · 第 ${e.level} 关</p>
<div class="moves">${[e.attackId,10,11,12].map(e=>`<button data-move="${e}" aria-pressed="${i===e}">${it[e]}</button>`).join(``)}</div>
${tc(i)}
<div class="legend">白点为起点　<span>红色为危险区</span>　<b>绿点可躲避</b></div>
<p class="tip">${ec[i]}</p>
<p>半血后会使用后三招。实际落点以预警为准。</p><button id="train">免费练习此招</button><button id="closeGuide">返回主页</button></div>`,t.querySelectorAll(`[data-move]`).forEach(e=>e.onclick=()=>{H(`stage`),r(Number(e.dataset.move)),t.querySelector(`[aria-pressed="true"]`).focus({preventScroll:!0})}),t.querySelector(`#train`).onclick=()=>nc(t,i,()=>r(i)),t.querySelector(`#closeGuide`).onclick=()=>t.close()}r(e.attackId),t.showModal()}(w[Z]),k(`#starChest`).onclick=()=>tu(),k(`#prev`).onclick=()=>eu(-1),k(`#next`).onclick=()=>eu(1),k(`#go`).onclick=()=>nd(Z);let O=null;k(`main`).onpointerdown=e=>O=e.clientX,k(`main`).onpointerup=e=>{O!=null&&Math.abs(e.clientX-O)>55&&eu(e.clientX<O?1:-1),O=null}}function iu(e,t,n=e?G.indexOf(e):-1){return e?`<button class="tile" data-item="${n}" ${e.locked?`data-locked="true"`:``} style="--ink:${P[e.grade]}">${e.locked?`<span class="lockMark" aria-label="已锁定">🔒</span>`:``}${tr[e.slot][e.grade]}<span>${z(e)}<span class="itemLevel">Lv.${e.level}</span><span class="itemBonus">${tn[e.slot]} +${p(e)}${e.slot===3?`%`:``}</span></span></button>`:t===void 0?`<div class="empty"></div>`:`<div class="empty">`+dt[t]+` · 空</div>`}function au(e){let{slot:t}=e,n=ee(e),r={...e,grade:e.grade+1},i=ne(W,e,!0),a=i.target.grade>e.grade,o=k(`#forge`),s=t===3?`%`:``;o.innerHTML=`${tr[e.slot][e.grade]}<h2 style="color:${P[e.grade]}">${z(e)} · Lv.${e.level}</h2>
 <p>${e.on?`已穿戴`:`背包中`}　${tn[t]} +${p(e)}${s}</p>
 ${e.affix===void 0?`<button id="inscribe">免费补录词条 · 仅一次</button>`:`<p>词条 · `+tn[e.affix]+` +`+rn[e.affix]+(e.affix===3?`%`:``)+`</p>`}
 ${function(e){let t=tl(),n=tl(e),r=nl(e.slot);function i(e,t,n,r=``){let i=Math.round((n-t)*10)/10;return`<div><span>${e}</span><span>${t}${r} → ${n}${r}</span><strong class="${i>0?`gain`:i<0?`loss`:``}">${i===0?`持平`:(i>0?`+`:``)+i+(r?`%`:``)}</strong></div>`}return`<div class="compare"><div>${e.on?`卸下后`:`当前穿戴 · `+(r?z(r)+` Lv.`+r.level:`空位`)}</div>${tn.map((r,a)=>a===e.slot||t[a]!==n[a]?i(r,t[a],n[a],a===3?`%`:``):``).join(``)}${i(`战斗力`,U(t),U(n))}</div>`}(e)}
 ${n?`<p>升至 <b>${z(r)}</b>　${tn[t]} ${p(e)}${s} → ${p(r)}${s}</p>
 <p>金币 ${W.gold} / ${n.gold}　${V[t]} ${W.mats[t]} / ${n.qty}</p>
 ${a?`<p>一键升至 <b>${z(i.target)}</b><br>共需 ${i.gold} 金币 · ${V[t]} ×${i.qty}</p>`:`<p>金币或材料不足</p>`}
 <button id="upgradeGear" ${a?``:`disabled`}>升品</button><button id="upgradeMax" ${a?``:`disabled`}>一键升品</button><br>`:`<p>已达最高品质</p>`}
 <button id="lockGear" aria-pressed="${!!e.locked}">${e.locked?`解锁`:`锁定`}</button><button id="toggleGear">${e.on?`卸下`:`穿戴`}</button><button id="closeForge">返回</button>`;function c(){W.saveGear(),o.close(),$()}if(n){let t=t=>{f(W,e,t)&&(H(`forge`),c())};k(`#upgradeGear`).onclick=()=>t(!1),k(`#upgradeMax`).onclick=()=>t(!0)}e.affix===void 0&&(k(`#inscribe`).onclick=()=>{R(e)&&(W.saveGear()?(H(`forge`),$(),au(e)):(delete e.affix,H(`error`),k(`#inscribe`).textContent=`保存失败，点击重试`))}),k(`#lockGear`).onclick=()=>{H(`lock`),e.locked=!e.locked,W.saveGear(),$(),au(e),k(`#lockGear`).focus({preventScroll:!0})},k(`#toggleGear`).onclick=()=>{H(`equip`),u(G,e),c()},k(`#closeForge`).onclick=()=>o.close(),o.open||o.showModal()}function ou(){let{remove:e,gains:t}=d(G),n=k(`#forge`);n.innerHTML=`<h2>分解 ${e.length} 件装备</h2><p>保留已锁定、已穿戴及各部位最强的装备。</p>
 <div class="scrap">${e.map(e=>`<span style="color:${P[e.grade]}">${z(e)} Lv.${e.level}</span>`).join(``)}</div>
 <p>${t.map((e,t)=>e?V[t]+` +`+e:``).filter(Boolean).join(`　`)||`没有可分解的装备`}</p>
 ${e.length?`<button id="confirmScrap">确认分解</button>`:``}<button id="cancelScrap">返回</button>`,e.length&&(k(`#confirmScrap`).onclick=()=>{H(`scrap`),o(W),W.saveGear(),n.close(),$()}),k(`#cancelScrap`).onclick=()=>n.close(),n.showModal()}function $(){let e=q.querySelector(`.nine`)?.scrollTop??0,t=J===`bag`?q.scrollTop:0;id(`bag`,``,``,[]);let n=G.flatMap((e,t)=>e.on?[]:[iu(e,void 0,t)]),i=n.length;W.mats.forEach((e,t)=>{e>0&&n.push(`<button data-material="${t}" class="tile material" style="--ink:${er[t]}">${dn[t]}<span>${V[t]}</span><b>×${e}</b></button>`)});let a=n.length-i;W.goldBags&&n.unshift(`<button id="goldBag" class="tile material" style="--ink:#ffcf69">${cc}<span>金币袋</span><b>×${W.goldBags}</b></button>`);let o=W.saved?n.length?``:`背包为空，挑战精英和首领可获得装备`:`存储不可用，装备仅本次有效`,s=Math.max(9,Math.ceil(n.length/3)*3);for(;n.length<s;)n.push(iu());q.innerHTML=`<article id="pack"><div class="loadout"><div class="row"><strong>沈回雪 <span id="power">战力 ${U(tl())}</span></strong></div>${lc(W)}
 <div class="wear">${iu(nl(0),0)}${iu(nl(1),1)}<div class="portrait"><button id="viewStats">查看属性</button><img alt="沈回雪" src="${ua.toDataURL()}"></div>${iu(nl(2),2)}${iu(nl(3),3)}</div>
 <div class="gearActions"><button id="best">一键穿戴</button><button id="salvage">一键分解</button><button id="organize">一键整理</button></div></div>
 <div class="inventory"><div class="row"><strong>我的背包</strong><span>装备 <b>${i}</b> 件　材料 <b>${a}</b> 种</span></div>
 <div class="nine" tabindex="0" role="region" aria-label="背包物品">${n.join(``)}</div>
 <div class="hint">${o}</div></div></article>`,W.goldBags&&(k(`#goldBag`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`);function i(i){n.open&&(re(e,i)?(H(`reward`),r(e,`use`,i),e.saveGear(),n.close(),t()):(H(`error`),n.querySelector(`[role=status]`).textContent=`金币数量超出上限`))}n.innerHTML=`${cc}<h2>金币袋 ×${e.goldBags}</h2><p>每袋可开出 ${de.value} 金币</p><p role="status"></p><button id="useOne">使用 1 个</button>${e.goldBags>1?`<button id="useAll">全部使用（+${e.goldBags*de.value}）</button>`:``}<button id="backBag">返回</button>`,n.querySelector(`#useOne`).onclick=()=>i(1);let a=n.querySelector(`#useAll`);a&&(a.onclick=()=>i(e.goldBags)),n.querySelector(`#backBag`).onclick=()=>n.close(),n.showModal()}(W,$)),k(`#viewStats`).onclick=()=>{let e=document.querySelector(`#forge`);e.innerHTML=`<h2>沈回雪 · 人物属性</h2><p>战斗力 <b>${U(tl())}</b></p><div class="values">${tl().map((e,t)=>`<div>${tn[t]}<b>${e}${t===3?`%`:``}</b></div>`).join(``)}</div><button>返回背包</button>`,e.querySelector(`button`).onclick=()=>e.close(),e.showModal()};for(let e of q.querySelectorAll(`[data-material]`))e.onclick=()=>{dc(Number(e.dataset.material),W,au)};k(`#best`).onclick=()=>{H(`equip`),l(G),W.saveGear(),$()},k(`#salvage`).onclick=ou,k(`.nine`).scrollTop=e,k(`#organize`).onclick=()=>{H(`sort`),G.sort((e,t)=>t.grade-e.grade||t.level-e.level||e.slot-t.slot),W.saveGear(),k(`.nine`).scrollTop=0,$()};for(let e of q.querySelectorAll(`[data-item]`))e.onclick=()=>au(G[Number(e.dataset.item)]);q.scrollTop=t}function su(e){return Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`)}function cu(){let e=k(`#forge`);e.innerHTML=`<h2>无尽试炼</h2><b>最长生存　${su(W.survival)}</b>
 <p>青翠草原 · 每轮迎战 90 秒怪潮<br>击败首领恢复 25% 生命，下一轮敌人更强</p>
 <p>免费入场 · 使用当前装备<br>不发放金币、装备、钻石或星级</p>
 <p>${x.enabled?`GM 练习局，不计入纪录`:`按游戏时间计时，倒下或主动结算时记录成绩`}</p>
 <button id="beginEndless">开始试炼</button><button id="backEndless">返回</button>`,k(`#backEndless`).onclick=()=>e.close(),k(`#beginEndless`).onclick=()=>{e.close(),nd(0,!1,!0)},e.showModal()}function lu(e,t=``){id(`end`,``,``,[]),q.innerHTML=`<article id="result" class="${t}">
    <div class="report">${e}</div>
    <div class="resultActions"><button id="returnHome">返回主页</button></div>
  </article>`,k(`#returnHome`).onclick=_}function uu(){J===`pause`&&H(`round`);let{p:e,t,k:n,cleared:r,l:i}=Y.state,a=Math.floor(t),o=!x.enabled&&a>W.survival;o&&(W.survival=a,W.saveGear()),lu(` <div class="place">无尽试炼 · 第 ${r+1} 轮</div>
 <h1>${o?`刷新纪录`:`试炼结束`}</h1>
 <div class="medals lit">${su(a)}</div>
 <b>最长生存　${su(W.survival)}</b>
 <div class="metrics"><div>击败首领<strong>${r}</strong></div><div>斩妖<strong>${n}</strong></div><div>最高连斩<strong>${e.bestCombo}</strong></div><div>等级<strong>${i}</strong></div></div>
 <p>${x.enabled?`GM 练习局，不计入纪录`:W.saved?`本次试炼未消耗体力`:`存储不可用，纪录仅本次有效`}</p>`)}function du(e){H(e?`win`:`loss`);let{trial:t}=Y.state;if(t){let{k:n,t:r,stone:i,p:a}=Y.state,o=e?`试炼成功`:a.hp?i<=0?`灵石被毁`:`挑战超时`:`角色倒下`;lu(`<div class="place">${et[t].name}</div>
      <h1>${o}</h1>
      <p>${su(r)} · 斩妖 ${n}${t===`guard`?` · 耐久 `+i:``}</p>
      <p>免费试炼，不计主线奖励</p>`,e?`won`:`lost`);return}if(Y.state.endless)return uu();x.enabled||(r(W,`kills`,Y.state.k),e&&!Y.state.duel&&r(W,`win`),W.saveGear());let n=e?ce(W):0,{idx:i,map:a,p:o,l:s,t:c,k:l,duel:u}=Y.state,d=Math.max(1,Math.round(c*1e3)),f=u&&e&&(!W.bestDuels[i]||d<W.bestDuels[i]);f&&(W.bestDuels[i]=d,W.saveGear());let p=tt(e,o.hp,o.max),{gained:N,total:O,max:Q,next:R,count:S,gold:T,qty:U,diamonds:V,parts:ee}=u?{...an(W),gained:0,diamonds:0,parts:[]}:en(W,i,p),te=!u&&e&&i<w.length-1;te&&(Z=i+1);let ne={妖群接触:`沿怪群外围走，避开包围`,首领接触:`绕到首领侧面，保持距离`,首领招式:`在首领图鉴练习躲避红区`,幽弓手:`横向移动躲开紫色飞弹`,爆炎怪:`在爆炸前离开预警圈`,冲锋兽:`向冲锋路线两侧移动`},C=Object.keys(o.losses).sort((e,t)=>o.losses[t]-o.losses[e])[0],re=o.losses[C]&&(!e||p<3)?`<div class="recap">主要失血 · ${C} −${Math.round(o.losses[C])} 生命<br>${ne[C]}</div>`:``,ie=u?(f?`刷新纪录 · `:``)+`最快击杀 `+nu(W.bestDuels[i]):e?p===3?`满血通关`:p===2?`满血通关可得 3 星`:`生命超过一半得 2 星，满血得 3 星`:`整理装备后再战，已获得的奖励会保留`,ae=Math.floor(c/60)+`:`+String(Math.floor(c%60)).padStart(2,`0`);if(lu(`
    <div class="place">第 ${sl(i)} 关 · ${a.name}</div>
    <h1>${u?e?`首领击破`:`挑战失败`:e?te?`挑战成功`:`百关全通`:`剑阵失守`}</h1>
    ${e&&!u?`<div class="medals" aria-label="${p} 星">${[1,2,3].map(e=>`<span class="${e<=p?`lit`:``}">★</span>`).join(``)}</div>`:``}
    <div class="resultHint">${ie}<br>${e?`通关返还体力 +${n}`:`消耗体力 5`} · 当前 ${uc(W)}</div>${re}
    <div class="metrics">${[[`用时`,u?c.toFixed(2)+`s`:ae],[`斩妖`,l],[`最高连斩`,o.bestCombo],[`等级`,s]].map(([e,t])=>`<div>${e}<strong>${t}</strong></div>`).join(``)}</div>
    <div class="prizes">
    <div class="row"><strong>战利品</strong><b>金币 +${o.gold}</b></div>
    ${V?`<div class="diamondReward"><div class="row"><strong>◆ 钻石 +${V}</strong>持有 ${W.diamonds}</div>${ee.map(([e,t])=>e+` +`+t).join(` · `)}</div>`:``}
    <div class="earned">${o.found.map(e=>`<div style="color:${P[e.grade]}">${tr[e.slot][e.grade]}<span>${z(e)}<br>Lv.${e.level}</span></div>`).join(``)}</div>
    <div class="row"><span>${o.found.length?`已入背包 · `+o.found.length+` 件`:`本局未掉落装备`}</span><span>持有金币 <span id="endGold">${W.gold}</span></span></div>
    </div>
    <div id="chestProgress" ${u?`hidden`:``}>
    <div class="row"><b>累计 ★ ${O}/${Q}${N?` (+`+N+`)`:``}</b><span>本关最佳 ${cl(K[i])}</span></div>
    <progress max="5" value="${O===Q?5:O%5}"></progress>
    ${O===Q?`宝箱全部解锁`:`距下一箱还差 `+(R-O)+` 星`}
    </div>
    ${W.saved?``:`<b>进度仅本次有效</b>`}
    `,e?`won`:`lost`),S&&!u){let e=document.createElement(`button`);e.id=`endClaim`,e.textContent=`领取 ${S} 箱 · ${T} 金币及材料`,e.onclick=()=>{let t=document.createElement(`p`);t.setAttribute(`role`,`status`);let n=st(W);H(n?`reward`:`error`),t.textContent=n?`已领 ${T} 金币，四种材料各 ${U} 个${W.saved?``:`（仅本次有效）`}`:`领取失败，请检查库存上限`,k(`#endGold`).textContent=String(W.gold),e.replaceWith(t)},k(`#chestProgress`).append(e)}}var ed=1,td=0;k(`#speed`).onclick=function(){J===`run`&&function(e){H(`speed`),ed=e,k(`#speed`).textContent=e+`×`}(ed===4?1:ed*2)};function nd(e,t=!1,r=!1,i){if((!i||n(e)===i&&K[e]&&!t&&!r)&&(!t||K[e])&&!(J!==`home`||e>ol())){if(!i&&!r&&!ct(W)){H(`error`);let e=k(`#forge`);e.innerHTML=`<h2>体力不足</h2><p>挑战需要 5 点体力，通关后返还。</p><p>当前 ${uc(W)} · 每 5 分钟恢复 1 点</p><button id="energyShop">前往商城</button><button id="leaveEnergy">返回</button>`,k(`#energyShop`).onclick=()=>{e.close(),dl()},k(`#leaveEnergy`).onclick=()=>e.close(),e.showModal()}else r||(Z=e),function(e){F=e;try{F=e&&!localStorage.getItem(ia)}catch{}let t=k(`small`);F?(t.innerHTML=`<span></span><button id="skipIntro">跳过</button>`,k(`#skipIntro`).onclick=aa):t.textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动出剑`:`WASD 移动 · P 暂停`}(!t&&!r&&!i),td=0,Y=te(e,tl(),ll,rl,H,i??(r?`endless`:t?`duel`:`normal`)),H(`start`),Y.setHits(ad),i?Y.announce(et[i].goal):!t&&Y.map.challenge.kind!==`normal`&&Y.announce(Y.map.challenge.rule),il=function(e){let t=w[e];return[...[t.enemy,`#ed5840`,`#705294`].map((e,n)=>function(e,t,n,r){return E([...cr[e],...lr[t]].map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#170f29`,a:n,b:r,g:`#ffae3e`,d:`#37244d`,y:`#fff7ad`,r:`#ff532f`,f:`#fff4dc`})}(t.themeId,n,e,[t.accent,`#ffab55`,`#c4a0fa`][n])),ai(t.themeId)]}(e),k(`#stage`).textContent=(t?`首领挑战 · `:``)+`第 `+sl(e)+` 关 · `+w[e].name,r&&(k(`#stage`).textContent=`无尽试炼 · 第 1 轮`),rd()}}function rd(){J===`pause`&&H(`resume`),ds(Y.map.themeId),J=`run`,q.dataset.mode=`run`,q.hidden=!0,X=null}function id(e,t,n,r){ds();for(let t of ul)t.dataset.page===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`);q.scrollTop=0,q.classList.remove(`evolve`),J=e,q.dataset.mode=e,X=null,q.hidden=!1,q.innerHTML=`<h1>`+t+`</h1><p>`+n+`</p>`,r.forEach(([e,t])=>{let n=document.createElement(`button`);n.textContent=e,n.onclick=t,q.append(n)})}var ad=!0;function od(e,t,n,r){id(`up`,e,t,[]),n.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`skillCard`,n.style.setProperty(`--tone`,e.color),n.innerHTML=function(e,t){let{name:n,tag:r,icon:i,metric:a,value:o,detail:s,note:c,bonus:l}=e;return`<span class="cardTop"><kbd>${t+1}</kbd>${r}</span>
<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${rc[i]}"/></svg>
<strong>${n}</strong>
<span class="statChange">${a}<b>${o}</b></span>
<span class="skillDetail">${s}</span>
${c?`<span class="synergy"><b>${c}</b>${l??``}</span>`:``}`}(e,t),n.onclick=()=>{J===`up`&&n.isConnected&&r(t)},q.append(n)})}function sd(){let e=Y;od(`战场宝箱`,`三选一 · 立即生效，持续 15 秒`,Q.map((e,t)=>({name:Q[t][0],icon:[`shield`,`delay`,`radius`][t],tag:`15 秒`,color:ic[t],metric:[`受到伤害`,`飞剑攻速`,`攻击范围`][t],value:[`完全免疫`,`提升 100%`,`扩大 50%`][t],detail:[`抵挡所有伤害，不恢复已损生命`,`飞剑发射间隔减半，与狂暴不叠加`,`扩大飞剑射程和所有功法范围，不影响吸取`][t]})),t=>{e===Y&&e.chooseChest(t)&&rd()})}function cd(e=!1){if(!Y)return;let{map:t}=Y;if(J==`run`){e||H(`pause`),id(`pause`,`剑落青原`,function(){let{p:e,radius:t,swordRange:n,chainRange:r,fireRadius:i}=Y.state;return`暴击 `+Math.round(e.crit*100)+`% · 经验和道具吸取范围 ${e.pickup}<br>飞剑射程 ${n} · 剑阵半径 ${t}<br>弹射距离 ${r} · 爆炸与火域半径 ${i}<br>`+(C.map(({id:t,name:n,cards:r,effect:i},a)=>e.ranks[a]?n+` ×`+e.ranks[a]+` · `+(e.combos.active.has(t)?`已激活 · `+i:e.combos.learned.has(t)?`10 级激活`:`待选 `+r.join(`/`)):``).filter(Boolean).join(`<br>`)||`5 级开启进化`)}()+(Y.state.trial?`<br>`+et[Y.state.trial].goal:Y.state.endless?`<br>无尽试炼 · 已击败首领 `+Y.state.cleared+` 次`:`<br>击败`+t.king+`通关 · 中途退出不返还体力`),[[`继续战斗`,rd],[ns(),()=>{rs(),J=`run`,cd(!0)}],[ss(),()=>{(function(){os=!os;try{localStorage.setItem(as,os?`on`:`off`)}catch{}})(),J=`run`,cd(!0)}],[`伤害数字 · `+(ad?`开`:`关`),()=>{ad=!ad,Y.setHits(ad),J=`run`,cd(!0)}],Y.state.endless?[`结束试炼并结算`,uu]:[`退出到主界面`,_]]);let n=document.createElement(`label`);n.className=`volume`,n.innerHTML=`音量 <input type="range" min="0" max="100" step="5" value="${so()}" aria-label="音效音量"><output>${so()}%</output>`;let r=n.querySelector(`input`);r.oninput=()=>{(function(e){if(Number.isFinite(e)){b=Math.min(100,Math.max(0,Math.round(e)));try{localStorage.setItem(oo,String(b))}catch{}B&&v&&y.gain.setTargetAtTime(b*.006,B.currentTime,.012)}})(r.valueAsNumber),n.querySelector(`output`).value=so()+`%`},r.onchange=()=>H(`pickup`),q.querySelectorAll(`button`)[1].after(n)}else J==`pause`&&rd()}function ld(){J!==`up`&&H(`upgrade`);let{p:e,l:t}=Y.state,n=a.find(e=>e>t);if(a.includes(t))return function(){let e=Y.state,{p:t,l:n}=e;od(`功法进化`,`第 ${n} 级 · 选一门功法，重复选择可强化<br>10 级起，拥有对应搭配卡即可激活组合`,C.map((t,n)=>oc(e,n)),e=>{H(`select`),t.ranks[e]++,rd(),Y.announce(C[e].name+` · 第`+t.ranks[e]+`重`),Y.awaken()}),q.classList.add(`evolve`)}();let r=T(e),i=Y.state;od(`境界提升`,oa()?`对比升级前后的数值，点选一张生效`:`第 ${t} 级 · 选择一项强化${n?` · `+n+` 级功法进化`:``}`,r.map(e=>ac(e,i)),e=>{H(`select`),aa(),r[e][1](),Y.awaken(),rd()});let o=document.createElement(`button`);o.id=`reroll`,o.textContent=`刷新 · 剩余 `+e.rerolls+` 次`,o.disabled=e.rerolls===0,o.onclick=()=>{e.rerolls>0&&(H(`reroll`),e.rerolls--,ld())},q.append(o)}k(`#pause`).onclick=()=>cd(),window.onkeydown=e=>{document.querySelector(`dialog[open]`)||(J===`home`&&[`ArrowLeft`,`ArrowRight`].includes(e.code)?eu(e.code===`ArrowLeft`?-1:1):(al[e.code]=1,e.repeat||([`KeyP`,`Escape`].includes(e.code)?cd():J==`up`&&q.querySelectorAll(`button:not(#reroll)`)[e.key-1]?.click())))},window.onkeyup=e=>al[e.code]=0,window.onblur=()=>{al={},J==`run`&&cd()},A.onpointerdown=e=>{A.setPointerCapture(e.pointerId),X={x:e.clientX,y:e.clientY,a:0,b:0}},A.onpointermove=e=>{X&&(X.a=e.clientX-X.x,X.b=e.clientY-X.y)},A.onpointerup=A.onpointercancel=()=>X=null,_();var ud=0;function dd(e){if(J===`run`){let t=Math.min(.04,(e-ud)/1e3),n=ra();for(let e=0;e<ed;e++){Y.p.invincible=x.invincible,x.auto!==`off`&&Y.state.t>=td&&(td=Y.state.t+.35,x.auto===`xp`?Y.collectScreenXP(n):Y.collectScreen(n));let e=Y.tick(t,n,{keys:al,stick:X},t/ed);if(e){e===`upgrade`?ld():e===`chest`?sd():du(e===`won`);break}}io(Y.state,il,J)}ud=e,requestAnimationFrame(dd)}requestAnimationFrame(dd),addEventListener(`resize`,()=>{sa(),J===`home`?da(Z):Y&&io(Y.state,il,J)}),function(){let e=document.querySelector(`meta[name="game-version"]`)?.content;if(!e)return;let t=document.querySelector(`#update`),n=!1,r=0,i=``;async function a(){if(!(document.hidden||n||Date.now()<r)){n=!0;try{let n=await fetch(`./version.json?t=`+Date.now(),{cache:`no-store`,signal:AbortSignal.timeout(8e3)});if(!n.ok)return;let{version:r}=await n.json();if(typeof r!=`string`||!r)return;i=r,t.hidden=i===e}catch{}finally{n=!1}}}document.querySelector(`#refreshGame`).onclick=()=>{let e=new URL(location.href);e.searchParams.set(`v`,i),location.replace(e.href)},document.querySelector(`#later`).onclick=()=>{t.hidden=!0,r=Date.now()+3e5},document.addEventListener(`visibilitychange`,a),window.addEventListener(`online`,a),window.addEventListener(`pageshow`,a),setInterval(a,6e4)}(),setInterval(()=>{J===`home`&&(k(`#energy`).textContent=uc(W))},15e3);