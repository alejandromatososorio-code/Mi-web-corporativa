// js/main.js · Disruption · R0. Sin dependencias. Cada módulo se inicia dentro de safe(): si uno falla, el resto sigue.
(function(){"use strict";
const $=(s,c)=>(c||document).querySelector(s),$$=(s,c)=>[...(c||document).querySelectorAll(s)];
const safe=(fn,n)=>{try{fn()}catch(e){console.warn("["+n+"]",e)}};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
// Datos del negocio: un solo sitio (el HTML también los lleva escritos para que se vean sin JS)
const MARCA={nombre:"Disruption",whatsapp:"5356799321",correo:"disruption@gmail.com",precioArea:500,moneda:"USD"};
const num=n=>n.toLocaleString("es-ES",{maximumFractionDigits:0});

/* ===== Cabecera y menú móvil ===== */
function initNav(){const n=$(".nav");if(!n)return;const f=()=>n.classList.toggle("is-scrolled",scrollY>40);f();addEventListener("scroll",f,{passive:true})}
function initMenu(){const b=$("[data-menu]"),m=$(".nav-mobile");if(!b||!m)return;
const t=o=>{m.setAttribute("aria-hidden",String(!o));b.setAttribute("aria-expanded",String(o));b.textContent=o?"Cerrar":"Menú";if(o){const a=$("a",m);a&&setTimeout(()=>a.focus(),50)}};
b.addEventListener("click",()=>t(m.getAttribute("aria-hidden")!=="false"));
m.addEventListener("click",e=>{if(e.target.closest("a"))t(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&m.getAttribute("aria-hidden")==="false"){t(false);b.focus()}})}

/* ===== Aparición suave al hacer scroll (con plan B) ===== */
function initReveal(){const els=$$("[data-reveal]");
if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("on"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.01,rootMargin:"0px 0px -2% 0px"});
els.forEach(e=>io.observe(e));
setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add("on")}),3000)}

/* ===== Diagrama del hero: se dibuja una sola vez ===== */
function initHero(){const h=$(".hv");if(!h)return;if(reduced){h.classList.add("on");return}requestAnimationFrame(()=>setTimeout(()=>h.classList.add("on"),150))}

/* ===== Barra fija «Solicitar diagnóstico» (solo móvil por CSS; se oculta en el contacto) ===== */
function initCtaFija(){const c=$(".cta-fija"),ct=$("#contacto");if(!c||!ct||!("IntersectionObserver" in window))return;
let en=false;const f=()=>c.classList.toggle("on",scrollY>600&&!en);
new IntersectionObserver(es=>{en=es[0].isIntersecting;f()}).observe(ct);addEventListener("scroll",f,{passive:true});f()}

/* ===== «Ver más» en las preguntas frecuentes ===== */
function initMas(){$$("[data-pagina]").forEach(l=>{const n=+l.dataset.pagina,it=[...l.children],b=l.parentElement.querySelector("[data-mas]");
if(!b)return;if(it.length<=n){b.remove();return}
it.slice(n).forEach(i=>i.classList.add("oculto"));
b.addEventListener("click",()=>{it.filter(i=>i.classList.contains("oculto")).slice(0,n).forEach(i=>i.classList.remove("oculto"));
if(!l.querySelector(".oculto"))b.remove()})})}

/* ===== Selector de áreas: total = áreas × precio por área ===== */
function areasElegidas(){return $$("input[name=area]:checked").map(i=>i.value)}
function initAreas(){const o=$("#total-areas");if(!o)return;
const pintar=()=>{const a=areasElegidas(),n=a.length;
o.textContent=n?n+(n===1?" área":" áreas")+" · Total estimado: "+num(n*MARCA.precioArea)+" "+MARCA.moneda+". El alcance y la duración se confirman antes de empezar.":"Marca las áreas para ver el total estimado.";
const c=$("#c-areas");if(c)c.textContent="Áreas de interés: "+(n?a.join(", "):"aún sin elegir (se definen al acordar el alcance).")};
$$("input[name=area]").forEach(i=>i.addEventListener("change",pintar));pintar()}

/* ===== Calculadora: coste mensual y anual de una tarea repetitiva ===== */
function initCalc(){const f=$("#calc");if(!f)return;
f.addEventListener("submit",e=>{e.preventDefault();
const p=parseFloat($("#k-personas").value),h=parseFloat($("#k-horas").value),c=parseFloat($("#k-coste").value),hr=$("#k-herr").value===""?0:parseFloat($("#k-herr").value),o=$("#k-res");
o.textContent="";
const ok=p>=1&&p<=1e4&&h>0&&h<=80&&c>0&&c<1e6&&hr>=0&&hr<1e7;
if(!ok){o.textContent="Revisa los datos: personas (1 a 10.000), horas por semana (hasta 80) y coste por hora mayores que cero.";return}
const horasMes=p*h*52/12,mes=horasMes*c+hr,anio=mes*12;
const a=document.createElement("b");a.textContent="≈ "+num(mes)+" al mes · ≈ "+num(anio)+" al año";
const s=document.createElement("small");s.textContent="Equivale a unas "+num(horasMes)+" horas de trabajo al mes en esta tarea"+(hr>0?", más tus herramientas":"")+". Simulación con los datos que has introducido: no es un ahorro garantizado.";
o.append(a,s)})}

