'use strict';
// もういいかい（ブラウザ公開版。2026-12-31〜 このファイルを直接直す。index.html の {{HEAD}} は make_site.py が入れる）
const CDN=window.YOMU_CDN||'movie/';
const Y=(e,ep,k,v)=>{try{window.YOMU&&window.YOMU.ev(e,ep,k,v)}catch{}};
const SITE={youtube:'YouTube',tiktok:'TikTok',instagram:'Instagram'};
const $=s=>document.querySelector(s), v=$('#film'),panel=$('#panel'),choice=$('#choose'),list=$('#list');
const titles=['ここに、いる','冷めたコーヒー','ひとりじゃない','流しのマグカップ','おかえり','放送室の声','胸に抱くノート','となりの文集','並んで迎えた朝','いつもの廊下','計算、合ってたんだ','返事のかわりに'];
const step=p=>D.steps[[...p].reduce((i,c)=>i*2+(c==='A'?1:2),0)],node=p=>D.nodes[step(p)[1]],number=n=>String(n).padStart(2,'0');
// ---------- 記録 ----------
// last＝今いる所 / prevs＝「ここから戻る」の前にいた所（新しい順に PREVS まで） / paths＝着いたことのある分かれ道 / ends＝見つけた結末 / seen＝最後まで見た場面（動画の名前）
const isPath=p=>typeof p==='string'&&/^[AB]{0,14}$/.test(p);
function place(l){
 if(!l||typeof l!=='object'||!isPath(l.path))return null;
 const phase=['play','hold','ask','end'].includes(l.phase)?l.phase:'play',result=phase!=='ask'&&!!l.result&&l.path.length>0;
 if(l.path.length===14&&!result)return null;   // 14回選んだ後に、選ぶ画面は無い
 return{path:l.path,result,i:Math.max(0,Math.floor(Number(l.i))||0),phase:phase==='end'&&l.path.length<14?'play':phase}
}
const PREVS=14;   // 戻る前にいた所を覚える数。3つだと、4回選び直した時に最初の読みかけが消えた（2027-01-01 点検5回目）
function norm(o,loose){
 const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),obj=x=>isO(x)?x:{},now=o.v>=2;
 if(!loose){   // 一部でも壊れていたら使わず、控えから戻す
  if(!isO(o.paths)||!isO(o.ends)||!isO(o.seen))return null;
  if(now&&(Object.keys(o.paths).some(p=>!isPath(p)||p.length>13)||(o.last&&!place(o.last))))return null
 }
 const R={v:2,seen:{},ends:{},paths:{},last:place(o.last),prevs:(Array.isArray(o.prevs)?o.prevs:[o.prev]).map(place).filter(Boolean).slice(0,PREVS),rate:[1,1.25,1.5,1.75,2].includes(o.rate)?o.rate:1,mode:o.mode==='manual'?'manual':'auto'};
 for(const k in obj(o.seen)){const f=/^\d+$/.test(k)?D.files[k]:k;if(f&&FILES.has(f))R.seen[f]=1}
 for(const p in obj(o.paths))if(isPath(p)&&p.length<14)R.paths[p]=1;
 for(const[id,p]of Object.entries(obj(o.ends)))if(isPath(p)&&p.length===14&&step(p)[1]===id)R.ends[id]=p;
 // 前の版で途中の話へ先に飛んだ人は、自分で通った所の続きへ戻す（見つけた結末はそのまま）
 if(!now){
  if(R.last&&!reach(R.last.path,R.paths)){let q='';if(R.paths[''])for(const p of Object.keys(R.paths))if(p.length>q.length&&reach(p,R.paths))q=p;   // つながっている道の、いちばん先
  if(!q)while(q.length<R.last.path.length&&R.paths[q])q=R.last.path.slice(0,q.length+1);if(!R.paths[q]&&q)q=q.slice(0,-1);R.last=R.paths['']?{path:q,result:false,i:0,phase:'ask'}:null}
  for(const p of Object.keys(R.paths).sort((a,b)=>a.length-b.length))if(!reach(p,R.paths))delete R.paths[p]   // 第1話からつながらない道は並べない
 }
 const arr=l=>l&&l.phase==='ask'&&!R.paths[l.path]?{...l,phase:'play',i:0}:l;R.last=arr(R.last);R.prevs=R.prevs.map(arr);   // 着いていない分かれ道は開かない
 return R
}
const FILES=new Set(D.files);
// 第1話から順に、自分で通ってきた所か
function reach(p,paths){for(let i=0;i<p.length;i++)if(!paths[p.slice(0,i)])return false;return true}
// クッキーに入れる控え（短くする。道は A・B を2進数と見て36進数に縮める）: 今いる所.前にいた所.結末の道.ほかに通った道.速さと読み方.番号3つ
const z=p=>parseInt('1'+[...p].map(c=>c==='A'?0:1).join(''),2).toString(36),uz=t=>[...parseInt(t,36).toString(2).slice(1)].map(c=>c==='0'?'A':'B').join('');
const P1=l=>l?[z(l.path),l.result?1:0,l.i,l.phase[0]].join('-'):'0';
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function pack(o,pos){
 const ends=Object.values(o.ends),has=new Set(),add=p=>{for(let i=0;i<=p.length;i++)has.add(p.slice(0,i))},l=o.last&&pos&&pos.path===o.last.path&&!!pos.result===o.last.result?place(pos):o.last;
 const own=p=>reach(p,o.paths);   // 前の版で飛んで見た結末は、通った道に数えない
 ends.filter(own).forEach(add);[l,...o.prevs].filter(Boolean).forEach(l=>{if(l.phase==='ask')add(l.path);else if(l.path)add(l.path.slice(0,-1))});
 const rest=[];let n=0;for(const p of Object.keys(o.paths).sort((a,b)=>b.length-a.length))if(!has.has(p)){const t=z(p);rest.push(t);n+=t.length+1;add(p)}
 // 道がとても多い時は、16383か所を1つずつ○×で並べる方が短い
 let far=rest.join('-')||'0';if(n>2600){far='B';const at=i=>{const p=(i+1).toString(2).slice(1);return o.paths[[...p].map(c=>c==='0'?'A':'B').join('')]?1:0};for(let i=0;i<16383;i+=6){let v=0;for(let j=0;j<6;j++)v=v*2+(i+j<16383?at(i+j):0);far+=B64[v]}}
 return['3',P1(l),o.prevs.map(P1).join('_')||'0',ends.map(p=>z(p)+(own(p)?'':'_')).join('-')||'0',far,Math.round(o.rate*100)+(o.mode==='manual'?'m':'a'),o.era,o.run,o.n].join('.')
}
function unpack(t){
 const[v,l,b,e,r,rate,era,run,n]=t.split('.');if(v!=='3')return null;
 const o={v:2,seen:{},ends:{},paths:{},rate:parseInt(rate)/100,mode:rate.endsWith('m')?'manual':'auto',era:+era,run:+run,n:+n},PH={p:'play',h:'hold',a:'ask',e:'end'};
 const add=(p,all)=>{for(let i=0;i<p.length+(all?1:0);i++)o.paths[p.slice(0,i)]=1},see=i=>{if(i>=0)o.seen[D.files[i]]=1};
 const one=x=>{if(x==='0')return null;const[p,res,i,ph]=x.split('-'),q=uz(p);add(q,ph==='a');if(q&&res!=='1')see(step(q)[0]);return{path:q,result:res==='1',i:+i,phase:PH[ph]}};
 o.last=one(l);o.prevs=b==='0'?[]:b.split('_').map(one);
 if(e!=='0')for(const x of e.split('-')){const p=uz(x.replace('_',''));o.ends[step(p)[1]]=p;see(step(p)[0]);if(!x.endsWith('_'))add(p)}
 if(r[0]==='B'){for(let i=0;i<16383;i++)if(B64.indexOf(r[1+Math.floor(i/6)])>>(5-i%6)&1)o.paths[[...(i+1).toString(2).slice(1)].map(c=>c==='0'?'A':'B').join('')]=1}
 else if(r!=='0')for(const x of r.split('-'))add(uz(x),true);
 for(const p in o.paths){see(step(p)[2]);if(p)see(step(p)[0])}   // 着いた分かれ道の手前は、見終えている
 return{o,pos:null}
}
const ST=window.YOMU_SAVE('mou-iikai.20261213.1',norm,{g:'m',pack,unpack,empty:{v:2,seen:{},ends:{},paths:{}},merge:(a,b)=>{for(const k of['seen','ends','paths'])a[k]={...b[k],...a[k]}}});
let S=ST.read(),look=false,sig='',era=S.era;   // era＝やり直した回数（別の画面に残った古い道から、記録が混ざるのを防ぐ）
const upd=fn=>S=ST.update(fn);
ST.onfail=()=>toast('このブラウザでは、続きを保存できません',6000);
// 別の画面で「はじめからやり直す」が押されていたら、この画面に残った古い道を閉じる（true＝閉じた）
function gone(){
 S=ST.read();if(S.era===era)return false;era=S.era;
 const show=phase!=='home'||!panel.hidden;home();if(show)toast('ほかの画面で、はじめからになりました');return true
}
let turn=S.run;   // この画面が知っている「選んだ回数」。別の画面で先に選ばれたら、この画面からは続きを書かない
ST.watch(()=>{if(gone())return;rate=S.rate;speed.value=String(rate);applyRate();if(phase==='home'){turn=S.run;label();if(!panel.hidden)closePanel()}});
// 今いる所。細かい位置は別の入れ物にあり、使えなければ本体の記録から
function last(){const p=place(ST.pos()),l=S.last;return!l||!reach(l.path,S.paths)?null:p&&p.path===l.path&&p.result===l.result&&(p.phase!=='ask'||S.paths[p.path])?p:l}   // 細かい位置は、本体と同じ道のときだけ使う
let since=0,replay=false,loadingAt=[0,false],unlock;
let path='',result=false,cid=-1,beats=[],phase='home',epoch=0,held=0,stored=-1,mode=S.mode,prevPhase='',timer;

