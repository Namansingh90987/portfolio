(function(){
function ripple(x,y){var r=document.createElement('div');r.className='ripple';r.style.left=x+'px';r.style.top=y+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},800)}
document.addEventListener('pointerdown',function(e){ripple(e.clientX,e.clientY)});
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!fine||calm)return;
var sel='.card,.tech,.chips span,.photo,.tag';
document.addEventListener('mousemove',function(e){
var el=e.target.closest&&e.target.closest(sel);
document.querySelectorAll('.moving').forEach(function(n){if(n!==el){n.classList.remove('moving');n.style.transform=''}});
if(!el)return;
var r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
var px=x/r.width-.5,py=y/r.height-.5;
var big=r.width>500?0.35:1;
el.classList.add('moving');
el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');
el.style.transform='perspective(700px) rotateX('+(-py*9*big)+'deg) rotateY('+(px*9*big)+'deg) translateY(-4px)';
});
document.addEventListener('mouseleave',function(){document.querySelectorAll('.moving').forEach(function(n){n.classList.remove('moving');n.style.transform=''})});
})();

(function(){
var root=document.documentElement,btn=document.getElementById('theme');
function sys(){return window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}
var cur;try{cur=localStorage.getItem('theme')}catch(e){}
if(cur!=='dark'&&cur!=='light')cur=sys();
function apply(m){cur=m;root.setAttribute('data-theme',m);btn.textContent=m==='dark'?'☀️':'🌙'}
apply(cur);
btn.addEventListener('click',function(){var n=cur==='dark'?'light':'dark';apply(n);try{localStorage.setItem('theme',n)}catch(e){}});
})();

(function(){
var b=document.getElementById('copyMail');if(!b)return;
b.addEventListener('click',function(){
var m=b.getAttribute('data-mail');
function done(){b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy Email'},1800)}
function fallback(){var a=document.createElement('textarea');a.value=m;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){window.prompt('Copy this email:',m)}a.remove()}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(m).then(done,fallback)}else{fallback()}
});
})();

(function(){
var intro=document.getElementById('intro'),root=document.documentElement;
if(!intro){root.classList.remove('intro-on');return}
var bar=document.getElementById('bar'),pct=document.getElementById('pct'),loader=document.getElementById('loader'),hello=document.getElementById('hello');
var C=339.3,DUR=1800,done=false,timers=[];
function T(f,ms){timers.push(setTimeout(f,ms))}
function finish(){if(done)return;done=true;timers.forEach(clearTimeout);intro.classList.add('open');T(function(){intro.remove();root.classList.remove('intro-on')},1200)}
document.getElementById('skip').addEventListener('click',finish);
T(finish,8000);
function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
var st=null,wr=document.getElementById('wr');
function write(){
var tx=hello.querySelector('text'),x0=0,xEnd=600;
try{var bb=tx.getBBox();x0=Math.max(0,bb.x-12);xEnd=bb.x+bb.width+14}catch(e){}
var s=null,D=1700;
function step(ts){if(done)return;if(s===null)s=ts;var p=Math.min((ts-s)/D,1);
var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
wr.setAttribute('width',x0+(xEnd-x0)*e);
if(p<1){requestAnimationFrame(step)}else{wr.setAttribute('width',600);T(finish,900)}}
requestAnimationFrame(step)}
function tick(ts){
if(done)return;if(st===null)st=ts;
var p=Math.min((ts-st)/DUR,1),v=Math.round(ease(p)*100);
pct.textContent=v+'%';bar.style.strokeDashoffset=C*(1-ease(p));
if(p<1){requestAnimationFrame(tick)}else{
T(function(){loader.classList.add('gone');
T(function(){hello.classList.add('show');write()},450)},250)}
}
requestAnimationFrame(tick);
if(document.fonts&&document.fonts.load){document.fonts.load('200px Sacramento')}
})();

(function(){
var root=document.documentElement;root.classList.add('js');
var bar=document.getElementById('scrollbar');
function prog(){var h=root.scrollHeight-window.innerHeight;bar.style.width=(h>0?window.scrollY/h*100:0)+'%'}
window.addEventListener('scroll',prog,{passive:true});prog();
var els=document.querySelectorAll('section h2,.hero>div,.card,.tl-item,.tech,.eyebrow');
if(!('IntersectionObserver' in window)){return}
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var n=e.target;n.classList.add('in');io.unobserve(n);setTimeout(function(){n.classList.remove('reveal','in');n.style.transitionDelay=''},1100)}})},{threshold:.12});
els.forEach(function(n,i){n.classList.add('reveal');n.style.transitionDelay=(i%4)*90+'ms';io.observe(n)});
})();

