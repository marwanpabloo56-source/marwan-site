(function(){
  var d=document;
  // splash
  var splash=d.getElementById('splash');
  window.addEventListener('load',function(){
    setTimeout(function(){ if(splash) splash.classList.add('done'); }, 1150);
  });
  setTimeout(function(){ if(splash) splash.classList.add('done'); }, 2600);

  // nav solid + progress
  var nav=d.getElementById('nav'), prog=d.getElementById('progress');
  function onScroll(){
    var y=window.scrollY||0;
    if(nav) nav.classList.toggle('solid', y>40);
    var h=d.documentElement.scrollHeight-window.innerHeight;
    if(prog) prog.style.width=(h>0?(y/h)*100:0)+'%';
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // mobile menu
  var burger=d.getElementById('burger'), menu=d.getElementById('mobileMenu');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      burger.classList.toggle('open',open);
      burger.setAttribute('aria-expanded',open?'true':'false');
      d.body.style.overflow=open?'hidden':'';
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        menu.classList.remove('open'); burger.classList.remove('open');
        burger.setAttribute('aria-expanded','false'); d.body.style.overflow='';
      });
    });
  }

  // reveal
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    },{rootMargin:'0px 0px -8% 0px',threshold:.12});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  // hero parallax
  var hero=d.getElementById('hero'), heroContent=hero?hero.querySelector('.hero-content'):null, vid=d.getElementById('heroVideo');
  if(heroContent){
    window.addEventListener('scroll',function(){
      var y=window.scrollY;
      if(y<window.innerHeight*1.2){
        heroContent.style.transform='translateY('+(y*0.18)+'px)';
        heroContent.style.opacity=String(Math.max(0,1-y/(window.innerHeight*0.9)));
        if(vid) vid.style.transform='scale('+(1+y*0.00012)+')';
      }
    },{passive:true});
  }

  // counters
  var toAr=function(n){return String(n).replace(/[0-9]/g,function(dd){return '٠١٢٣٤٥٦٧٨٩'[dd];});};
  var counted=d.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(en){
      en.forEach(function(e){
        if(!e.isIntersecting) return;
        var el=e.target, target=parseInt(el.getAttribute('data-count'),10)||0, sfx=el.getAttribute('data-suffix')||'', t0=null;
        var step=function(ts){ if(!t0)t0=ts; var k=Math.min(1,(ts-t0)/1100); var v=Math.round(target*(1-Math.pow(1-k,3)));
          el.textContent=toAr(v)+sfx; if(k<1) requestAnimationFrame(step); };
        requestAnimationFrame(step); io2.unobserve(el);
      });
    },{threshold:.5});
    counted.forEach(function(el){ io2.observe(el); });
  }

  // headline parallax
  var pxs=Array.prototype.slice.call(d.querySelectorAll('[data-parallax]'));
  if(pxs.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var tick=false;
    window.addEventListener('scroll',function(){
      if(tick) return; tick=true;
      requestAnimationFrame(function(){
        pxs.forEach(function(el){
          var r=el.getBoundingClientRect(), vh=window.innerHeight;
          if(r.top<vh&&r.bottom>0){
            var off=(r.top+r.height/2-vh/2)*parseFloat(el.getAttribute('data-parallax')||'0.05');
            el.style.transform='translate3d(0,'+(-off).toFixed(1)+'px,0)';
          }
        });
        tick=false;
      });
    },{passive:true});
  }

  // whatsapp form
  var form=d.getElementById('waForm');
  if(form){
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=(d.getElementById('fname').value||'').trim();
      var mail=(d.getElementById('fmail').value||'').trim();
      var msg=(d.getElementById('fmsg').value||'').trim();
      if(!name||!msg){ (name?d.getElementById('fmsg'):d.getElementById('fname')).focus(); return; }
      var text='السلام عليكم مروان 👋\nالاسم: '+name+(mail?'\nالإيميل: '+mail:'')+'\n\n'+msg;
      window.open('https://wa.me/201144912455?text='+encodeURIComponent(text),'_blank','noopener');
    });
  }
})();
