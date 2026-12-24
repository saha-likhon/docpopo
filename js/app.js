const L=()=>localStorage.lang==='bn'?'bn':'en',T=(e,b)=>L()==='bn'?b:e,store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage[k]||'[]');localStorage[k]=JSON.stringify(v)}catch{return[]}};
const CATS={All:['সব','#e2577a'],PDF:['PDF','#e5484d'],Image:['ছবি','#8b5cf6'],Social:['সোশ্যাল','#e8609c'],Utility:['দরকারি','#0d9488'],Bangladesh:['বাংলাদেশ','#15803d'],Business:['ব্যবসা','#d97706']};
const P={doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01',lock:'M6 11h12v10H6zM9 11V8a3 3 0 016 0v3',text:'M5 6h14M12 6v13M9 19h6',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM5 21c1-8 13-8 14 0',calc:'M6 3h12v18H6zM9 7h6M9 12h.01M15 12h.01M9 16h.01M15 16h.01',scan:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10',music:'M9 18V6l10-2v11M9 18a3 2 0 11-.1 0M19 15a3 2 0 11-.1 0',crop:'M7 3v14h14M3 7h14v14',spark:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z'};
const icon=id=>/mp4/.test(id)?P.music:/protect|unlock/.test(id)?P.lock:/ocr|scan|qr|barcode/.test(id)?P.scan:/crop|resiz/.test(id)?P.crop:/calc|emi|gpa|unit|percent/.test(id)?P.calc:/photo$|passport|profile|cv/.test(id)?P.user:/text|word|caption|hashtag|bijoy|phonetic|json|password/.test(id)?P.text:/pdf|invoice|agreement/.test(id)?P.doc:/enhance|heal|upscal|remover|meme/.test(id)?P.spark:P.img;
const by=Object.fromEntries(REG.map(t=>[t.id,t]));let cat='All',busy=false;
const hay=t=>(t.en+' '+t.bn+' '+t.id+' '+t.de+' '+t.db+' '+t.c+' '+CATS[t.c][0]).toLowerCase();
const fuzzy=(q,t)=>q.split(/\s+/).every(w=>hay(t).includes(w)||(w.length>2&&t.en.toLowerCase().split(' ').some(n=>{let i=0;for(const c of n)if(c===w[i])i++;return i===w.length&&n[0]===w[0]})));
const mark=(s,q)=>{const i=q?s.toLowerCase().indexOf(q):-1;return i<0?s:s.slice(0,i)+'<mark>'+s.slice(i,i+q.length)+'</mark>'+s.slice(i+q.length)};
const card=(t,q='',n=0)=>{const f=store('fav').includes(t.id),name=T(t.en,t.bn);return`<article class="card" style="--c:${CATS[t.c][1]};--d:${Math.min(n,20)*25}ms"><a href="#/${t.id}"><span class="ic"><svg viewBox="0 0 24 24"><path d="${icon(t.id)}"/></svg></span><b>${mark(name,q)}</b><small>${T(t.de,t.db)}</small></a><button class="star" data-fav="${t.id}" aria-pressed="${f}" aria-label="${T('Favourite','প্রিয়')} ${name}">${f?'★':'☆'}</button></article>`};
const rail=(title,ids)=>{const l=ids.map(i=>by[i]).filter(Boolean);return l.length?`<h2>${title}</h2><div class="rail">${l.map(t=>card(t)).join('')}</div>`:''};
function list(){const q=$('#q').value.trim().toLowerCase(),f=REG.filter(t=>(cat==='All'||t.c===cat)&&(!q||fuzzy(q,t))),fav=store('fav');
 $('#rails').innerHTML=q||cat!=='All'?'':(fav.length?rail(T('Your favourites','আপনার প্রিয়'),fav):`<p class="hint">${T('Tap ☆ on any tool to keep it here.','যেকোনো টুলের ☆ চাপলে এখানে থাকবে।')}</p>`)+rail(T('Recently used','সম্প্রতি ব্যবহৃত'),store('recent'))+rail(T('Popular tools','জনপ্রিয় টুল'),['merge-pdf','job-photo','resize-to-kb','jpg-to-pdf','pdf-to-word','signature-resizer','mp4-to-mp3']);
 $('#grid').innerHTML=f.length?f.map((t,n)=>card(t,q,n)).join(''):`<p class="empty">${T('Nothing matched. Try “pdf”, “photo” or “ছবি”.','কিছু পাওয়া যায়নি। “pdf”, “photo” বা “ছবি” লিখে দেখুন।')}</p>`;
 $('#pills').innerHTML=Object.keys(CATS).map(c=>`<button data-cat="${c}" aria-pressed="${c===cat}" style="--c:${CATS[c][1]}">${T(c,CATS[c][0])} <i>${c==='All'?REG.length:REG.filter(t=>t.c===c).length}</i></button>`).join('')}
