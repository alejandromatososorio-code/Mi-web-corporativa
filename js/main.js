// js/main.js · DLNexus Project · R0. Núcleo del kit (E1–E3, E13, M1, M2) + selector de áreas y barra fija móvil.
(function(){"use strict";
const $=(s,c)=>(c||document).querySelector(s),$$=(s,c)=>[...(c||document).querySelectorAll(s)];
const safe=(fn,n)=>{try{fn()}catch(e){console.warn("["+n+"]",e)}};
const MARCA={nombre:"DLNexus Project",whatsapp:"5356799321",correo:"dlnexusproject@gmail.com",precioArea:500,moneda:"USD"};
const num=n=>n.toLocaleString("es-ES",{maximumFractionDigits:0});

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

/* ===== E13 «ver más» (FAQ) ===== */
function initMas(){$$("[data-pagina]").forEach(l=>{const n=+l.dataset.pagina,it=[...l.children],b=l.nextElementSibling;
if(!b||!b.matches("[data-mas]"))return;
if(it.length<=n){b.remove();return}
it.slice(n).forEach(i=>i.classList.add("oculto"));
b.addEventListener("click",()=>{it.filter(i=>i.classList.contains("oculto")).slice(0,n).forEach(i=>i.classList.remove("oculto"));
if(!l.querySelector(".oculto"))b.remove()})})}

/* ===== Barra de progreso (plan B si el navegador no soporta animation-timeline) ===== */
function initProgreso(){const p=$(".progreso");if(!p||(window.CSS&&CSS.supports("animation-timeline","scroll()")))return;
const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;p.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"};f();addEventListener("scroll",f,{passive:true})}

/* ===== Barra fija de «Solicitar diagnóstico» (solo móvil por CSS; se oculta al llegar al contacto) ===== */
function initCtaFija(){const c=$(".cta-fija"),ct=$("#contacto");if(!c||!ct||!("IntersectionObserver" in window))return;
let enContacto=false;
const f=()=>c.classList.toggle("on",scrollY>600&&!enContacto);
new IntersectionObserver(es=>{enContacto=es[0].isIntersecting;f()}).observe(ct);
addEventListener("scroll",f,{passive:true});f()}

/* ===== Selector de áreas: total = áreas × precio por área ===== */
function areasElegidas(){return $$("input[name=area]:checked").map(i=>i.value)}
function initAreas(){const o=$("#total-areas");if(!o)return;
const pintar=()=>{const a=areasElegidas(),n=a.length;
o.textContent=n?n+(n===1?" área":" áreas")+" · Total estimado: "+num(n*MARCA.precioArea)+" "+MARCA.moneda+". El alcance y la duración se confirman antes de empezar.":"Marca las áreas para ver el total estimado.";
const c=$("#c-areas");if(c)c.textContent="Áreas de interés: "+(n?a.join(", "):"aún sin elegir (se definen al acordar el alcance).")};
$$("input[name=area]").forEach(i=>i.addEventListener("change",pintar));pintar()}

/* ===== M1 · Calculadora: coste mensual y anual de una tarea repetitiva ===== */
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

/* ===== M2 · Contacto por WhatsApp o correo (no guarda nada) ===== */
function initContacto(){const f=$("#form-contacto");if(!f)return;
const v=id=>($("#"+id).value||"").trim();
f.addEventListener("click",e=>{const b=e.target.closest("[data-via]");if(!b||!f.reportValidity())return;
const a=areasElegidas(),L=["Hola, soy "+v("c-nombre")+" ("+v("c-empresa")+"). Quiero solicitar un diagnóstico empresarial."];
if(a.length)L.push("Áreas de interés: "+a.join(", "));
if(v("c-pais"))L.push("País: "+v("c-pais"));
L.push("Sector: "+v("c-sector"));
if(v("c-emp"))L.push("Empleados: "+v("c-emp"));
L.push("Principal problema: "+v("c-problema"));
if(v("c-objetivo"))L.push("Objetivo: "+v("c-objetivo"));
L.push("Contacto: "+v("c-contacto"));
const t=L.join("\n"),w=String(MARCA.whatsapp).replace(/\D/g,"");
location.href=b.dataset.via==="wa"?"https://wa.me/"+w+"?text="+encodeURIComponent(t):"mailto:"+MARCA.correo+"?subject="+encodeURIComponent("Solicitud de diagnóstico empresarial")+"&body="+encodeURIComponent(t)})}

function boot(){safe(initNav,"nav");safe(initMenu,"menu");safe(initReveal,"reveal");safe(initProgreso,"progreso");safe(initCtaFija,"cta");
safe(initMas,"mas");safe(initAreas,"areas");safe(initCalc,"calc");safe(initContacto,"contacto")}
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