const speed=$('#speed');
let rate=S.rate;
speed.value=String(rate);
function applyRate(){
 v.preservesPitch=true;
 v.defaultPlaybackRate=rate;
 v.playbackRate=rate;
}
speed.onchange=()=>{rate=Number(speed.value);Y('speed',path.length+1,String(rate));upd(o=>{o.rate=rate});applyRate();speed.blur()};
v.addEventListener('loadedmetadata',applyRate);
applyRate();

// One looping source for the entire play session, independent of film seeks and rate.
let ctx,score,loadingMusic;
function syncMusic(){
 const wanted=phase!=='home'&&!document.hidden;
 if(!wanted){if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{});return}
 try{
  if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  if(score||loadingMusic)return;
  const bytes=Uint8Array.from(atob(D.music),ch=>ch.charCodeAt(0));
  loadingMusic=ctx.decodeAudioData(bytes.buffer).then(buffer=>{
   score=ctx.createBufferSource();score.buffer=buffer;score.loop=true;
   score.connect(ctx.destination);score.start();
   if(document.hidden||phase==='home')ctx.suspend().catch(()=>{});
  }).catch(()=>{loadingMusic=null;toast('音楽を読み込めませんでした')});
 }catch{toast('このブラウザでは音楽を再生できません')}
}
document.addEventListener('visibilitychange',syncMusic);
document.addEventListener('pointerup',()=>{if(ctx&&ctx.state!=='running')syncMusic()});

