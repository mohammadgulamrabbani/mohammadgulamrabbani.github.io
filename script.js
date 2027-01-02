const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    menuButton.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open navigation');
    menuButton.textContent='☰';
  }));
}
const themeButton=document.querySelector('.theme-toggle');
const themeKey='mgr-portfolio-theme';
const applyTheme=theme=>{
  const dark=theme==='dark';
  document.body.classList.toggle('dark',dark);
  if(themeButton){
    themeButton.textContent=dark?'☀':'◐';
    themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
    themeButton.setAttribute('title',dark?'Switch to light theme':'Switch to dark theme');
  }
};
let savedTheme=null;
try{savedTheme=localStorage.getItem(themeKey)}catch(error){}
applyTheme(savedTheme==='dark'?'dark':'light');
if(themeButton){
  themeButton.addEventListener('click',()=>{
    const next=document.body.classList.contains('dark')?'light':'dark';
    applyTheme(next);
    try{localStorage.setItem(themeKey,next)}catch(error){}
  });
}
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
  }),{threshold:.12});
  items.forEach(item=>observer.observe(item));
}else items.forEach(item=>item.classList.add('visible'));
const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();
const page=document.body.dataset.page;
document.querySelectorAll('.nav-links a[data-page]').forEach(link=>{
  if(link.dataset.page===page)link.setAttribute('aria-current','page');
});
