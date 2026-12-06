const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=window.GALLERY;
const BODY=['#E8DFC2','#E98A2B','#CFC6A8','#F0B26A','#A8A28A'];
const tape=(a,b,c='#E8DFC2',cls='')=>`<svg class="tape ${cls}" viewBox="0 0 300 190" aria-hidden="true"><rect x="3" y="3" width="294" height="184" rx="16" fill="${c}" stroke="#161616" stroke-width="4"/><rect x="20" y="16" width="260" height="100" rx="7" fill="#F6F0DC" stroke="#161616" stroke-width="2"/><rect x="20" y="16" width="260" height="8" rx="4" fill="#E98A2B"/>
<text x="150" y="42" text-anchor="middle" style="font:400 14px 'Special Elite',monospace" fill="#1F1F1F">${a}</text>
<rect x="76" y="50" width="148" height="38" rx="19" fill="#2A2A2A"/>
<g class="reel"><circle cx="105" cy="69" r="14" fill="#F2EAD0"/><path d="M105 56V82M92 69H118M96 60L114 78M114 60L96 78" stroke="#1F1F1F" stroke-width="2"/></g><g class="reel"><circle cx="195" cy="69" r="14" fill="#F2EAD0"/><path d="M195 56V82M182 69H208M186 60L204 78M204 60L186 78" stroke="#1F1F1F" stroke-width="2"/></g>
<text x="150" y="108" text-anchor="middle" style="font:400 14px 'Special Elite',monospace" fill="#1F1F1F">${b}</text>
<path d="M52 128H248L270 187H30Z" fill="rgba(0,0,0,.18)" stroke="#161616" stroke-width="3"/><circle cx="100" cy="158" r="8" fill="#161616"/><circle cx="200" cy="158" r="8" fill="#161616"/><rect x="132" y="150" width="36" height="16" rx="3" fill="#161616"/>
<circle cx="16" cy="16" r="4" fill="#161616"/><circle cx="284" cy="16" r="4" fill="#161616"/><circle cx="16" cy="174" r="4" fill="#161616"/><circle cx="284" cy="174" r="4" fill="#161616"/></svg>`;

const words=['NOW PLAYING','VYLANCE','GRAPHIC DESIGN','SOCIAL MEDIA','BRANDING','CAMPAIGN CREATIVES','EVENT PROMOTION','CONTENT MARKETING'];
const tk=words.map(w=>w+' ★ ').join('');$('#tk').textContent=tk.repeat(2)+tk.repeat(2);
$('#heroTape').innerHTML=tape('MIX TAPE ’26 – SIDE A','SHYAM’S DESIGN HITS','#E8DFC2');
const total=G.reduce((n,t)=>n+t.items.length,0);
$('#gl').textContent=`${G.length} mixtapes, ${total} designs. Pick one, then scroll to fast-forward.`;

/* gallery */
const pin=$('#pin'),stage=$('#stage'),strip=$('#strip'),pick=$('#pick'),bar=$('#bar'),trk=$('#trk');
let cur=0,maxX=0,x=0,tx=0,vel=0;
pick.innerHTML=G.map((t,i)=>`<button class="tp" data-i="${i}" aria-pressed="false">${tape("’"+t.n.toUpperCase().slice(0,16)+"’",t.items.length+' TRACKS',BODY[i%5])}<b>${t.n}</b></button>`).join('');
function measure(){maxX=Math.max(0,strip.scrollWidth-innerWidth);pin.style.height=(stage.offsetHeight+maxX)+'px'}
function choose(i,jump){
  cur=i;const t=G[i];
  $$('.tp').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.querySelector('svg').classList.toggle('on',j===i)});
  strip.innerHTML=t.items.map((m,k)=>`<button class="card" data-k="${k}" style="--ar:${m.w}/${m.h};--r:${((k*37)%7-3)*.9}deg;--y:${((k*53)%5-2)*9}px" aria-label="Open ${t.n} track ${k+1}"><img src="${m.s}" width="${m.w}" height="${m.h}" alt="${t.n} design, track ${k+1}"><span>TRACK ${String(k+1).padStart(2,'0')}</span></button>`).join('');
  measure();if(jump||scrollY>pin.offsetTop){jumpTo(pin.offsetTop)}
  x=tx=0;strip.style.transform='';trk.textContent='TRACK 01';
}
function jumpTo(y){const d=document.documentElement;d.style.scrollBehavior='auto';window.scrollTo(0,y);d.style.scrollBehavior=''}
function $$(s){return[...document.querySelectorAll(s)]}
pick.addEventListener('click',e=>{const b=e.target.closest('.tp');if(b)choose(+b.dataset.i,true)});
const PD={'HR Summit':'Event creatives for the HR Summit.','International':'Study-abroad pathway carousels and social posts.','Admission Project':'The Admission 2026 campaign, one creative per course.'};
$('#proj').innerHTML=G.slice(0,3).map((t,i)=>`<button class="pj" data-i="${i}"><span class="im"><img src="${t.items[0].s}" alt="Cover of the ${t.n} project"></span><b>${t.n==='International'?'International Projects':t.n}</b><span class="d">${PD[t.n]}</span><em>${t.items.length} designs · Play ▸</em></button>`).join('');
$('#proj').addEventListener('click',e=>{const b=e.target.closest('.pj');if(!b)return;choose(+b.dataset.i,true)});
choose(0,false);addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);

