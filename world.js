'use strict';
(() => {
 const lands=[
  {name:'ひだまり村',chapter:'はじまりの村',spawn:[4,5],
   map:['ttttttttt','t..h.h..t','t.......t','tpppppppt','t..ppp..t','t...p...t','ttttttttt'],
   things:[
    [4,2,'👵','村長 ミラ','elder'],[6,4,'🐿️','りすのポポ','popo'],[2,4,'✨','ひかる草むら','mote:1'],
    [7,3,'🚪','花の森への道','gate:1'],[2,2,'🏡','ルルの家','house'],[5,3,'⛲','星のふんすい','fountain']
   ]},
  {name:'花の森',chapter:'第１章　春をわすれた森',spawn:[1,3],
   map:['ttttttttt','t.......t','t..tt...t','tpppppppt','t...t...t','t.......t','ttttttttt'],
   things:[
    [1,3,'🚪','ひだまり村への道','gate:0'],[7,3,'🚪','月あかりの洞くつへ','gate:2'],
    [2,1,'🌷','花の小径','shrine:1'],[5,5,'🍓','いちごの広場','shrine:2'],[6,1,'🦇','森の番人','shrine:3'],
    [2,5,'✨','ひかる切り株','mote:2'],[7,5,'✨','ひかる花びら','mote:3'],[4,3,'🪧','森のかんばん','sign:1']
   ]},
  {name:'月あかりの洞くつ',chapter:'第２章　月をなくした洞くつ',spawn:[1,3],
   map:['rrrrrrrrr','r..r....r','r.......r','rpppppppr','r..ww...r','r.......r','rrrrrrrrr'],
   things:[
    [1,3,'🚪','花の森への道','gate:1'],[7,3,'🚪','星ぞらの城へ','gate:3'],
    [2,2,'💎','水晶の小部屋','shrine:4'],[5,5,'🏮','ランタンの橋','shrine:5'],[6,1,'🦇','洞くつの番人','shrine:6'],
    [4,3,'🪧','洞くつのかんばん','sign:2'],[1,5,'🐸','かえるのトト','toto']
   ]},
  {name:'星ぞらの城',chapter:'第３章　消えた星のかんむり',spawn:[1,3],
   map:['rrrrrrrrr','r.......r','r..r.r..r','rpppppppr','r..r.r..r','r.......r','rrrrrrrrr'],
   things:[
    [1,3,'🚪','月あかりの洞くつへ','gate:2'],
    [2,1,'🫧','空中の回廊','shrine:7'],[5,5,'🐚','星の貯水池','shrine:8'],[7,1,'👑','星の王さまの間','shrine:9'],
    [4,3,'🪧','城のかんばん','sign:3'],[2,5,'🌙','月の見はり番','moon']
   ]}
 ];
 const keys=[0,6,16,29,45,65,90,120,155], dirs={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
 const terrain={t:'tree',h:'roof',r:'rock',w:'water',p:'road','.':'ground'};
 const storyLines=[
  ['「森から 春の色が きえちゃった！ 薄いピンクの花を さがしてね。」','森の番人は 3のだんの ほこらに いるよ。'],
  ['「月の光が なくて、水晶が ねむったままなんだ。」','6のだんの 番人が 月のかけらを もっているよ。'],
  ['「王さまは ひとりぼっちで、星を ぜんぶ かくしてしまった。」','9のだんで 王さまと しょうぶしよう。']
 ];
 let facing='up',ride=0,returnFocus='',questNotice='';
 const status=()=>data.rpg;
 const land=()=>lands[status().zone];
 function tile(x,y,L=land()){return L.map[y]?.[x]??'r'}
 function walk(x,y,L=land()){return ['.','p'].includes(tile(x,y,L))}
 const at=(x,y)=>land().things.find(([a,b,,,id])=>a===x&&b===y&&visible(id));
 const visible=id=>!id.startsWith('mote:')||!status().finds.includes(+id.split(':')[1]);
 const unlocked=n=>n<2||data.done.includes(n===2?3:6);
 function restore(){
  const old=data.rpg&&typeof data.rpg==='object'?data.rpg:{};
  const zone=Number.isInteger(old.zone)&&lands[old.zone]&&unlocked(old.zone)?old.zone:0;
  const pos=Array.isArray(old.pos)&&old.pos.length===2&&old.pos.every(Number.isInteger)&&walk(old.pos[0],old.pos[1],lands[zone])?old.pos:lands[zone].spawn.slice();
  data.rpg={xp:Number.isInteger(old.xp)?Math.max(0,old.xp):data.done.length*8,zone,pos,intro:!!old.intro,ending:!!old.ending,quest:[0,1,2].includes(old.quest)?old.quest:0,finds:Array.isArray(old.finds)?[...new Set(old.finds.filter(x=>[1,2,3].includes(x)))]:[]};
  save()
 }
 function levels(){const xp=status().xp;let level=1;while(level<keys.length&&xp>=keys[level])level++;const floor=keys[level-1],ceil=keys[level];return {level,xp,floor,ceil,bar:ceil?Math.min(100,Math.floor(100*(xp-floor)/(ceil-floor))):100}}
 function addXP(n){const prev=levels().level;status().xp+=n;const next=levels().level;return next>prev?next:0}
 function pointStyle(x,y){return '--px:'+((x+.5)/9*100)+'%;--py:'+((y+.5)/7*100)+'%'}
 function quests(){
  const s=status(),marks=[3,6,9].filter(x=>data.done.includes(x)).length;
  if(s.ending)return '🌟 星の光を 村に とりもどした！';
  if(marks===3)return '👵 ３つ そろった！ 村長ミラに 報告しよう';
  if(!s.intro)return '👵 まずは 村長ミラに 話しかけよう';
  return ['🌷 花の森で 春のかけらを 見つけよう','🌙 洞くつで 月のかけらを 見つけよう','👑 星ぞらの城で 星のかけらを 見つけよう'][marks]
 }
 function field(){
  ride++;serial++;pressed=false;view='world';const L=land(),s=status(),lv=levels();
  let tiles=L.map.map((row,y)=>[...row].map((c,x)=>{
   const obj=at(x,y);const [,,symbol,label,id]=obj??[];const [,kind]=id?.split(':')??[];const blocked=id?.startsWith('gate:')&&!unlocked(+kind);
   const type=terrain[c];const badge=blocked?'封印':id?.startsWith('shrine:')?kind+'のだん':id?.startsWith('gate:')?(+kind>status().zone?'先へ':'もどる'):id==='elder'?'村長':id==='popo'?'ポポ':'';
   return '<button type="button" class="world-tile '+type+(obj?' world-object '+id.split(':')[0]:'')+(blocked?' locked-gate':'')+'" data-world="tile:'+x+':'+y+'" tabindex="'+(obj?0:-1)+'" aria-label="'+(label??(walk(x,y)?'道':'通れない場所'))+'">'+(badge?'<small class="map-plaque" aria-hidden="true">'+badge+'</small>':'')+'</button>'
  }).join('')).join('');
  const art=LuluArt.scene(L,s.zone,L.things.filter(([, , , ,id])=>visible(id)).map(o=>{
   const [id,n]=o[4].split(':');return [...o,id==='gate'&&!unlocked(+n),id==='shrine'&&data.done.includes(+n)]
  }));
  const character='<div class="world-avatar" style="'+pointStyle(...s.pos)+'" aria-hidden="true"><span class="avatar-shadow"></span><span class="avatar-ring"><img src="art/hero.webp" alt=""></span><small>ルル</small></div>';
  render('<div class="rpg-top"><div class="location-title"><div class="eyebrow">'+L.chapter+'</div><h1>'+L.name+'</h1></div><button class="level-chip" data-world="stats" type="button" aria-label="ルルのレベル '+lv.level+'、まほうを見る"><strong>Lv. '+lv.level+'</strong><span class="xp-track"><i style="width:'+lv.bar+'%"></i></span></button></div>'+
   '<div class="quest-strip" id="quest-strip">'+(questNotice||quests())+'</div><div class="world-map map-'+s.zone+'" aria-label="'+L.name+'のマップ">'+art+tiles+character+'</div>'+
   '<div class="field-console"><div class="dpad" aria-label="ルルを うごかす">'+[['up','▲','上'],['left','◀','左'],['down','▼','下'],['right','▶','右']].map(([d,icon,name])=>'<button type="button" class="dpad-'+d+'" data-world="move:'+d+'" aria-label="'+name+'に うごく">'+icon+'</button>').join('')+'</div><div class="field-action"><button type="button" class="primary" data-world="action">しらべる</button><p>地図を タップでも<br>いきたい所へ</p></div></div>'+
   '<div class="rpg-menu">'+(data.run&&!data.run.finish?btn('▶ バトルの つづき','resume','primary full'):'')+'<div class="controls">'+btn('📒 スタンプ帳','album')+btn('👗 そうび','ward')+btn('📖 九九れんしゅう','training')+'</div>'+
   (s.zone?'<button type="button" class="secondary full" data-world="travel:0">🏡 村に もどる</button>':'')+'</div>'+
   '<p class="foot">町の人やマークを タップしてみよう'+(storage?' ・ じどうセーブ':' ・ セーブできません')+'</p><div id="world-dialog"></div>');
  jump();questNotice='';
 }
 function syncPos(x,y){
  status().pos=[x,y];const el=app.querySelector('.world-avatar');if(el){el.style.setProperty('--px',((x+.5)/9*100)+'%');el.style.setProperty('--py',((y+.5)/7*100)+'%')}
 }
 function dialog(title,body,action='',label=''){
  ride++;const target=document.querySelector('#world-dialog');if(!target)return;
  const active=document.activeElement;returnFocus=active?.dataset.world??'';
  target.innerHTML='<div class="field-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="field-title" class="field-dialog card"><div class="eyebrow">'+land().name+'</div><h2 id="field-title">'+title+'</h2><p>'+body+'</p><div class="stack">'+(action?'<button type="button" class="primary" data-world="'+action+'">'+label+'</button>':'')+'<button type="button" class="secondary" data-world="close">とじる</button></div></section></div>';
  target.querySelector('button')?.focus();
 }
 function close(){
  const root=document.querySelector('#world-dialog');if(root)root.innerHTML='';
  if(returnFocus){[...document.querySelectorAll('[data-world]')].find(x=>x.dataset.world===returnFocus)?.focus({preventScroll:true});returnFocus=''}
 }
 function shortest(dest){
  const origin=status().pos,[dx,dy]=dest;const todo=[[...origin,[]]],seen=new Set([origin.join(',')]);
  for(let i=0;i<todo.length;i++){
   const [x,y,path]=todo[i];if(x===dx&&y===dy)return path;
   for(const [a,b] of Object.values(dirs)){const nx=x+a,ny=y+b,k=nx+','+ny;if(!seen.has(k)&&walk(nx,ny)){seen.add(k);todo.push([nx,ny,[...path,[nx,ny]]])}}
  }
  return null
 }
 async function go(x,y){
  if(!walk(x,y))return;const path=shortest([x,y]);if(!path)return;
  const id=++ride;
  for(const [a,b] of path){if(id!==ride||view!=='world')return;
   const [cx,cy]=status().pos;facing=a===cx?(b>cy?'down':'up'):(a>cx?'right':'left');
   syncPos(a,b);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)await new Promise(resolve=>setTimeout(resolve,68));
  }
  if(id!==ride||view!=='world')return;save();const o=at(x,y);if(o)inspect(o);
 }
 function step(d){
  ride++;facing=d;const [dx,dy]=dirs[d],[x,y]=status().pos;if(walk(x+dx,y+dy)){syncPos(x+dx,y+dy);save()}
 }
 function inspect(o){
  const [,,symbol,label,id]=o,[kind,num]=id.split(':'),n=+num,s=status();
  switch(kind){
   case 'elder':{
    s.intro=true;save();const count=[3,6,9].filter(k=>data.done.includes(k)).length;
    if(count===3&&!s.ending){s.ending=true;addXP(12);save();dialog('🌟 星のまつり','「おかえり、ルル！ 春の花、月あかり、星の光。３つとも 村に かえってきたよ。」<br>ふんすいが 七色に光り、村じゅうから「ありがとう！」の声。<br><strong>ぼうけん クリア！ ✦ 経験値 ＋12</strong>');}
    else if(s.ending)dialog('👵 村長 ミラ','「この村が また 明るくなったのは、ルルのおかげだよ。森や城にも、また遊びにいっておいで。」');
    else dialog('👵 村長 ミラ','「夜空の星が きえちゃった。森・洞くつ・お城に かくれた ３つのかけらを さがしておくれ。」<br>'+quests()+'<br><strong>星のかけら　'+count+' / 3</strong>');
    document.querySelector('#quest-strip').textContent=quests();break
   }
   case 'popo':
    if(s.quest===2)dialog('🐿️ りすのポポ','「星たね、もう うえたよ。芽が出るのが たのしみだね！」');
    else if(s.finds.length===3&&s.quest===1){
     s.quest=2;data.gems+=8;const lv=addXP(8);save();
     dialog('🐿️ ポポのおつかい 完了！','「ありがとう！ ３つそろったから、星の庭を つくれるよ。」<br><strong>💎 ＋8　✦ 経験値 ＋8</strong>'+(lv?'<br>レベル '+lv+' に なった！':''));
    }else{ s.quest=1;save();dialog('🐿️ りすのポポ','「村と森に ひかる星たねを ３つ おとしちゃった。✨を見つけたら ひろってね！」<br><strong>星たね　'+s.finds.length+' / 3</strong>') }break;
   case 'mote':
    if(!s.finds.includes(n)){ s.finds.push(n);save();field();dialog('✨ 星たねを ひろった！','りすのポポに とどけよう。<br><strong>星たね　'+s.finds.length+' / 3</strong>');}break;
   case 'shrine':
    dialog(symbol+' '+label,n%3===0?'ここには この土地の 番人が いる。シールドを ３まい わって、星のかけらを 手に入れよう。':'ルルの前に コウモリが あらわれた！ 九九のまほうで しょうぶしよう。','battle:'+n,n+'のだんで たたかう');break;
   case 'gate':
    if(!unlocked(n)){dialog('🔒 光のとびら','この道を ひらくには、'+(n===2?3:6)+'のだんの 番人を たおしてね。');}
    else dialog('🚪 '+lands[n].name+'へ','つぎの場所に いってみる？','travel:'+n,'この道を すすむ');break;
   case 'sign':dialog('🪧 '+label,storyLines[n-1].join('<br>'));break;
   case 'house':dialog('🏡 ルルの家','机の上に ママからの メモ。<br>「あわてなくて いいよ。まちがっても、もういっかい やってごらん。」');break;
   case 'fountain':dialog('⛲ 星のふんすい',s.ending?'水しぶきが 七色に光ってる。ルルが とりもどした 光だね。':'ふんすいに 星が うつっていない……。３つのかけらが そろうと、また光るみたい。');break;
   case 'toto':dialog('🐸 かえるのトト','「シールドは まちがえても もとにもどらないよ。ゆっくり考えて ケロ！」');break;
   case 'moon':dialog('🌙 月の見はり番','「答えが 多すぎるなと思ったら、『星のしずく』。１つ ちがう答えを けしてくれるよ。」');break;
  }
 }
 function travel(n){
  if(!lands[n]||!unlocked(n))return;const s=status(),last=s.zone;s.zone=n;
  const arrival=lands[n].things.find(x=>x[4]==='gate:'+last);
  s.pos=arrival&&n!==0?[arrival[0],arrival[1]]:lands[n].spawn.slice();save();field()
 }
 function moveAction(){
  const [x,y]=status().pos,[dx,dy]=dirs[facing];const o=at(x,y)||at(x+dx,y+dy);
  if(o)inspect(o);else{const q=document.querySelector('#quest-strip');q.textContent='近くに しらべる物は ないよ。マークを タップしてみよう。'}
 }
 function stats(){
  const l=levels();
  dialog('✦ ルルの成長', 'レベル <strong>'+l.level+'</strong>　経験値 '+l.xp+(l.ceil?' / 次は '+l.ceil:' ・ さいこうレベル')+'<br><br><strong>Lv.2　星のしずく</strong><br>バトルで、まちがいの選たくしを １つへらす。<br><strong>Lv.3　星のまもり</strong><br>そうびが はずれそうなとき、１回まもる。')
 }
 app.addEventListener('click',e=>{
  const b=e.target.closest('button[data-world]');if(!b||view!=='world')return;
  const [act,x,y]=b.dataset.world.split(':');
  if(act==='tile')go(+x,+y);else if(act==='move')step(x);else if(act==='action')moveAction();
  else if(act==='close')close();else if(act==='travel')travel(+x);else if(act==='stats')stats();
  else if(act==='battle'){close();choose('stage',+x)}
 });
 document.addEventListener('keydown',e=>{
  if(view!=='world'||e.altKey||e.ctrlKey||e.metaKey)return;
  const modal=document.querySelector('.field-dialog');
  if(modal){
   if(e.key==='Escape'){e.preventDefault();close()}
   else if(e.key==='Tab'){const btns=[...modal.querySelectorAll('button')],a=document.activeElement;if(e.shiftKey&&a===btns[0]){e.preventDefault();btns.at(-1).focus()}else if(!e.shiftKey&&a===btns.at(-1)){e.preventDefault();btns[0].focus()}}
   return
  }
  const d={ArrowUp:'up',ArrowLeft:'left',ArrowDown:'down',ArrowRight:'right'}[e.key];if(d){e.preventDefault();step(d)}
  else if(e.key===' '&&document.activeElement===document.body){e.preventDefault();moveAction()}
 });
 window.RPG={field,addXP,levels,lands,walk,shortest};
 restore();field();
})();
