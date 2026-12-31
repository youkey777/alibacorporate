// 各サイト内で共通の目次。閉じると元の位置に戻す
(()=>{
 const toggle=document.querySelector('.v-toggle')
 const bar=toggle.parentElement
 const list=document.querySelector('#v-list')
 function open(on){
   toggle.setAttribute('aria-expanded',String(on))
   toggle.setAttribute('aria-label',on?'メニューを閉じる':'メニューを開く')
   toggle.lastChild.textContent=on?'閉じる':'メニュー'
   document.documentElement.classList.toggle('v-open',on)
   document.querySelectorAll('main,.v-foot').forEach(el=>el.inert=on)
   if(on)list.style.setProperty('--bar',bar.offsetHeight+'px')
 }
 toggle.onclick=()=>open(!bar.closest('.v-open'))
 addEventListener('keydown',e=>{
   if(!bar.closest('.v-open'))return
   if(e.key==='Escape'){open(false);toggle.focus()}
   if(e.key==='Tab'){
     const els=[toggle,...list.querySelectorAll('a')]
     if(e.shiftKey&&document.activeElement===toggle){e.preventDefault();els.at(-1).focus()}
     else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();toggle.focus()}
   }
 })
 list.onclick=()=>open(false)
 addEventListener('pageshow',()=>open(false))
 addEventListener('resize',()=>{if(!toggle.offsetWidth)open(false)})
 // 写真を送る。読む途中に勝手に切り替えない
 document.querySelectorAll('[data-gallery]').forEach(g=>{
   const frames=[...g.querySelectorAll('figure')]
   let i=0
   function go(n){
    i=(n+frames.length)%frames.length
    frames.forEach((f,k)=>f.hidden=k!==i)
    g.querySelector('output').textContent=(i+1)+' / '+frames.length
   }
   g.querySelector('[data-left]').onclick=()=>go(i-1)
   g.querySelector('[data-right]').onclick=()=>go(i+1)
   let x,y
   g.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
   g.addEventListener('touchend',e=>{
    const a=e.changedTouches[0]
    if(Math.abs(x-a.clientX)>Math.max(55,Math.abs(y-a.clientY)*1.6))go(i+(x>a.clientX?1:-1))
   })
 })
})()
