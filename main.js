(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('year').textContent = new Date().getFullYear();

  var nav = document.getElementById('nav');
  var hero = document.querySelector('.hero');
  function onScrollNav(){ if(window.scrollY>40) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); }
  onScrollNav();

  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function(){ menu.classList.toggle('open'); nav.classList.toggle('menu-open'); });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ menu.classList.remove('open'); nav.classList.remove('menu-open'); }); });

  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.16, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal,.stagger').forEach(function(el){ io.observe(el); });

  function animateCount(el){
    var target=parseInt(el.getAttribute('data-count'),10), suffix=el.getAttribute('data-suffix')||'';
    if(reduce){ el.innerHTML=target+(suffix?'<span class="plus">'+suffix+'</span>':''); return; }
    var dur=1700,start=null;
    function step(ts){ if(!start)start=ts; var p=Math.min((ts-start)/dur,1); var v=Math.round((1-Math.pow(1-p,3))*target);
      el.innerHTML=v+(suffix?'<span class="plus">'+suffix+'</span>':''); if(p<1)requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var statsWrap=document.getElementById('stats');
  if(statsWrap){
    var sIO=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ statsWrap.querySelectorAll('.num').forEach(animateCount); sIO.disconnect(); } }); },{threshold:.45});
    sIO.observe(statsWrap);
  }

  var pxEls=[].slice.call(document.querySelectorAll('[data-parallax]')), ticking=false;
  function parallax(){ var vh=window.innerHeight;
    pxEls.forEach(function(el){ var sp=parseFloat(el.getAttribute('data-parallax'))||.2; var r=el.getBoundingClientRect(); var off=(r.top+r.height/2 - vh/2)*sp;
      var img=el.querySelector('img')||el; img.style.transform='translate3d(0,'+(off*0.4)+'px,0) scale(1.06)'; }); ticking=false; }
  function onScroll(){ onScrollNav(); if(!reduce&&!ticking){ requestAnimationFrame(parallax); ticking=true; } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){ if(!reduce)parallax(); });
  if(!reduce)parallax();

  if(!reduce && window.matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('[data-magnetic]').forEach(function(btn){ var s=18;
      btn.addEventListener('mousemove',function(e){ var r=btn.getBoundingClientRect(); var x=e.clientX-(r.left+r.width/2), y=e.clientY-(r.top+r.height/2);
        btn.style.transform='translate('+(x/r.width*s)+'px,'+(y/r.height*s)+'px)'; });
      btn.addEventListener('mouseleave',function(){ btn.style.transform='translate(0,0)'; });
    });
  }

  var ntIO=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting&&e.intersectionRatio>0.15)nav.classList.add('is-light'); else nav.classList.remove('is-light'); }); },{threshold:[0,.15,.5,1],rootMargin:'-60px 0px 0px 0px'});
  if(hero)ntIO.observe(hero);
})();
