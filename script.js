/* script.js
   small helpers:
   - mobile menu toggle
   - set .active on nav link based on filename
*/

(function(){
  // mobile nav toggle (on small screens)
  function toggleMobile() {
    const nav = document.querySelector('.nav');
    if(!nav) return;
    nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '8px';
  }

  // hookup toggle button if present
  const toggleBtn = document.querySelector('.mobile-toggle');
  if(toggleBtn) toggleBtn.addEventListener('click', toggleMobile);

  // mark active nav link based on current filename
  const links = document.querySelectorAll('.nav a');
  if(links.length){
    const path = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(a=>{
      const href = a.getAttribute('href');
      if(href === path) a.classList.add('active');
    });
  }

  // simple fade-up reveal for .fade-up elements
  document.addEventListener('DOMContentLoaded', ()=>{
    const els = document.querySelectorAll('.fade-up');
    els.forEach((el,i)=>{ el.style.animationDelay = `${i*80}ms`; el.classList.add('visible') });
  });

})();
