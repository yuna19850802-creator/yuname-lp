document.addEventListener('DOMContentLoaded',function(){
(function(){var v=document.getElementById('ymhero');if(!v)return;
function on(){v.muted=false;v.volume=1;off();}
function off(){['pointerdown','touchstart','keydown'].forEach(function(t){document.removeEventListener(t,on,true);});}
v.muted=false;var p=v.play();
if(p&&p.catch){p.catch(function(){v.muted=true;v.play();['pointerdown','touchstart','keydown'].forEach(function(t){document.addEventListener(t,on,true);});});}
v.addEventListener('volumechange',function(){if(!v.muted)off();});})();
(function(){var w=document.getElementById('ymlp');if(!w||!('IntersectionObserver' in window))return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
w.className+=' ym-js';
var io=new IntersectionObserver(function(es){var g=[];es.forEach(function(e){if(e.isIntersecting){g.push(e.target);io.unobserve(e.target);}});
var n={};g.forEach(function(el){var k=el.parentNode;var i=(n.k===k)?n.i+1:0;n={k:k,i:i};el.style.transitionDelay=(i*0.15)+'s';el.className+=' ym-in';});},{threshold:0.15});
var els=w.querySelectorAll('.rv');for(var j=0;j<els.length;j++)io.observe(els[j]);})();
document.addEventListener('click',function(e){var a=e.target;while(a&&a.nodeName!=='A')a=a.parentNode;if(!a)return;
var w=document.getElementById('ymlp');if(w&&w.contains(a)&&/\.mp4(\?|$)/.test(a.getAttribute('href')||'')){e.preventDefault();var d=a.querySelector('.ym-card');var v=document.createElement('video');
v.src=a.getAttribute('href');v.controls=true;v.setAttribute('playsinline','');v.preload='auto';if(d){var m2=/url\("?([^")]+)/.exec(getComputedStyle(d).backgroundImage);if(m2)v.poster=m2[1];}
v.style.cssText='display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#000;border-radius:10px;';a.parentNode.replaceChild(v,a);var pp=v.play();if(pp&&pp.catch)pp.catch(function(){});return;}
if(!(w&&w.contains(a)&&/youtube\.com\/shorts\//.test(a.href)))return;
var m=/shorts\/([\w-]+)/.exec(a.href);if(!m)return;e.preventDefault();var f=document.createElement('iframe');
f.src='https://www.youtube.com/embed/'+m[1]+'?autoplay=1&playsinline=1&rel=0';f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');f.setAttribute('allowfullscreen','');
f.style.cssText='display:block;width:100%;aspect-ratio:9/16;border:0;border-radius:10px;background:#000;';a.parentNode.replaceChild(f,a);});
});
