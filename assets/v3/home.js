(function(){
var b=document.querySelector('.burger'),l=document.getElementById('links');
function menu(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(){menu(!l.classList.contains('open'))});
l.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
var chips=document.querySelectorAll('.chips button');
chips.forEach(function(c){c.addEventListener('click',function(){
chips.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
document.querySelectorAll('.fm').forEach(function(x){x.hidden=x.dataset.k.split(' ').indexOf(c.dataset.f)<0})})});
if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('video').forEach(function(v){v.removeAttribute('autoplay');v.pause()})
})();
