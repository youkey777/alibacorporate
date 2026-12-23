// Keep the burst behind the mascot and entirely inside the illustration.
export function setupSparkles(games,card,motion){
  const canvas=games.querySelector('.game-particles'), actor=card.querySelector('.logo-full');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  card.prepend(canvas);
  const colors=['#ff531a','#ffbc00','#0fc2d5','#ff468a','#a75ef8','#ff8618','#ffdd17'];
  const TAU=Math.PI*2, stars=Array.from({length:96},(_,i)=>({
    angle:i*2.39996,lag:(i%13)/60,path:.78+((i*7)%11)/20,color:colors[i%7],
    radius:i%6===0?13:i%3===0?7:3.8, type:i%5,dir:i%2?-1:1
  }));
  let visible=false,startTime=0,frame=0,w,h,r;
  function resize(){
    w=card.clientWidth;h=card.clientHeight;
    const d=Math.min(2,devicePixelRatio||1);
    canvas.width=w*d;canvas.height=h*d;
    ctx.setTransform(d,0,0,d,0,0);
    r=Math.min(w*.45,h*.55);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,w,h);canvas.dataset.state='idle';
  }
  function star(x,y,radius,s,theta){
    ctx.save();ctx.translate(x,y);ctx.rotate(theta);
    ctx.fillStyle=s.color;ctx.strokeStyle='white';ctx.lineWidth=1.7;
    if(s.type<2)ctx.fillRect(-radius*.5,-radius*.8,radius,radius*1.6);
    else{
      ctx.beginPath();
      const n=s.type===2?5:4;
      for(let i=0;i<n*2;i++){
        const a=i*Math.PI/n,rad=radius*(i%2===0?1:.37);
        ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);
      }
      ctx.closePath();ctx.fill();if(radius>5)ctx.stroke();
    }
    ctx.restore();
  }
  function draw(now){
    const t=(now-startTime)/2550;
    if(t>1||!visible||motion.matches)return stop();
    ctx.clearRect(0,0,w,h);
    ctx.save();ctx.translate(w/2,h/2);
    const unit=Math.min(1.6,r/158);
    if(t<.64)for(const s of stars){
      const p=(t-s.lag)/.44;
      if(p<0||p>1)continue;
      const a=s.angle+s.dir*p*2.7;
      const distance=r*(1.42*s.path*(1-p)+.26);
      const x=Math.cos(a)*distance,y=Math.sin(a)*distance*.83;
      ctx.globalAlpha=Math.min(1,p*7,(1-p)*5);
      if(s.radius>=7){
        ctx.beginPath();ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+y*s.dir*.19,y-x*s.dir*.19,Math.cos(a-s.dir*.4)*(distance+r*.19),Math.sin(a-s.dir*.4)*(distance+r*.19)*.83);
        ctx.lineCap='round';ctx.strokeStyle='#ffffffe0';ctx.lineWidth=5*unit;ctx.stroke();
        ctx.strokeStyle=s.color;ctx.lineWidth=2*unit;ctx.stroke();
      }
      star(x,y,unit*s.radius,s,a*1.5);
    }
    if(t>.48){
      const q=(t-.48)/.52;
      ctx.globalAlpha=Math.max(0,1-q*2);
      for(let j=0;j<2;j++){
        ctx.strokeStyle=j?'#fff':'#ffb308';ctx.lineWidth=(j?6:15)*unit;
        ctx.beginPath();ctx.arc(0,0,(.18+q*2.8+j*.08)*r,0,TAU);ctx.stroke();
      }
      for(const s of stars){
        const p=(q-s.lag*.48)/.9;
        if(p<=0||p>=1)continue;
        const radial=r*(.22+(1-(1-p)**3)*s.path);
        const x=Math.cos(s.angle)*radial, y=Math.sin(s.angle)*radial*.81+r*.32*p*p;
        ctx.globalAlpha=Math.min(1,5*p,3*(1-p));
        star(x,y,s.radius*unit*1.12,s,s.angle+s.dir*6*p);
      }
    }
    ctx.restore();frame=requestAnimationFrame(draw);
  }
  function start(){
    if(!visible||motion.matches||document.hidden)return;
    stop();resize();startTime=performance.now();
    canvas.dataset.state='gathering';
    canvas.dataset.bursts=String(1+Number(canvas.dataset.bursts||0));
    actor.getAnimations().filter(a=>a.id==='pop').forEach(a=>a.cancel());
    actor.animate([{scale:'1'},{scale:'.87',offset:.45},{scale:'1.13',offset:.60},{scale:'.98',offset:.8},{scale:'1'}],{id:'pop',duration:2140,easing:'ease-in-out'});
    frame=requestAnimationFrame(draw);
  }
  new IntersectionObserver(([e])=>{
    visible=e.isIntersecting&&e.intersectionRatio>=.32;
    if(visible) start();else stop();
  },{threshold:[0,.32]}).observe(actor);
  card.addEventListener('click',start);
  new ResizeObserver(resize).observe(card);
  motion.addEventListener('change',()=>motion.matches?stop():start());
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
}
