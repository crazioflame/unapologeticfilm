
const mq=matchMedia('(max-width:700px)');
document.addEventListener('click',e=>{
 const mb=e.target.closest('.menu-btn');
 if(mb){const n=mb.closest('nav');const o=n.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';return}
 const d=e.target.closest('.dd');
 document.querySelectorAll('.dd.open').forEach(x=>{if(x!==d&&!mq.matches)x.classList.remove('open')});
 if(d&&e.target.closest('.dd>a')&&(mq.matches||matchMedia('(hover:none)').matches)){
  if(mq.matches||!d.classList.contains('open')){e.preventDefault();d.classList.toggle('open')}}
});

document.querySelectorAll('.carousel').forEach(function(c){
  var slides=[].slice.call(c.querySelectorAll('.slide')),thumbs=[].slice.call(c.querySelectorAll('.th')),cap=c.querySelector('.cap'),i=0;
  slides.forEach(function(s){s._orig=s.innerHTML});
  function go(n){
    i=(n+slides.length)%slides.length; c.classList.remove('playing');
    slides.forEach(function(s,k){var on=k===i;s.classList.toggle('on',on);s.setAttribute('aria-hidden',on?'false':'true');if(s.dataset.vid&&s.querySelector('iframe')){s.innerHTML=s._orig;bind(s)}});
    thumbs.forEach(function(t,k){t.classList.toggle('on',k===i)});
    if(cap){cap.textContent=slides[i].dataset.cap||'';cap.hidden=!cap.textContent}
  }
  function bind(s){var b=s.querySelector('.play');if(!b)return;b.addEventListener('click',function(){
    var f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+s.dataset.vid+'?autoplay=1&rel=0';
    f.title=s.dataset.cap||'Video';f.allow='autoplay; accelerometer; encrypted-media; picture-in-picture';f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.allowFullscreen=true;
    s.innerHTML='';s.appendChild(f);c.classList.add('playing')})}
  slides.forEach(bind);
  c.querySelector('.prev').addEventListener('click',function(){go(i-1)});
  c.querySelector('.next').addEventListener('click',function(){go(i+1)});
  thumbs.forEach(function(t,k){t.addEventListener('click',function(){go(k)})});
  c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
  var x0=null;c.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  c.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(d<0?i+1:i-1);x0=null});
  go(0);
});
var f=document.querySelector('.filters');
if(f){var items=[].slice.call(document.querySelectorAll('.ev')),btns=[].slice.call(f.querySelectorAll('button'));
  function setCat(cat){btns.forEach(function(b){b.classList.toggle('on',b.dataset.cat===cat)});items.forEach(function(e){e.hidden=cat!=='All'&&e.dataset.cat!==cat})}
  f.addEventListener('click',function(e){var b=e.target.closest('button');if(b)setCat(b.dataset.cat)});
  var q=new URLSearchParams(location.search).get('category');
  setCat(q&&btns.some(function(b){return b.dataset.cat===q})?q:'All');
}