function toast(s,ms){clearTimeout(timer);const t=$('#toast');t.textContent=s;t.hidden=false;
 // 表紙では、題とボタンの間に出す（どちらの字も隠さない）
 t.style.bottom=!$('#home').hidden&&$('#panel').hidden?t.parentElement.getBoundingClientRect().bottom-$('#start').getBoundingClientRect().top+6+'px':'';timer=setTimeout(()=>$('#toast').hidden=true,ms||2900)}
let HS=false;
function enter(){if(!HS)try{history.pushState({y:1},'');HS=true}catch{}}
addEventListener('popstate',()=>{HS=false;if(!panel.hidden){const inPlay=phase!=='home';closePanel();if(inPlay)enter();return}if(phase!=='home')home()});
function screen(id){if(id!=='home')enter();for(const name of ['home','end','player'])$('#'+name).hidden=id!==name;panel.hidden=true;syncMusic()}
// 細かい位置は、最後に開いた画面だけが書く（同じ話を2つの画面で開いても、古い方が巻き戻さない）
function savePos(l,claim){const p=ST.pos();if(claim||!p||!p.own||p.own===ST.tab)ST.setPos({...l,own:ST.tab})}
// 進んだ所を残す。読み返し（replay）と、戻る先を見ているだけ（look）の間は、記録を動かさない
function store(i){
 stored=i;if(replay||look||S.run!==turn||S.era!==era)return;
 const l={path,result,i,phase};savePos(l);
 const g=path+'|'+result+'|'+(phase==='ask'||phase==='end'?phase:'');
 if(g!==sig){sig=g;upd(o=>{o.last=l;if(phase==='ask')o.paths[path]=1})}
}
function label(){
 rate=S.rate;speed.value=String(rate);applyRate();mode=S.mode;
 const l=last(),n=Object.keys(S.ends).length,fin=n>0&&(!l||l.phase==='end');
 $('#start').textContent=l&&l.phase!=='end'?'つづきから　　第'+(l.path.length+(l.result?0:1))+'話':fin&&n<12&&S.paths['']?'別の結末をさがす':fin?'第1話から':'はじめる';
 $('#found').textContent=n?'見つけた結末　'+n+' ／ 12':'無料　全14話　12の結末　音が出ます'
}
function home(){replay=look=false;S=ST.read();era=S.era;turn=S.run;sig='';epoch++;phase='home';v.pause();screen('home');label()}
function paint(){
 const ask=phase==='ask';choice.hidden=!ask;$('#foot').hidden=ask;$('#progress').hidden=ask;$('#auto').hidden=ask;
 $('#ep').textContent='第 '+number(path.length+(result?0:1))+' 話';
 $('#skip').hidden=ask||!['play','hold'].includes(phase)||!S.seen[D.files[cid]];
 $('#resumeAuto').hidden=ask||mode!=='manual'||!['play','hold'].includes(phase);
 $('#auto').textContent=phase==='hold'?'▶ 聞き直す':'Ⅱ 止める';
 $('#state').textContent=phase==='hold'?'タップで次の声へ':phase==='loading'?'読み込み中':phase==='error'?'タップで読み直す':cid===0&&v.currentTime<8?'タップで声を止める':mode==='manual'?'一文ずつ進む':look?'選び直しの前の見直し中':'';
}
function current(){let i=beats.length-1;while(i>0&&beats[i][0]>v.currentTime+.001)i--;return Math.max(0,i)}
function hold(i=current(),seek=false){
 epoch++;v.pause();phase='hold';held=i;
 if(seek||v.ended)v.currentTime=beats[i][0]+.04;
 paint();store(i)
}
function play(i){
 if(i>=beats.length){finish();return}
 const token=++epoch;phase='play';held=i;
 v.currentTime=beats[i][0]+.008;paint();store(i);
 applyRate();v.play().catch(e=>{if(token!==epoch)return;hold(i,true);toast('右上の再生を押してください')})
}
function begin(p='',res=false,i=0,stop=false,archive=false){
 replay=archive;loadingAt=[i,stop];
 path=p;result=res&&p.length>0;cid=step(p)[result?0:2];beats=D.beats[cid];
 if(cid<0||!beats.length){toast('動画を読み込めませんでした');return}
 if(!archive)Y('ep_start',p.length+(result?0:1),result?'after':'main',p);
 const token=++epoch;phase='loading';since=Date.now();v.pause();screen('player');paint();stored=-1;
 v.onloadedmetadata=()=>{if(token!==epoch)return;v.onloadedmetadata=null;
 if(stop||document.hidden)hold(i,true);else play(i)};
 v.onerror=broken;
 v.src=film(cid);v.load()
}
// 題は「　」や「、」の所で行を分ける（言葉の途中で折れないように）
const phr=t=>t.split(/　|(?<=[、。？！」])/).map(x=>'<span class="ph">'+x+'</span>').join('<wbr>');
const film=c=>CDN+D.files[c]+'.mp4?v=5';   // 字幕と絵を直した 12/31 の版（前の版を覚えているブラウザに、新しい方を読ませる）
function broken(){
 if(!['loading','hold','play'].includes(phase))return;
 loadingAt=[Math.max(stored,loadingAt[0]),false];epoch++;v.pause();phase='error';paint();toast('読み込めませんでした。画面を押すと、もう一度読み込みます');Y('neterr',path.length)
}
v.addEventListener('waiting',()=>{if(phase==='play'){since=Date.now();slow=true;$('#state').textContent='読み込み中'}});
v.addEventListener('playing',()=>{if(slow){slow=false;paint()}});
let slow=false,armT=0;
function ask(p){
 replay=false;clearTimeout(unlock);
 choice.classList.add('wait');armT=Date.now();unlock=setTimeout(()=>choice.classList.remove('wait'),1400);   // 続けて押している勢いで選ばせない
 ++epoch;v.pause();path=p;result=false;cid=step(p)[2];beats=D.beats[cid];phase='ask';screen('player');
 const [title,a,b]=node(p);
 $('#choose h2').innerHTML=phr(title);
 [a,b].forEach(({h,a},i)=>{const c=i?'B':'A';$('#'+c).innerHTML='<i>'+c+'</i><div>'+h+(a?'<small>'+a+'</small>':'')+'</div>'});
 const src=film(cid);
 if(v.getAttribute('src')!==src){v.onloadedmetadata=()=>{if(phase==='ask')v.currentTime=beats.at(-1)[0]+.05};v.src=src;v.load()}
 paint();store(beats.length-1)
}
// 結末の画面は、出てすぐと、前から続く連打の間は押せない（題を読む前に飛ばさない）
let endT=0;const guardEnd=()=>{endT=Date.now()};
$('#end').addEventListener('click',e=>{if(Date.now()-endT<1500||window.YOMU_MASH(endT)){e.stopPropagation();e.preventDefault()}},true);
function ending(){
 phase='end';v.pause();const id=step(path)[1],n=+id.slice(1);if(!replay&&gone())return;if(!replay)upd(o=>{o.ends[id]=path});store(0);screen('end');$('#again').hidden=!(S.paths[path.slice(0,-1)]&&reach(path.slice(0,-1),S.paths));Y('ending',14,id,replay?'replay':path);links();guardEnd();
 $('#number').textContent='結末　'+number(n)+' ／ 12';$('#end h2').textContent=titles[n-1];$('#total').textContent='見つけた結末　'+Object.keys(S.ends).length+' ／ 12';
}
function finish(){
 if(!['play','hold'].includes(phase))return;
 upd(o=>{o.seen[D.files[cid]]=1});
 if(result&&!replay)Y('ep_end',path.length,path.at(-1),D.files[cid].includes('_ok_')?'ok':'ng');
 if(!result)ask(path);else if(path.length===14)ending();else begin(path)
}
function tap(){
 if(!panel.hidden)return;
 if(phase==='play')hold();else if(phase==='hold')play(held+1);else if(phase==='error')begin(path,result,...loadingAt,replay)
}
function tick(){
 if((phase==='loading'||phase==='play'&&slow)&&Date.now()-since>20000){slow=false;broken()}
 if(phase==='play'&&v.readyState>=2&&!v.seeking){
 const i=current();
 if(window.YOMU){window.YOMU.alive();window.YOMU.at((path.length+(result?0:1))+'|'+(result?'結果':'本編')+'|'+Math.round(i/beats.length*100))}
 if(mode==='manual'&&held+1<beats.length&&v.currentTime>=beats[held+1][0]-.035)hold(held,true);
 else if(i!==stored){store(i);paint()}
 $('#progress i').style.transform='scaleX('+(v.currentTime/v.duration||0)+')'
 }
 requestAnimationFrame(tick)
}
v.onended=()=>{if(phase==='play'){if(mode==='manual')hold(beats.length-1,true);else finish()}};
$('#resumeAuto').onclick=()=>{mode='auto';upd(o=>{o.mode=mode});if(phase==='hold')play(held+1);else paint()};
$('#tap').onclick=tap;
$('#review').onclick=()=>{if(phase==='ask')begin(path,false,beats.length-1,true)};
$('#auto').onclick=()=>{if(phase==='play')hold();else if(phase==='hold'){play(held)}};
$('#next').onclick=()=>{if(phase==='play'||phase==='hold')play((phase==='hold'?held:current())+1)};
$('#back').onclick=()=>{if(!['play','hold'].includes(phase))return;
 const i=phase==='hold'?held:current();if(i>0)hold(i-1,true);else if(result){hold(0,true);toast('選んだ後は、目次の「ここから戻る」で分かれ道へ戻れます')}else if(path)begin(path,true,D.beats[step(path)[0]].length-1,true);else hold(0,true)};