/* lightbox */
const lb=$('#lb'),lbi=$('#lbi');let li=0,opener=null;
function show(k){const t=G[cur];li=(k+t.items.length)%t.items.length;lbi.src=t.items[li].s;lbi.alt=`${t.n} design, track ${li+1}`;$('#lc').textContent=`TRACK ${li+1} / ${t.items.length} · ${t.n.toUpperCase()}`}
strip.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;opener=c;show(+c.dataset.k);lb.classList.add('open');document.documentElement.style.overflow='hidden';$('#lx').focus()});
function shut(){lb.classList.remove('open');document.documentElement.style.overflow='';opener&&opener.focus()}
let sx=0;lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(li+(d<0?1:-1))},{passive:true});
$('#lx').onclick=shut;$('#lp').onclick=()=>show(li-1);$('#ln').onclick=()=>show(li+1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')shut()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')shut();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});

/* Mixie */
const bub=$('#bub'),mixie=$('#mixie'),secs=['top','about','projects','tracks','vylance','skills','mixtapes','contact'];let tm,sec=0,dir=1;
function say(t){clearInterval(tm);if(RM){bub.textContent=t;return}bub.textContent='';let i=0;tm=setInterval(()=>{bub.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(tm)},24)}
const io=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;const n=secs.indexOf(id);if(n!==sec||!bub.textContent){sec=n;say(e.target.dataset.quip)}}}),{rootMargin:'-35% 0px -45% 0px'}):null;
if(io)document.querySelectorAll('[data-quip]').forEach(s=>io.observe(s));else say($('#top').dataset.quip);
$('#mx').onclick=()=>{const n=secs[(sec+1)%secs.length];document.getElementById(n).scrollIntoView({behavior:RM?'auto':'smooth'})};

/* smooth loop */
let ly=scrollY,idle;const ht=$('#heroTape');
function loop(){
  const y=scrollY,v=y-ly;ly=y;vel+=(v-vel)*.18;
  if(Math.abs(v)>.5){mixie.classList.add('walk');dir=v>0?1:-1;mixie.style.setProperty('--dir',dir);clearTimeout(idle);idle=setTimeout(()=>mixie.classList.remove('walk'),160)}
  if(y<innerHeight*1.5&&!RM)ht.style.transform=`rotate(${-8+y*.012}deg) translateY(${y*.06}px)`;
  const top=pin.offsetTop,span=pin.offsetHeight-stage.offsetHeight,p=span>0?Math.min(1,Math.max(0,(y-top)/span)):0;
  tx=-p*maxX;x+=(tx-x)*(RM?1:.11);
  const sk=RM?0:Math.max(-5,Math.min(5,(tx-x)*-.02));
  strip.style.transform=`translate3d(${x.toFixed(1)}px,0,0) skewX(${sk.toFixed(2)}deg)`;
  bar.style.width=(p*100).toFixed(1)+'%';
  const n=G[cur].items.length;trk.textContent='TRACK '+String(Math.round(p*(n-1))+1).padStart(2,'0')+' / '+n;
  requestAnimationFrame(loop)}
loop();