(function(){
var el=document.getElementById('rw');if(!el)return;
var words=['Full Stack Developer','B.Tech Student'];
var wi=0,ci=0,del=false,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rm){el.textContent=words.join(' · ');return}
function tick(){
var w=words[wi];
if(!del){ci++;el.textContent=w.slice(0,ci);
 if(ci===w.length){del=true;return setTimeout(tick,1400)}
 return setTimeout(tick,70)}
ci--;el.textContent=w.slice(0,ci);
if(ci===0){del=false;wi=(wi+1)%words.length;return setTimeout(tick,300)}
setTimeout(tick,35);
}
tick();
})();

(function(){
var bg=document.getElementById('cse-bg');if(!bg)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var toks=['{ }','</>','0101','DSA','O(n)','()=>','const','#include','SELECT *','git push','npm i','&&','[ ]','</>','1010','class','import','while(1)'];
var cls=['','c','p'];
function r(a,b){return a+Math.random()*(b-a)}
for(var i=0;i<14;i++){var n=document.createElement('div');n.className='node';n.style.left=r(0,100)+'%';n.style.top=r(0,100)+'%';n.style.animationDelay=r(0,4)+'s';bg.appendChild(n)}
if(rm)return;
var count=window.innerWidth<700?10:18;
for(var j=0;j<count;j++){var s=document.createElement('div');s.className='tok '+cls[j%3];s.textContent=toks[j%toks.length];
s.style.left=r(0,96)+'%';s.style.animationDuration=r(22,44)+'s';s.style.animationDelay=r(-40,0)+'s';s.style.fontSize=r(11,17)+'px';bg.appendChild(s)}
})();

(function(){
var SEL='.card,.chips span,.tags span,.tech,.tag,.badge,.certified,.period,.live';
var KIDS='.chips span,.tags span,.tech,.certified,.period,.live';
document.addEventListener('pointerdown',function(e){
var el=e.target.closest&&e.target.closest(SEL);if(!el)return;
var group=[el];
if(el.matches('.card')){group=group.concat([].slice.call(el.querySelectorAll(KIDS)))}
group.forEach(function(n){n.classList.add('touch-on')});
function rel(){setTimeout(function(){group.forEach(function(n){n.classList.remove('touch-on')})},700);
window.removeEventListener('pointerup',rel);window.removeEventListener('pointercancel',rel)}
window.addEventListener('pointerup',rel);window.addEventListener('pointercancel',rel);
},{passive:true});
})();

(function(){
var RES='Naman_Kumar_Resume.pdf';
var openBtn=document.getElementById('openRes'),dl=document.getElementById('dlRes'),msg=document.getElementById('resMsg');
var cached=null;
function say(s){if(msg)msg.textContent=s}
async function load(){
 if(cached)return cached;
 say('Loading resume…');
 var r=await fetch(RES);
 if(!r.ok) throw new Error('HTTP '+r.status);
 var buf=await r.arrayBuffer();
 cached=new Blob([buf],{type:'application/pdf'});
 say('');
 return cached;
}
if(openBtn){openBtn.addEventListener('click',async function(){
 try{
  var b=await load();var u=URL.createObjectURL(b);
  var w=window.open(u,'_blank');
  if(!w){say('Your browser blocked the new tab. Click Download instead, or allow pop-ups for this page.')}
 }catch(e){say('Could not load the resume ('+e.message+'). Please try Download.')}
});}
if(dl){dl.addEventListener('click',async function(){
 try{
  var b=await load();var u=URL.createObjectURL(b);
  var l=document.createElement('a');l.href=u;l.download='Naman_Kumar_Resume.pdf';document.body.appendChild(l);l.click();l.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},60000);
 }catch(e){say('Could not download the resume ('+e.message+').')}
});}
})();

(function(){
var links=[].slice.call(document.querySelectorAll('nav div a[href^="#"]'));
var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
if(!('IntersectionObserver' in window)||!secs.length)return;
var io=new IntersectionObserver(function(en){en.forEach(function(e){
 if(e.isIntersecting){links.forEach(function(a){a.classList.remove('active')});var a=map[e.target.id];if(a){a.classList.add('active');a.scrollIntoView({block:'nearest',inline:'nearest'})}}
})},{rootMargin:'-45% 0px -45% 0px'});
secs.forEach(function(s){io.observe(s)});
})();

(function(){
function openSection(id){
 var el=document.getElementById(id);
 if(!el)return false;
 var intro=document.getElementById('intro');
 if(intro){intro.remove();document.documentElement.classList.remove('intro-on')}
 el.querySelectorAll('.reveal').forEach(function(n){n.classList.remove('reveal');n.classList.add('in');n.style.opacity='1';n.style.transform='none'});
 var top=el.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop)-72;
 window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
 return true;
}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="#"]');
 if(!a)return;
 var id=a.getAttribute('href').slice(1);
 if(!id)return;
 if(openSection(id)){e.preventDefault()}
});
})();
