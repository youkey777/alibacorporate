'use strict';
const CDN=window.YOMU_CDN||'movie/';
const Y=(e,ep,k,v)=>{try{window.YOMU&&window.YOMU.ev(e,ep,k,v)}catch{}};
// 動画で選ばれた道（第1話〜第14話。出た場所ごとに違う）
const ROUTES={youtube:'BAAAABBBABAAAA',tiktok:'ABAAABABAABBBB',instagram:'BBABBAABBBBAAB'};
const SITE={youtube:'YouTube',tiktok:'TikTok',instagram:'Instagram'};
const $=s=>document.querySelector(s), v=$('#film'),panel=$('#panel'),choice=$('#choose'),list=$('#list');
const key='mou-iikai.20261213.1', titles=['ここに、いる','冷めたコーヒー','ひとりじゃない','流しのマグカップ','おかえり','放送室の声','胸に抱くノート','となりの文集','並んで迎えた朝','いつもの廊下','計算、合ってたんだ','返事のかわりに'];
let S={seen:{},ends:{},paths:{},last:null},persistent=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{persistent=false}
let replay=false,loadingAt=[0,false],unlock;
let path='',result=false,cid=-1,beats=[],phase='home',epoch=0,held=0,stored=-1,mode='auto',prevPhase='',timer;

const speed=$('#speed');
let rate=[1,1.25,1.5,1.75,2].includes(S.rate)?S.rate:1;
speed.value=String(rate);
function applyRate(){
 v.preservesPitch=true;
 v.defaultPlaybackRate=rate;
 v.playbackRate=rate;
}
speed.onchange=()=>{rate=Number(speed.value);Y('speed',path.length+1,String(rate));S.rate=rate;applyRate();save();speed.blur()};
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

