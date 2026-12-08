(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.box').forEach(el=>{
  el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.classList.add('tilting');el.style.transform=`perspective(800px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateZ(8px)`});
  el.addEventListener('pointerleave',()=>{el.classList.remove('tilting');el.style.transform=''});
});
})();
