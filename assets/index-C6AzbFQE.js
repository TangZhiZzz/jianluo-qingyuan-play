import{$ as dn,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N,O,P,Q as _,R,S,T as ee,U as b,V as te,W as ne,X as re,Y as ie,Z as ae,_ as oe,a as se,at as x,b as ce,c as le,ct,d as de,dt,et,f as rn,ft as rt,g as un,h as at,i as on,it,j as ue,k as tt,l as tr,lt,m as en,mt as tn,n as nn,nt,o as an,ot,p as sn,pt as y,q,r as cn,rt as w,s as ln,st,t as e,tt as T,u as er,ut,v as nr,w as rr,x as ir,y as ar,z as or}from"./game-C5ygURN1.js";import{n as sr,r as cr,t as lr}from"./art-BIzPp0rH.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function E(e,t){let n=document.createElement(`canvas`);n.width=Math.max(...e.map(e=>e.length)),n.height=e.length;let r=n.getContext(`2d`);return e.forEach((e,n)=>[...e].forEach((e,i)=>{e!==`.`&&(r.fillStyle=t[e],r.fillRect(i,n,1,1))})),n}var ur={"#":`#10132b`,h:`#252845`,b:`#535884`,l:`#9398b4`,s:`#ffb188`,f:`#ffe3b2`,w:`#fffbea`,c:`#a1e8dc`,j:`#39cdbb`,t:`#158a90`,d:`#155670`,r:`#fc4137`,a:`#aa2538`,g:`#ffc255`,y:`#fff2a3`},dr=`.........####..........,........#hbbh#.........,.......#hblbhh#...g....,.......#hhhhh#..gy.....,.......#arrggggg.......,......##hhhhh###.......,.....#hbbbbhhhhh#......,....#hblbbhhhhhhh#.....,...#hhbbhhhhhhhhhh#....,...#hhhhh#hhhffhhh#....,..#hhhhhhffhffffhh#....,..#hbhhff##ffff##h#....,..#hhhhsf##ffff##f#....,.#hhhh#ssfafffffss#....,.#hhbhh#sfffffff##.....,.#hhh##aarrggraa#......,#hh##wcww#jyg#wcw#.....,#h##wwwcwctjt#wwww#....,#h#wwwc#cwct#dcwwww#...,.#cwwcc#ddgggd#ccww#...,.#ctjt#ttagartt#tjt#...,..#df#cwjtdtjwc#fs#....,...##cwwjtdtjwwc##.....,...#cwwjtdddtjwwc#.....,..#cwjjtd###dtjjwc#....,..#jttd##...##dttj#....,...####.......####.....`.split(`,`);function ei(e,t){let n=[...dr],r=[0,0,-1,0,1,0][e];for(let e=0;e<2;e++){let t=Array(23).fill(`.`);for(let n of[7+r,13-r])t.splice(n,3,...e?`###`:`#d#`);n.push(t.join(``))}for(let t=0;t<10;t++){let r=Math.round(4+Math.sin(t*.56+e*1.1)*1.4+(9-t)*.22);for(let e=0;e<2;e++){let i=[...n[r+e]];i[t]===`.`&&(i[t]=e?`a`:`r`),n[r+e]=i.join(``)}}return t&&(n[15]=`.#hhh##aarrggraa#...ff.`,n[16]=`#hh##wcww#jyg#wcw##.ff.`,n[17]=`#h##wwwcwctjt#wwwwwgfs#`,n[18]=`#h#wwwc#cwct#dcwwccg##.`,n[19]=`.#cwwcc#ddgggd#####....`,n[20]=`.#ctjt#ttagartt#.......`,n[21]=`..#df#cwjtdtjwc#.......`),E(n,ur)}var ti=Array.from({length:6},(e,t)=>ei(t,!1)),ni=Array.from({length:6},(e,t)=>ei(t,!0)),ri=E([`....w....`,`...cww...`,`...cww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...jww...`,`...tcw...`,`...tjc...`,`g..tjt..g`,`.gyyyyyg.`,`...ggg...`,`...#r#...`,`...#a#...`,`...#r#...`,`....g....`,`...rr....`,`..ar.....`],ur),ii=[[`........`,`.....###`,`...##bba`,`..#bbaaa`],[`#.......`,`##......`,`#b##.###`,`.#ba#aaa`],[`..##....`,`.#ab#...`,`#abb#..#`,`#aa#.##a`],[`.....###`,`...##bba`,`..#bbaaa`,`.#baaaaa`],[`.......#`,`..#...#b`,`.#b#.#bb`,`.#bb#baa`],[`....#...`,`#..#b#..`,`#b#ba##a`,`#baaaaaa`],[`..###...`,`.#byb#..`,`.#bab###`,`..#aaaaa`],[`......##`,`....##bb`,`..##baaa`,`.#bbbbbb`],[`.......#`,`......#b`,`.....#ba`,`..###baa`],[`#......#`,`#b#...#b`,`#bb###bb`,`.#bbaaaa`]],ai=[[`..#bbaaa`,`.#baaaaa`,`.#aaaaaa`,`#aaa####`,`#aa##yy#`,`#aa##yy#`,`#aaa####`,`.#aaaaaa`,`..##dddd`,`....####`],[`..#aaaaa`,`##baaaaa`,`#bbba###`,`.#aa##yy`,`..#a##rr`,`...#a###`,`..#baaaf`,`.#baaadd`,`.###d###`,`...##...`],[`..#bbbbb`,`.#bggaaa`,`#bba####`,`#ba#ggrr`,`.#a##yy#`,`#bbba##a`,`#abbgafa`,`.#daaadd`,`..##dd##`,`...###..`]],oi=E([`......w..`,`.....ww..`,`....wcw..`,`...wccw..`,`..wcccw..`,`..wccjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcjjw..`,`..wcttw..`,`..wcttw..`,`..wcttw..`,`.gyyyyyg.`,`.ggyyygg.`,`...#r#...`,`...#a#...`,`...#r#...`,`...#a#...`,`...ggg...`,`....g....`],ur),si=[[`#102c2b`,`#3a8263`,`#88bb60`,`#ffdf9c`,`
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
.aaadddaaa.`]],ci=si.map(([e,t,n,r,i])=>E(i.trim().split(`
`),{d:e,a:t,b:n,y:r})),li=E([`...#########...`,`..#yyyyyyyyy#..`,`.#yggrrrrgggy#.`,`#ygyrraharrgyg#`,`#yggraaaarrggg#`,`#yyyyyyyyyyyyg#`,`#aaaggyyyggaaa#`,`#grrgy###ygrrg#`,`#grrggy#yggrrg#`,`#graaagggaarag#`,`#yyyyggggggggg#`,`.#############.`],{"#":`#381d2b`,y:`#fff098`,g:`#e69c32`,r:`#bb4227`,a:`#762932`,h:`#fd7644`}),ui=E([`......w......`,`.....wwa.....`,`....wwaab....`,`...wwaaabb...`,`..wwaacaabb..`,`.wwaacccaabb.`,`..waacccaab..`,`...waacaab...`,`....waaab....`,`..g..wab..g..`,`..gg..a..gg..`,`.ggggggggggg.`,`..ddddddddd..`,`.aggggggggga.`,`ddddddddddddd`],{w:`#efffff`,a:`#74ffec`,b:`#21a5ac`,c:`#eefebe`,g:`#e6bb67`,d:`#284359`});function di(e,t,n,r,i){let[a,o,s,c]=si[t];if(i%21==0){let i=ci[t],a=t===1?4:3;e.fillStyle=`#081a2444`,e.beginPath(),e.ellipse(n,r,19,6,0,0,Math.PI*2),e.fill(),e.drawImage(i,n-Math.floor(i.width*a/2),r-i.height*a+4,i.width*a,i.height*a)}else e.fillStyle=a+`63`,e.fillRect(n,r,10+i%9,3),e.fillStyle=s+`99`,[0,1,6].includes(t)?(e.fillRect(n+3,r-6,3,7),e.fillRect(n+8,r-3,3,5)):(e.fillRect(n+3,r-2,t===2?17:6,2),e.fillStyle=o,e.fillRect(n+9,r+1,5,3)),i%7==0&&(e.fillStyle=c+`bb`,e.fillRect(n,r-6,4,4),e.fillRect(n+9,r-9,3,3))}var ea=[`.........g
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
........##`],ta=[[`#529be4`,`#a9faff`],[`#6684a5`,`#aecfdf`],[`#994970`,`#eb8a7e`],[`#625285`,`#d6c6ad`],[`#278ac8`,`#72def4`],[`#82333a`,`#ff8146`],[`#609239`,`#d2ed52`],[`#354b79`,`#889acc`],[`#803abe`,`#e27df6`],[`#85224e`,`#f15756`]];function na(e){let[t,n]=ta[e];return E(ea[e].split(`
`).map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#140f24`,d:`#352342`,a:t,b:n,r:`#fc473b`,g:`#f9a232`,y:`#fff077`,f:`#fff6de`})}var D=2*Math.PI,ra=E([`....r..`,`...rr..`,`...ro.r`,`.r.oorr`,`.rroyor`,`rooyyor`,`roywwyo`,`.oywyo.`,`..oyo..`],{r:`#eb4735`,o:`#ff9431`,y:`#ffe369`,w:`#ffffdc`}),ia=[`#30e3c7`,`#ffb744`].map(e=>E([`...w...`,`..wwc..`,`.wllcc.`,`wllcccd`,`.lccdd.`,`..cdd..`,`...d...`],{w:`#fffcec`,l:`#bdffec`,c:e,d:`#155a68`}));function aa(e,t,n,r){let i=r?10:7;e.drawImage(ia[+r],Math.round(t)-i,Math.round(n)-i,i*2,i*2)}function h(e,t,n,r,i=0,a=D){e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,i,a),e.stroke()}function k(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<8;i++){let a=i%2?r*.24:r;e.lineTo(t+Math.cos(i*D/8)*a,n+Math.sin(i*D/8)*a)}e.closePath(),e.fill()}function oa(e,t,n,r,i){let a=n?`#ce8cff`:`#32f6df`,o=n?`#ffeaff`:`#eaffff`;if(n&&e.scale(-1,1),e.rotate(r*2.8),h(e,t,a+`aa`,2),!n){h(e,t*.91,`#e5fff783`,1);for(let n=0;n<24;n++)e.rotate(D/24),e.fillStyle=n%4?`#abfff699`:`#ffe49f`,e.fillRect(t-4,-1,n%4?5:10,2)}for(let n=0;n<i;n++){e.rotate(D/i);let n=D/i*.9;e.beginPath(),e.arc(0,0,t-3,-n,0);for(let r=0;r<=14;r++){let i=r/14,a=-n*i,o=t-3-Math.min(18,t*.16)*(1-i);e.lineTo(o*Math.cos(a),o*Math.sin(a))}e.fillStyle=a+`85`,e.fill(),h(e,t-4,o,3,-n*.65,0);let r=Math.min(46,t*.46);e.save(),e.translate(t-9,0),e.rotate(2.91),e.drawImage(ri,-r*.2,-r*.68,r*.4,r),e.restore(),k(e,t-3,0,5,o)}}function sa(e,t,n,r,i,a){e.save(),e.translate(t,n),e.globalAlpha*=Math.min(1,a*4),e.beginPath(),e.arc(0,0,r,0,D),e.fillStyle=`#ff591015`,e.fill(),h(e,r,`#ff924488`,2);for(let n=0;n<9;n++){let a=n*2.4+t,o=(i*1.8+n*.36)%1,s=r*(.28+n*.08),c=12+Math.sin(o*Math.PI)*11;e.drawImage(ra,Math.cos(a)*s-c*.4,Math.sin(a)*s-c*.7-o*6,c*.8,c)}e.restore()}function ca(e,t){switch(t.kind){case 4:{let n=1-t.life/.32,r=t.radius*(1-(1-n)**3);e.globalAlpha*=1-n,h(e,r,`#ff5c2b`,9),h(e,r,`#fff1ac`,3);for(let t=0;t<10;t++){e.rotate(D/10);let n=r*(t%2?.62:.91);e.fillStyle=`#ff9838`,e.fillRect(n-18,-3,20,6),e.fillStyle=`#fff6b1`,e.fillRect(n,-2,7,4)}break}case`hit`:{let n=1-t.life/.17;e.globalAlpha*=1-n,e.rotate(t.angle);for(let t=-1;t<=1;t++)e.save(),e.rotate(t*.85),e.fillStyle=t?`#89fff4`:`#fffac7`,e.fillRect(3+n*22,-2,12*(1-n),4),e.restore();k(e,0,0,13*(1-n),`#fcffe6`);break}case`pulse`:{let n=1-t.life/.44;e.globalAlpha*=1-n,h(e,24+n*35,t.color,2);for(let r=0;r<8;r++){let i=D*r/8;k(e,Math.cos(i)*32,Math.sin(i)*24-n*38,5,t.color)}break}case`strike`:{let n=1-t.life/.23;if(e.globalAlpha*=1-n,e.rotate(t.angle),t.length)e.fillStyle=`#ffb6586b`,e.fillRect(-t.length,-t.r,t.length*2,t.r*2),e.fillStyle=`#ffedbe`,e.fillRect(-t.length,-3,t.length*2,6);else{h(e,t.r,`#ff8742`,6),t.inner&&h(e,t.inner,`#ffda82`,4);for(let r=0;r<12;r++)e.rotate(D/12),e.fillStyle=`#ffda82`,e.fillRect(t.inner+(t.r-t.inner)*n,-2,12,4)}}}}function la(e,t,n,r){e.save(),e.rotate(t);for(let t=0;t<3;t++)e.rotate(D/3),h(e,n,r,2,0,1.42),k(e,n,0,5,r);e.restore()}var A=e=>document.querySelector(e),j=document.querySelector(`canvas`),M=j.getContext(`2d`),m=Math.PI*2,ua,da,g,eo=()=>({w:ua,h:da}),F=!1,to=`qingyuan.intro.v1`;function no(){if(F){F=!1,A(`small`).hidden=!0,A(`small`).textContent=``;try{localStorage.setItem(to,`1`)}catch{}}}function ro(){F||(A(`small`).textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动投刀`:`WASD 移动 · P 暂停`),j.width=innerWidth,j.height=innerHeight,g=Math.min(1.4,Math.max(.63,Math.min(j.width/650,j.height/600))),ua=j.width/g,da=j.height/g,M.imageSmoothingEnabled=!1}ro();function I(e,t,n,r,i){M.fillStyle=i,M.fillRect(Math.round(e),Math.round(t),n,r)}function L(e,t,n,r,i){M.fillStyle=i,M.beginPath(),M.ellipse(e,t,n,r,0,0,m),M.fill()}var io=[[`..###..`,`..#W#..`,`###W###`,`#WWWWW#`,`###W###`,`..#W#..`,`..###..`],[`...W...`,`.WWWWW.`,`WAAWAAW`,`WAAWAAW`,`.WAAAW.`,`..WWW..`,`...W...`],[`...WW..`,`..WW...`,`..WW...`,`.WWWWW.`,`...WW..`,`..WW...`,`..W....`],[`...W...`,`.W.W.W.`,`..WWW..`,`WWWWWWW`,`..WWW..`,`.W.W.W.`,`...W...`]].map((e,t)=>E(e,{"#":ue[t].color,A:ue[t].color,W:`#fffbea`})),ao=[[`#...........#`,`w#.........#w`,`wf#..g.g..#fw`,`wff##gag##ffw`,`.wfaagagaaaw.`,`.#agaaaaaga#.`,`.##w#aaa#w##.`,`#aa#r###r#aa#`,`.#aa#####aa#.`,`..#wf#f#fw#..`,`..#a#####a#..`,`.#dd#...#dd#.`],[`.......g.w...`,`........ggg..`,`......##.g...`,`....#ff#.....`,`...#aaaaa#...`,`..#awwaaga#..`,`.#awgaaagaa#.`,`.#aa##a##aa#.`,`.#ag#w#w#ga#.`,`.#adgagagad#.`,`..#dagggad#..`,`...#ddadd#...`,`....#####....`],[`.....#g#.....`,`....#aba#....`,`...#abaad#...`,`..#abaaaad#..`,`..#a#####a#..`,`.#a#bw#wb#a#.`,`.#a#######a#.`,`..#badgadb#..`,`g..#dagaad..g`,`.gggwwwwwggg.`,`..#aa#g#aa#..`,`.#da#...#ad#.`,`#dd#.....#dd#`]].map((e,t)=>E(e,{"#":`#221830`,a:[`#eba337`,`#fa442c`,`#a372f5`][t],w:`#fffbea`,d:`#493458`,b:`#e5acff`,f:`#ffe3a3`,r:`#ff411b`,g:`#ffd558`})),oo=ti[0];function so(e){let t=y[e].themeId,n=Math.round(420*j.clientHeight/j.clientWidth),r=document.createElement(`canvas`);r.width=420,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#08152c`),a.addColorStop(.48,y[e].ground),a.addColorStop(.69,y[e].accent),a.addColorStop(1,`#102d35`),i.fillStyle=a,i.fillRect(0,0,420,n);function o(e,t,n,r,a){i.fillStyle=a,i.fillRect(Math.floor(e),Math.floor(t),Math.ceil(n),Math.ceil(r))}for(let e=1;e<125;e++)o(e*137%420,e*e*31%Math.ceil(n*.47),1,1,`#fff7cb88`);let s=Math.min(41,n*.14);for(let e=3;e>=0;e--)i.beginPath(),i.arc(313,n*(n>590?.42:.36),s+e*6,0,m),i.fillStyle=e?`#ffe8ac12`:`#ffedba`,i.fill();for(let e=0;e<17;e++)o(e*71%420,n*(.3+e%6*.05),20+e%5*12,1+e%3,`#fbdca62b`);for(let e=0;e<4;e++)for(let t=0;t<420;t++){let r=n*(.46+e*.088+.068*Math.sin(t*.045+e*4)+.04*Math.cos(t*.094+e)+.013*Math.cos(t*.27)+.05*Math.cos((t-210)*.023));o(t,r,1,n,[`#507e84`,`#30596a`,`#183e50`,`#0a2837`][e])}let c=n*.605,l=`#103341`;for(let e=35;e<150;e++){let t=Math.max(0,Math.abs(e-93)-19);o(e,c+t*1.5+Math.sin(e*.35)*2,1,n,l)}i.save(),i.translate(93,c);let u=Math.min(1,n/420);i.scale(u,u),i.translate(-93,-c),o(82,c-54,23,60,l);for(let e=0;e<4;e++){let t=c-10-e*17,n=29-e*4;o(93-n*.58,t-14,n*1.16,17,l);for(let e=-n;e<=n;e++){let r=Math.round(10*(1-Math.abs(e)/n)**2+Math.max(0,Math.abs(e)-n+5)*.7);o(93+e,t-10-r,1,4,l),o(93+e,t-11-r,1,1,`#629194`)}for(let e=-1;e<=1;e++)o(92+e*6,t-6,2,4,`#ffd277`);for(let e of[-1,1])o(91+e*(n-4),t-7,3,5,`#ff8952`)}o(92,c-95,2,26,l),o(91,c-91,4,4,`#f5cd81`),i.restore();for(let e=0;e<15;e++)o(e*83%420,n*(.47+e*.013),22+e*3,2,`#9fdfcb29`);i.fillStyle=y[e].ground+`42`,i.fillRect(0,0,420,n);function d(e,t,n){o(e-1,t-n,2,n,`#071f29`);for(let r=0;r<8;r++){let i=(r+2)*n*.022;o(e-i,t-n+r*n*.105,i*2,n*.14,`#071f29`)}}for(let e=0;e<32;e++){let t=e*97%420;Math.abs(t-210)>90&&d(t,n*.84,n*(.13+e%9*.016))}for(let e=0;e<420;e++)o(e,n*.71+Math.abs(e-210)*.15+Math.sin(e*.12)*2,1,n,`#081e28`);for(let e=0;e<5;e++)o(168+e*4,n*.71+e*4,84-e*8,4,[`#82a49b`,`#37626a`,`#274955`,`#153440`,`#0b2531`][e]);let f=Math.min(5,Math.max(1,Math.floor(n*.25/oo.height)));i.imageSmoothingEnabled=!1;let p=ci[t];for(let e of[-1,1])for(let t=0;t<4;t++){let r=210+e*(88+t*35),a=Math.round(f*(.55+t*.16));i.drawImage(p,r-a*6,n*.71+Math.abs(r-210)*.15+4-p.height*a,p.width*a,p.height*a)}i.save(),i.translate(210,Math.floor(n*.71));for(let e of[-1,1])i.save(),i.translate(e*f*14,-f*13),i.rotate(e*.32),i.drawImage(ri,-3*f,-8*f,6*f,15*f),i.restore();i.drawImage(oo,-11*f,-oo.height*f,oo.width*f,oo.height*f),i.restore(),M.setTransform(1,0,0,1,0,0),M.imageSmoothingEnabled=!1,M.drawImage(r,0,0,j.width,j.height)}var v=document.createElement(`canvas`),co=``,lo=0,uo=0;function es(e,t,n){let{p:r,map:i,en:a,loot:s,fx:c,warns:l,t:u,k:d,xp:f,need:p,l:N,boss:O,notice:_,until:R}=e;M.setTransform(g,0,0,g,0,0),M.save(),M.translate(Math.round(ua/2-r.x),Math.round(da/2-r.y));let S=Math.floor(r.x-ua/2),ee=Math.floor(r.y-da/2),b=[i.themeId,i.ground,ua,da].join(`/`);if(b!==co||Math.abs(S-lo-304)>300||Math.abs(ee-uo-304)>300){lo=S-304,uo=ee-304,co=b;let e=Math.ceil(ua)+608,t=Math.ceil(da)+608;(v.width!==e||v.height!==t)&&(v.width=e,v.height=t);let n=v.getContext(`2d`);n.setTransform(1,0,0,1,-lo,-uo),n.fillStyle=i.ground,n.fillRect(lo,uo,e,t);for(let e=Math.floor(lo/56)-1;e<(lo+v.width)/56+1;e++)for(let t=Math.floor(uo/56)-1;t<(uo+v.height)/56+1;t++){let r=Math.abs(Math.sin(e*171+t*47+1)*78431)|0,a=e*56+r%41,o=t*56+r%31;r%4==0&&(n.fillStyle=`#0c243015`,n.beginPath(),n.ellipse(a,o,27,11,0,0,m),n.fill()),di(n,i.themeId,a,o,r)}}M.drawImage(v,lo,uo),function(e,t,n,r,i,a,o){let s=[0,1,3,4,7].includes(t),c=t===2?85:12,l=t===4?42:s?18:-22,u=(e,t)=>(e%t+t)%t;e.save(),e.fillStyle=si[t][3];for(let s=0;s<32;s++){let d=n*(.65+s%5*.1)+s*13,f=r-a/2+u(s*237+n*c+Math.sin(d)*12-r*.32,a),p=i-o/2+u(s*s*73+n*l-i*.32,o);e.globalAlpha=.32+.22*Math.sin(d),e.fillRect(Math.round(f),Math.round(p),t===2?10:3,t===5?5:2)}e.restore()}(M,i.themeId,u,r.x,r.y,ua,da),function(e,t){let{p:n,t:r}=t;e.save(),t.warns.length&&(e.globalAlpha=.5);let i=n.skills.find(e=>P[e.id].icon===`orbit`);if(i){let a=o(i,t.radius/100,n.cdr);for(let t of i.awake?[!1,!0]:[!1])e.save(),e.translate(n.x,n.y),oa(e,a.r*(t?1.48:1),t,r,a.count),e.restore()}for(let n of t.spells){if(n.age<0)continue;let t=n.age/n.duration,i=P[n.id].color;switch(e.save(),e.translate(n.x,n.y),n.kind){case`arc`:{if(!n.end)break;let r=n.end.x-n.x,a=n.end.y-n.y;e.rotate(Math.atan2(a,r)),e.globalAlpha*=1-t,e.beginPath(),e.moveTo(0,0);for(let t=1;t<=10;t++)e.lineTo(Math.hypot(r,a)*t/10,t===10?0:Math.sin(t*11)*9);e.strokeStyle=i,e.lineWidth=7,e.stroke(),e.strokeStyle=`#f4ffff`,e.lineWidth=2,e.stroke();break}case`burn`:sa(e,0,0,n.r,r,n.duration-n.age);break;case`flare`:case`burst`:e.globalAlpha*=1-t,h(e,n.r*(.15+.85*Math.sqrt(t)),i,5);for(let r=0;r<9;r++)e.rotate(D/9),k(e,n.r*t,0,9*(1-t),i);break;case`rain`:h(e,n.r*t,i+`99`,2),e.rotate(.22),e.fillStyle=`#ffe77c77`,e.fillRect(-4,-255+t*180,8,90),e.rotate(Math.PI),e.drawImage(ri,-14,170*(1-t),28,74);break;case`bolt`:e.beginPath(),e.moveTo(0,0);for(let t=1;t<=14;t++)e.lineTo(Math.sin(t*17+Math.floor(r*24))*21,-t*21);e.strokeStyle=i,e.lineWidth=11,e.stroke(),e.strokeStyle=`white`,e.lineWidth=3,e.stroke(),k(e,0,0,23,i);break;case`ice`:e.fillStyle=`#69e8ff26`,e.beginPath(),e.arc(0,0,n.r,0,D),e.fill();for(let t=0;t<12;t++)e.rotate(D/12),h(e,n.r*(.72+t%3*.12),i,3,r*3,r*3+.35),k(e,n.r*.66,Math.sin(r*7+t)*25,8,`#dbffff`);break;case`wheel`:e.rotate(r*14);for(let t=0;t<3;t++)e.rotate(D/3),h(e,20,i,6,0,1.4),e.drawImage(ri,7,-28,12,32);break;case`dragon`:{e.rotate(n.angle);let a=n.dragonWidth;e.save(),e.globalAlpha*=Math.min(1,(1-t)*5),e.beginPath(),e.moveTo(-162,0),e.lineTo(0,0),e.lineCap=`round`,e.strokeStyle=`#36f5cf25`,e.lineWidth=a*2,e.stroke(),h(e,a,`#96ffda99`,2,-1.48,1.48);for(let t of[-1,1]){e.beginPath();for(let n=0;n<=28;n++){let i=n/28;e.lineTo(-162*i,t*(a*(1-i*.46)-6+5*Math.cos(14*i+r*16)))}e.strokeStyle=`#8afaea99`,e.lineWidth=3,e.stroke()}e.restore();for(let t=18;t>=0;t--){let n=12*Math.sin(r*15-t*.53),a=-t*9;e.fillStyle=`#0b694e`,e.fillRect(a,n-14,15,28),e.fillStyle=i,e.fillRect(a,n-13,10,7),e.fillStyle=`#ffe797`,e.fillRect(a,n+6,10,5)}e.fillStyle=`#32b781`,e.fillRect(-14,-20,32,40),e.fillRect(12,-10,24,22);for(let t of[-1,1])e.fillStyle=`#ffe787`,e.fillRect(-33,t*18-3,34,6),e.fillRect(-33,t*23-3,6,12),e.fillStyle=`white`,e.fillRect(7,t*11-3,9,6);break}case`ball`:case`rock`:n.kind===`rock`?(h(e,n.r,`#ffd174aa`,2),e.translate(90*(1-t),-240*(1-t)),e.rotate(1.93),e.scale(2,2)):e.rotate(n.angle);for(let t=6;t>=0;t--)e.fillStyle=t>2?`#ff671877`:`#ffb335`,e.fillRect(-t*7,2*t-13,16,26-3*t);k(e,4,0,14,`#fff7ba`)}e.restore()}e.restore()}(M,e);for(let e of c)(e.kind===4||e.kind===`strike`)&&(M.save(),M.translate(e.x,e.y),l.length&&e.kind!==`strike`&&(M.globalAlpha=.54),ca(M,e),M.restore());if(e.trial===`guard`&&(L(0,0,24,24,`#63ffe866`),M.drawImage(ui,-23,-36+Math.round(Math.sin(u*3)*2),46,59),I(-24,28,48,5,`#20152f`),I(-24,28,e.stone*4,5,`#67ffe6`)),e.chest){M.save(),M.translate(e.chest.x,e.chest.y);for(let e=0;e<4;e++){let t=(e/4+u*.8)%1;I(Math.sin(e*7+t)*23,-9-t*28,3,3,`#ffea83`)}L(0,10,23,7,`#16232499`),M.drawImage(li,-23,-21,46,36),M.restore()}for(let t of l){let n=1-t.life/t.duration;M.save(),M.translate(t.x,t.y),M.rotate(t.angle),M.lineWidth=2,M.strokeStyle=`#ffe9c3`,M.fillStyle=e.castId>=10?`#c343ff70`:`#ff253964`,M.beginPath(),t.length?M.rect(-t.length,-t.r,t.length*2,t.r*2):(M.arc(0,0,t.r,0,m),t.inner&&(M.moveTo(t.inner,0),M.arc(0,0,t.inner,0,m,!0))),M.fill(`evenodd`),M.stroke(),M.clip(`evenodd`),M.fillStyle=t.life<.22?`#ffd76dca`:`#ff602697`,t.length?M.fillRect(-t.length,-t.r*n,t.length*2,t.r*2*n):(M.beginPath(),M.arc(0,0,t.inner+(t.r-t.inner)*n,0,m),M.fill()),M.restore()}for(let e of s)Math.abs(e.x-r.x)>ua/2+24||Math.abs(e.y-r.y)>da/2+24||(L(e.x,e.y,8,8,`#48fdda44`),aa(M,e.x,e.y,e.v>=5));for(let t of e.bolts){for(let e=1;e<=3;e++)L(t.x-t.dx*e*7,t.y-t.dy*e*7,7-e,7-e,`#d893ff88`);L(t.x,t.y,10,10,`#cc89ff88`),L(t.x,t.y,6,6,`#f5caff`)}for(let n of a){let r=n.special;if(r&&r.wind>0){if(M.save(),M.translate(n.x,n.y),M.rotate(Math.atan2(r.dy,r.dx)),M.strokeStyle=r.kind===2?`#e8bcff`:`#ffd682`,M.lineWidth=2,M.fillStyle=`#ff482c55`,r.kind===1)M.beginPath(),M.arc(0,0,100,0,m),M.fill(),M.stroke(),L(0,0,100*(1-r.wind/.9),100*(1-r.wind/.9),`#ff643e77`);else{let e=r.kind===0?28:16,t=r.kind===0?320:600;r.kind===2&&(M.fillStyle=`#a855ff55`),M.fillRect(0,-e,t,2*e),M.setLineDash([7,6]),M.strokeRect(0,-e,t,2*e)}M.restore()}let i=n.r;if(n.type===3&&(L(n.x,n.y,52,52,`#ff522744`),M.save(),M.translate(n.x,n.y),la(M,u*(e.rage?3:1),57,e.rage?`#ff6840`:`#ffd269`),M.restore()),r&&r.dash>0){M.save(),M.translate(n.x,n.y),M.rotate(Math.atan2(r.dy,r.dx));for(let e=-1;e<=1;e++)I(-42-Math.abs(e)*9,e*8,38,3,`#ffe5a288`);M.restore()}L(n.x,n.y+i*.7,i,5,`#11202788`),M.globalAlpha=n.hit>0?.55:1;let a=Math.abs(Math.sin(u*(n.type===1?10:5)+n.x*.02)),o=Math.round(i*(n.type===3?1.12:1.24)),s=Math.round(o*(.94+a*.09));M.drawImage(r?ao[r.kind]:t[n.type],Math.round(n.x-o),Math.round(n.y+i-s*2-a*4),o*2,s*2),n.type===2&&(I(n.x-20,n.y-46,40,5,`#160c27`),I(n.x-19,n.y-45,38*n.hp/n.max,3,`#ffcb62`)),M.globalAlpha=1,n.type<2&&e.field.until[3]>u&&(I(n.x-i,n.y-i,2*i,2*i,`#85dbff66`),M.drawImage(io[3],n.x-7,n.y-i-9,14,14))}for(let t of e.field.drops){let e=ue[t.kind].color,n=t.y+Math.sin(u*4)*3;M.globalAlpha=t.expires-u<5?.7+.3*Math.sin(u*10):1,M.save(),M.translate(t.x,n),la(M,-u,20,e),M.restore(),L(t.x,n,18,18,e+`44`),L(t.x,n,14,14,e),L(t.x,n,12,12,`#102638`),M.drawImage(io[t.kind],Math.round(t.x-10),Math.round(n-10),21,21),M.globalAlpha=1}for(let[t,n,i]of[[e.field.until[2],`#ffb947`,1],[e.rangeUntil,`#a1dcff`,-1]])if(t>u)for(let e=0;e<3;e++)I(r.x+i*(21+e*3),r.y+12-(u*40+e*14)%42,3,6,n);e.field.until[1]>u&&(M.strokeStyle=`#60ffce`,M.lineWidth=3,M.beginPath(),M.arc(r.x,r.y-3,31,0,m),M.fillStyle=`#52ffd824`,M.fill(),M.stroke()),L(r.x,r.y+20,24,7,`#08252d99`),M.save(),M.translate(r.x,r.y);let te=e.swords.length>0;M.scale(te&&!r.walk&&Math.sign(Math.cos(e.swords[0].angle))||r.face,1);let ne=u*(r.walk?13:3);M.translate(0,Math.round(Math.sin(ne)*1.5)),M.save(),M.translate(19,-5),M.rotate(.38),e.swords.length||M.drawImage(oi,-8,-20,16,40),M.restore(),r.inv>0&&Math.sin(u*38)>0&&(M.globalAlpha=.55),M.drawImage((te?ni:ti)[Math.floor(ne)%(r.walk?ti.length:2)],-22,-37,46,58),M.restore();for(let e of c)if(e.kind!==4&&e.kind!==`strike`){if(M.save(),M.translate(e.x,e.y),e.kind===6){let t=1-(e.life/.32)**2,n=(r.x-e.x)*t,i=(r.y-e.y)*t;M.strokeStyle=`#65ffdc99`,M.lineWidth=2,M.beginPath(),M.moveTo(n*.84,i*.84),M.lineTo(n,i),M.stroke(),I(n-3,i-3,6,6,`#abffea`)}if(e.kind===3){M.globalAlpha=e.life/.17,M.rotate(.35);for(let e=0;e<4;e++)M.rotate(m/4),I(3,-2,26,4,`#ffb02e`),I(2,-1,20,2,`#ffffbc`)}(e.kind===`hit`||e.kind===`pulse`)&&ca(M,e),e.kind===0&&(M.rotate(e.a),M.globalAlpha=e.life/.32,I((.32-e.life)*100,0,10,4,`#ffdc8c`),I((.32-e.life)*100,0,4,3,`#fffbea`)),M.restore()}for(let t of e.swords)M.save(),M.translate(t.x,t.y),M.rotate(t.angle+Math.PI/2),M.drawImage(oi,-8,-20,16,40),M.restore();M.textAlign=`center`,M.lineJoin=`round`;for(let e of r.numbers){let t=.62-e.life,n=e.y-64*t;M.globalAlpha=Math.min(1,e.life*4),M.font=`900 `+(e.crit?23+Math.round(9*Math.max(0,1-t*7)):16)+`px system-ui`,M.fillStyle=e.crit?`#ffda51`:`#fffbe7`,M.strokeStyle=e.crit?`#79350e`:`#162234`,M.lineWidth=4;let r=e.n+(e.crit?`!`:``);M.strokeText(r,e.x,n),M.fillText(r,e.x,n)}if(M.restore(),M.save(),M.setTransform(1,0,0,1,0,0),M.font=`bold 13px system-ui`,e.chest){let t=(e.chest.x-r.x)*g,n=(e.chest.y-r.y)*g,i=j.width/2,a=j.height/2,o=Math.abs(t)>i||Math.abs(n)>a,s=Math.max(1,Math.abs(t)/Math.max(1,i-51),Math.abs(n)/Math.max(1,a-(n<0?163:94))),c=Math.ceil(e.chest.expires-u);M.save(),M.textAlign=`center`,o?(M.translate(i+t/s,a+n/s),I(-43,-21,86,42,`#101c2cf2`),M.save(),M.translate(-28,0),M.rotate(Math.atan2(n,t)),M.fillStyle=`#ffda74`,M.beginPath(),M.moveTo(10,0),M.lineTo(-7,-8),M.lineTo(-3,0),M.lineTo(-7,8),M.fill(),M.restore(),M.fillStyle=`#ffdf8b`,M.fillText(`宝箱`,10,-4)):(M.translate(Math.max(42,Math.min(j.width-42,i+t)),a+n+(n+a<150?22*g+14:-22*g-14)),I(-39,-11,78,22,`#101c2cdd`)),M.fillStyle=c<=5?`#ff9778`:`#ffe69d`,M.font=`bold 12px system-ui`,M.fillText(c+`秒后消失`,o?11:0,o?13:4),M.restore()}let re=0;if(e.rangeUntil>u){let t=j.height-40-re++*30;I(10,t,91,26,`#071c29dc`),M.fillStyle=`#ffe69d`,M.fillText(`范围 `+Math.ceil(e.rangeUntil-u)+`s`,20,t+18)}if(e.field.until.forEach((e,t)=>{if(e<=u)return;let n=j.height-40-re++*30;I(10,n,91,26,`#071c29dc`),M.fillStyle=ue[t].color,M.fillText(ue[t].name+` `+Math.ceil(e-u)+`s`,20,n+18)}),M.restore(),r.combo>=2){M.save(),M.setTransform(1,0,0,1,0,0);let e=j.width-126,t=j.height-116;I(e,t,110,44,`#071c29dd`),M.fillStyle=r.combo>=50?`#ffac54`:`#ffe299`,M.font=`bold 16px system-ui`,M.textAlign=`center`,M.fillText(r.combo+` 连斩`,e+55,t+23),I(e+8,t+32,94*(r.comboEnd-u)/3,4,`#6df4cc`),M.restore()}A(`#level`).textContent=`Lv.`+N;let ie=`生命 ${r.hp} / ${r.max}`,ae=A(`#life`);ae.textContent!==ie&&(ae.textContent=ie),A(`#hp`).style.width=r.hp/r.max*100+`%`;let oe=e.maxed?`已满级`:`经验 ${f} / ${p}`,se=A(`#xp-value`);se.textContent!==oe&&(se.textContent=oe),A(`#xp`).style.width=e.maxed?`100%`:Math.min(100,f/p*100)+`%`,A(`#kills`).textContent=String(d),A(`#banner`).hidden=u>=R||n!=`run`,A(`#banner`).textContent=_||``,A(`#boss`).hidden=!O||n==`end`,O&&(A(`#boss span`).textContent=(e.endless?`第 `+(e.cleared+1)+` 轮`:i.king)+(e.showdown?` · 决战`:e.rage?` · 狂暴`:``)+`　`+Math.ceil(Math.max(0,O.hp))+` / `+O.max,A(`#cast`).textContent=l.length?tt[e.castId]+` · `+Math.min(...l.map(e=>e.life)).toFixed(1)+`s`:`追击中`,A(`#boss em`).style.width=Math.max(0,O.hp/O.max*100)+`%`);let x=Math.max(0,Math.ceil((e.trial?60:180)-u));if(e.trial&&(A(`#stage`).textContent=e.trial===`hunt`?`限时歼灭 · `+d+`/100`:`灵石耐久 · `+e.stone+`/12`),e.endless&&(A(`#stage`).textContent=`无尽试炼 · 第 `+(e.cleared+1)+` 轮`),A(`#time`).textContent=e.endless?Math.floor(u/60)+`:`+String(Math.floor(u%60)).padStart(2,`0`):e.duel?u.toFixed(1)+` 秒`:O?`首领战`:`0`+Math.floor(x/60)+`:`+String(x%60).padStart(2,`0`),F){let e=A(`small span`),t=u<4?innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 小刀自动攻击`:`WASD 移动 · 小刀自动攻击`:u<8?`靠近青色晶石，拾取经验`:`升级时从三张卡中选一项`;e.textContent!==t&&(e.textContent=t)}A(`small`).hidden=u>(F?12:7)||n!=`run`||!A(`small`).textContent}var ts=`qingyuan.sound.v1`,ns=`qingyuan.volume.v1`,z=!0,B=75;function rs(){return B}try{let e=Number(localStorage.getItem(ns)??75);Number.isInteger(e)&&e>=0&&e<=100&&(B=e),z=localStorage.getItem(ts)!==`off`}catch{}var V,H,is,as=new Map,os={critical:.19,combo:.45,threat:.4,dash:.25,bolt:.24,stone:.35,smash:.24,stage:.1,shot:.16,impact:.16,blast:.32,echo:.2,chain:.32,slash:.32,xp:.21,warning:.38,elite:.35,pickup:.24,kill:.2,hurt:.24},ss;function cs(){if(z&&window.AudioContext)try{if(!V){let e=new AudioContext;H=e.createGain(),(ss=e.createGain()).connect(H),H.gain.value=B*.006;let t=e.createDynamicsCompressor();t.threshold.value=-17,t.knee.value=9,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,H.connect(t).connect(e.destination),is=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let n=is.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;V=e}V.state!==`running`&&V.resume().catch(()=>{})}catch{z=!1}}function U(e){let t=V;if(!z||!t||document.hidden||t.state!==`running`)return;let n=t.currentTime;if(n-(as.get(e)??-1)<(os[e]??.05))return;as.set(e,n),ds=!0,(e===`warning`||e===`rage`||e===`threat`)&&(ss.gain.cancelAndHoldAtTime?ss.gain.cancelAndHoldAtTime(n):ss.gain.cancelScheduledValues(n),ss.gain.linearRampToValueAtTime(.28,n+.015),ss.gain.setValueAtTime(.28,n+.42),ss.gain.linearRampToValueAtTime(1,n+.65));let r=[`rain`,`fire`,`lightning`,`ice`,`wind`,`orbit`,`dragon`,`meteor`,`shot`,`slash`,`kill`,`xp`,`critical`,`impact`,`chain`,`blast`,`echo`,`combo`].includes(e)?ss:H;function i(e,i,a,o,s=0,c=!1){let l=n+s,u=t.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(o,l+Math.min(.02,a*.15)),u.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(r);let d=c?t.createBufferSource():t.createOscillator(),f;if(`buffer`in d){d.buffer=is;let e=t.createBiquadFilter();e.type=`bandpass`,e.Q.value=1.2,d.connect(e).connect(u),f=e.frequency}else d.connect(u),f=d.frequency;f.setValueAtTime(e,l),f.exponentialRampToValueAtTime(i,l+a),d.start(l),d.stop(l+a)}switch(e){case`sort`:for(let e=0;e<3;e++)i(960+e*210,530,.06,.085,e*.045);break;case`stage`:case`reroll`:i(420,1800,.13,.19,0,!0),i(1700,400,.14,.12,.065,!0);break;case`pause`:i(560,220,.14,.11);break;case`resume`:i(260,670,.14,.09);break;case`speed`:i(450,1320,.095,.08);break;case`select`:i(490,1240,.12,.09),i(1780,1730,.28,.055,.035);break;case`equip`:i(370,120,.095,.18),i(2300,1530,.14,.15,.03,!0);break;case`lock`:i(660,230,.056,.11),i(420,180,.065,.14,.054);break;case`forge`:i(140,60,.22,.25),i(2700,1100,.24,.25,0,!0),i(1750,1690,.5,.115,.05),i(3180,3140,.34,.04,.06);break;case`scrap`:for(let e=0;e<4;e++)i(2100-e*270,320,.14,.17,.045*e,!0);break;case`reward`:case`spend`:for(let t=0;t<(e===`reward`?4:2);t++)i(2080-t*95,1800-t*92,.15,.07,.05*t),i(3500,2e3,.06,.1,.05*t,!0);break;case`error`:i(235,125,.18,.13),i(200,115,.15,.095,.11);break;case`sweep`:i(2400,180,.35,.26,0,!0),i(1580,1510,.34,.085,.16);break;case`heal`:i(390,910,.26,.1),i(1300,1400,.18,.05,.1);break;case`shield`:i(152,420,.23,.16),i(1230,1190,.45,.06,.025);break;case`freeze`:i(3500,570,.5,.2,0,!0),i(1870,1880,.37,.075);break;case`frenzy`:i(130,380,.24,.18),i(380,2400,.31,.19,.03,!0);break;case`critical`:i(2250,430,.11,.17,0,!0),i(760,310,.085,.07);break;case`combo`:i(170,65,.25,.19),i(770,1560,.24,.08,.04);break;case`threat`:i(270,600,.23,.13),i(480,380,.18,.07,.12);break;case`dash`:i(2300,100,.34,.27,0,!0);break;case`bolt`:i(1280,350,.19,.08),i(2200,480,.2,.13,0,!0);break;case`stone`:i(270,86,.31,.23),i(2200,800,.3,.14,0,!0);break;case`smash`:i(105,32,.38,.29),i(820,95,.3,.3,0,!0);break;case`appear`:i(1530,1520,.42,.085),i(1840,1790,.31,.06,.12);break;case`round`:i(360,1060,.34,.14),i(2070,1700,.33,.05,.12);break;case`impact`:i(330,110,.09,.08),i(2300,710,.06,.09,0,!0);break;case`rain`:for(let e=0;e<3;e++)i(3e3,510,.16,.105,e*.09,!0);break;case`fire`:i(210,970,.28,.18,0,!0),i(175,56,.25,.12,.13);break;case`lightning`:i(5500,140,.26,.26,0,!0),i(120,30,.33,.18,.06);break;case`ice`:i(1100,2800,.45,.14,0,!0),i(1870,1810,.35,.06,.05);break;case`wind`:i(480,2450,.24,.15,0,!0),i(2100,320,.26,.14,.25,!0);break;case`orbit`:i(2350,570,.16,.13,0,!0),i(1260,760,.19,.045);break;case`dragon`:i(78,205,.42,.18),i(240,970,.48,.24,0,!0);break;case`meteor`:i(1500,120,.46,.16,0,!0),i(124,36,.38,.24,.52);break;case`chain`:for(let e=0;e<3;e++)i(4100-e*640,750,.09,.18,e*.043,!0);break;case`blast`:i(120,42,.32,.22),i(970,130,.38,.24,0,!0);break;case`echo`:i(510,3300,.18,.14,0,!0),i(1620,940,.18,.041,.03);break;case`warning`:i(490,860,.23,.22),i(1640,1430,.28,.09,.06),i(1450,1250,.22,.12,.04,!0);break;case`rage`:i(165,50,.58,.42),i(120,440,.46,.4,0,!0),i(360,72,.32,.22,.14,!0);break;case`elite`:i(220,54,.28,.32),i(900,190,.23,.34,0,!0),i(1650,1300,.27,.055,.05);break;case`chest`:i(280,100,.11,.26,0,!0),i(1140,1120,.43,.14,.05),i(2490,2440,.32,.06,.09);break;case`click`:i(760,410,.065,.12);break;case`shot`:i(1900,480,.14,.14,0,!0),i(940,540,.086,.032,.018);break;case`slash`:i(2700,190,.29,.26,0,!0),i(190,75,.16,.12,.035),i(1220,740,.19,.052);break;case`kill`:i(300,75,.1,.115);break;case`hurt`:i(190,45,.31,.36),i(940,90,.22,.28,0,!0);break;case`xp`:i(820,1160,.09,.046);break;case`pickup`:i(630,1260,.17,.14),i(1770,1760,.28,.065,.08);break;case`start`:i(230,2100,.35,.24,0,!0),i(920,913,.45,.09,.1);break;case`boss`:i(135,42,.85,.48),i(800,100,.48,.33,0,!0);break;case`awaken`:i(310,1850,.32,.17),i(2020,1680,.46,.11,.09);break;case`upgrade`:i(520,1350,.24,.17),i(1560,1550,.48,.12,.12);break;case`win`:i(380,1200,.32,.18),i(1050,1045,.85,.21,.16),i(2100,2090,.64,.09,.17);break;case`loss`:i(360,70,.85,.28),i(780,120,.46,.25,0,!0)}}var ls=()=>z?`音效 · 开`:`音效 · 关`;function us(){z=!z;try{localStorage.setItem(ts,z?`on`:`off`)}catch{}cs(),V&&H.gain.setTargetAtTime(z?B*.006:0,V.currentTime,.008),z&&U(`click`)}for(let e of[`pointerdown`,`touchend`,`keydown`,`click`])document.addEventListener(e,cs,{capture:!0,passive:!0});var ds=!1;document.addEventListener(`click`,()=>{ds=!1},!0),document.addEventListener(`click`,e=>{!ds&&e.target instanceof Element&&e.target.closest(`button`)&&U(`click`)}),document.addEventListener(`visibilitychange`,()=>{V&&H.gain.setTargetAtTime(document.hidden||!z?0:B*.006,V.currentTime,.012)});var ec=`qingyuan.ambience.v1`,tc=!0;try{tc=localStorage.getItem(ec)!==`off`}catch{}var nc=()=>`环境声 · `+(tc?`开`:`关`),rc=[[520,.12,.039],[310,.095,.049],[850,.17,.037],[220,.08,.055],[1150,.135,.035],[125,.21,.065],[405,.09,.04],[650,.15,.042],[930,.11,.034],[165,.16,.061]],ic,ac;function oc(e){ac?.(),ac=void 0;let t=V;if(!t||!z||!tc||e===void 0||document.hidden)return;let[n,r,i]=rc[e];if(!ic){ic=t.createBuffer(1,t.sampleRate*4,t.sampleRate);let e=ic.getChannelData(0),n=319;for(let t=0;t<e.length;t++)n=Math.imul(n,1664525)+0x3c6ef35f>>>0,e[t]=n/0x80000000-1}let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=ic,a.loop=!0,o.type=`bandpass`,o.frequency.value=n,o.Q.value=.7;let c=t.createOscillator(),l=t.createGain();c.frequency.value=r,l.gain.value=n*.35,c.connect(l).connect(o.frequency),s.gain.value=0,s.gain.setTargetAtTime(i,t.currentTime,.24),a.connect(o).connect(s).connect(H),a.start(),c.start(),ac=()=>{s.gain.setTargetAtTime(0,t.currentTime,.025),a.stop(t.currentTime+.15),c.stop(t.currentTime+.15)}}var sc=[`看到脚下红圈后，沿任一方向跑出边界。`,`向长条的两侧移动，沿着长条跑很难躲开。`,`落点排成一线，向队列侧面移动。`,`躲开中心圆，停在外环内侧的空隙。`,`沿斜线移动，同时离开横竖两条红带。`,`避开中心，朝外围两处落点之间的空隙走。`,`从花瓣之间穿出，别停在中央。`,`沿两条斜线之间的空隙离开交叉点。`,`站在两条红环之间，等红环消退。`,`斜向离开中心，在外环内侧停下。`,`横向离开中线，停在两条红带之间。`,`先出中心圈，再停在第一条红环内侧。`,`沿两条红带的夹角向外跑，避开交叉点。`];function cc(e,n=ir(e).zones){let r=n.map(({x:e,y:t,angle:n,r,length:i,inner:a})=>{if(i)return`<rect x="${e-i}" y="${t-r}" width="${i*2}" height="${r*2}" transform="rotate(${n*180/Math.PI} ${e} ${t})"/>`;let o=n=>`M${e-n},${t} a${n},${n} 0 1,0 ${2*n},0 a${n},${n} 0 1,0 ${-2*n},0`;return`<path fill-rule="evenodd" d="${o(r)+(a?o(a):``)}"/>`}).join(``),i=[0,Math.PI/2,Math.PI/4,Math.PI/5,Math.PI/6].flatMap(e=>[106,80,145,65,125,170].map(t=>({x:Math.cos(e)*t,y:Math.sin(e)*t}))).find(e=>n.every(n=>!t(n,e))&&Array.from({length:8},(t,n)=>({x:e.x+12*Math.cos(n*Math.PI/4),y:e.y+12*Math.sin(n*Math.PI/4)})).every(e=>n.every(n=>!t(n,e)))),a=i?`<circle cx="${i.x}" cy="${i.y}" r="12" fill="#78ffce" stroke="#103e32" stroke-width="4"/>`:``,o=Math.max(210,...n.filter(e=>!e.length).map(e=>Math.abs(e.y)+e.r+12)),s=Math.max(330,o*1.3);return`<svg class="attackMap" aria-label="${tt[e]}预警示意" viewBox="${-s} ${-o} ${s*2} ${o*2}" role="img"><g fill="#ff62495c" stroke="#ff9c82" stroke-width="3">${r}</g><circle r="10" fill="#fff" stroke="#102232" stroke-width="3"/>${a}</svg>`}function lc(e,t,n){let r=ir(t),i=r.player;e.innerHTML=`<div class="manual drill"><h2>${tt[t]} · 躲避练习</h2>
 <p>点击落脚点或用 WASD、方向键移动</p>
 ${cc(t,r.zones)}
 <div class="legend"><b>绿点为建议位置</b>　以脚下白点判定</div>
 <p class="tip" role="status">准备</p><p>${sc[t]}</p>
 <button id="again">重新练习</button><button id="backGuide">返回图鉴</button></div>`;let a=e.querySelector(`svg`),o=a.viewBox.baseVal,s=a.querySelector(`circle`);a.insertAdjacentHTML(`beforeend`,`<image href="${ti[0].toDataURL()}" width="74" height="74" x="-37" y="-69"/>`);let c=a.querySelector(`image`);a.append(s),s.setAttribute(`r`,`6`);let l=Array.from(a.querySelector(`g`).children),u=e.querySelector(`.tip`),d=new AbortController,{signal:f}=d,p=0,N=performance.now(),O=1.5,P,_=new Set,R=()=>{d.abort(),cancelAnimationFrame(p)};e.addEventListener(`close`,R,{signal:f}),e.querySelector(`#again`).onclick=()=>{R(),lc(e,t,n)},e.querySelector(`#backGuide`).onclick=()=>{R(),n()},a.onpointerdown=e=>{let t=a.getScreenCTM();t&&(P=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse()))},window.addEventListener(`keydown`,e=>{[`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.code)&&(e.preventDefault(),P=void 0,_.add(e.code))},{signal:f}),window.addEventListener(`keyup`,e=>_.delete(e.code),{signal:f}),window.addEventListener(`blur`,()=>_.clear(),{signal:f}),document.addEventListener(`visibilitychange`,()=>{N=performance.now(),_.clear()},{signal:f});let S=(e,t)=>Number(_.has(e)||_.has(t));function ee(t){if(!e.open)return R();let n=Math.max(0,(t-N)/1e3);if(N=t,document.hidden){p=requestAnimationFrame(ee);return}if(O>0){if((O-=n)>0){u.textContent=`准备 · `+Math.ceil(O)+` 秒`,p=requestAnimationFrame(ee);return}n=-O,U(`warning`)}let a=P?.x??i.x+1e3*(S(`KeyD`,`ArrowRight`)-S(`KeyA`,`ArrowLeft`)),d=P?.y??i.y+1e3*(S(`KeyS`,`ArrowDown`)-S(`KeyW`,`ArrowUp`)),f=(e,t)=>Math.max(-t+14,Math.min(t-14,e)),_=r.step(n,f(a,o.width/2)-i.x,f(d,o.height/2)-i.y);for(let e of[c,s])e.setAttribute(`transform`,`translate(${i.x} ${i.y})`);if(_){let e=_===`safe`;return u.textContent=e?`成功躲避 · 全部落点已避开`:`被击中 · 试试绿点附近`,U(e?`upgrade`:`hurt`),e&&l.forEach(e=>e.setAttribute(`opacity`,`0.15`)),R()}let b=1/0;r.zones.forEach((e,t)=>{e.life<=0?l[t].setAttribute(`opacity`,`0.15`):(b=Math.min(b,e.life),l[t].setAttribute(`fill-opacity`,String(1-e.life/e.duration*.7)))}),u.textContent=`距下一击 `+b.toFixed(1)+` 秒`,p=requestAnimationFrame(ee)}p=requestAnimationFrame(ee)}var uc={rain:`M7 2v18l-3-4m0-10h6M16 5v17l3-4m-6-9h6`,ice:`M12 1v22M3 6l18 12M3 18 21 6M8 3l4 4 4-4M8 21l4-4 4 4`,orbit:`M12 2a10 10 0 1 1-9 6M2 3l6 1-4 5ZM12 6v12M8 10h8`,dragon:`M4 3l5 4 7-2 6 6-5 3-5-3-5 3 10 2 2 4-12 2-5-6 3-7ZM15 8h1`,meteor:`M22 2 18 15A8 8 0 1 1 9 6ZM16 2l-6 6M22 8l-6 6M6 13l4-2 3 4-4 3Z`,critical:`M3 18 12 3l9 15H3ZM12 9v4m0 2v1`,cdr:`M5 6a9 9 0 1 1-2 8M2 3v6h6M12 7v6l4 2`,max:`M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5ZM8 12h8m-4-4v8`,damage:`M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,delay:`M2 6h8M2 10h5M4 20l5-5m-3-3 6 6M9 12l9-9 4-1-1 4-9 9`,radius:`M12 2v5m0 10v5M2 12h5m10 0h5M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M11 12h2`,count:`M12 21V3l-2 4m2-4 2 4M8 18 3 7l4 2M16 18l5-11-4 2`,speed:`M2 8h12a3 3 0 1 0-3-3M5 12h14a2 2 0 1 0-2-2M2 16h11a3 3 0 1 1-3 3`,pickup:`M5 4v10a7 7 0 0 0 14 0V4h-4v10a3 3 0 0 1-6 0V4ZM5 9h4m6 0h4`,crit:`M12 2l2 7 7-4-5 7 6 4-8-1-2 7-2-7-8 1 6-4-5-7 7 4Z`,hp:`M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5ZM8 12h8m-4-4v8`,lightning:`M14 2 4 14h7l-1 8 10-13h-7Z`,fire:`M10 2c1 7-7 8-5 15 2 7 14 6 14-3l-2-6-2 4Q15 5 10 2ZM12 13q-6 7 0 8 5 0 0-8Z`,wind:`M4 13A8 8 0 1 1 8 19M2 8l2 5 5-2M7 16q12-10 9-4l-5 5`,shield:`M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6`},dc=[`#8bdcff`,`#ffad79`,`#77ebca`];function el(e,t){let n=P[t],r=e.p.skills.find(e=>e.id===t),i=p(e.p.skills,t),a=i.awake,s=!!r&&!a,c=t=>o(t,e.p.radius/100,e.p.cdr),l=c(i),u=r&&c(r),d=(e,t)=>t!==void 0&&e!==t?t+`→`+e:String(e),f=[`剑`,`球`,`雷`,`段`,`轮`,`剑`,`龙`,`陨石`][t],N=t===1&&i.level>=4?`，附带燃烧`:``;return{name:a?n.ultimate:n.name,tag:a?`终极觉醒`:s?`强化 · Lv.${r.level} → ${i.level}`:`学习 · Lv.1`,icon:n.icon,color:n.color,metric:l.cd?`冷却 ${d(l.cd,u?.cd)} 秒`:`常驻 · 近身攻击`,value:`${d(l.count,u?.count)} ${f} · ${d(l.percent,u?.percent)}%`,detail:`${a?n.bonus:n.desc+N} · 范围 ${d(l.r,u?.r)}${e.rangeUntil>e.t?`（不含宝箱）`:``}`,note:a?n.name+` · 已满级`:i.level===4?`强化Ⅲ · 满级`:`觉醒 · `+n.ultimate,bonus:a?`本局仅一次`:i.level===4?`16 级起可觉醒`:n.bonus}}function tl(e){let[,,t,,{name:n,stat:r,before:i,after:a}]=e,o=e=>r===`delay`?Math.round(e*1e3):[`crit`,`critical`,`cdr`].includes(r)?+(e*100).toFixed(1)+`%`:r===`radius`?e+`%`:e,[s,c]={damage:[`攻击力`,`小刀和所有攻击技能共同提升`],delay:[`间隔（毫秒）`,`提高小刀攻速，不影响技能冷却`],radius:[`攻击范围`,`同时扩大小刀射程和技能范围`],count:[`每轮小刀`,`优先攻击不同目标`],speed:[`移动速度`,`加快移动，便于躲避预警`],pickup:[`吸取范围`,`吸取更远的经验和道具，不含宝箱`],crit:[`暴击率`,`小刀和技能均可暴击，上限 80%`],critical:[`暴击伤害`,`提升暴击时的伤害倍率`],max:[`生命上限`,`同时恢复 `+(a-i)+` 点生命`],cdr:[`冷却缩减`,`缩短所有技能间隔，上限 50%`]}[r];return{name:n,tag:rr[t],icon:r,color:ee[t],metric:s,value:o(i)+` → `+o(a),detail:c}}function nl(e,t,n,r){let i=document.querySelector(`#forge`);function a(o=``){ce(e);let s=en(e,t),c=n?oe(e).map(({name:e,count:t,goal:n,gold:r,done:i})=>({label:e+` `+t+`/`+n,reward:r+` 金币`,done:i,ready:t>=n})):nr.map((n,r)=>({label:(r+1)*10+` 星`,reward:n,done:!!(e.chapters[t]&1<<r),ready:s>=(r+1)*10}));i.innerHTML=(n?`<h2>每日任务</h2><p>本机午夜重置 · 修改系统时间会影响进度</p>`:`<h2>第 `+(t+1)+` 章 · ★ `+s+`/30</h2><progress value="`+s+`" max="30"></progress>`)+c.map(({label:e,reward:t,done:r,ready:i},a)=>(n&&a===3?`<h2>永久成就</h2>`:``)+`<div class="prizeRow"><span>`+e+`<br><b>`+t+`</b></span><button data-prize="`+a+`" `+(r||!i?`disabled`:``)+`>`+(r?`已领取`:i?`领取`:`未达成`)+`</button></div>`).join(``)+`<p role="status">`+o+`</p><button id="closeProgress">返回</button>`,i.querySelectorAll(`[data-prize]`).forEach((i,o)=>{i.onclick=()=>{let i=n?un(e,o):at(e,t,o);U(i?`reward`:`error`),r(),a(i?`已领取 `+c[o].reward:`未领取，请检查进度、库存或本地存储`)}}),i.querySelector(`#closeProgress`).onclick=()=>i.close()}a(),i.showModal()}var rl=`<svg viewBox="0 0 40 40" aria-hidden="true" class="pixel-art" shape-rendering="crispEdges" style="stroke:none"><path fill="#421628" d="M2 14 8 6h24l6 8v21H2Z"/><path fill="#cf3930" d="M4 15h32v17H4Z"/><path fill="#ff7043" d="M5 14 10 8h20l5 6Z"/><path fill="#952134" d="M5 23h30v7H5Z"/><path fill="#ffbf49" d="M4 15h32v2H4zm0 5h32v3H4zm0 11h32v2H4zM8 15h3v17H8zm21 0h3v17h-3Z"/><path fill="#ffe892" d="M20 12 28 21 20 30 12 21Z"/><path fill="#b31536" d="m20 16 4 5-4 5-4-5Z"/><path fill="#fff6c9" d="M28 1h2v4h4v2h-4v4h-2V7h-4V5h4Z"/></svg>`;function il(e){return`<div class="relicList">${e.map(e=>`<div>${lr[e.slot][3]}<span><b>${T(e)}</b> · ${q[e.slot]} +${u(e)}${e.slot===3?`%`:``}<br>固定词条 · ${q[e.affix]} +${d[e.affix]}${e.affix===3?`%`:``}</span></div>`).join(``)}</div>`}function al(e,t,n,r){let i=b(e,t),{items:a,total:o,subtotal:s}=i,c=e.diamonds-o,l=a.length?a:b({items:[],diamonds:0},t).items,u=x(nt(e.items).stats()),d=x(nt([...e.items.filter(e=>!l.some(t=>t.slot===e.slot)),...l.map(e=>({...e,on:!0}))]).stats()),f=d-u;n.innerHTML=`<h2>${t===4?`赤霄礼盒`:T(l[0])} · Lv.60</h2>
 ${il(l)}
 ${a.length?`<p>穿戴后战力 ${u} → ${d}（${f>0?`+`:``}${f}）<br>${t===4?`购买后到背包使用，开出全部四件，已有部位也会获得`:`购买后锁定入包，需自行穿戴`}</p>
 <p>${s>o?`套装八折 · 节省 `+(s-o)+` 钻石<br>`:``}共需 <b>${o} 钻石</b> · ${c>=0?`购买后剩余 `+c:`还差 `+-c} 钻石</p>
 ${c<0?`<p>挑战关卡、领取章节奖励可获得钻石</p>`:``}
 <button id="payRelics" ${c<0?`disabled`:``}>${c<0?`钻石不足`:`确认购买`}</button>`:t===4&&e.relicBox?`<p>已购买，请到背包使用赤霄礼盒</p>`:`<p>已拥有同词条的 60 级或更高等级赤霄装备</p>`}<button id="cancelRelics">返回商城</button>`,n.querySelector(`#cancelRelics`).onclick=()=>n.close();let p=n.querySelector(`#payRelics`);p&&(p.onclick=()=>{if(!n.open||!p.isConnected)return;let s=or(e,t,i,e.saveGear);U(s?`spend`:`error`),n.close(),r(s?t===4?`赤霄礼盒已入包，请到背包使用`:`已扣 ${o} 钻石 · ${a.length} 件赤霄装备已锁定入包`:`购买失败，未扣除钻石`)}),n.showModal()}var ol=`<svg class="pixel-art" aria-hidden="true" viewBox="0 0 32 32" style="stroke:none" shape-rendering="crispEdges"><path fill="#4e2b26" d="M8 3h6v2h4V3h6v4h-2v4h2v3h3v4h2v9h-3v2H6v-2H3v-9h2v-4h3v-3h2V7H8z"/><path fill="#c27325" d="M10 5h3v2h6V5h3v2h-2v5h2v3h3v4h2v7H5v-7h2v-4h3v-3h2V7h-2z"/><path fill="#f9b937" d="M11 12h9v3h3v4h2v4H7v-5h2v-3h2z"/><path fill="#ffe990" d="M10 15h3v2h-3v2H8v-2h2zM14 16h5v2h2v4h-2v2h-5v-2h-2v-4h2z"/><path fill="#bc6923" d="M15 19h3v2h-3z"/><path fill="#ee6046" d="M10 9h12v3H10z"/></svg>`;function sl({gold:e,diamonds:t}){return`<div class="wallet"><b>金币 ${e}</b><b class="diamonds">◆ 钻石 ${t}</b></div>`}var W={enabled:!1,auto:`off`,invincible:!1};function cl(e){return`⚡ ${er(e)}/100`}function ll(e,t,n){let r=document.querySelector(`#forge`),i=t.items.find(t=>t.on&&t.slot===e),a=t.mats[e],o=`该部位未穿戴装备`;if(i){let n=ot(i);if(o=T(i)+` Lv.`+i.level,n){let r={...i,grade:i.grade+1},s=e===3?`%`:``,c=[n.gold>t.gold?`${n.gold-t.gold} 金币`:``,n.qty>a?`${w[e]} ×${n.qty-a}`:``].filter(Boolean);o+=` → ${T(r)}<br>${q[e]} +${u(i)}${s} → +${u(r)}${s}<br>需 ${n.gold} 金币 · ${w[e]} ×${n.qty}<br><b>${c.length?`还缺 `+c.join(`、`):`可以升品`}</b>`}else o+=` · 已达最高品质`}r.innerHTML=`${sr[e]}<h2 style="color:${cr[e]}">${w[e]}</h2><p>持有 <b>${a}</b> 个　·　用于${lt[e]}升品</p><p class="forgePlan">${o}</p><p>分解${lt[e]}、领取星级宝箱或在商城购买可获得。</p>${i?`<button id="viewWorn">查看装备</button>`:``}<button id="backPack">返回背包</button>`,i&&(r.querySelector(`#viewWorn`).onclick=()=>n(i)),r.querySelector(`#backPack`).onclick=()=>r.close(),r.showModal()}function ul(e,t,n=``){let r=e.querySelector(`.goods`)?.scrollTop??0,i=w.map((e,t)=>`<button data-buy="${t}" style="--tone:${cr[t]}" title="${lt[t]}升品">
 ${sr[t]}<strong>${e}</strong><b>10 金币</b></button>`);i.push(function(e){let t=b(e,4);return`<button data-relic="4" class="relicSet">${rl}<strong>赤霄礼盒</strong><span>Lv.60 全套</span><b class="diamonds">${e.relicBox?`已入包`:t.total?t.total+` 钻石`:`已集齐`}</b></button>`}(t)),i.push(`<button id="exchange" style="--tone:#83e5ff"><svg viewBox="0 0 32 32" class="pixel-art" aria-hidden="true" shape-rendering="crispEdges" style="stroke:none"><path fill="#a45c1d" d="M14 3h12l-6 10h7L9 31l3-11H5Z"/><path fill="#ffca47" d="M14 2h10l-7 11h8L11 27l3-9H6Z"/><path fill="#fff6ac" d="M15 3h5l-7 12H9Z"/></svg><strong>体力 +${se.amount}</strong><b class="diamonds">${se.price} 钻石</b></button>`),i.push(`<button id="buyGoldBag" style="--tone:#ffcf69">${ol}<strong>金币袋</strong><b class="diamonds">${te.price} 钻石</b></button>`),i.unshift(function(e){return ne.map((t,n)=>`<button data-relic="${n}">${lr[n][3]}<strong>${T({slot:n,level:60,grade:3,on:!1})}</strong><span>Lv.60</span><b class="diamonds">${b(e,n).items.length?t+` 钻石`:`已拥有`}</b></button>`).join(``)}(t)),e.innerHTML=`<div id="shop"><div class="shopHead"><h1>修行商城</h1>${sl(t)}</div>
 <div class="goods" role="region" tabindex="0" aria-label="商城商品">${i.join(``)}</div>
 <div role="status">${n||`单件装备自动锁定，赤霄礼盒请到背包使用`}${t.saved?``:`<br>存储不可用，购买仅本次有效`}</div></div>`,e.querySelector(`.goods`).scrollTop=r;let a=document.querySelector(`#forge`);for(let n of e.querySelectorAll(`[data-relic]`))n.onclick=()=>al(t,Number(n.dataset.relic),a,n=>ul(e,t,n));e.querySelector(`#exchange`).onclick=()=>{let n=le(t);a.innerHTML=`<h2>兑换体力</h2><p>消耗 ${se.price} 钻石，获得 ${se.amount} 点体力</p><p>持有 ${t.diamonds} 钻石 · 当前体力 ${t.energy}<br>可超过 100 点，达到 100 点后暂停自然恢复</p><p>手动通关 +5，首通额外 +10<br>首次三星 +15，章末首通再加 30</p><button id="confirmExchange" ${n?`disabled`:``}>${n||`确认兑换`}</button><button id="cancelExchange">返回</button>`,a.querySelector(`#cancelExchange`).onclick=()=>a.close(),a.querySelector(`#confirmExchange`).onclick=()=>{if(!a.open)return;let n=ln(t);U(n?`spend`:`error`),a.close(),ul(e,t,n?`已补充 ${se.amount} 点体力 · 当前体力 ${t.energy}`:le(t))},a.showModal()};for(let n of e.querySelectorAll(`[data-buy],#buyGoldBag`))n.onclick=()=>{let r=Number(n.dataset.buy),i=n.id===`buyGoldBag`,o=i?te.price:10,s=i?`钻石`:`金币`,c=i?t.diamonds:t.gold,l=Math.floor(c/o),u=i?`金币袋`:w[r];a.innerHTML=`${i?ol:sr[r]}<h2>购买${u}</h2><p>${i?`背包使用后获得 `+te.value+` 金币`:lt[r]+`升品`} · 每个 ${o} ${s}</p>
 <div class="quantity"><button id="minus" aria-label="减少数量">−</button><input aria-label="购买数量" id="qty" type="number" inputmode="numeric" min="1" max="${l}" value="1"><button id="plus" aria-label="增加数量">＋</button><button id="maxBuy">最大</button></div>
 <p id="total"></p><button id="pay">确认购买</button><button id="cancelBuy">取消</button>`;let d=a.querySelector(`#qty`),p=e=>a.querySelector(`#`+e);function N(){let e=d.valueAsNumber,t=Number.isSafeInteger(e)&&e>0&&e<=l;p(`pay`).disabled=!t,p(`minus`).disabled=!(e>1),p(`plus`).disabled=!(e<l),p(`maxBuy`).disabled=!l,a.querySelector(`#total`).textContent=t?`共 ${e*o} ${s} · 购买后剩余 ${c-e*o} ${s}`:!l||e>l?s+`不足`:`请输入正整数`}d.oninput=N,p(`minus`).onclick=()=>{d.stepDown(),N()},p(`plus`).onclick=()=>{d.stepUp(),N()},p(`maxBuy`).onclick=()=>{d.value=String(l),N()},p(`cancelBuy`).onclick=()=>a.close(),p(`pay`).onclick=()=>{let n=d.valueAsNumber;a.open&&(i?f(t,n):R(t,r,n))&&(U(`spend`),t.saveGear(),a.close(),ul(e,t,`已购买 ${u} × ${n}，已放入背包`))},N(),a.showModal()}}var G=e(()=>localStorage),{items:K,stars:C}=G,{stats:dl,worn:eu}=nt(K),J=A(`section`),tu=Math.random,Y=`home`,X,nu,ru={},Z=null,iu=()=>tn(C),au=e=>String(e+1).padStart(2,`0`),ou=e=>`★`.repeat(e)+`☆`.repeat(3-e);function su(e){e&&!W.enabled&&ar(G,`elite`);let t=st(X.idx,e,tu),n=ie(X.idx,e);G.gold+=n,X.p.gold+=n,K.push(t),G.saveGear();let r=T(t)+` Lv.`+t.level;return X.p.found.push(t),r+` · 金币 +`+n}var Q=iu(),cu=document.querySelectorAll(`#tabs button`);cu[0].onclick=nd,function(e,t,n){let r=[];document.addEventListener(`click`,t=>{e.contains(t.target)||(r.length=0)},!0),e.onclick=()=>{let e=performance.now();for(;r.length&&e-r[0]>2e3;)r.shift();r.push(e),r.length===1&&t(),r.length===5&&(r.length=0,W.enabled=!0,n())}}(cu[1],$,()=>function(e,t){let n=document.querySelector(`#gm`);er(e);let r=[`金币`,`钻石`,`体力`,...w],i=[e.gold,e.diamonds,e.energy,...e.mats];n.innerHTML=`<div class="row"><h2>GM 面板</h2><button id="gmClose">关闭</button></div>
 <button id="immune" role="switch" aria-checked="${W.invincible}">无敌模式<span aria-hidden="true"></span></button>
 <h3>自动吸取</h3>
 <div class="gmRow">${[[`off`,`关闭`],[`xp`,`仅经验`],[`all`,`经验和道具`]].map(([e,t])=>`<button data-auto="${e}" aria-pressed="${W.auto===e}">${t}</button>`).join(``)}</div>
 <p>关闭面板后设置仍生效，刷新后关闭</p>
 <h3>修改存档资源</h3>
 <div class="gmRow"><select aria-label="资源" id="gmResource">${r.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}</select>
 <input aria-label="目标数量" id="gmAmount" type="number" inputmode="numeric" min="0" step="1"><button id="gmSave">保存数量</button></div>
 <p role="status"></p><button id="gmReset">退出 GM 并恢复正常战斗</button>`;let a=e=>n.querySelector(`#`+e),o=n.querySelectorAll(`[data-auto]`);for(let e of o)e.onclick=()=>{W.auto=e.dataset.auto;for(let t of o)t.setAttribute(`aria-pressed`,String(e===t))};a(`immune`).onclick=()=>{W.invincible=!W.invincible,a(`immune`).setAttribute(`aria-checked`,String(W.invincible))};let s=n.querySelector(`#gmResource`),c=n.querySelector(`#gmAmount`),l=n.querySelector(`[role=status]`);function u(){let e=s.selectedIndex;c.value=String(i[e]),c.max=String(e===2?2**53-1:999999999),l.textContent=`当前 ${r[e]} ${i[e]} · 保存会覆盖原数量`}s.onchange=u,u(),a(`gmSave`).onclick=()=>{let t=s.selectedIndex,n=c.valueAsNumber;!Number.isSafeInteger(n)||n<0||n>Number(c.max)?l.textContent=`请输入 0 到 `+c.max+` 之间的整数`:(t===0?e.gold=n:t===1?e.diamonds=n:t===2?(e.energy=n,e.energyAt=Date.now()):e.mats[t-3]=n,e.saveGear(),i[t]=n,l.textContent=`${r[t]} 已设为 ${n}${e.saved?``:`（仅本次有效）`}`)},a(`gmClose`).onclick=()=>n.close(),a(`gmReset`).onclick=()=>{W.enabled=!1,W.auto=`off`,W.invincible=!1,n.close()},n.onclose=t,n.showModal()}(G,$)),cu[2].onclick=lu;function lu(){rf(`shop`,``,``,[]),ul(J,G)}function uu(e){U(`stage`),Q=Math.max(0,Math.min(y.length-1,Q+e)),nd()}function du(e=``){let t=A(`#forge`),{total:n,max:r,next:i,count:a,gold:o,qty:s}=on(G);t.innerHTML=`<h2>星级宝箱</h2><b>★ ${n} / ${r}</b>
 <p>每关只计最高星级，每 5 星解锁一箱</p>
 <p>通关得 1 星，剩余生命超过一半得 2 星<br>满血通关得 3 星</p>
 <progress value="${n}" max="${r}"></progress>
 <p>${i>r?`已解锁全部宝箱`:`距离 `+i+` 星宝箱还差 `+(i-n)+` 星`}</p>
 <p>每箱 100 金币 · 四种升品材料各 2 个</p>
 ${a?`<p>可领 ${a} 箱，共 ${o} 金币<br>四种升品材料各 ${s} 个</p><button id="claimStars">一键领取</button>`:``}
 <p role="status">${e}${G.saved?``:` 本地存储不可用，进度仅本次有效`}</p>
 <button id="backStars">返回</button>`,a&&(A(`#claimStars`).onclick=()=>{if(!nn(G))return U(`error`),du(`领取失败，请检查库存上限`);U(`reward`),nd(),du(`已领取 ${o} 金币，四种材料各 ${s} 个`)}),A(`#backStars`).onclick=()=>t.close(),t.open||t.showModal()}function ed(e){return e?(e/1e3).toFixed(2)+` 秒`:`暂无记录`}function td(){let e=Q,t=y[e],n=A(`#forge`);n.innerHTML=`<img class="kingPortrait" alt="" src="${na(t.themeId).toDataURL()}"><h2>首领挑战 · 第 ${au(e)} 关</h2>
 <p>${t.king} · ${tt[t.attackId]}</p>
 <b>最快击杀　${ed(G.bestDuels[e])}</b>
 <p>直接迎战首领，跳过妖潮和精英护卫<br>入场消耗 5 体力，胜利全额返还</p>
 <p>金币 +${ie(e,!1)} · Lv.${t.level} ${lt[e%4]}（${t.challenge.bossGrade===2?`玄`:`碧`}品及以上）<br>不计星级，不发放钻石</p>
 <button id="fightBoss">开始挑战</button><button id="backDuel">返回</button>`,A(`#fightBoss`).onclick=()=>{n.close(),tf(e,!0)},A(`#backDuel`).onclick=()=>n.close(),n.showModal()}function nd(){let e=on(G);rf(`home`,``,``,[]),so(Q);let{name:t,king:n,attackId:r,level:a,challenge:o}=y[Q],s=Q>iu();ce(G);let c=Math.floor(Q/10),l=en(G,c),u=i(Q),d=[10,20,30].filter((e,t)=>l>=e&&!(G.chapters[c]&1<<t)).length,f=oe(G).some(e=>!e.done&&e.count>=e.goal);J.innerHTML=`<main><button id="endless">∞ 无尽</button><button id="soundToggle">${ls()}</button><div class="picker">
 <button id="prev" aria-label="上一关" ${Q===0?`disabled`:``}>‹</button>
 <div><div class="brand">${y[Q].chapter} · ${o.label} · 第 ${au(Q)} 关 / ${y.length}</div><h1>${t}</h1>
 <div class="enemy"><button id="guide">${n} · ${tt[r]}　图鉴 ›</button></div><b>${s?`尚未解锁`:ou(C[Q])}</b>${!s&&C[Q]?`<button id="duel">首领挑战 ›</button>`:``}</div>
 <button id="next" aria-label="下一关" ${Q===y.length-1?`disabled`:``}>›</button></div>
 <div class="journal"><button id="chapter" class="${d?`ready`:``}">本章 ★ ${l}/30${d?` · `+d+` 可领`:``}</button><button id="tasks" class="${f?`ready`:``}">任务成就${f?` •`:``}</button>${u&&!s&&C[Q]?`<button id="trial">`+O[u].name+`</button>`:``}</div>
 <div class="dropInfo"><span>Lv.${a}</span>${it(Q).map((e,t)=>`<span class="lootIcon" title="${lt[e]}">${lr[e][t===0?o.bossGrade:0]}${t===0?o.kind===`final`?`<em>保底玄品</em>`:`<em>首领必掉</em>`:``}<span>${lt[e]}</span></span>`).join(``)}<b>金币 +${ie(Q,!1)}</b></div>
 <div class="dock"><div class="stats">${dl().map((e,t)=>`<span>`+q[t]+` <b>`+e+(t===3?`%`:``)+`</b></span>`).join(``)}</div>
 <nav><button id="starChest" class="${e.count?`ready`:``}"><svg aria-hidden="true" viewBox="0 0 24 22" shape-rendering="crispEdges"><path fill="#522c22" stroke="#ffdb81" stroke-width="2" d="M2 20V6l4-4h12l4 4v14Z"/><path fill="#da7432" d="M4 6h16v4H4zm0 7h16v5H4z"/><path fill="#ffdc79" d="M5 4h2v16H5zm12 0h2v16h-2zM1 10h22v2H1z"/><path fill="#fff1ac" d="M9 9h6v6H9z"/><path fill="#653622" d="M11 11h2v3h-2z"/></svg><span>★ ${e.total}<br>${e.count?e.count+` 箱可领`:`星级宝箱`}</span></button><button id="go" ${s?`disabled`:``}>${s?`通关第 `+au(Q-1)+` 关解锁`:C[Q]?`再次挑战`:`开始挑战`}${s?``:` · ⚡5`}</button><button id="sweep"><span id="energy">${cl(G)}</span><br>${C[Q]===3?`扫荡`:`三星扫荡`}</button></nav>
 <div class="note">${G.saved?o.rule:`本地存储不可用，进度仅本次有效`}</div></div></main>`,!s&&C[Q]&&(A(`#duel`).onclick=td),A(`#chapter`).onclick=()=>nl(G,c,!1,nd),A(`#tasks`).onclick=()=>nl(G,c,!0,nd),u&&!s&&C[Q]&&(A(`#trial`).onclick=()=>{let e=A(`#forge`);e.innerHTML=`<h2>${O[u].name}</h2><p>${O[u].goal}</p><p>免费试玩 · 不计星级与任务，不发放奖励</p><button id="beginTrial">开始试炼</button><button id="exitTrial">返回</button>`,A(`#beginTrial`).onclick=()=>{e.close(),tf(Q,!1,!1,u)},A(`#exitTrial`).onclick=()=>e.close(),e.showModal()}),A(`#endless`).onclick=sd,A(`#sweep`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`),r=e.stars[t]===3,i=y[t],a=sn(t);function o(c=``){n.innerHTML=`<h2>第 ${t+1} 关 · 扫荡</h2>
 <p id="remaining"></p>
 ${r?`<p>每次消耗 5 体力，不返还 · 奖励 80%<br>每次 ${a.gold} 金币 · Lv.${i.level} 装备<br>首领和 ${a.elites} 名精英各有 80% 概率掉落<br>五连固定获得 ${4*(a.elites+1)} 件装备</p>`:`<p>本关三星通关后解锁扫荡</p>`}
 <div role="status">${c}</div>
 ${r?[1,5].map(e=>`<button data-sweep="${e}">扫荡 ${e} 次 · ⚡${e*5}</button>`).join(``)+`<br>`:``}
 <button id="closeSweep">返回</button>`,n.querySelector(`#closeSweep`).onclick=()=>n.close();for(let r of n.querySelectorAll(`[data-sweep]`))r.onclick=()=>{if(!n.open||!r.isConnected)return;let i=Number(r.dataset.sweep),a=rn(e,t,i);U(a?`sweep`:`error`),o(a?`<b>金币 +${a.gold} · ${a.items.length?`已入包 `+a.items.length+` 件装备`:`未掉落装备`}</b><div class="earned sweepLoot">${a.items.map(e=>`<div style="color:${re[e.grade]}">${lr[e.slot][e.grade]}${T(e)}</div>`).join(``)}</div>${e.saved?``:`本地存储不可用，仅本次有效`}`:`本次扫荡未完成，请检查体力或金币上限`)};s()}function s(){let t=Date.now(),r=er(e,t),i=Math.ceil((tr-(t-e.energyAt))/1e3);n.querySelector(`#remaining`).textContent=`体力 ${r}/100 · ${r>=100?`自然恢复已暂停`:Math.floor(i/60)+`:`+String(i%60).padStart(2,`0`)+` 后恢复 1 点`}`;for(let e of n.querySelectorAll(`[data-sweep]`))e.disabled=r<Number(e.dataset.sweep)*5;document.querySelector(`#energy`).textContent=cl(e)}o(),n.showModal();let c=setInterval(s,1e3);n.addEventListener(`close`,()=>clearInterval(c),{once:!0})}(G,Q),A(`#soundToggle`).onclick=()=>{us(),A(`#soundToggle`).textContent=ls()},A(`#guide`).onclick=()=>function(e){let t=document.querySelector(`#forge`),n=na(e.themeId).toDataURL();function r(i){t.innerHTML=`<div class="manual"><img class="kingPortrait" src="${n}" alt=""><h2>${e.king}</h2><p>${e.name} · 第 ${e.level} 关</p>
<div class="moves">${[e.attackId,10,11,12].map(e=>`<button data-move="${e}" aria-pressed="${i===e}">${tt[e]}</button>`).join(``)}</div>
${cc(i)}
<div class="legend">白点为起点　<span>红色为危险区</span>　<b>绿点可躲避</b></div>
<p class="tip">${sc[i]}</p>
<p>半血后会使用后三招。实际落点以预警为准。</p><button id="train">免费练习此招</button><button id="closeGuide">返回主页</button></div>`,t.querySelectorAll(`[data-move]`).forEach(e=>e.onclick=()=>{U(`stage`),r(Number(e.dataset.move)),t.querySelector(`[aria-pressed="true"]`).focus({preventScroll:!0})}),t.querySelector(`#train`).onclick=()=>lc(t,i,()=>r(i)),t.querySelector(`#closeGuide`).onclick=()=>t.close()}r(e.attackId),t.showModal()}(y[Q]),A(`#starChest`).onclick=()=>du(),A(`#prev`).onclick=()=>uu(-1),A(`#next`).onclick=()=>uu(1),A(`#go`).onclick=()=>tf(Q);let p=null;A(`main`).onpointerdown=e=>p=e.clientX,A(`main`).onpointerup=e=>{p!=null&&Math.abs(e.clientX-p)>55&&uu(e.clientX<p?1:-1),p=null}}function rd(e,t,n=e?K.indexOf(e):-1){return e?`<button class="tile" data-item="${n}" ${e.locked?`data-locked="true"`:``} style="--ink:${re[e.grade]}">${e.locked?`<span class="lockMark" aria-label="已锁定">🔒</span>`:``}${lr[e.slot][e.grade]}<span>${T(e)}<span class="itemLevel">Lv.${e.level}</span><span class="itemBonus">${q[e.slot]} +${u(e)}${e.slot===3?`%`:``}</span></span></button>`:t===void 0?`<div class="empty"></div>`:`<div class="empty">`+lt[t]+` · 空</div>`}function id(e){let{slot:t}=e,r=ot(e),i={...e,grade:e.grade+1},a=dt(G,e,!0),o=n(G,e),s=a.target.grade>e.grade,c=A(`#forge`),f=t===3?`%`:``;c.innerHTML=`${lr[e.slot][e.grade]}<h2 style="color:${re[e.grade]}">${T(e)} · Lv.${e.level}</h2>
 <p>${e.on?`已穿戴`:`背包中`}　${q[t]} +${u(e)}${f}</p>
 ${e.affix===void 0?`<button id="inscribe">免费补录词条 · 仅一次</button>`:`<p>词条 · `+q[e.affix]+` +`+d[e.affix]+(e.affix===3?`%`:``)+`</p>`}
 ${function(e){let t=dl(),n=dl(e),r=eu(e.slot);function i(e,t,n,r=``){let i=Math.round((n-t)*10)/10;return`<div><span>${e}</span><span>${t}${r} → ${n}${r}</span><strong class="${i>0?`gain`:i<0?`loss`:``}">${i===0?`持平`:(i>0?`+`:``)+i+(r?`%`:``)}</strong></div>`}return`<div class="compare"><div>${e.on?`卸下后`:`当前穿戴 · `+(r?T(r)+` Lv.`+r.level:`空位`)}</div>${q.map((r,a)=>a===e.slot||t[a]!==n[a]?i(r,t[a],n[a],a===3?`%`:``):``).join(``)}${i(`战斗力`,x(t),x(n))}</div>`}(e)}
 ${r?`<p>升至 <b>${T(i)}</b>　${q[t]} ${u(e)}${f} → ${u(i)}${f}</p>
 <p>金币 ${G.gold} / ${r.gold}　${w[t]} ${G.mats[t]} / ${r.qty}</p>
 ${s?`<p>一键升至 <b>${T(a.target)}</b><br>共需 ${a.gold} 金币 · ${w[t]} ×${a.qty}</p>`:`<p>金币或材料不足</p>`}
 ${o?`<button id="fillGear" ${G.gold<o.total?`disabled`:``}>补齐并升品 · ${o.total} 金币${G.gold<o.total?`（差 `+(o.total-G.gold)+`）`:``}</button><br>`:``}
 <button id="upgradeGear" ${s?``:`disabled`}>升品</button><button id="upgradeMax" ${s?``:`disabled`}>一键升品</button><br>`:`<p>已达最高品质</p>`}
 <button id="lockGear" aria-pressed="${!!e.locked}">${e.locked?`解锁`:`锁定`}</button><button id="toggleGear">${e.on?`卸下`:`穿戴`}</button><button id="closeForge">返回</button>`,o&&(A(`#fillGear`).onclick=()=>{c.innerHTML=`<h2>确认升至${T(i)}</h2><p class="forgePlan">补购 ${w[t]} ×${o.qty} · ${o.purchase} 金币<br>升品 · ${o.forge} 金币<br>共花费 ${o.total} 金币，剩余 ${G.gold-o.total} 金币</p><p>消耗已有${w[t]} ×${G.mats[t]} 和补购材料</p><button id="buyForge">确认补齐并升品</button><button id="cancelForge">取消</button>`,A(`#cancelForge`).onclick=()=>id(e),A(`#buyForge`).onclick=()=>{l(G,e,o.total,G.saveGear)?(U(`forge`),$(),id(e)):(U(`error`),A(`#buyForge`).textContent=`未扣款，点击重试`)}});function p(){G.saveGear(),c.close(),$()}if(r){let t=t=>{dn(G,e,t)&&(U(`forge`),p())};A(`#upgradeGear`).onclick=()=>t(!1),A(`#upgradeMax`).onclick=()=>t(!0)}e.affix===void 0&&(A(`#inscribe`).onclick=()=>{et(e)&&(G.saveGear()?(U(`forge`),$(),id(e)):(delete e.affix,U(`error`),A(`#inscribe`).textContent=`保存失败，点击重试`))}),A(`#lockGear`).onclick=()=>{U(`lock`),e.locked=!e.locked,G.saveGear(),$(),id(e),A(`#lockGear`).focus({preventScroll:!0})},A(`#toggleGear`).onclick=()=>{U(`equip`),ut(K,e),p()},A(`#closeForge`).onclick=()=>c.close(),c.open||c.showModal()}function ad(){let{remove:e,gains:t}=ct(K),n=A(`#forge`);n.innerHTML=`<h2>分解 ${e.length} 件装备</h2><p>保留已锁定、已穿戴及各部位最强的装备。</p>
 <div class="scrap">${e.map(e=>`<span style="color:${re[e.grade]}">${T(e)} Lv.${e.level}</span>`).join(``)}</div>
 <p>${t.map((e,t)=>e?w[t]+` +`+e:``).filter(Boolean).join(`　`)||`没有可分解的装备`}</p>
 ${e.length?`<button id="confirmScrap">确认分解</button>`:``}<button id="cancelScrap">返回</button>`,e.length&&(A(`#confirmScrap`).onclick=()=>{U(`scrap`),ae(G),G.saveGear(),n.close(),$()}),A(`#cancelScrap`).onclick=()=>n.close(),n.showModal()}function $(){let e=J.querySelector(`.nine`)?.scrollTop??0,t=Y===`bag`?J.scrollTop:0;rf(`bag`,``,``,[]);let n=K.flatMap((e,t)=>e.on?[]:[rd(e,void 0,t)]),r=n.length;G.mats.forEach((e,t)=>{e>0&&n.push(`<button data-material="${t}" class="tile material" style="--ink:${cr[t]}">${sr[t]}<span>${w[t]}</span><b>×${e}</b></button>`)});let i=n.length-r;G.goldBags&&n.unshift(`<button id="goldBag" class="tile material" style="--ink:#ffcf69">${ol}<span>金币袋</span><b>×${G.goldBags}</b></button>`),G.relicBox&&n.unshift(`<button id="relicBox" class="tile material" style="--ink:#ffbf49">${rl}<span>赤霄礼盒</span><b>Lv.60</b></button>`);let a=G.saved?n.length?``:`背包为空，挑战精英和首领可获得装备`:`存储不可用，装备仅本次有效`,o=Math.max(9,Math.ceil(n.length/3)*3);for(;n.length<o;)n.push(rd());J.innerHTML=`<article id="pack"><div class="loadout"><div class="row"><strong>沈回雪 <span id="power">战力 ${x(dl())}</span></strong></div>${sl(G)}
 <div class="wear">${rd(eu(0),0)}${rd(eu(1),1)}<div class="portrait"><button id="viewStats">查看属性</button><img alt="沈回雪" src="${oo.toDataURL()}"></div>${rd(eu(2),2)}${rd(eu(3),3)}</div>
 <div class="gearActions"><button id="best">一键穿戴</button><button id="salvage">一键分解</button><button id="organize">一键整理</button></div></div>
 <div class="inventory"><div class="row"><strong>我的背包</strong><span>装备 <b>${r}</b> 件　材料 <b>${i}</b> 种</span></div>
 <div class="nine" tabindex="0" role="region" aria-label="背包物品">${n.join(``)}</div>
 <div class="hint">${a}</div></div></article>`,G.relicBox&&(A(`#relicBox`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`),r=il(b({items:[],diamonds:0},4).items);n.innerHTML=`<h2>赤霄礼盒 · Lv.60</h2>${r}<p>一次获得全部四件装备，自动锁定，不替换穿戴。</p><button id="openRelicBox">使用礼盒</button><button id="leaveBox">返回背包</button>`,n.querySelector(`#leaveBox`).onclick=()=>n.close();let i=n.querySelector(`#openRelicBox`);i.onclick=()=>{if(!n.open||!i.isConnected)return;let a=c(e,e.saveGear);U(a?`chest`:`error`),n.close(),t(),n.innerHTML=a?`<h2>已获得赤霄四件套 · Lv.60</h2>${r}`:`<h2>保存失败，礼盒已保留</h2>`;let o=document.createElement(`button`);o.id=`boxDone`,o.textContent=`返回背包`,o.onclick=()=>n.close(),n.append(o),n.showModal()},n.showModal()}(G,$)),G.goldBags&&(A(`#goldBag`).onclick=()=>function(e,t){let n=document.querySelector(`#forge`);function r(r){n.open&&(s(e,r)?(U(`reward`),ar(e,`use`,r),e.saveGear(),n.close(),t()):(U(`error`),n.querySelector(`[role=status]`).textContent=`金币数量超出上限`))}n.innerHTML=`${ol}<h2>金币袋 ×${e.goldBags}</h2><p>每袋可开出 ${te.value} 金币</p><p role="status"></p><button id="useOne">使用 1 个</button>${e.goldBags>1?`<button id="useAll">全部使用（+${e.goldBags*te.value}）</button>`:``}<button id="backBag">返回</button>`,n.querySelector(`#useOne`).onclick=()=>r(1);let i=n.querySelector(`#useAll`);i&&(i.onclick=()=>r(e.goldBags)),n.querySelector(`#backBag`).onclick=()=>n.close(),n.showModal()}(G,$)),A(`#viewStats`).onclick=()=>{let e=document.querySelector(`#forge`);e.innerHTML=`<h2>沈回雪 · 人物属性</h2><p>战斗力 <b>${x(dl())}</b></p><div class="values">${dl().map((e,t)=>`<div>${q[t]}<b>${e}${t===3?`%`:``}</b></div>`).join(``)}</div><button>返回背包</button>`,e.querySelector(`button`).onclick=()=>e.close(),e.showModal()};for(let e of J.querySelectorAll(`[data-material]`))e.onclick=()=>{ll(Number(e.dataset.material),G,id)};A(`#best`).onclick=()=>{U(`equip`),_(K),G.saveGear(),$()},A(`#salvage`).onclick=ad,A(`.nine`).scrollTop=e,A(`#organize`).onclick=()=>{U(`sort`),K.sort((e,t)=>t.grade-e.grade||t.level-e.level||e.slot-t.slot),G.saveGear(),A(`.nine`).scrollTop=0,$()};for(let e of J.querySelectorAll(`[data-item]`))e.onclick=()=>id(K[Number(e.dataset.item)]);J.scrollTop=t}function od(e){return Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`)}function sd(){let e=A(`#forge`);e.innerHTML=`<h2>无尽试炼</h2><b>最长生存　${od(G.survival)}</b>
 <p>青翠草原 · 每轮迎战 90 秒怪潮<br>击败首领恢复 25% 生命，下一轮敌人更强</p>
 <p>免费入场 · 使用当前装备<br>不发放金币、装备、钻石或星级</p>
 <p>${W.enabled?`GM 练习局，不计入纪录`:`按游戏时间计时，倒下或主动结算时记录成绩`}</p>
 <button id="beginEndless">开始试炼</button><button id="backEndless">返回</button>`,A(`#backEndless`).onclick=()=>e.close(),A(`#beginEndless`).onclick=()=>{e.close(),tf(0,!1,!0)},e.showModal()}function cd(e,t=``){rf(`end`,``,``,[]),J.innerHTML=`<article id="result" class="${t}">
    <div class="report">${e}</div>
    <div class="resultActions"><button id="returnHome">返回主页</button></div>
  </article>`,A(`#returnHome`).onclick=nd}function ld(){Y===`pause`&&U(`round`);let{p:e,t,k:n,cleared:r,l:i}=X.state,a=Math.floor(t),o=!W.enabled&&a>G.survival;o&&(G.survival=a,G.saveGear()),cd(` <div class="place">无尽试炼 · 第 ${r+1} 轮</div>
 <h1>${o?`刷新纪录`:`试炼结束`}</h1>
 <div class="medals lit">${od(a)}</div>
 <b>最长生存　${od(G.survival)}</b>
 <div class="metrics"><div>击败首领<strong>${r}</strong></div><div>斩妖<strong>${n}</strong></div><div>最高连斩<strong>${e.bestCombo}</strong></div><div>等级<strong>${i}</strong></div></div>
 <p>${W.enabled?`GM 练习局，不计入纪录`:G.saved?`本次试炼未消耗体力`:`存储不可用，纪录仅本次有效`}</p>`)}function ud(e){U(e?`win`:`loss`);let{trial:t}=X.state;if(t){let{k:n,t:r,stone:i,p:a}=X.state,o=e?`试炼成功`:a.hp?i<=0?`灵石被毁`:`挑战超时`:`角色倒下`;cd(`<div class="place">${O[t].name}</div>
      <h1>${o}</h1>
      <p>${od(r)} · 斩妖 ${n}${t===`guard`?` · 耐久 `+i:``}</p>
      <p>免费试炼，不计主线奖励</p>`,e?`won`:`lost`);return}if(X.state.endless)return ld();W.enabled||(ar(G,`kills`,X.state.k),e&&!X.state.duel&&ar(G,`win`),G.saveGear());let n=e?de(G):0,{idx:r,map:i,p:a,l:o,t:s,k:c,duel:l}=X.state,u=Math.max(1,Math.round(s*1e3)),d=l&&e&&(!G.bestDuels[r]||u<G.bestDuels[r]);d&&(G.bestDuels[r]=u,G.saveGear());let f=rt(e,a.hp,a.max),{gained:p,total:N,max:P,next:_,count:R,gold:S,qty:ee,diamonds:b,parts:te}=l?{...on(G),gained:0,diamonds:0,parts:[]}:cn(G,r,f),ne=!l&&e&&r<y.length-1;ne&&(Q=r+1);let ie={妖群接触:`沿怪群外围走，避开包围`,首领接触:`绕到首领侧面，保持距离`,首领招式:`在首领图鉴练习躲避红区`,幽弓手:`横向移动躲开紫色飞弹`,爆炎怪:`在爆炸前离开预警圈`,冲锋兽:`向冲锋路线两侧移动`},ae=Object.keys(a.losses).sort((e,t)=>a.losses[t]-a.losses[e])[0],oe=a.losses[ae]&&(!e||f<3)?`<div class="recap">主要失血 · ${ae} −${Math.round(a.losses[ae])} 生命<br>${ie[ae]}</div>`:``,se=l?(d?`刷新纪录 · `:``)+`最快击杀 `+ed(G.bestDuels[r]):e?f===3?`满血通关`:f===2?`满血通关可得 3 星`:`生命超过一半得 2 星，满血得 3 星`:`整理装备后再战，已获得的奖励会保留`,x=Math.floor(s/60)+`:`+String(Math.floor(s%60)).padStart(2,`0`);if(cd(`
    <div class="place">第 ${au(r)} 关 · ${i.name}</div>
    <h1>${l?e?`首领击破`:`挑战失败`:e?ne?`挑战成功`:`百关全通`:`挑战失败`}</h1>
    ${e&&!l?`<div class="medals" aria-label="${f} 星">${[1,2,3].map(e=>`<span class="${e<=f?`lit`:``}">★</span>`).join(``)}</div>`:``}
    <div class="resultHint">${se}<br>${e?`通关返还体力 +${n}`:`消耗体力 5`} · 当前 ${cl(G)}</div>${oe}
    <div class="metrics">${[[`用时`,l?s.toFixed(2)+`s`:x],[`斩妖`,c],[`最高连斩`,a.bestCombo],[`等级`,o]].map(([e,t])=>`<div>${e}<strong>${t}</strong></div>`).join(``)}</div>
    ${function(e){let t=Object.entries(e).filter(([,e])=>e>0).sort((e,t)=>t[1]-e[1]);if(!t.length)return``;let n=t.reduce((e,[,t])=>e+t,0);return`<details class="damageReport"><summary>首领伤害 · ${n}　${t[0][0]}最高</summary>
${t.map(([e,t])=>`<div><span>${e}</span><meter aria-label="${e}伤害占比" value="${t}" max="${n}"></meter><b>${t}</b><span>${(100*t/n).toFixed(1)}%</span></div>`).join(``)}
<p>按实际扣血统计。</p></details>`}(a.bossDamage)}
    <div class="prizes">
    <div class="row"><strong>战利品</strong><b>金币 +${a.gold}</b></div>
    ${b?`<div class="diamondReward"><div class="row"><strong>◆ 钻石 +${b}</strong>持有 ${G.diamonds}</div>${te.map(([e,t])=>e+` +`+t).join(` · `)}</div>`:``}
    <div class="earned">${a.found.map(e=>`<div style="color:${re[e.grade]}">${lr[e.slot][e.grade]}<span>${T(e)}<br>Lv.${e.level}</span></div>`).join(``)}</div>
    <div class="row"><span>${a.found.length?`已入背包 · `+a.found.length+` 件`:`本局未掉落装备`}</span><span>持有金币 <span id="endGold">${G.gold}</span></span></div>
    </div>
    <div id="chestProgress" ${l?`hidden`:``}>
    <div class="row"><b>累计 ★ ${N}/${P}${p?` (+`+p+`)`:``}</b><span>本关最佳 ${ou(C[r])}</span></div>
    <progress max="5" value="${N===P?5:N%5}"></progress>
    ${N===P?`宝箱全部解锁`:`距下一箱还差 `+(_-N)+` 星`}
    </div>
    ${G.saved?``:`<b>进度仅本次有效</b>`}
    `,e?`won`:`lost`),R&&!l){let e=document.createElement(`button`);e.id=`endClaim`,e.textContent=`领取 ${R} 箱 · ${S} 金币及材料`,e.onclick=()=>{let t=document.createElement(`p`);t.setAttribute(`role`,`status`);let n=nn(G);U(n?`reward`:`error`),t.textContent=n?`已领 ${S} 金币，四种材料各 ${ee} 个${G.saved?``:`（仅本次有效）`}`:`领取失败，请检查库存上限`,A(`#endGold`).textContent=String(G.gold),e.replaceWith(t)},A(`#chestProgress`).append(e)}}var dd=1,ef=0;A(`#speed`).onclick=function(){Y===`run`&&function(e){U(`speed`),dd=e,A(`#speed`).textContent=e+`×`}(dd===4?1:dd*2)};function tf(e,t=!1,n=!1,r){if((!r||i(e)===r&&C[e]&&!t&&!n)&&(!t||C[e])&&!(Y!==`home`||e>iu())){if(!r&&!n&&!an(G)){U(`error`);let e=A(`#forge`);e.innerHTML=`<h2>体力不足</h2><p>挑战需要 5 点体力，通关后返还。</p><p>当前 ${cl(G)} · 每 5 分钟恢复 1 点</p><button id="energyShop">前往商城</button><button id="leaveEnergy">返回</button>`,A(`#energyShop`).onclick=()=>{e.close(),lu()},A(`#leaveEnergy`).onclick=()=>e.close(),e.showModal()}else n||(Q=e),function(e){F=e;try{F=e&&!localStorage.getItem(to)}catch{}let t=A(`small`);F?(t.innerHTML=`<span></span><button id="skipIntro">跳过</button>`,A(`#skipIntro`).onclick=no):t.textContent=innerWidth<600||navigator.maxTouchPoints?`拖动移动 · 自动投刀`:`WASD 移动 · P 暂停`}(!t&&!n&&!r),ef=0,X=S(e,dl(),su,tu,U,r??(n?`endless`:t?`duel`:`normal`)),U(`start`),X.setHits(af),r?X.announce(O[r].goal):!t&&X.map.challenge.kind!==`normal`&&X.announce(X.map.challenge.rule),nu=function(e){let t=y[e];return[...[t.enemy,`#ed5840`,`#705294`].map((e,n)=>function(e,t,n,r){return E([...ii[e],...ai[t]].map(e=>e+[...e].reverse().slice(1).join(``)),{"#":`#170f29`,a:n,b:r,g:`#ffae3e`,d:`#37244d`,y:`#fff7ad`,r:`#ff532f`,f:`#fff4dc`})}(t.themeId,n,e,[t.accent,`#ffab55`,`#c4a0fa`][n])),na(t.themeId)]}(e),A(`#stage`).textContent=(t?`首领挑战 · `:``)+`第 `+au(e)+` 关 · `+y[e].name,n&&(A(`#stage`).textContent=`无尽试炼 · 第 1 轮`),nf()}}function nf(){Y===`pause`&&U(`resume`),oc(X.map.themeId),Y=`run`,J.dataset.mode=`run`,J.hidden=!0,Z=null}function rf(e,t,n,r){oc();for(let t of cu)t.dataset.page===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`);J.scrollTop=0,J.classList.remove(`evolve`,`awakening`),Y=e,J.dataset.mode=e,Z=null,J.hidden=!1,J.innerHTML=`<h1>`+t+`</h1><p>`+n+`</p>`,r.forEach(([e,t])=>{let n=document.createElement(`button`);n.textContent=e,n.onclick=t,J.append(n)})}var af=!0;function of(e,t,n,r){rf(`up`,e,t,[]),n.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`skillCard`,n.style.setProperty(`--tone`,e.color),n.innerHTML=function(e,t){let{name:n,tag:r,icon:i,metric:a,value:o,detail:s,note:c,bonus:l}=e;return`<span class="cardTop"><kbd>${t+1}</kbd>${r}</span>
<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${uc[i]}"/></svg>
<strong>${n}</strong>
<span class="statChange">${a}<b>${o}</b></span>
<span class="skillDetail">${s}</span>
${c?`<span class="synergy"><b>${c}</b>${l??``}</span>`:``}`}(e,t),n.onclick=()=>{Y===`up`&&n.isConnected&&r(t)},J.append(n)})}function sf(){let e=X;of(`战场宝箱`,`三选一 · 立即生效，持续 15 秒`,a.map((e,t)=>({name:a[t][0],icon:[`shield`,`delay`,`radius`][t],tag:`15 秒`,color:dc[t],metric:[`受到伤害`,`小刀攻速`,`攻击范围`][t],value:[`完全免疫`,`提升 100%`,`扩大 50%`][t],detail:[`抵挡所有伤害，不恢复已损生命`,`小刀发射间隔减半，与狂暴不叠加`,`扩大小刀射程和所有技能范围，不影响吸取`][t]})),t=>{e===X&&e.chooseChest(t)&&nf()})}function cf(e=!1){if(!X)return;let{map:t}=X;if(Y==`run`){e||U(`pause`),rf(`pause`,`剑落青原`,function(){let{p:e,radius:t,swordRange:n}=X.state,r=e.skills.map(n=>{let r=P[n.id],i=o(n,t/100,e.cdr);return`${n.awake?r.ultimate+`（已觉醒）`:r.name+` Lv.`+n.level} · ${i.cd?i.cd+` 秒`:`常驻`} · 范围 ${i.r}`});return`小刀 ×${e.count} · 射程 ${n} · 暴击 ${Math.round(e.crit*100)}%<br>吸取 ${e.pickup} · 技能冷却缩减 ${Math.round(e.cdr*100)}%<br>`+(r.join(`<br>`)||(X.state.duel?`单刀挑战`:`5 级学习第一个技能`))}()+(X.state.trial?`<br>`+O[X.state.trial].goal:X.state.endless?`<br>无尽试炼 · 已击败首领 `+X.state.cleared+` 次`:`<br>击败`+t.king+`通关 · 中途退出不返还体力`),[[`继续战斗`,nf],[ls(),()=>{us(),Y=`run`,cf(!0)}],[nc(),()=>{(function(){tc=!tc;try{localStorage.setItem(ec,tc?`on`:`off`)}catch{}})(),Y=`run`,cf(!0)}],[`伤害数字 · `+(af?`开`:`关`),()=>{af=!af,X.setHits(af),Y=`run`,cf(!0)}],X.state.endless?[`结束试炼并结算`,ld]:[`退出到主界面`,nd]]);let n=document.createElement(`label`);n.className=`volume`,n.innerHTML=`音量 <input type="range" min="0" max="100" step="5" value="${rs()}" aria-label="音效音量"><output>${rs()}%</output>`;let r=n.querySelector(`input`);r.oninput=()=>{(function(e){if(Number.isFinite(e)){B=Math.min(100,Math.max(0,Math.round(e)));try{localStorage.setItem(ns,String(B))}catch{}V&&z&&H.gain.setTargetAtTime(B*.006,V.currentTime,.012)}})(r.valueAsNumber),n.querySelector(`output`).value=rs()+`%`},r.onchange=()=>U(`pickup`),J.querySelectorAll(`button`)[1].after(n)}else Y==`pause`&&nf()}function lf(){Y!==`up`&&U(`upgrade`);let{p:e,l:t}=X.state;if(r.includes(t))return function(){let e=X.state,{l:t,p:n}=e,r=N(n.skills,t);of(`第 ${t} 级 · 选择技能`,`自动释放 · 附赠 `+tl(X.gift).metric+` `+tl(X.gift).value,r.map(t=>el(e,t)),e=>{X.learn(r[e])&&(U(`select`),nf())}),J.classList.add(`evolve`)}();let n=X.state,{attributes:i,skill:a,targets:o,full:s,choose:c}=X.training(),l=i.map(tl);function u(e){c(e)&&(o.some(e=>e.awake)||U(`select`),no(),nf())}function d(){let c=r.find(e=>e>t),f=s===2?`已有两个满级技能 · 其余最多强化Ⅱ`:c?c+` 级学新技能 · 强化三次满级`:e.skills.some(e=>e.awake)?`本局已觉醒`:`满级技能可觉醒 · 20 级保底`;of(t<5?`属性强化`:`第 `+t+` 级 · 选择强化`,t<5?`强化基础属性 · 5 级学习第一个技能`:f,l,e=>{if(o.length&&e===0){of(`选择觉醒技能`,`消耗本次升级 · 本局只能觉醒一次`,o.map(e=>el(n,e.id)),e=>u(o[e])),J.classList.add(`awakening`);let e=document.createElement(`button`);e.id=`reroll`,e.textContent=`返回强化选择`,e.onclick=d,J.append(e);return}let t=e-Number(!!o.length);u(a&&t===0?a:i[t-Number(!!a)])});let p=document.createElement(`button`);p.id=`reroll`,p.textContent=`刷新 · 剩余 `+e.rerolls+` 次`,p.disabled=e.rerolls===0,p.onclick=()=>{e.rerolls>0&&(U(`reroll`),e.rerolls--,lf())},J.append(p)}a&&l.unshift(el(n,a.id)),o.length&&l.unshift({name:`终极觉醒`,tag:`本局仅一次`,icon:`lightning`,color:`#ffbd49`,metric:`选择满级技能`,value:o.length+` 项可选`,detail:o.map(e=>P[e.id].name).join(`、`),note:`查看觉醒效果`,bonus:`确认后生效`}),d()}A(`#pause`).onclick=()=>cf(),window.onkeydown=e=>{document.querySelector(`dialog[open]`)||(Y===`home`&&[`ArrowLeft`,`ArrowRight`].includes(e.code)?uu(e.code===`ArrowLeft`?-1:1):(ru[e.code]=1,e.repeat||([`KeyP`,`Escape`].includes(e.code)?cf():Y==`up`&&J.querySelectorAll(`button:not(#reroll)`)[e.key-1]?.click())))},window.onkeyup=e=>ru[e.code]=0,window.onblur=()=>{ru={},Y==`run`&&cf()},j.onpointerdown=e=>{j.setPointerCapture(e.pointerId),Z={x:e.clientX,y:e.clientY,a:0,b:0}},j.onpointermove=e=>{Z&&(Z.a=e.clientX-Z.x,Z.b=e.clientY-Z.y)},j.onpointerup=j.onpointercancel=()=>Z=null,nd();var uf=0;function df(e){if(Y===`run`){let t=Math.min(.04,(e-uf)/1e3),n=eo();for(let e=0;e<dd;e++){X.p.invincible=W.invincible,W.auto!==`off`&&X.state.t>=ef&&(ef=X.state.t+.35,W.auto===`xp`?X.collectScreenXP(n):X.collectScreen(n));let e=X.tick(t,n,{keys:ru,stick:Z},t/dd);if(e){e===`upgrade`?lf():e===`chest`?sf():ud(e===`won`);break}}es(X.state,nu,Y)}uf=e,requestAnimationFrame(df)}requestAnimationFrame(df),addEventListener(`resize`,()=>{ro(),Y===`home`?so(Q):X&&es(X.state,nu,Y)}),function(){let e=document.querySelector(`meta[name="game-version"]`)?.content;if(!e)return;let t=document.querySelector(`#update`),n=!1,r=0,i=``;async function a(){if(!(document.hidden||n||Date.now()<r)){n=!0;try{let n=await fetch(`./version.json?t=`+Date.now(),{cache:`no-store`,signal:AbortSignal.timeout(8e3)});if(!n.ok)return;let{version:r}=await n.json();if(typeof r!=`string`||!r)return;i=r,t.hidden=i===e}catch{}finally{n=!1}}}document.querySelector(`#refreshGame`).onclick=()=>{let e=new URL(location.href);e.searchParams.set(`v`,i),location.replace(e.href)},document.querySelector(`#later`).onclick=()=>{t.hidden=!0,r=Date.now()+3e5},document.addEventListener(`visibilitychange`,a),window.addEventListener(`online`,a),window.addEventListener(`pageshow`,a),setInterval(a,6e4)}(),setInterval(()=>{Y===`home`&&(A(`#energy`).textContent=cl(G))},15e3);