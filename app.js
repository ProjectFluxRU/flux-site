(function(){
  var body = document.body;
  body.classList.add('locked');
  function setLang(l){
    body.classList.toggle('en', l === 'en');
    document.querySelectorAll('[data-en]').forEach(function(el){
      var v = l === 'en' ? el.dataset.en : el.dataset.ru;
      if (v !== undefined) el.textContent = v;
    });
    document.documentElement.lang = l;
    var lbl = document.getElementById('langLbl');
    if (lbl) lbl.textContent = l.toUpperCase();
    try { localStorage.setItem('flux-lang', l); } catch(e){}
  }
  var saved = 'ru';
  try { saved = localStorage.getItem('flux-lang') || 'ru'; } catch(e){}
  setLang(saved);
  var lb = document.getElementById('langBtn');
  if (lb) lb.addEventListener('click', function(){ setLang(body.classList.contains('en') ? 'ru' : 'en'); });

  // перелёт яблока из прелоадера на место в hero
  var pre = document.getElementById('preloader');
  var pimg = pre ? pre.querySelector('img') : null;
  var heroLogo = document.querySelector('.hero-logo');
  function handoff(){
    if (!pimg || !heroLogo) { if (pre) pre.classList.add('done'); body.classList.remove('locked'); return; }
    var r1 = pimg.getBoundingClientRect();
    var r2 = heroLogo.getBoundingClientRect();
    var dx = (r2.left + r2.width / 2) - (r1.left + r1.width / 2);
    var dy = (r2.top + r2.height / 2) - (r1.top + r1.height / 2);
    var k = r2.width / r1.width;
    pimg.style.animation = 'none';
    pimg.style.transition = 'transform .8s cubic-bezier(.65,0,.35,1)';
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        pimg.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')';
        body.classList.add('loaded');
        setTimeout(function(){
          pre.classList.add('done');
          body.classList.remove('locked');
        }, 820);
      });
    });
  }
  if (document.readyState === 'complete') setTimeout(handoff, 600);
  else window.addEventListener('load', function(){ setTimeout(handoff, 600); });

  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('pointermove', function(e){
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  document.querySelectorAll('.faq .qa').forEach(function(qa){
    qa.querySelector('.q').addEventListener('click', function(){
      var wasOpen = qa.classList.contains('open');
      document.querySelectorAll('.faq .qa.open').forEach(function(o){ o.classList.remove('open'); });
      if (!wasOpen) qa.classList.add('open');
    });
  });

  // ---- бегущая лента скринов: дублируем набор для бесшовного круга ----
  var shotsTrack = document.getElementById('shotsTrack');
  if (shotsTrack) shotsTrack.innerHTML += shotsTrack.innerHTML;
})();