/* ===== Contacto: redacta el mensaje; no guarda ni envía nada por sí mismo ===== */
function initContacto(){const f=$("#form-contacto");if(!f)return;
const v=id=>($("#"+id).value||"").trim(),est=$("#c-estado");
f.addEventListener("click",e=>{const b=e.target.closest("[data-via]");if(!b)return;
if(est)est.textContent="";
if(!f.reportValidity()){if(est)est.textContent="Completa los campos obligatorios (*).";return}
const a=areasElegidas(),L=["Hola, soy "+v("c-nombre")+" ("+v("c-empresa")+"). Quiero solicitar un diagnóstico empresarial."];
if(a.length)L.push("Áreas de interés: "+a.join(", "));
if(v("c-pais"))L.push("País: "+v("c-pais"));
L.push("Sector: "+v("c-sector"));
if(v("c-emp"))L.push("Empleados: "+v("c-emp"));
L.push("Principal problema: "+v("c-problema"));
if(v("c-objetivo"))L.push("Objetivo: "+v("c-objetivo"));
if(v("c-herr"))L.push("Herramientas que uso: "+v("c-herr"));
if(v("c-inicio"))L.push("Inicio deseado: "+v("c-inicio"));
L.push("Contacto: "+v("c-contacto"));
const t=L.join("\n"),w=String(MARCA.whatsapp).replace(/\D/g,"");
if(est)est.textContent=b.dataset.via==="wa"?"Abriendo WhatsApp con tu mensaje. Revísalo y envíalo.":"Abriendo tu correo con el mensaje. Revísalo y envíalo.";
location.href=b.dataset.via==="wa"?"https://wa.me/"+w+"?text="+encodeURIComponent(t):"mailto:"+MARCA.correo+"?subject="+encodeURIComponent("Solicitud de diagnóstico empresarial")+"&body="+encodeURIComponent(t)})}

/* ===== Demostración: pestañas (sin JS se ven todas las partes seguidas) ===== */
function initDemo(){const d=$("#demo");if(!d)return;
const tabs=$$("[data-tab]",d),pans=$$("[data-v]",d),dg=$(".dg",d),ley=$("#leyenda");
const L={proceso:"Mapa simplificado del proceso. Caso simulado «Reformas Aranda»: no es un cliente real.",
problema:"Los números marcan los cuatro pasos con fricción declarada por el equipo. Caso simulado.",
oportunidad:"Verde: el paso que cambia con la plantilla (1). Punteado: el paso que desaparece. Caso simulado.",
roadmap:""};
pans.forEach(p=>{p.setAttribute("role","tabpanel");p.tabIndex=0});
function ir(k,foco){d.dataset.vista=k;if(dg)dg.dataset.vista=k;
tabs.forEach(t=>{const on=t.dataset.tab===k;t.setAttribute("aria-selected",String(on));t.tabIndex=on?0:-1;if(on&&foco)t.focus()});
pans.forEach(p=>{p.hidden=p.dataset.v!==k});if(ley)ley.textContent=L[k]||""}
tabs.forEach((t,i)=>{t.addEventListener("click",()=>ir(t.dataset.tab));
t.addEventListener("keydown",e=>{const n=tabs.length;let j=-1;
if(e.key==="ArrowRight")j=(i+1)%n;else if(e.key==="ArrowLeft")j=(i+n-1)%n;else if(e.key==="Home")j=0;else if(e.key==="End")j=n-1;
if(j>=0){e.preventDefault();ir(tabs[j].dataset.tab,true)}})});
ir("proceso")}

/* ===== Privacidad: se abre al llegar por el enlace #privacidad ===== */
function initLegal(){const l=$("#privacidad");if(!l)return;const f=()=>{if(location.hash==="#privacidad")l.open=true};f();addEventListener("hashchange",f)}

function boot(){safe(initNav,"nav");safe(initMenu,"menu");safe(initReveal,"reveal");safe(initHero,"hero");safe(initCtaFija,"cta");
safe(initMas,"mas");safe(initAreas,"areas");safe(initCalc,"calc");safe(initContacto,"contacto");safe(initDemo,"demo");safe(initLegal,"legal")}
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