for(const c of ['A','B'])$('#'+c).onclick=()=>{if(phase==='ask'&&panel.hidden)choose(c)};
function choose(c){
 if(Date.now()-armT<1400)return;
 if(window.YOMU_MASH(armT)){if(Date.now()-armT>2400)toast('いちど指を離してから、選んでください');return}
 if(gone())return;
 if(S.run!==turn){home();toast('ほかの画面で、先へ進んでいます。「つづきから」で、その続きへ');return}
 const p=path,back=look,l=last(),to={path:p+c,result:true,i:0,phase:'play'};look=false;
 upd(o=>{if(back&&l&&!(l.path===p&&!l.result))o.prevs=[l,...o.prevs.filter(x=>!(x.path===l.path&&x.result===l.result))].slice(0,PREVS);o.paths[p]=1;o.last=to;o.run++});turn=S.run;savePos(to,true);sig='';   // 動画を読み込む前に、選んだ道を残す
 Y('choice',p.length+1,c,back?'redo':p);if(back)Y('rewind',p.length+1,c,p);
 begin(p+c,true)
}
// 分かれ道へ戻る（12/31 本人『ここから戻るという機能を作って』）。選ぶまでは、今の続きは変わらない
function goBack(p){if(gone())return;replay=false;look=true;ask(p)}
function go(l){if(gone())return;replay=look=false;turn=S.run;if(l)savePos(l,true);if(!l||l.phase==='end')begin();else if(l.phase==='ask')ask(l.path);else begin(l.path,l.result,Math.min(l.i,D.beats[step(l.path)[l.result?0:2]].length-1))}
$('#start').onclick=()=>{Y('start',0);window.YOMU_PERSIST();S=ST.read();const l=last(),n=Object.keys(S.ends).length;if(n&&n<12&&(!l||l.phase==='end')&&S.paths[''])return chapters();go(l)};
function showPanel(title){
 if(panel.hidden){
 prevPhase=phase;
 if(phase==='play')hold();
 if(phase==='loading'){epoch++;v.pause()}
 }
 enter();panel.hidden=false;$('#panel h2').textContent=title;list.replaceChildren();list.scrollTop=0
}
function closePanel(){
 panel.hidden=true;
 if(prevPhase==='play'&&phase==='hold')play(held);
 else if(prevPhase==='loading'&&phase==='loading')begin(path,result,...loadingAt,replay)
}
function entry(label,txt,fn,sub=''){
 const b=document.createElement('button');b.className='entry';b.innerHTML='<span>'+label+'</span><strong>'+txt+'</strong>'+(sub?'<small>'+sub+'</small>':'');b.disabled=!fn;
 b.onclick=()=>{if(![collection,chapters,help,askReset].includes(fn))panel.hidden=true;fn()};list.append(b)
}
function note(s){const t=document.createElement('div');t.className='note';t.textContent=s;list.append(t)}
const did=(p,c)=>{const x=node(p)[c==='A'?1:2].h,f=D.files[step(p+c)[0]]||'';return'選んだ方　'+c+'「'+x+'」　'+(!(S.seen[f]||S.paths[p+c]||Object.values(S.ends).includes(p+c))?'続きが途中':f.includes('_ok_')?'切り抜けた':'まずいことになった')};
// もう片方を選んだことがあるか（12個の結末を集める手がかり。中身は出さない）
const other=(p,c)=>{const q=p+(c==='A'?'B':'A');return S.seen[D.files[step(q)[0]]]||S.paths[q]||Object.values(S.ends).includes(q)?'<br>もう片方も、見ました':'<br>もう片方は、まだ見ていません'};
function chapters(from){
 if(gone())return;showPanel('ここから戻る');
 const l=last(),now=typeof from==='string'?from:l?l.path:'',mine=[];
 for(let i=Math.min(now.length,13);i>=0;i--)if(S.paths[now.slice(0,i)])mine.push(now.slice(0,i));
 const again=()=>entry('はじめから','第1話から',()=>{const l=last();replay=false;look=!!l&&l.phase!=='end';turn=S.run;begin()},'最初の分かれ道で選ぶまでは、今の続きは変わりません');
 if(!mine.length){note('分かれ道まで進むと、ここからその場面に戻れます。');again();return}
 note('分かれ道に戻って、選び直せます。選ぶまでは、今の続きは変わりません。見つけた結末と通った道は、戻っても残ります。');
 for(const x of S.prevs)if(reach(x.path,S.paths)&&!(l&&x.path===l.path&&x.result===l.result))entry('戻る前にいた所','第'+(x.path.length+(x.result?0:1))+'話の続きへ',()=>{
  const t=x.phase==='end'?{...x,phase:'play',i:0}:x;upd(o=>{o.prevs=[l,...o.prevs.filter(y=>!(y.path===x.path&&y.result===x.result))].filter(Boolean).slice(0,PREVS);o.last=t;o.run++});savePos(t,true);go(t)
 },node(x.path.slice(0,x.result?-1:undefined).slice(0,13))[0]);
 for(const p of mine)entry('第 '+number(p.length+1)+' 話',phr(node(p)[0]),()=>goBack(p),now.length>p.length?did(p,now[p.length])+other(p,now[p.length]):'まだ選んでいません');
 const rest=Object.keys(S.paths).filter(p=>!now.startsWith(p)&&reach(p,S.paths)).sort((a,b)=>b.length-a.length||a.localeCompare(b));
 if(rest.length){const h=document.createElement('div');h.className='sub';h.textContent='前に通った、ほかの道';list.append(h)}
 for(const p of rest)entry('第 '+number(p.length+1)+' 話',phr(node(p)[0]),()=>goBack(p),(p?'第'+p.length+'話で　'+p.at(-1)+'「'+node(p.slice(0,-1))[p.at(-1)==='A'?1:2].h+'」を選んだ道':'はじまり'))
 again()
}
function links(){
 const src=(window.YOMU||{}).src,site=SITE[src]?src:'youtube';
 const u={youtube:'https://www.youtube.com/@futsuunomainichi',tiktok:'https://www.tiktok.com/@futsuunohi_kowai',instagram:'https://www.instagram.com/futsuunomainichi/'}[site];
 $('#more').innerHTML='<a data-f="tasukete" href="../tasukete/?utm_source=moii_game&utm_medium=game">「たすけてチャット」を遊ぶ</a><a data-f="'+site+'" href="'+u+'" target="_blank" rel="noopener">動画を見る（'+SITE[site]+'）</a>';
 $('#more').querySelectorAll('a').forEach(a=>a.onclick=()=>Y('follow',null,a.dataset.f))
}
function collection(){
 if(gone())return;showPanel('結末の記録');note('見つけた結末は、ここからもう一度再生できます。　'+Object.keys(S.ends).length+' ／ 12');
 titles.forEach((t,i)=>{const p=S.ends['Z'+number(i+1)];entry('結末 '+number(i+1),p?t:'まだ見つけていません',p?()=>{look=false;begin(p,true,0,false,true)}:null,p?'もう一度見る':'')})
}
function askReset(){
 showPanel('はじめからやり直す');note('第1話からになります。通った道と、見つけた結末が全部消えます。');note('分かれ道へ戻るだけなら、「ここから戻る」を使ってください。');
 entry('全部消して','はじめからやり直す',()=>{ST.keep();upd(o=>{o.seen={};o.ends={};o.paths={};o.last=null;o.prevs=[];o.era++});ST.setPos(null);Y('reset',0);home();toast('はじめからにしました')});entry('消さない','やめる',help)
}
function help(){
 showPanel('遊び方・設定');
 note('声に合わせて物語が進みます。画面を一度押すと声と映像が止まり、今の文をゆっくり読めます。もう一度押すと次のせりふから声が戻ります。');
 note('同じせりふを聞き直すときは、一度止めてから右上の「聞き直す」を押します。画面下の「戻る」で前の文に戻れます。');
 note('目次で「一文ごとに止める」を選ぶと、一文ごとに待ちます。右上の「自動に戻す」で続けて再生できます。');
 note('画面上の「1倍」で声と動画の速さを選べます。自分で読む間や選ぶ間も、音楽は元の速さで流れます。');
 note('二択では時間は進みません。どちらかを選ぶと、その後の出来事が変わります。');
 note('「ここから戻る」で、通った分かれ道に戻って選び直せます。戻っても、見つけた結末は残ります。');
 note('同じ端末の同じブラウザに進み具合を保存します。別のブラウザで開いたときや、ブラウザの履歴を消したときは、はじめからになります。');
 if(!ST.ok())note('いまは、続きを保存できていません。ブラウザの設定（プライベートブラウズなど）か、端末の空きを確かめてください。');
 note('この物語はフィクションです。実在の人物・団体とは関係ありません。');
 entry('記録','はじめからやり直す',askReset);
 const t=document.createElement('div');t.className='note small';t.innerHTML='BGM: かずち（OpenTracks）　効果音: 効果音ラボ<br>© 合同会社aliba　<a href="https://www.aliba.online/policies/privacy/" target="_blank" rel="noopener">プライバシーポリシー</a>';list.append(t);
}
function menu(){
 showPanel('目次');
 if(phase==='ask')entry('選択の前に','この話を最初から',()=>begin(path));
 if(phase==='hold'){
 entry('第 '+number(path.length+(result?0:1))+' 話','この場面を最初から',()=>begin(path,result,0,false,replay));
 if(S.seen[D.files[cid]])entry('既読','この場面を飛ばす',finish);
 entry('読み方',mode==='auto'?'一文ごとに止める':'自動で進める',()=>{mode=mode==='auto'?'manual':'auto';upd(o=>{o.mode=mode});play(held)})
 }
 if(phase==='ask')entry('読み方',mode==='auto'?'一文ごとに止める':'自動で進める',()=>{mode=mode==='auto'?'manual':'auto';upd(o=>{o.mode=mode});toast(mode==='auto'?'自動で進みます':'一文ごとに止まります')});
 entry('分かれ道','ここから戻る',chapters);entry('全十二種','結末の記録',collection);entry('操作','遊び方・設定',help);entry('もう1つの物語','「たすけてチャット」を遊ぶ',()=>{Y('follow',null,'tasukete');location.href='../tasukete/?utm_source=moii_game&utm_medium=game'});entry('続きは残ります','タイトルへ',home)
}
$('#menu').onclick=menu;$('#close').onclick=closePanel;$('#chapters').onclick=()=>chapters();$('#rewind').onclick=()=>chapters(path);$('#skip').onclick=()=>{if(['play','hold'].includes(phase)&&S.seen[D.files[cid]])finish()};$('#collection').onclick=collection;$('#help').onclick=help;
$('#again').onclick=()=>goBack(path.slice(0,-1));$('#other').onclick=()=>Y('follow',null,'tasukete');$('#return').onclick=home;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='play'){hold();if(!replay&&!look&&S.run===turn)savePos({path,result,i:held,phase:'play'})}});
document.addEventListener('keydown',e=>{if(e.repeat||e.target===speed||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;if(e.key==='Escape'){if(!panel.hidden)closePanel();else if(!$('#player').hidden)menu()}if(!panel.hidden)return;if(e.code==='Space'&&['hold','play'].includes(phase)){e.preventDefault();tap()}if(phase==='ask'&&['a','b'].includes(e.key.toLowerCase()))$('#'+e.key.toUpperCase()).click()});
home();tick();

