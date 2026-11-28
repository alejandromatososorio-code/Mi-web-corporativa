/* js/fx.js · efectos de std y full (se carga diferido, solo si el nivel no es lite) */
(function(){"use strict";const E=window.Estudio;if(!E)return;const {$,$$,safe,loop,reduced,fineHover,nivel}=E;
/* E17 parallax suave: imagen más alta que su hueco, máx. ±40 px */
function initParallax(){if(reduced)return;const it=$$("[data-parallax]").map(el=>({el,v:parseFloat(el.dataset.parallax)||.08,on:false}));if(!it.length)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{const o=it.find(i=>i.el===e.target);if(o)o.on=e.isIntersecting}),{rootMargin:"100px"});it.forEach(o=>io.observe(o.el));
let y=-1;loop.add(()=>{if(scrollY===y)return;y=scrollY;it.forEach(o=>{if(!o.on)return;const r=o.el.getBoundingClientRect(),d=(r.top+r.height/2-innerHeight/2)*o.v;
o.el.style.transform="translate3d(0,"+Math.max(-40,Math.min(40,-d)).toFixed(1)+"px,0) scale(1.12)"})})}
/* E18 barra de progreso: solo hace falta si el navegador no trae la versión CSS */
function initProgreso(){const p=$(".progreso");if(!p||(window.CSS&&CSS.supports("animation-timeline","scroll()")))return;
const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;p.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"};f();addEventListener("scroll",f,{passive:true})}
safe(initParallax,"parallax");safe(initProgreso,"progreso");
})();
