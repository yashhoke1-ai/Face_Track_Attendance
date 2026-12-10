document.addEventListener("DOMContentLoaded",()=>{
  const root=document.documentElement,menu=document.getElementById("menu"),mb=document.getElementById("menuBtn");
  const closeMenu=()=>{if(menu){menu.classList.remove("open");mb.setAttribute("aria-expanded","false")}};
  if(mb)mb.addEventListener("click",e=>{e.stopPropagation();const o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
  document.addEventListener("click",e=>{if(menu&&!menu.contains(e.target))closeMenu()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
  const tb=document.getElementById("themeBtn");
  if(tb)tb.addEventListener("click",()=>{
    const n=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=n;
    try{localStorage.setItem("theme",n)}catch(e){}document.dispatchEvent(new Event("themechange"))});
  document.querySelectorAll(".flash").forEach(f=>setTimeout(()=>{f.style.transition="opacity .4s";f.style.opacity=0;setTimeout(()=>f.remove(),400)},6000));
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll("[data-count]").forEach(el=>{
    const to=+el.dataset.count;if(still||!to)return;const t0=performance.now();
    (function tick(t){const p=Math.min((t-t0)/900,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)})(t0)});
  document.querySelectorAll("input[data-preview]").forEach(inp=>inp.addEventListener("change",()=>{
    const img=document.querySelector(inp.dataset.preview),f=inp.files[0];
    if(img&&f){img.src=URL.createObjectURL(f);img.style.display="block"}}));
  document.querySelectorAll("input[data-filter]").forEach(inp=>inp.addEventListener("input",()=>{
    const q=inp.value.toLowerCase();
    document.querySelectorAll(inp.dataset.filter).forEach(r=>r.style.display=r.textContent.toLowerCase().includes(q)?"":"none")}));
  document.querySelectorAll("[data-export]").forEach(b=>b.addEventListener("click",()=>{
    const rows=[...document.querySelectorAll(b.dataset.export+" tr")].filter(r=>r.style.display!=="none"&&r.cells.length>1);
    const csv=rows.map(r=>[...r.cells].map(c=>'"'+c.innerText.trim().replace(/"/g,'""')+'"').join(",")).join("\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="attendance.csv";a.click()}));
});
