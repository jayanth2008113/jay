// Small interactions: theme toggle and smooth scroll
document.addEventListener('DOMContentLoaded',function(){
  const btn=document.getElementById('themeToggle');
  btn.addEventListener('click',()=>document.body.classList.toggle('dark'));
  // Smooth anchor scrolling for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el=document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth'});
      }
    })
  })

  // Highlight active nav link (works for local static files)
  document.querySelectorAll('.site-nav a').forEach(a=>{
    try{
      const target=a.getAttribute('href');
      const path=location.pathname.split('/').pop() || 'index.html';
      if(path===target || (path==='index.html' && target==='index.html')) a.classList.add('active');
    }catch(e){}
  })
})
