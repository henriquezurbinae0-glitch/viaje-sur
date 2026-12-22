/* ===== Personaliza aquí ===== */
const CFG={
  fecha:"29 de Junio de 2027",
  firma:"Tuyo, siempre",
  carta:[
    "Javiera:",
    "Quiero darte las gracias por todo el amor que me entregas día a día, por tu respeto y lealtad incondicional, por hacer que cada día que pasemos juntos sea especial, bonito y lleno de emociones. Quiero agradecerte por confiar en mí y por estar construyendo algo tan lindo y fuerte juntos. Estoy orgulloso de la mujer que eres y me da una tranquilidad saber que tengo a alguien como tú a mi lado, con ese corazón tan grande y esa manera tan linda de amar.",
    "Nunca olvides que yo siempre estaré para ti, en las buenas, malas y peores. Siento que me he sacado la lotería contigo, con coincidir y hacer una vida juntos. Tú eres lo más importante en mi vida y espero estar siempre a la altura del amor tan sincero y especial que me entregas.",
    "Te amo por sobre todas las cosas y te amaré por siempre.",
    "Bueno y ahora quiero invitarte a una nueva aventura para nuestro aniversario. Unos días en el sur que tanto nos gusta recorrer, para así seguir coleccionando momentos inolvidables juntos. Estas vacaciones son una manera de agradecer todas las cosas que haces por mí y todo ese amor que me entregas. Te amo!"
  ]
};
const STOPS=[
 {n:"Laguna Corazón",t:"Un rincón de agua y silencio",p:"Un paseo tranquilo para caminar sin apuro, tomarnos de la mano y quedarnos mirando el agua.",pt:[["Laguna Corazón","fotos/lagunacorazon.jpg",""]],xy:[250,172],side:-1},
 {n:"Lago Pirihueico",t:"Aguas profundas entre montañas",p:"Navegar el lago y perdernos entre bosque nativo y volcanes. Solo naturaleza y nosotros dos.",pt:[["Lago Pirihueico","fotos/lagopirihueico.jpg",""]],xy:[276,345],side:-1},
 {n:"Huilo-Huilo",t:"Bosque valdiviano y cascadas",p:"Rincones de cuento, saltos de agua y un volcán de fondo. Un lugar para sentirnos dentro de una película.",pt:[["Huilo-Huilo","fotos/huilohuilo.jpg",""]],xy:[208,405],side:1},
 {n:"Coñaripe",t:"Termas y lago Calafquén",p:"Para cerrar el viaje: aguas calientes entre la naturaleza, el lago y un cielo lleno de estrellas.",pt:[["Lago Calafquén","fotos/conaripe.jpg",""]],xy:[185,292],side:-1}
];
const START=[190,40];
const $=s=>document.querySelector(s),NS="http://www.w3.org/2000/svg";
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* gate */
function petals(n,cls){for(let i=0;i<n;i++){const s=document.createElement("span");s.className=cls;s.style.left=Math.random()*100+"vw";s.style.setProperty("--dx",(Math.random()*160-80)+"px");s.style.setProperty("--r",(Math.random()*720)+"deg");s.style.animationDuration=(4+Math.random()*4)+"s";s.style.animationDelay=Math.random()*1.4+"s";document.body.appendChild(s);setTimeout(()=>s.remove(),10500)}}
const aud=$("#aud"),mus=$("#mus");
function mmsg(t){let d=$("#mtoast");if(!d){d=document.createElement("div");d.id="mtoast";d.style.cssText="position:fixed;top:64px;right:14px;max-width:240px;z-index:26;background:#F5F5EB;border:1px solid #C1B6A3;border-radius:10px;padding:8px 12px;font-size:13px;color:#4b4036;line-height:1.3";document.body.appendChild(d)}d.textContent=t;clearTimeout(d._t);d._t=setTimeout(()=>d.remove(),8000)}
function mfail(e){const c=aud.error&&aud.error.code;mus.setAttribute("aria-pressed","false");mmsg(c===4?"No se pudo cargar musica.mp3: no se encuentra el archivo o el formato no es válido.":c===3?"El archivo de música está dañado.":e&&e.name==="NotAllowedError"?"El navegador bloqueó el sonido. Toca el botón otra vez.":"No se pudo reproducir la música ("+((e&&e.name)||c)+").")}
function mplay(){aud.play().then(()=>mus.setAttribute("aria-pressed","true")).catch(mfail)}
$("#seal").onclick=()=>{$("#gate").classList.add("off");$("#main").hidden=false;if(!rm)petals(26,"petal");scrollTo(0,0);
 if(aud&&mus){mus.hidden=false;aud.volume=.6;mplay()}};
