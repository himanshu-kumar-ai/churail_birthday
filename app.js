(()=>{const d=document,b=d.body;addEventListener("pageshow",()=>{b.classList.remove("out");requestAnimationFrame(()=>b.classList.add("on"))});
d.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||a.origin!==location.origin||a.pathname===location.pathname)return;
e.preventDefault();b.classList.add("out");setTimeout(()=>location.href=a.href,300)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
d.querySelectorAll(".rv").forEach(el=>io.observe(el));
const c=d.getElementById("stars"),x=c.getContext("2d");let s=[];
function rs(){const r=devicePixelRatio||1;c.width=innerWidth*r;c.height=innerHeight*r;x.setTransform(r,0,0,r,0,0);
s=Array.from({length:55},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.3,a:Math.random(),v:Math.random()*.01+.003}))}
function dr(){x.clearRect(0,0,innerWidth,innerHeight);x.fillStyle="#fff1ff";s.forEach(t=>{t.a+=t.v;if(t.a>1||t.a<0)t.v*=-1;x.globalAlpha=Math.max(.15,Math.min(1,t.a));x.beginPath();x.arc(t.x,t.y,t.r,0,6.3);x.fill()});
if(!d.hidden)requestAnimationFrame(dr)}
addEventListener("resize",rs);rs();
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)dr();else{dr()}
window.celebrate=()=>{const sp=d.getElementById("surprise");sp.style.display="block";const cv=d.getElementById("confetti"),k=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
const col=["#ff9bc8","#c9a8ff","#ffe7a8","#fff7ff"],p=Array.from({length:110},(_,i)=>({x:Math.random()*cv.width,y:-Math.random()*cv.height,v:2+Math.random()*4,r:3+Math.random()*4,o:Math.random()*6,c:col[i%4]}));let f=0;
(function g(){k.clearRect(0,0,cv.width,cv.height);p.forEach(t=>{t.y+=t.v;t.x+=Math.sin(t.y/30);t.o+=.08;k.save();k.translate(t.x,t.y);k.rotate(t.o);k.fillStyle=t.c;k.fillRect(-t.r,-t.r,t.r*2,t.r*2);k.restore()});
if(++f<150)requestAnimationFrame(g);else k.clearRect(0,0,cv.width,cv.height)})();sp.scrollIntoView({behavior:"smooth",block:"center"})};
})();
