const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5538997388825";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da N'academia e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// horário de Paracatu
const H={0:[[10,12],[16,18]],1:[[5.5,24]],2:[[0,24]],3:[[0,24]],4:[[0,24]],5:[[0,21]],6:[[9,12],[15,17]]},hh=h=>`${Math.floor(h)}h${h%1?"30":""}`;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,j=H[d].find(([a,z])=>t>=a&&t<z),on=!!j,pr=H[d].find(([a])=>a>t);
const s=on?(j[1]==24?"direto até sexta, às 21h":`até as ${hh(j[1])} de hoje`):pr?`abre hoje às ${hh(pr[0])}`:`abre amanhã às ${hh(H[(d+1)%7][0][0])}`;
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".grade li").forEach(l=>{const o=l.dataset.d==d;l.classList.toggle("hoje",o);$$(".jan i",l).forEach((c,i)=>c.classList.toggle("ja",o&&i==Math.floor(t)))})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