function toast(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2900)}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{if(persistent)toast('この環境では記録を保存できません');persistent=false}}
const step=p=>D.steps[[...p].reduce((i,c)=>i*2+(c==='A'?1:2),0)],node=p=>D.nodes[step(p)[1]],number=n=>String(n).padStart(2,'0');
let HS=false;
function enter(){if(!HS)try{history.pushState({y:1},'');HS=true}catch{}}
addEventListener('popstate',()=>{HS=false;if(!panel.hidden){const inPlay=phase!=='home'&&phase!=='end';closePanel();if(inPlay)enter();return}if(phase!=='home')home()});
function screen(id){if(id!=='home')enter();for(const name of ['home','end','player'])$('#'+name).hidden=id!==name;panel.hidden=true;syncMusic()}
function store(i){stored=i;if(replay)return;S.last={path,result,i,phase};stored=i;save()}
function home(){replay=false;epoch++;phase='home';v.pause();screen('home');$('#start').textContent=S.last&&S.last.phase!=='end'?'つづきから　　第'+(S.last.path.length+(S.last.result?0:1))+'話':'はじめる';if(!persistent)toast('この環境では記録を保存できません')}
function paint(){
 const ask=phase==='ask';choice.hidden=!ask;$('#foot').hidden=ask;$('#progress').hidden=ask;$('#auto').hidden=ask;
 $('#ep').textContent='第 '+number(path.length+(result?0:1))+' 話';
 $('#resumeAuto').hidden=ask||mode!=='manual'||!['play','hold'].includes(phase);
 $('#auto').textContent=phase==='hold'?'▶ 再生':mode==='auto'?'Ⅱ オート':'Ⅱ 停止';
 $('#state').textContent=phase==='hold'?'タップで次の声へ':phase==='loading'?'読み込み中':cid===0&&v.currentTime<8?'タップで声を止める':mode==='manual'?'一文ずつ進む':'';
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
 const token=++epoch;phase='loading';v.pause();screen('player');paint();stored=-1;
 v.onloadedmetadata=()=>{if(token!==epoch)return;v.onloadedmetadata=null;
 if(stop||document.hidden)hold(i,true);else play(i)};
 v.onerror=()=>{if(!['loading','hold','play'].includes(phase))return;epoch++;phase='error';$('#state').textContent='タップで読み直す';toast('動画ファイルを確認してください')};
 v.src=CDN+D.files[cid]+'.mp4';v.load()
}
function ask(p){
 replay=false;clearTimeout(unlock);
 $('#A').disabled=$('#B').disabled=true;
 unlock=setTimeout(()=>{$('#A').disabled=$('#B').disabled=false},440);
 ++epoch;v.pause();path=p;result=false;cid=step(p)[2];beats=D.beats[cid];phase='ask';screen('player');
 const [title,a,b]=node(p);S.paths[p]=1;
 $('#choose h2').textContent=title;
 [a,b].forEach(({h,a},i)=>{const c=i?'B':'A';$('#'+c).innerHTML='<i>'+c+'</i><div>'+h+(a?'<small>'+a+'</small>':'')+'</div>'});
 const src=CDN+D.files[cid]+'.mp4';
 if(v.getAttribute('src')!==src){v.onloadedmetadata=()=>{if(phase==='ask')v.currentTime=beats.at(-1)[0]+.05};v.src=src;v.load()}
 paint();store(beats.length-1)
}
function ending(){
 phase='end';v.pause();const id=step(path)[1],n=+id.slice(1);S.ends[id]=path;store(0);screen('end');Y('ending',14,id,path);links();$('#end').style.pointerEvents='none';setTimeout(()=>$('#end').style.pointerEvents='',1000);
 $('#number').textContent='結末　'+number(n)+' ／ 12';$('#end h2').textContent=titles[n-1];$('#total').textContent='見つけた結末　'+Object.keys(S.ends).length+' ／ 12';
}
function finish(){
 if(!['play','hold'].includes(phase))return;
 S.seen[cid]=1;save();
 if(result&&!replay)Y('ep_end',path.length,path.at(-1),D.files[cid].includes('_ok_')?'ok':'ng');
 if(!result)ask(path);else if(path.length===14)ending();else begin(path)
}
function tap(){
 if(!panel.hidden)return;
 if(phase==='play')hold();else if(phase==='hold')play(held+1);else if(phase==='error')begin(path,result,Math.max(stored,loadingAt[0]),false,replay)
}
function tick(){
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
$('#resumeAuto').onclick=()=>{mode='auto';if(phase==='hold')play(held+1);else paint()};
$('#tap').onclick=tap;
$('#review').onclick=()=>{if(phase==='ask')begin(path,false,beats.length-1,true)};
$('#auto').onclick=()=>{if(phase==='play')hold();else if(phase==='hold'){play(held)}};
$('#next').onclick=()=>{if(phase==='play'||phase==='hold')play((phase==='hold'?held:current())+1)};
$('#back').onclick=()=>{if(!['play','hold'].includes(phase))return;
 const i=phase==='hold'?held:current();if(i>0)hold(i-1,true);else if(result)ask(path.slice(0,-1));else if(path)begin(path,true,D.beats[step(path)[0]].length-1,true);else hold(0,true)};
for(const c of ['A','B'])$('#'+c).onclick=()=>{if(phase==='ask'&&panel.hidden){Y('choice',path.length+1,c,path);begin(path+c,true)}};
$('#start').onclick=()=>{Y('start',0);const l=S.last;if(!l||l.phase==='end')begin();else if(l.phase==='ask')ask(l.path);else begin(l.path,l.result,l.i,l.phase==='hold')};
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
 b.onclick=()=>{if(![collection,chapters,help].includes(fn))panel.hidden=true;fn()};list.append(b)
}
function note(s){const t=document.createElement('div');t.className='note';t.textContent=s;list.append(t)}
function chapters(){
 showPanel('話を選ぶ');entry('最初から','第1話を再生',()=>begin(),'見つけた結末と分かれ道は残ります');
 const paths=Object.keys(S.paths).sort((a,b)=>b.length-a.length||a.localeCompare(b));
 if(!paths.length)note('選択肢まで進むと、ここからその場面に戻れます。');
 for(const p of paths){
 const [title,a,b]=node(p);
 entry('第 '+number(p.length+1)+' 話　'+(p||'始まり'),title,()=>ask(p),'分かれ道へ　／　'+a.h+' ・ '+b.h);
 if(p)entry('この話を見直す','直前の選択の結果から再生',()=>begin(p,true))
 }
}
let pickSite='';
function jump(){
 if(!pickSite){Y('start',0);Y('jump',0)}
 showPanel('動画で見た人へ');
 const src=(window.YOMU||{}).src,site=SITE[pickSite]?pickSite:SITE[src]?src:'youtube',route=ROUTES[site];
 note('動画の第1話から第14話までの分かれ道です。動画で選ばれなかった方を選ぶと、別の話になります。先の話の題が見えます。');
 const sw=document.createElement('div');sw.className='sites';sw.innerHTML='<small>どこの動画を見ましたか</small>'+Object.keys(SITE).map(k=>'<button data-k="'+k+'"'+(k===site?' class="on"':'')+'>'+SITE[k]+'</button>').join('');
 sw.querySelectorAll('button').forEach(b=>b.onclick=()=>{pickSite=b.dataset.k;jump()});list.append(sw);
 for(let i=14;i>=1;i--){
 const p=route.slice(0,i-1),[title,a,b]=node(p),c=route[i-1];
 entry('第 '+number(i)+' 話','<em>'+title+'</em>',()=>{Y('jump',i,c==='A'?'B':'A');ask(p)},'動画で選ばれたのは　'+c+'「'+(c==='A'?a.h:b.h)+'」');
 }
}
function links(){
 const src=(window.YOMU||{}).src,site=SITE[src]?src:'youtube';
 const u={youtube:'https://www.youtube.com/@futsuunomainichi',tiktok:'https://www.tiktok.com/@futsuunohi_kowai',instagram:'https://www.instagram.com/futsuunomainichi/'}[site];
 $('#more').innerHTML='<a data-f="tasukete" href="../tasukete/?utm_source=moii_game&utm_medium=game">たすけてチャットを遊ぶ</a><a data-f="'+site+'" href="'+u+'" target="_blank" rel="noopener">動画を見る（'+SITE[site]+'）</a>';
 $('#more').querySelectorAll('a').forEach(a=>a.onclick=()=>Y('follow',null,a.dataset.f))
}
function collection(){
 showPanel('結末の記録');note('見つけた結末は、ここからもう一度再生できます。');
 titles.forEach((t,i)=>{const p=S.ends['Z'+number(i+1)];entry('結末 '+number(i+1),p?t:'未発見',p?()=>begin(p,true,0,false,true):null,p?'もう一度見る':'')})
}
function help(){
 showPanel('遊び方');
 note('声に合わせて物語が進みます。画面を一度押すと声と映像が止まり、今の文をゆっくり読めます。もう一度押すと次のせりふから声が戻ります。');
 note('同じせりふを聞き直すときは右上の「再生」を押します。画面下の「戻る」で前の文に戻れます。');
 note('目次で「一文ごとに止める」を選ぶと、一文ごとに待ちます。右上の「自動に戻す」で続けて再生できます。');
 note('画面上の「倍」で声と動画の速さを選べます。自分で読む間や選ぶ間も、音楽は元の速さで流れます。');
 note('二択では時間は進みません。どちらかを選ぶと、その後の出来事が変わります。');
 note('同じ端末の同じブラウザに進み具合を保存します。「話を選ぶ」から通った分かれ道に戻れます。');
 note('この物語はフィクションです。実在の人物・団体とは関係ありません。');
 const t=document.createElement('div');t.className='note';t.innerHTML='BGM: かずち（OpenTracks）　効果音: 効果音ラボ<br><a href="https://www.aliba.online/policies/privacy/" target="_blank" rel="noopener">遊ばれ方を、名前なしで記録しています</a><br>© 合同会社aliba';list.append(t);
}
function menu(){
 showPanel('目次');
 if(phase==='ask')entry('選択の前に','この話を最初から',()=>begin(path));
 if(phase==='hold'){
 entry('第 '+number(path.length+(result?0:1))+' 話','この場面を最初から',()=>begin(path,result,0,false,replay));
 if(S.seen[cid])entry('既読','この場面を飛ばす',finish);
 entry('読み方',mode==='auto'?'一文ごとに止める':'自動で進める',()=>{mode=mode==='auto'?'manual':'auto';play(held)})
 }
 entry('選んだ道','話を選ぶ',chapters);entry('全十二種','結末の記録',collection);entry('操作','遊び方',help);entry('記録して戻る','タイトルへ',home)
}
$('#menu').onclick=menu;$('#close').onclick=closePanel;$('#chapters').onclick=$('#rewind').onclick=chapters;$('#collection').onclick=collection;$('#help').onclick=help;
$('#jump').onclick=()=>{pickSite='';jump()};$('#again').onclick=()=>{Y('redo',14);ask(path.slice(0,-1))};$('#return').onclick=home;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='play'){const last=S.last;hold();S.last=last;save()}});
document.addEventListener('keydown',e=>{if(e.repeat||e.target===speed)return;if(e.key==='Escape'){if(!panel.hidden)closePanel();else if(!$('#player').hidden)menu()}if(!panel.hidden)return;if(e.code==='Space'&&['hold','play'].includes(phase)){e.preventDefault();tap()}if(phase==='ask'&&['a','b'].includes(e.key.toLowerCase()))$('#'+e.key.toUpperCase()).click()});
home();tick();

