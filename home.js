const q=document.querySelector('#q'),chips=[...document.querySelectorAll('.chips button')];let f='All';
function run(){const w=q.value.toLowerCase().split(/\s+/).filter(Boolean),on=f!=='All'||w.length>0;let found=0;
for(const s of document.querySelectorAll('.cat')){let n=0;for(const li of s.querySelectorAll('li[data-k]')){const ok=(f==='All'||li.dataset.cat===f)&&w.every(x=>li.dataset.k.includes(x));li.hidden=!ok;n+=ok}
s.hidden=s.id==='popular'?on:!n;if(s.id!=='popular')found+=n}
document.querySelector('#none').hidden=found>0}
q.oninput=run;
chips.forEach(c=>c.onclick=()=>{f=c.dataset.f;chips.forEach(x=>{x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});run()});
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}});
document.querySelector('#theme').onclick=()=>{const d=document.documentElement.dataset,t=d.theme==='dark'?'light':'dark';d.theme=t;try{localStorage.theme=t}catch{}};
