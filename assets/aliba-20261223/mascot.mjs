// One coordinate system for touch, mouse, animated jumps and the screen in the photograph.
export function mountMascot(hero, motion) {
  const stage = hero.querySelector('.kv-stage');
  const actor = stage.querySelector('.kv-character');
  const pad = stage.querySelector('.kv-pad');
  const phone = hero.querySelector('.kv-phone');
  const box = hero.querySelector('.kv-visual');
  const copy = hero.querySelector('.kv-text');
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const mix = (a,b,t) => a+(b-a)*t;
  let spot, drag, frame, timer, visible=false, ready=false, step=0;
  let docked=true, first=true, lastMouse, lastTouch=0;
  let W,H,size;
  function measure(){
    W=stage.clientWidth; H=stage.clientHeight;
    size=actor.offsetWidth;
  }
  function center(el) {
    const r=el.getBoundingClientRect(), b=stage.getBoundingClientRect();
    return {x:r.left+r.width/2-b.left,y:r.top+r.height/2-b.top};
  }
  function home(){
    const c=center(phone);
    const w=phone.offsetWidth * box.getBoundingClientRect().width / box.offsetWidth;
    return {x:c.x+w*.026, y:c.y+w*.122, s:w*.735/size, a:-11.6};
  }
  function byPhone(x,y) {
    const c=center(phone), dx=x-c.x,dy=y-c.y;
    return Math.abs(dx*.98-dy*.201)<phone.offsetWidth*.54+7 &&
           Math.abs(dy*.98+dx*.201)<phone.offsetHeight*.54+6;
  }
  // スマホは写真の下に文字があるので、動く範囲を写真の中にする
  const small=matchMedia('(max-width:1023px)');
  function field() {
    if(!small.matches) return [0,H];
    const v=box.getBoundingClientRect(), b=stage.getBoundingClientRect();
    const c=copy.getBoundingClientRect();   // 文字が写真に入っている幅では、文字の下から
    return [(c.top<v.bottom-10?c.bottom:v.top)-b.top,v.bottom-b.top];
  }
  function limit(x,y) {
    const [top,end]=field();
    return {x:clamp(x,size*.57,W-size*.57),y:clamp(y,top+size*.59,end-size*.64),s:1,a:0};
  }
  function paint(p) {
    spot=p;
    actor.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) translate(-50%,-50%) rotate('+p.a+'deg) scale('+p.s+')';
  }
  function park(p) {
    pad.hidden=docked;
    phone.setAttribute('aria-label',docked?'スマホからアリバちゃんを出す':'スマホにアリバちゃんを戻す');
    if(!docked) {
      pad.style.left=p.x+'px';
      pad.style.top=(p.y+size*.49)+'px';
    }
    actor.setAttribute('aria-label',docked?'アリバちゃんをスマホから飛び出させる':'アリバちゃんを跳ねさせる。ドラッグまたは矢印キーで移動、ホームキーでスマホへ戻る');
  }
  function schedule(delay=1850) {
    clearTimeout(timer);
    if(!ready||!visible||document.hidden||motion.matches||drag||frame||docked&&!first) return;
    timer=setTimeout(()=>hop(),delay);
  }
  function land(p) {
    frame=0;
    paint(p);
    stage.dataset.state=docked?'inside':'landed';
    park(p);
    if(!motion.matches && !docked) {
      pad.animate([{opacity:.2,scale:'.45'},{opacity:1,scale:'1.22',offset:.42},{scale:'1'}],{duration:310});
      actor.firstElementChild.animate([{scale:'1.13 .85'},{scale:'.96 1.05',offset:.58},{scale:'1'}],{duration:270});
    }
    if(lastMouse) look(lastMouse);
    schedule(stage.dataset.jump==='auto'?1450+Math.random()*800:3300);
  }
  function fly(end,kind) {
    clearTimeout(timer);cancelAnimationFrame(frame);
    const start=spot, entering=kind==='return', launch=docked&&!entering;
    first=false;
    docked=entering;
    stage.dataset.jump=kind;
    stage.dataset.state=entering?'returning':launch?'launching':'jumping';
    pad.hidden=true;
    phone.classList.remove('is-near');
    if(motion.matches) return land(end);
    const dist=Math.hypot(end.x-start.x,end.y-start.y);
    const duration=entering?420:launch?810:clamp(360+dist*.58,420,840);
    const arc=Math.min(Math.max(0,Math.min(start.y,end.y)-size*.58),launch?size*1.7:entering?size*.42:Math.min(size*1.4,dist*.26+size*.62));
    const t0=performance.now();
    if(launch) phone.animate([{filter:'brightness(1)'},{filter:'brightness(1.65)'},{filter:'brightness(1)'}],{duration:460});
    function draw(now){
      const u=clamp((now-t0)/duration,0,1);
      if(u===1) return land(entering?home():end);
      const t=entering?1-(1-u)**2:u*u*(3-2*u);
      const rise=Math.sin(Math.PI*u);
      const dest=entering?home():end;
      const s=mix(start.s,dest.s,t)+(launch?.42:.055)*rise;
      const top=size*.55*s;
      paint({x:clamp(mix(start.x,dest.x,t),top,W-top),y:clamp(mix(start.y,dest.y,t)-arc*rise,top,H-top),
        s,a:mix(start.a,dest.a,t)+Math.sign(dest.x-start.x)*rise*(launch?20:10)});
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  }
  // Automatic jumps visit the whole photograph, keeping the text readable at rest.
  const stops=[[.77,.36],[.84,.72],[.47,.77],[.24,.82],[.17,.25],[.55,.16],[.87,.44],[.55,.83],[.17,.52]];
  function hop(kind='auto'){
    if(!ready||drag||!stage.clientWidth) return;
    const bounds=stage.getBoundingClientRect(), [top,end]=field();
    const mobile=small.matches;
    const r=copy.getBoundingClientRect();
    for(let k=0;k<stops.length;k++){
      const [x,y]=stops[step++%stops.length];
      const p=limit(W*x,top+(end-top)*y);
      if(Math.hypot(spot.x-p.x,spot.y-p.y)<size*1.24||byPhone(p.x,p.y)) continue;
      if(!mobile&&p.x+size*.55>r.left-bounds.left&&p.x-size*.55<r.right-bounds.left&&p.y+size*.56>r.top-bounds.top&&p.y-size*.56<r.bottom-bounds.top) continue;
      fly(p,kind);return;
    }
    fly(limit(W*.84,H*.72),kind);
  }
  function local(e){
    const b=stage.getBoundingClientRect();
    return {x:e.clientX-b.left,y:e.clientY-b.top};
  }
  function look(e){
    if(motion.matches||drag||!spot||docked) return;
    const p=local(e), x=clamp((p.x-spot.x)/(size*2),-1,1);
    actor.style.setProperty('--lean',x*9+'deg');
    actor.style.setProperty('--nod',clamp((p.y-spot.y)/size,-1,1)*3+'px');
  }
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){lastMouse=e;look(e)}});
  hero.addEventListener('pointerleave',()=>{lastMouse=null;actor.style.removeProperty('--nod');actor.style.setProperty('--lean','0deg')});
  // 写真の端末を押すと、ジャンプ中も途中から戻れる
  function togglePhone(){
    if(!ready || drag) return;
    if(docked) hop('tap');
    else fly(home(),'return');
  }
  phone.addEventListener('click',togglePhone);
  hero.addEventListener('click',e=>{
    if(!ready||e.target.closest('a,button')||drag||performance.now()-lastTouch<80) return;
    const p=local(e);
    if((docked||phone.matches('button'))&&byPhone(p.x,p.y)) togglePhone();
    else fly(limit(p.x,p.y),'tap');
  });
  actor.addEventListener('pointerdown',e=>{
    if(!ready||!e.isPrimary||e.button!==0||drag)return;
    clearTimeout(timer);cancelAnimationFrame(frame);frame=0;
    actor.setPointerCapture(e.pointerId);
    const p=local(e);
    drag={id:e.pointerId,start:p,dx:spot.x-p.x,dy:spot.y-p.y,moved:false};
    e.preventDefault();
  });
  actor.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const p=local(e);
    if(!drag.moved && Math.hypot(p.x-drag.start.x,p.y-drag.start.y)<5) return;
    drag.moved=true;docked=first=false;
    stage.dataset.state='dragging';pad.hidden=true;
    const target=limit(p.x+drag.dx,p.y+drag.dy);
    phone.classList.toggle('is-near',byPhone(target.x,target.y)||byPhone(p.x,p.y));
    paint({...target,a:-5});
  });
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    const moved=drag.moved,near=phone.classList.contains('is-near');
    drag=null;lastTouch=performance.now();
    if(actor.hasPointerCapture(e.pointerId))actor.releasePointerCapture(e.pointerId);
    if(!moved&&e.type==='pointerup') hop('tap');
    else if(near||docked) fly(home(),'return');
    else fly(limit(spot.x,spot.y+size*.15),'drop');
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])actor.addEventListener(name,release);
  actor.addEventListener('click',e=>{if(!e.detail&&performance.now()-lastTouch>350)hop('tap')});
  actor.addEventListener('keydown',e=>{
    if(!ready||drag)return;
    const moves={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    if(e.key==='Home'){e.preventDefault();fly(home(),'return')}
    if(moves[e.key]){
      e.preventDefault();const [x,y]=moves[e.key];
      fly(limit(spot.x+x*size,spot.y+y*size),'key');
    }
  });
  function layout() {
    const oldW=W,oldH=H;
    if(!stage.clientWidth) return;
    measure();
    if(!ready||!W||!H||drag)return;
    cancelAnimationFrame(frame);frame=0;
    const p=docked?home():limit(spot.x*W/(oldW||W),spot.y*H/(oldH||H));
    paint(p);park(p);stage.dataset.state=docked?'inside':'landed';
    schedule(first?1050:1850);
  }
  const sizing=new ResizeObserver(layout);
  for(const item of [stage,actor,phone,box])sizing.observe(item);
  box.querySelector('picture img').addEventListener('load',()=>requestAnimationFrame(layout));
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;schedule(first?1050:1850);
  }).observe(hero);
  document.addEventListener('visibilitychange',()=>schedule(first?1050:1850));
  motion.addEventListener('change',layout);
  function track(){
    if(ready&&docked&&!drag&&!frame&&W) paint(home());
  }
  Promise.all([box.querySelector('picture img'),phone.querySelector('img'),actor.querySelector('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{
    ready=true;layout();stage.style.visibility='visible';phone.classList.add('is-ready');
  });
  return track;
}
