(()=>{
const items=[...document.querySelectorAll('.g-item')];if(!items.length)return;
const m=document.createElement('div');m.className='modal fade';m.id='lb';m.tabIndex=-1;m.setAttribute('aria-hidden','true');
m.innerHTML='<div class="modal-dialog modal-fullscreen"><div class="modal-content"><button class="lb-btn lb-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button><button class="lb-btn lb-prev" aria-label="Prev"><i class="fa-solid fa-chevron-left"></i></button><button class="lb-btn lb-next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button><div class="d-flex align-items-center justify-content-center h-100"><img alt=""></div><div class="lb-count"></div></div></div>';
document.body.appendChild(m);
const modal=new bootstrap.Modal(m),img=m.querySelector('img'),cnt=m.querySelector('.lb-count');let cur=0,list=items;
const src=a=>{const h=a.getAttribute('href');return h&&h!=='#'?h:a.querySelector('img').src};
function show(i){cur=(i+list.length)%list.length;img.src=src(list[cur]);img.alt=list[cur].querySelector('img').alt;cnt.textContent=(cur+1)+' / '+list.length}
document.addEventListener('click',e=>{const a=e.target.closest('.g-item');if(!a)return;e.preventDefault();list=[...a.closest('[data-gallery],body').querySelectorAll('.g-item')];show(list.indexOf(a));modal.show()});
m.querySelector('.lb-next').onclick=()=>show(cur+1);m.querySelector('.lb-prev').onclick=()=>show(cur-1);m.querySelector('.lb-close').onclick=()=>modal.hide();
addEventListener('keydown',e=>{if(!m.classList.contains('show'))return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
let x0=null;m.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
m.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
})();
