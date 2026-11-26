(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var toastEl=$('#toast'),tt;
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('show')},2200)}
var balance=1240.50,shown=true;
function fmt(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function renderBal(){$('#amt').textContent=shown?fmt(balance):'\u2022\u2022\u2022\u2022\u2022\u2022';$$('.dd .r1 .v').forEach(function(e){e.textContent=shown?fmt(balance):'\u2022\u2022\u2022\u2022\u2022\u2022'});$('#eye').setAttribute('aria-label',shown?'Hide balance':'Show balance')}
/* balance dropdown */
var pill=$('#pill'),dd=$('#dd');
function ddToggle(f){var o=typeof f==='boolean'?f:!dd.classList.contains('open');dd.classList.toggle('open',o);pill.setAttribute('aria-expanded',o)}
pill.addEventListener('click',function(){ddToggle()});
pill.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();ddToggle()}});
$('#eye').addEventListener('click',function(e){e.stopPropagation();shown=!shown;renderBal()});
document.addEventListener('click',function(e){if(!dd.contains(e.target)&&!pill.contains(e.target))ddToggle(false)});
$('#dep').addEventListener('click',function(){toast('Concept: Deposit opens the Wallet')});
/* carousel: swipe (native scroll-snap) + autoplay + dots */
var track=$('#track'),cards=$$('.bn',track),dots=$$('#dots .d'),idx=0,pauseUntil=0;
function nearest(){var best=0,bd=1e9;cards.forEach(function(c,i){var d=Math.abs(c.offsetLeft-16-track.scrollLeft);if(d<bd){bd=d;best=i}});
 if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)best=cards.length-1;return best}
function setDot(i){idx=i;dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
function go(i){track.scrollTo({left:Math.max(0,cards[i].offsetLeft-16),behavior:'smooth'})}
var st;track.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){setDot(nearest())},40);setDot(nearest())},{passive:true});
['pointerdown','touchstart','wheel'].forEach(function(ev){track.addEventListener(ev,function(){pauseUntil=Date.now()+9000},{passive:true})});
dots.forEach(function(d,i){d.addEventListener('click',function(){pauseUntil=Date.now()+9000;go(i)})});
var vis=true;if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.4}).observe(track)}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)setInterval(function(){if(document.hidden||!vis||Date.now()<pauseUntil)return;go((idx+1)%cards.length)},4500);
window.addEventListener('resize',function(){go(idx)});
/* top match: live countdown, stake, outcome, potential win */
var left=5*3600+14*60+26;var tb=$$('.tm .tmr b');
function tick(){left=Math.max(0,left-1);var d=Math.floor(left/86400),h=Math.floor(left%86400/3600),m=Math.floor(left%3600/60),s=left%60;
 [d,h,m,s].forEach(function(v,i){if(tb[i])tb[i].textContent=('0'+v).slice(-2)})}
setInterval(tick,1000);
var odds=[1.51,4.7,5.6],stake=10,sel=0;
function pot(){var w=$('.tm .pw b');if(w)w.textContent='K '+(stake*odds[sel]).toFixed(2);var i=$('.tm .inp');if(i)i.textContent='K '+stake}
$$('.tm .stk span').forEach(function(s){s.addEventListener('click',function(){$$('.tm .stk span').forEach(function(x){x.classList.remove('on')});s.classList.add('on');stake=+s.textContent;pot()})});
$$('.tm .op').forEach(function(o,i){o.addEventListener('click',function(){$$('.tm .op').forEach(function(x){x.classList.remove('on')});o.classList.add('on');sel=i;pot()})});
pot();
/* rewards: spin / claim demo */
var claimed=false;
function onCta(t,txt){
 if(/Spin now/.test(txt)){var w=$('.whl svg.wh,.rc.w svg.wh');if(w){w.classList.remove('spin');void w.getBoundingClientRect();w.classList.add('spin')}toast('Demo spin \u2014 no real prizes');return true}
 if(/Claim/.test(txt)){var c=t.closest('.rc');if(claimed){toast('Already claimed (demo)');return true}claimed=true;balance+=46.20;renderBal();
  var big=c.querySelector('.big');if(big){big.textContent='K 0.00';big.style.color='#fff'}var p=c.querySelector('p');if(p)p.textContent='added to balance';t.textContent='Claimed \u2713';t.classList.add('g');toast('K 46.20 added to balance (demo)');return true}
 return false}
/* generic clickable elements */
document.addEventListener('click',function(e){
 var el=e.target.closest('.go,.cta,.plb,.gc,.qd,.h2 a,.prov span,.tab .in>div,.ti,.rc,.lgw,[data-t],.bn');if(!el)return;
 if(el.closest('#dd')&&!el.matches('[data-t]'))return;
 var txt=(el.textContent||'').trim().replace(/\s+/g,' ');
 var tab=el.closest('.tab .in>div');if(tab){$$('.tab .in>div').forEach(function(x){x.classList.remove('cur')});if(!tab.classList.contains('cc'))tab.classList.add('cur');toast('Concept: '+txt.toLowerCase().replace(/^./,function(c){return c.toUpperCase()})+' \u2014 not part of this mockup');return}
 var cta=el.closest('.cta,.go');if(cta&&onCta(cta,cta.textContent))return;
 if(el.matches('.rc')){var k=el.querySelector('.k');toast('Concept: '+(k?k.textContent.toLowerCase().replace(/^./,function(c){return c.toUpperCase()}):'Open'))+'';return}
 toast('Concept: '+(el.dataset.t||txt.slice(0,40)||'opens in the live product'));
});
renderBal();
})();
