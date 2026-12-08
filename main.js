(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('lang')||((navigator.language||'').startsWith('ar')?'ar':'en');
function setLanguage(l){
  lang=l;const t=translations[l]||translations.en;
  $$('[data-i18n]').forEach(el=>{const v=t[el.dataset.i18n];if(v)el.textContent=v.trim()});
  const rtl=l==='ar';
  document.documentElement.lang=l;document.documentElement.dir=rtl?'rtl':'ltr';
  $('#bs-css').href='vendor/css/bootstrap'+(rtl?'.rtl':'')+'.min.css';
  $$('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));
  $$('.more-toggle').forEach(syncBtn);
  store.set('lang',l);
}
function syncBtn(b){b.textContent=(translations[lang]||translations.en)[b.getAttribute('aria-expanded')==='true'?'Less':'Read']}
$$('.lang-btn').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
$$('.more-toggle').forEach(b=>{
  const target=$(b.dataset.bsTarget);
  target.addEventListener('shown.bs.collapse',()=>syncBtn(b));
  target.addEventListener('hidden.bs.collapse',()=>syncBtn(b));
});
setLanguage(lang);
// close mobile menu after tapping a link
$$('.navbar-nav .nav-link').forEach(a=>a.addEventListener('click',()=>{const c=$('#nav');if(c.classList.contains('show'))bootstrap.Collapse.getInstance(c).hide()}));
// navbar shadow on scroll
const nb=$('.navbar');const onS=()=>nb.classList.toggle('scrolled',scrollY>20);onS();addEventListener('scroll',onS,{passive:true});
if(window.AOS)AOS.init({duration:700,once:true,disable:matchMedia('(prefers-reduced-motion: reduce)').matches});
// PWA: service worker + install button
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
let dp;const ib=$('#install-btn');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;ib.classList.remove('d-none')});
ib.addEventListener('click',async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;ib.classList.add('d-none')});
})();
document.getElementById('yr').textContent=new Date().getFullYear();