function route(){if(busy){location.reload();return}const t=by[location.hash.slice(2)];$('#home').hidden=!!t;$('#tool').hidden=!t;
 $$('[data-bn]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=T(e.dataset.en,e.dataset.bn)});$('#lang').textContent=T('বাংলা','English');document.documentElement.lang=L();$('#q').placeholder=T('Search 64 tools… (press /)','৬৪টি টুল খুঁজুন… ( / চাপুন)');
 if(!t){ID='';document.title='Docpopo: 64 working tools';list();return}
 ID=t.id;document.title=T(t.en,t.bn)+' | Docpopo';store('recent',[ID,...store('recent').filter(i=>i!==ID)].slice(0,6));
 $('#title').textContent=T(t.en,t.bn);$('#desc').textContent=T(t.de,t.db);$('#note').textContent=t.note?T(...t.note):'';out.textContent='';
 $('#fields').innerHTML=t.html;$$('#fields [data-bn]').forEach(e=>e.textContent=T(e.textContent,e.dataset.bn));
 if(L()==='bn')$$('#fields label:not(.drop)').forEach(l=>{const n=l.firstChild,s=n.textContent.trim();if(BN[s])n.textContent=BN[s]});
 $$('#fields input[type=file]').forEach(i=>i.onchange=()=>preview(i));
 const d=$('#fields .drop');if(d){d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');d.ondrop=e=>{e.preventDefault();d.classList.remove('over');const i=d.querySelector('input'),x=new DataTransfer;[...e.dataTransfer.files].slice(0,i.multiple?99:1).forEach(f=>x.items.add(f));i.files=x.files;preview(i)}}
 scrollTo(0,0)}
function preview(i){let p=i.parentNode.querySelector('.prev');if(!p){p=document.createElement('div');p.className='prev';i.after(p)}p.textContent='';for(const f of i.files){const s=document.createElement('span');if(f.type.startsWith('image/')&&!/hei[cf]/.test(f.type)){const m=new Image;m.src=URL.createObjectURL(f);m.alt='';s.append(m)}s.append(`${f.name} (${Math.ceil(f.size/1024)} KB)`);p.append(s)}}
function toast(m){const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3200)}
function done(){clearTimeout(done.t);done.t=setTimeout(()=>toast(T('✓ Your file is ready','✓ আপনার ফাইল তৈরি')),50)}
document.addEventListener('click',e=>{const f=e.target.closest('[data-fav]'),c=e.target.closest('[data-cat]'),a=e.target.closest('a[download]');
 if(f){const i=f.dataset.fav,l=store('fav');store('fav',l.includes(i)?l.filter(x=>x!==i):[...l,i]);list()}
 if(c){cat=c.dataset.cat;list()}
 if(a)toast(T('🎉 Download started','🎉 ডাউনলোড শুরু হয়েছে'))});
$('#go').onclick=async()=>{const b=$('#go');out.textContent='';b.disabled=busy=true;b.classList.add('load');
 try{const k=$('#file')?.accept;if(X[ID])await X[ID]();else await(k==='.pdf'||ID==='jpg-to-pdf'?pdf():k?image():other())}
 catch(e){out.querySelector('progress')?.remove();const p=document.createElement('p');p.className='err';p.textContent='⚠️ '+(e?.message||e);out.append(p)}
 b.disabled=busy=false;b.classList.remove('load')};
$('#q').oninput=list;
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();location.hash='';setTimeout(()=>$('#q').focus(),30)}});
$('#lang').onclick=()=>{if(busy)return;localStorage.lang=T('bn','en');route()};
$('#dark').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.theme=d.dataset.theme};
addEventListener('hashchange',route);route();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const b=$('.stats b'),t0=performance.now(),tick=t=>{const k=Math.min(Math.max((t-t0)/900,0),1);b.textContent=Math.round(64*k);if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
