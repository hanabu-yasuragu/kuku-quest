'use strict';
window.LuluArt=(()=>{
 const palette=[
  ['#83ba79','#56976d','#296554','#c6a877','#e9cc93','#2d7460','#509268','#8cc47b','#f7c783'],
  ['#426e68','#295852','#193b4d','#8a765c','#b89c72','#24564e','#3c7d60','#6b9b78','#ffbf9f'],
  ['#4d4d75','#343c65','#272940','#787596','#a09bc2','#373956','#696887','#a8a2c3','#7ceada'],
  ['#676280','#4c466c','#292644','#958896','#c1adad','#4b466d','#80749b','#c6adc9','#ffce88']
 ];
 const rand=(x,y,n=0)=>{let q=Math.sin(x*78.233+y*31.719+n*85.419)*43758.5453;return q-Math.floor(q)};
 const paths=(d,fill,stroke='',width=1,more='')=>'<path d="'+d+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"':'')+' '+more+'/>';
 const ellipse=(x,y,rx,ry,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+o+'"/>';
 const circ=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
 const rect=(x,y,w,h,c,r=0,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+more+'/>';
 const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
 const diamond=(x,y,s,c,o=1)=>group(x,y,s,paths('M0-11 3-3 10 0 3 3 0 11-3 3-10 0-3-3Z',c,'',1,'opacity="'+o+'"'));
 function tree(x,y,s,p,flower=false){
  const blossom=flower?'#eab2ad':p[7],leaf=flower?'#b1748c':p[6];
  return group(x,y,s,ellipse(6,17,42,15,'#1b2f3f',.33)+paths('M-10 12 -7-27 5-30 9 11 22 19H-22Z','#604953','#3a4149',2)+paths('M-4 10V-22M7-3l12-13','none','#b78470',2)+paths('M-42-11Q-49-27-36-36q-4-18 16-24 7-20 29-15 13-7 27 9 17 4 16 21 15 11 7 25 0 17-22 23-15 10-35 5-25 6-38-8-12-2-14-13Z',p[5],p[2],2.5)+paths('M-41-21q4-13 16-14-4-14 17-19 11-16 31-9 14 0 17 13 16 4 14 20-9 13-25 8-12 14-35 10-18 6-29-5Z',leaf)+paths('M-22-42q8-13 23-11 8-12 20-5M-33-21q12-10 25-5m27-15q13-6 22 5', 'none',blossom,4)+[-30,-11,8,26,37].map((a,i)=>ellipse(a,-18-((i*13)%30),3,2.2,blossom,.78)).join('')+(flower?[-30,-9,12,30].map((a,i)=>circ(a,-33-(i%2)*12,3,'#ffd6b9',.82)).join(''):''));
 }
 function rock(x,y,sz,p,n){
  return group(x,y,sz,ellipse(8,14,45,16,p[2],.65)+paths('M-43 3 -38-17 -19-30 13-39 38-21 48-3 35 15 6 23-20 19Z',p[5],p[2],3)+paths('M-38-17 -19-30 13-39 38-21 22-14-1-16-19-7Z',p[6])+paths('M-37 1-18-6-2-16 9-1 4 18-20 16Z',p[6],'',1,'opacity=".77"')+paths('M-15-24 14-32 30-23 M-24-1-15-5 M20 0l12-8','none',p[7],2,'opacity=".65"')+(n?diamond(20,-19,.48,p[8],.8):''));
 }
 function house(x,y,s,tone){
  return group(x,y,s,ellipse(7,19,60,19,'#203b42',.3)+paths('M-43-16 26-23 52-9 50 14 29 27-44 18Z','#caa488','#3b414b',2)+paths('M26-23 52-9 50 14 29 27 26 16Z','#ad856f')+paths('M-53-12 -25-60 31-65 58-20 31-7Z',tone,'#443947',3)+paths('M-25-60 31-65 58-20 32-24 7-47Z','#e68a85','',1,'opacity=".58"')+paths('M-51-13 31-7 58-20M-43-20 25-15 51-27m-47-21 33-4m-49 12 58-2m-69 11 70 1','none','#663e51',1.6,'opacity=".8"')+paths('M-29-58 -25-29 -19-23 M-10-59 -6-25 1-13 M14-61 20-38 29-11 M31-64 38-45 48-20','none','#ffc3a2',1.8,'opacity=".43"')+rect(38,-62,11,21,'#755861',2)+rect(36,-65,15,5,'#a17679',2)+paths('M-12 23v-25a10 10 0 0 1 20 0v27Z','#684653','#493849',2)+circ(3,12,1.6,'#f9cf7e')+rect(-36,-1,16,12,'#ffe2a0',3,'stroke="#795361" stroke-width="2"')+paths('M-28 0v10m-7-5h14','none','#96666a',1)+rect(34,-5,11,10,'#ffd68d',2)+paths('M-48 16q-10-4-11 3 11 9 25 3M25 23q10-12 21-5 0 9-16 9','#6eaf75','#4e796a',1)+circ(-43,19,2.5,'#ffd691')+circ(39,20,2.5,'#ffbbb7'));
 }
 function fountain(x,y,s,p){
  return group(x,y,s,ellipse(0,13,39,18,p[2],.45)+ellipse(0,8,36,19,'#7996a0')+ellipse(0,4,35,17,'#c5d2c1')+ellipse(0,2,28,12,'#458893')+ellipse(1,1,23,8,'#69abb0')+paths('M0-3q-2-17 0-23m0 8q-12 1-14 12m14-12q12 1 14 12','none','#d8fbdf',2.2)+ellipse(0,2,9,3,'#cbf1d8',.9)+diamond(0,-28,.42,'#fff1b0'));
 }
 function icon(id,x,y,p,locked,done){
  const [kind,nStr]=id.split(':'),n=+nStr;let v='';
  if(kind==='mote'){
   v=ellipse(0,9,20,7,p[2],.5)+diamond(0,-5,1.38,'#fff6b4')+diamond(17,-17,.55,'#ffe799')+diamond(-13,4,.44,'#f5fbcd');
   return group(x,y,.92,'<g class="prop-glint">'+v+'</g>');
  }
  if(kind==='house')return house(x,y,.72,'#956276');
  if(kind==='fountain')return fountain(x,y,.86,p);
  if(kind==='gate'){
   v=ellipse(0,15,36,12,p[2],.6)+paths('M-27 17v-25a27 27 0 0 1 54 0v25Z','#998690',p[2],3)+paths('M-19 15V-7a19 19 0 0 1 38 0v22Z',locked?'#48445f':'#355464','#d9c4a9',2)+paths('M-26-4h8m36 0h8M-19-22l5 6m28 0 5-6M0-26v7','none','#cbbbaf',2)+paths('M-13 9Q1-10 14 9','none',locked?'#7a668c':'#baf2d6',2)+diamond(0,-12,.7,locked?'#c8a9ac':p[8])+paths('M-17 19H17V14H-17Z','#d8bb93');
   if(locked)v+=rect(-8,0,16,13,'#debb78',2)+paths('M-5 1v-3a5 5 0 1 1 10 0v3','none','#f9d58c',2)+circ(0,6,2,p[2]);
   return group(x,y,1.1,v);
  }
  if(kind==='sign'){
   return group(x,y,.92,ellipse(1,14,24,8,p[2],.45)+rect(-5,-11,8,30,'#765752',2)+paths('M-23-24H15L25-14 15-4H-23Z','#e0b77d','#674d54',2)+paths('M-16-18h21m-17 6H8','none','#aa7c60',2)+circ(-19,-13,1,'#765752'));
  }
  if(kind==='elder'){
   v=ellipse(0,16,22,8,p[2],.48)+paths('M-19 15q2-28 18-32 20 3 21 31-18 9-39 1Z','#8b537a','#433b57',2)+paths('M-7-10-3 18 13 16 3-15Z','#f0b17d')+ellipse(0,-20,14,13,'#e9ac86')+paths('M-16-18q-4-19 11-22 13-4 21 6 10 7 2 18-3-14-13-14-5 8-21 12Z','#e8e0d5','#827783',1.5)+circ(-5,-18,1.3,'#4d4150')+circ(6,-18,1.3,'#4d4150')+paths('M-4-13q4 3 7 0 M21-13v32','none','#735360',2)+diamond(0,-48,.61,'#fff1b7');
   return group(x,y,.97,v);
  }
  if(kind==='popo'||kind==='toto'||kind==='moon'){
   const squirrel=kind==='popo',frog=kind==='toto',c=squirrel?'#bd785f':frog?'#75b881':'#aca2d6';
   v=ellipse(0,14,23,8,p[2],.46)+(squirrel?paths('M7 8q20-5 14-18-2-5-8-3 3-15 15-13 22 3 9 25-6 12-30 13Z','#914f60','#513e57',1.5):'')+ellipse(0,3,16,15,c)+ellipse(-1,-10,16,12,c)+(squirrel?paths('M-14-13q-10-14 1-17l7 14m13 0 7-14q9 3 2 16',c,'#734e61',1.5):frog?circ(-10,-20,6,c)+circ(9,-20,6,c):paths('M-14-12 -4-35l20 22Z','#7872a9','#534f7f',2))+ellipse(0,5,8,6,'#f5d1b0')+circ(-5,-10,1.8,'#3b354c')+circ(5,-10,1.8,'#3b354c')+paths('M-3-5q3 3 6 0','none','#77495b',1.5);
   return group(x,y,1.05,v);
  }
  if(kind==='shrine'){
   const c=['','#ffb8bf','#f3a19c','#ffb77e','#8be2e4','#ffc486','#9acdf4','#b1dceb','#dbaef1','#ffe389'][n];
   v=ellipse(0,15,32,11,p[2],.6)+paths('M-29 15-22 5 22 5 30 15 23 21-24 21Z',p[6],p[2],2)+paths('M-19 7-13-6H13l6 13-6 5h-26Z',p[7],p[2],2)+circ(0,-14,21,c,.19)+paths('M0-38 15-17 1 3-16-15Z',c,p[2],2)+paths('M0-36 1 0-8-14Z','#fff8d9','',1,'opacity=".6"')+diamond(0,-17,.6,'#fff8df')+(done?diamond(23,-30,.62,'#ffec9f'):'');
   if(n%3===0)v+=paths('M-21-15q-10-13-21-11l7 5-7 5q13-2 20 7m45-6q10-13 21-11l-7 5 7 5q-13-2-20 7','none',c,2.8);
   return group(x,y,1.1,v);
  }
  return '';
 }
 function scene(L,zone,objects){
  const p=palette[zone];const g='wm'+zone;let ground='',road='',decor=[],props=[];
  const directions=[[0,-1],[-1,0],[1,0],[0,1]];
  const tile=(x,y)=>L.map[y]?.[x];
  for(let y=0;y<7;y++)for(let x=0;x<9;x++){
   const c=tile(x,y),a=x*80+40,b=y*80+40,n=rand(x,y,zone);
   if(c==='p'){
    for(const [dx,dy] of directions)if(tile(x+dx,y+dy)==='p')road+=paths('M'+a+' '+b+'l'+(dx*42)+' '+(dy*42),'none',p[3],49);
    road+=circ(a,b,26,p[3])+circ(a-4,b-6,19,p[4],.22);
    for(let i=0;i<9;i++){let tx=a-38+76*rand(x,y,i+10),ty=b-18+36*rand(x,y,i+40);road+=ellipse(tx,ty,2+3*rand(x,y,i),1.3,p[4],.59)}
   }else if(c==='w'){
    ground+=rect(a-43,b-31,86,68,'#3b688c',19);
    for(let i=0;i<3;i++)ground+=paths('M'+(a-23+i*7)+' '+(b-13+i*11)+'q11-5 23 0t17-1','none','#91d0d8',1.3,'opacity=".62"');
   }else{
    ground+=ellipse(a+(n-.5)*20,b,54+9*n,31+9*n,p[n>.57?0:1],.33);
    if(c==='.'||c==='t')for(let i=0;i<7;i++){
     const tx=a-36+72*rand(x,y,i+10),ty=b-33+65*rand(x,y,i+30),s=2+5*rand(x,y,i+58);
     ground+=ellipse(tx+1,ty+3,s,2,p[2],.18);
     if(zone<2)ground+=paths('M'+tx+' '+ty+'l-3-4m3 4 1-6m0 7 4-3','none',p[7],1.1,'opacity=".51"');
     else ground+=paths('M'+tx+' '+ty+'l4-2 4 3-3 2Z',p[7],'',1,'opacity=".23"');
     if(i===4&&n>.30)ground+=circ(tx+3,ty-2,2.45,p[8],.78)+circ(tx-1,ty-1,1.3,'#fff2cd',.55);
    }
   }
   if(c==='t')decor.push([b,tree(a,b+14,.88+n*.19,p,zone===0&&n>.67)]);
   if(c==='r')decor.push([b,rock(a,b+10,.8+n*.25,p,n>.62)]);
   if(c==='h')decor.push([b,house(a,b+13,.91,x%3===0?'#a35569':'#945e83')]);
  }
  for(const [x,y,,,id,locked,done] of objects) props.push([80*y+46,icon(id,80*x+40,80*y+46,p,locked,done)]);
  const all=decor.concat(props).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
  return '<svg class="land-art" viewBox="0 0 720 560" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="'+g+'" x2=".7" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient><radialGradient id="'+g+'v"><stop offset=".45" stop-color="#191735" stop-opacity="0"/><stop offset="1" stop-color="#191735" stop-opacity=".57"/></radialGradient></defs>'+rect(0,0,720,560,'url(#'+g+')')+ground+road+all+rect(0,0,720,560,'url(#'+g+'v)')+'</svg>';
 }
 function battlefield(zone, boss){
  const p=palette[zone+1]||palette[0];const sky=boss?'#2b204d':zone===0?'#5b6793':zone===1?'#434975':'#484571';
  let stars='',hills='',front='';
  for(let i=0;i<29;i++){const x=15+690*rand(i,1),y=15+138*rand(i,2);stars+=i%5===0?diamond(x,y,.28,p[8],.77):circ(x,y,1.25,p[8],.44)}
  hills+=paths('M0 143Q81 88 135 140t122-18 129 12 168-19 166 10V252H0Z',p[2])+paths('M0 185Q93 132 179 172t165-14 172 17 204-17V270H0Z',p[5])+paths('M0 225Q189 182 372 218T720 223V300H0Z',p[1]);
  for(let i=0;i<10;i++){const tx=i*78+5,a=rand(i,3);const size=.65+a*.45;if(zone===0)front+=tree(tx,208+22*a,size,p,a>.6);else if(zone===1)front+=rock(tx,208+22*a,size,p,true);else front+=group(tx,200+15*a,size,paths('M-21 18V-31l13-10v-19H5v19l14 10v49Z',p[5],p[2],3)+ellipse(0,-24,4,7,'#ffd38a',.7));}
  return '<svg class="battle-art" viewBox="0 0 720 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="baSky" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+p[7]+'"/></linearGradient></defs>'+rect(0,0,720,300,'url(#baSky)')+stars+circ(545,62,30,'#ffefc6',.78)+circ(556,54,29,sky)+hills+front+paths('M0 268Q171 216 343 241t377 13v46H0Z',p[3])+paths('M0 285q193-49 383-29t337 13','none',p[4],2)+ellipse(208,265,86,15,p[2],.29)+ellipse(528,265,86,15,p[2],.29)+'</svg>';
 }
 return {scene,battlefield};
})();
