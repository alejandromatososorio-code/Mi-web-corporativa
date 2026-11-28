/* js/main.js · DLNexus Project · carga inicial */
(function(){"use strict";
const $=(s,c)=>(c||document).querySelector(s),$$=(s,c)=>[...(c||document).querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fineHover=matchMedia("(hover:hover) and (pointer:fine)").matches;
const safe=(fn,n)=>{try{fn()}catch(e){console.warn("["+n+"]",e)}};
// Datos del negocio, un solo sitio
const MARCA={nombre:"DLNexus Project",whatsapp:"5356799321",correo:"dlnexusproject@gmail.com"};
const loop=(()=>{const fs=[];let on=0;function t(ts){fs.slice().forEach(f=>f(ts));if(fs.length)requestAnimationFrame(t);else on=0}
return{add(f){if(fs.indexOf(f)<0)fs.push(f);if(!on){on=1;requestAnimationFrame(t)}},del(f){const i=fs.indexOf(f);if(i>=0)fs.splice(i,1)}}})();
const cargar=(src,ok)=>{const s=document.createElement("script");s.src=src;s.async=true;s.onload=ok||null;s.onerror=()=>console.warn("[cargar]",src);document.head.appendChild(s)};
// Nivel de efectos: lite · std · full. Prueba con ?fx=lite|std|full
function elegirNivel(){const f=new URLSearchParams(location.search).get("fx");if(/^(lite|std|full)$/.test(f))return{n:f,forzado:true};
const nv=navigator,c=nv.connection||{},m=nv.deviceMemory||4,k=nv.hardwareConcurrency||4;
if(c.saveData||/2g/.test(c.effectiveType||"")||m<=2)return{n:"lite"};
return{n:(m>=6&&k>=6&&fineHover)?"full":"std"}}
function sondeo(cb){let n=0,last=0,sum=0;(function f(t){if(last){sum+=t-last;n++}last=t;n<20?requestAnimationFrame(f):cb(sum/n)})(performance.now())}
function arrancarFx(n){document.documentElement.dataset.fx=n;window.Estudio={$,$$,safe,loop,reduced,fineHover,nivel:n,cargar,MARCA};if(n!=="lite")cargar("js/fx.js")}
function decidirNivel(){const e=elegirNivel();if(e.forzado||e.n==="lite")return arrancarFx(e.n);
const run=()=>setTimeout(()=>sondeo(ms=>arrancarFx(ms>34?"lite":(ms>22&&e.n==="full")?"std":e.n)),400);
document.readyState==="complete"?run():addEventListener("load",run,{once:true})}
/* ===== E1–E3 ===== */
function initReveal(){const els=$$("[data-reveal]");
if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("on"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.01,rootMargin:"0px 0px -2% 0px"});
els.forEach(e=>io.observe(e));
setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add("on")}),3000)}
function initNav(){const n=$(".nav");if(!n)return;const f=()=>n.classList.toggle("is-scrolled",scrollY>80);f();addEventListener("scroll",f,{passive:true})}
function initMenu(){const b=$("[data-menu]"),m=$(".nav-mobile");if(!b||!m)return;
const t=o=>{m.setAttribute("aria-hidden",!o);b.setAttribute("aria-expanded",o)};
b.addEventListener("click",()=>t(m.getAttribute("aria-hidden")!=="false"));
m.addEventListener("click",e=>{if(e.target.closest("a"))t(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")t(false)})}
/* ===== E5 contador (cifras reales del servicio) ===== */
function initContador(){$$("[data-count]").forEach(el=>{const to=parseFloat(el.dataset.count),d=(el.dataset.count.split(".")[1]||"").length;
if(!("IntersectionObserver" in window)||reduced)return;
const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const t0=performance.now();
(function f(t){const p=Math.min((t-t0)/1400,1);el.textContent=(to*(1-(1-p)*(1-p))).toFixed(d);if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.5});io.observe(el)})}
/* ===== E13 ver más ===== */
function initMas(){$$("[data-pagina]").forEach(l=>{const n=+l.dataset.pagina,it=[...l.children],b=l.nextElementSibling;
if(!b||!b.matches("[data-mas]"))return;
if(it.length<=n){b.remove();return}
it.slice(n).forEach(i=>i.classList.add("oculto"));
b.addEventListener("click",()=>{it.filter(i=>i.classList.contains("oculto")).slice(0,n).forEach(i=>i.classList.remove("oculto"));
if(!l.querySelector(".oculto"))b.remove()})})}
/* ===== M1 calculadora: simulación, no ahorro garantizado ===== */
function initCalc(){const f=$("#calc");if(!f)return;
const P={semanasMes:52/12,escenarios:[.1,.2,.3]}; // % hipotéticos de reducción del tiempo
const n=id=>parseFloat(($("#"+id).value||"").replace(",",".")),fmt=x=>Math.round(x).toLocaleString("es");
f.addEventListener("submit",e=>{e.preventDefault();const o=$("#c-res");
const emp=n("c-emp"),h=n("c-horas"),c=n("c-coste"),herr=n("c-herr")||0;
if(!(emp>=1&&emp<=10000&&h>0&&h<=80&&c>0&&c<=1e6&&herr>=0&&herr<=1e7)){o.textContent="Revisa los datos: personas (1 o más), horas por semana (hasta 80) y coste por hora (mayor que 0).";return}
const hm=emp*h*P.semanasMes,cm=hm*c,tot=cm+herr;
let t="<table><tr><th>Horas al mes en la tarea</th><td><strong>"+fmt(hm)+" h</strong></td></tr>"
+"<tr><th>Coste mensual del tiempo</th><td><strong>"+fmt(cm)+"</strong></td></tr>"
+(herr?"<tr><th>Herramientas al mes</th><td>"+fmt(herr)+"</td></tr>":"")
+"<tr><th>Coste anual estimado</th><td><strong>"+fmt(tot*12)+"</strong></td></tr></table>"
+"<p>Si el tiempo de la tarea se redujera (hipótesis):</p><table>"
+P.escenarios.map(p=>"<tr><th>"+Math.round(p*100)+" %</th><td>"+fmt(cm*p)+" al mes · "+fmt(cm*p*12)+" al año</td></tr>").join("")+"</table>"
+"<p>Simulación matemática con tus datos, en la moneda que usaste. No es un ahorro garantizado ni un resultado de DLNexus: depende de que las mejoras se implementen y funcionen.</p>";
o.innerHTML=t})}
/* ===== M2 contacto: abre WhatsApp o correo, no guarda nada ===== */
function initContacto(){const f=$("#contacto-form");if(!f)return;
const wa=String(MARCA.whatsapp).replace(/\D/g,""),mb=$("[data-via=mail]");if(mb&&MARCA.correo)mb.hidden=false;
const est=$("#f-estado"),req=["f-nombre","f-empresa","f-datos","f-sector","f-dif"];
const msg=t=>{est.textContent=t;est.hidden=false},v=id=>$("#"+id).value.trim();
const ok=id=>id==="f-datos"?(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v(id))||v(id).replace(/\D/g,"").length>=7):v(id)!=="";
req.forEach(id=>{const el=$("#"+id),w=el.closest(".field"),chk=()=>w.classList.toggle("invalid",!ok(id));
el.addEventListener("blur",chk);["input","change"].forEach(ev=>el.addEventListener(ev,()=>{if(w.classList.contains("invalid"))chk()}))});
f.addEventListener("click",e=>{const b=e.target.closest("[data-via]");if(!b)return;
let first=null;req.forEach(id=>{const bad=!ok(id);$("#"+id).closest(".field").classList.toggle("invalid",bad);if(bad&&!first)first=$("#"+id)});
if(first){msg("Faltan datos o hay alguno incorrecto. Revisa los campos marcados.");first.focus();return}
let t="Hola, soy "+v("f-nombre")+" de "+v("f-empresa")+". Quiero solicitar un diagnóstico empresarial.\nSector: "+v("f-sector")+"\n";
if(v("f-pais"))t+="País: "+v("f-pais")+"\n";if(v("f-trab"))t+="Empleados (aprox.): "+v("f-trab")+"\n";
t+="Principal problema: "+v("f-dif")+"\n";if(v("f-obj"))t+="Objetivo: "+v("f-obj")+"\n";t+="Mi contacto: "+v("f-datos");
if(b.dataset.via==="wa"){msg("Se abre WhatsApp con tu mensaje. Pulsa enviar allí para terminar.");location.href="https://wa.me/"+wa+"?text="+encodeURIComponent(t)}
else{msg("Se abre tu correo con el mensaje. Pulsa enviar allí para terminar.");location.href="mailto:"+MARCA.correo+"?subject="+encodeURIComponent("Solicitud de diagnóstico empresarial")+"&body="+encodeURIComponent(t)}})}
function boot(){safe(initNav,"nav");safe(initMenu,"menu");safe(initReveal,"reveal");safe(initContador,"contador");safe(initMas,"mas");safe(initCalc,"calc");safe(initContacto,"contacto");safe(decidirNivel,"nivel")}
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
  
