// Mobile menu
const ham=document.getElementById('ham'),mobMenu=document.getElementById('mob-menu'),mobOverlay=document.getElementById('mob-overlay'),mobClose=document.getElementById('mob-close');
function openMenu(){mobMenu.classList.add('is-open');mobOverlay.classList.add('is-open');mobMenu.setAttribute('aria-hidden','false')}
function closeMenu(){mobMenu.classList.remove('is-open');mobOverlay.classList.remove('is-open');mobMenu.setAttribute('aria-hidden','true')}
ham.addEventListener('click',openMenu);
mobClose.addEventListener('click',closeMenu);
mobOverlay.addEventListener('click',closeMenu);
document.querySelectorAll('.mobile-menu__links a').forEach(a=>a.addEventListener('click',closeMenu));

// Nav scroll state + active link
const nav=document.getElementById('nav');
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav__links a');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('is-scrolled',window.scrollY>40);
  document.getElementById('btt').classList.toggle('is-visible',window.scrollY>400);
  let current='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)current=s.id});
  navLinks.forEach(a=>a.classList.toggle('is-active',a.getAttribute('href')==='#'+current));
});

// Back to top
document.getElementById('btt').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Scroll reveal
const revealEls=document.querySelectorAll('.reveal');
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}});
},{threshold:.15});
revealEls.forEach(el=>io.observe(el));

// Lang switcher (EN/AR)
const langSw=document.getElementById('lang-sw'),langLabel=document.getElementById('lang-label');
langSw.querySelector('.switcher__toggle').addEventListener('click',()=>langSw.classList.toggle('is-open'));
document.addEventListener('click',(e)=>{if(!langSw.contains(e.target))langSw.classList.remove('is-open')});
langSw.querySelectorAll('.switcher__item').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const lang=btn.dataset.lang;
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    langLabel.textContent=lang.toUpperCase();
    langSw.querySelectorAll('.switcher__item').forEach(b=>b.classList.toggle('is-current',b===btn));
    document.querySelectorAll('[data-en]').forEach(el=>{
      const val=lang==='ar'?el.dataset.ar:el.dataset.en;
      if(val)el.textContent=val;
    });
    langSw.classList.remove('is-open');
  });
});

// WhatsApp click -> track as a contact conversion (URL + events)
document.querySelectorAll('a[href*="wa.me"]').forEach(function(a){
  a.addEventListener('click',function(){
    try{
      history.pushState(null,'','#whatsapp');
      if(window.gtag){gtag('event','page_view',{page_location:location.href,page_title:'WhatsApp Click'});gtag('event','whatsapp_click',{});}
      window.dataLayer=window.dataLayer||[];dataLayer.push({event:'whatsapp_click'});
    }catch(e){}
  });
});