if(aud&&mus)mus.onclick=()=>{if(aud.paused)mplay();else{aud.pause();mus.setAttribute("aria-pressed","false")}};

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));

/* decor */
const w=$("#waves");[[200,60],[40,120],[30,260],[60,330],[40,520],[130,500],[20,400]].forEach(([x,y])=>mk("path",{d:`M${x} ${y}q8-6 16 0t16 0`},w));
const mt=$("#mts");for(let y=30,i=0;y<540;y+=46,i++){const x=326+(i%2)*14;mk("path",{d:`M${x-20} ${y+24}L${x} ${y-14}L${x+20} ${y+24}Z`},mt);mk("path",{d:`M${x-6} ${y-2}L${x} ${y-14}L${x+6} ${y-2}Z`,fill:"var(--card)"},mt)}

/* road */
const pts=[START,[225,100],STOPS[0].xy,[268,255],STOPS[1].xy,[250,395],STOPS[2].xy,[188,350],STOPS[3].xy];
let d=`M${pts[0]}`;for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],e=pts[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c[0]},${c[1]}`}
const road=$("#road");road.setAttribute("d",d);$("#road2").setAttribute("d",d);
const L=road.getTotalLength(),prog=$("#prog");prog.setAttribute("d",d);prog.style.strokeDasharray=L;prog.style.strokeDashoffset=L;
STOPS.forEach(s=>{let best=0,bd=1e9;for(let l=0;l<=L;l+=2){const p=road.getPointAtLength(l),k=(p.x-s.xy[0])**2+(p.y-s.xy[1])**2;if(k<bd){bd=k;best=l}}s.len=best});
const sg=$("#stops");
mk("circle",{cx:START[0],cy:START[1],r:6,fill:"var(--gold)"},sg);
mk("text",{x:START[0]+12,y:START[1]+5,class:"lbl on"},sg).textContent="Santiago";
STOPS.forEach((s,i)=>{s.c=mk("circle",{cx:s.xy[0],cy:s.xy[1],r:8,class:"stop",tabindex:0,role:"button","aria-label":s.n},sg);
 s.l=mk("text",{x:s.xy[0]+s.side*14,y:s.xy[1]+5,class:"lbl","text-anchor":s.side<0?"end":"start"},sg);s.l.textContent=s.n;
 const f=()=>{stopAuto();driveTo(STOPS[i].len)};s.c.onclick=f;s.c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
const car=$("#car");sg.appendChild(car);
function place(l){const a=road.getPointAtLength(Math.min(l,L-1)),b=road.getPointAtLength(Math.min(l+1,L));car.setAttribute("transform",`translate(${a.x},${a.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})`);prog.style.strokeDashoffset=L-l}
place(0);

/* drive */
let at=-1,cur=0,auto=false,timer=0,raf=0;
const go=$("#go"),rng=$("#rng"),note=$("#note");
function label(){go.textContent=at<0?"Arrancar el motor":at<STOPS.length-1?"Siguiente parada":"Ver fotos de los lugares"}
function sync(l){let k=-1;STOPS.forEach((s,i)=>{const on=l>=s.len-2;s.c.classList.toggle("on",on);s.l.classList.toggle("on",on);if(on)k=i});if(k!==at){at=k;label()}}
function move(l){cur=l;place(l);rng.value=l/L*1000;sync(l)}
function driveTo(t,after){cancelAnimationFrame(raf);const f=cur,dur=rm?1:Math.max(1500,Math.abs(t-f)*13),t0=performance.now();
 (function step(n){const k=Math.min(1,(n-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;move(f+(t-f)*e);if(k<1)raf=requestAnimationFrame(step);else if(after)after()})(t0)}
function stopAuto(){const was=auto;auto=false;clearTimeout(timer);cancelAnimationFrame(raf);if(was)note.textContent="Ahora tú tienes el volante"}
rng.oninput=()=>{stopAuto();move(rng.value/1000*L)};
go.onclick=()=>{stopAuto();if(at===STOPS.length-1){$("#lugares").scrollIntoView();return}driveTo(STOPS[at+1].len)};
function seq(){if(!auto)return;if(at>=STOPS.length-1){auto=false;note.textContent="Llegamos ♥ Puedes volver a conducir cuando quieras";return}
 driveTo(STOPS[at+1].len,()=>{if(auto)timer=setTimeout(seq,5000)})}
if(!rm)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();auto=true;note.textContent="El auto parte solo. Toca el botón o desliza para tomar el volante";timer=setTimeout(seq,1600)}},{threshold:.6}).observe($("#map"));
label();

/* galería: una sola tira que se desliza hacia el lado */
const strip=$("#strip"),dots=$("#dots"),slides=[];
STOPS.forEach((s,i)=>s.pt.forEach(q=>slides.push({i,s,q})));
strip.innerHTML=slides.map(o=>`<figure class="slide" data-i="${o.i}"><i><img src="${o.q[1]}" alt="${o.q[0]}" loading="lazy" onerror="this.remove()"></i><figcaption><b class="serif">${o.s.n}</b><span>${o.s.t}</span></figcaption></figure>`).join("");
dots.innerHTML=slides.map(()=>"<span></span>").join("");
function mark(){const c=strip.scrollLeft+strip.clientWidth/2;let b=0,bd=1e9;[...strip.children].forEach((f,k)=>{const d=Math.abs(f.offsetLeft+f.offsetWidth/2-c);if(d<bd){bd=d;b=k}});[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===b))}
strip.addEventListener("scroll",()=>requestAnimationFrame(mark));mark();

/* letter */
$("#letter").innerHTML=CFG.carta.map(t=>`<p class="rv">${t}</p>`).join("")+`<p class="sig rv"><span style="color:#d4202c">♥</span></p>`;
document.querySelectorAll("#letter .rv").forEach((e,i)=>{e.style.transitionDelay=(i%2)*.1+"s";io.observe(e)});
$("#fecha").textContent=CFG.fecha;

/* invitation */
$("#yes").onclick=()=>{$("#ask").style.display="none";const d=$("#done");d.style.display="block";if(!rm)petals(34,"heart");document.querySelectorAll(".heart").forEach(h=>{h.textContent="♥";h.style.fontSize=(14+Math.random()*20)+"px"});d.scrollIntoView({block:"center"})};
const no=$("#no"),lines=["Déjame pensarlo","¿Segura?","Mmm, inténtalo otra vez","Mejor di que sí ♥"];let nn=0;
function dodge(){nn++;no.textContent=lines[Math.min(nn,lines.length-1)];if(!rm){no.style.transition="transform .4s";no.style.transform=`translate(${(Math.random()*120-60)|0}px,${(Math.random()*60-10)|0}px)`}}
no.addEventListener("mouseenter",dodge);no.addEventListener("click",dodge);

/* vale termas */
const canje=$("#canje");
if(canje)canje.onclick=()=>{$("#ticket").classList.add("used");canje.textContent="Vale canjeado ♥";canje.disabled=true;
 if(!rm){petals(26,"heart");document.querySelectorAll(".heart").forEach(h=>{h.textContent="♥";h.style.fontSize=(14+Math.random()*20)+"px"})}};


/* partículas suaves del inicio */
const hero=$("#hero");
if(hero&&!rm)for(let i=0;i<16;i++){const m=document.createElement("i"),z=3+Math.random()*4;m.className="mote";m.style.cssText=`left:${Math.random()*100}%;bottom:${8+Math.random()*30}%;width:${z}px;height:${z}px;animation-duration:${9+Math.random()*9}s;animation-delay:${-Math.random()*12}s`;hero.appendChild(m)}

/* la carta da paso al resto */
$("#seguir").onclick=()=>$("#hero").scrollIntoView({behavior:rm?"auto":"smooth"});
if(hero)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){hero.classList.add("in");o.disconnect()}},{threshold:.35}).observe(hero);
