const C={pdf:['📕','PDF Tools','PDF টুল'],img:['🖼️','Image Tools','ছবির টুল'],print:['🖨️','Photostat & Print','ফটোস্ট্যাট ও প্রিন্ট'],text:['✍️','Text Tools','লেখার টুল'],conv:['🔁','Converter Tools','কনভার্টার টুল'],util:['🧰','Utility Tools','ইউটিলিটি টুল']};
const POP=['merge','compress','img2pdf','resize','passport','pdf2img','split','qr','idcard','count','password','imgformat'];
const U={en:{home:'Home',pop:'Popular 12',faq:'FAQ',search:'Search tools…',run:'Run tool',dl:'Download',copy:'Copy',copied:'Copied',none:'No tool matches. Try another word.',how:'How to use',h1:'Choose your file.',h2:'Enter or adjust the values.',h3:'Press Run, then copy or download the result.',wait:'Working…',pick:'Choose a file first.',top:'Popular tools'},
bn:{home:'হোম',pop:'জনপ্রিয় ১২',faq:'প্রশ্নোত্তর',search:'টুল খুঁজুন…',run:'চালান',dl:'ডাউনলোড',copy:'কপি',copied:'কপি হয়েছে',none:'কোনো টুল মেলেনি। অন্য শব্দ লিখুন।',how:'ব্যবহারবিধি',h1:'ফাইল বাছাই করুন।',h2:'মান লিখুন বা ঠিক করুন।',h3:'চালান চাপুন, তারপর ফল কপি বা ডাউনলোড করুন।',wait:'কাজ চলছে…',pick:'আগে ফাইল বাছাই করুন।',top:'জনপ্রিয় টুল'}};
const BN={f:'ফাইল',pages:'পৃষ্ঠা',angle:'কোণ',start:'শুরু',text:'লেখা',width:'প্রস্থ (px)',quality:'মান (1-100)',left:'বাম %',top:'উপর %',right:'ডান %',bottom:'নিচ %',direction:'দিক',brightness:'উজ্জ্বলতা',contrast:'কনট্রাস্ট',amount:'পরিমাণ',color:'রং',radius:'ব্যাসার্ধ %',copies:'কপি',darkness:'গাঢ়তা',threshold:'সীমা',persheet:'প্রতি শিটে পৃষ্ঠা',margin:'মার্জিন (pt)',price:'প্রতি পৃষ্ঠার দাম',discount:'ছাড় %',stamp:'সিল',style:'ধরন',spacing:'ফাঁক (mm)',mode:'পদ্ধতি',order:'ক্রম',find:'খুঁজুন',replacewith:'বদলে দিন',paragraphs:'অনুচ্ছেদ',second:'দ্বিতীয় লেখা',value:'মান',from:'থেকে',to:'এ',format:'ফরম্যাট',length:'দৈর্ঘ্য',count:'সংখ্যা',birthdate:'জন্মতারিখ',end:'শেষ',a:'প্রথম সংখ্যা',b:'দ্বিতীয় সংখ্যা',seconds:'সেকেন্ড',algorithm:'অ্যালগরিদম'};
const FAQ=[
['How do the tools work?','Your browser does all the work with JavaScript. Pick a file or type something, set the options and run the tool.','টুলগুলো কীভাবে কাজ করে?','সব কাজ আপনার ব্রাউজারেই হয়। ফাইল বা লেখা দিন, অপশন ঠিক করে চালান।'],
['Are my files uploaded?','No. Files stay on your device. The site has no server that receives them.','আমার ফাইল কি আপলোড হয়?','না। ফাইল আপনার ডিভাইসেই থাকে।'],
['Is my original file safe?','Yes. Tools create a new copy and never change the original.','মূল ফাইল কি নিরাপদ?','হ্যাঁ। নতুন কপি তৈরি হয়, মূল ফাইল বদলায় না।'],
['Is it free?','Yes. All 64 tools are free to use with no account.','এটা কি ফ্রি?','হ্যাঁ। অ্যাকাউন্ট ছাড়াই ৬৪টি টুল ফ্রি।'],
['Does it work on phones?','Yes, in current mobile and desktop browsers. Very large files may be slow on older phones.','ফোনে চলবে?','হ্যাঁ। পুরোনো ফোনে বড় ফাইল ধীর হতে পারে।'],
['Does it work offline?','Yes. Libraries and fonts are included with the site.','অফলাইনে চলে?','হ্যাঁ। লাইব্রেরি ও ফন্ট সাইটের সঙ্গেই আছে।'],
['Why did my PDF fail?','Password-protected or damaged PDFs cannot be processed. Save an unlocked copy and try again.','PDF কেন ব্যর্থ হলো?','পাসওয়ার্ড দেওয়া বা নষ্ট PDF চলে না।'],
['Why is there no text from my scan?','A scan is a picture. PDF to Text reads selectable text only and does not do OCR.','স্ক্যান থেকে লেখা আসে না কেন?','স্ক্যান আসলে ছবি। OCR নেই।'],
['How do I print at the right size?','In the print window choose A4 and 100% (actual size).','সঠিক মাপে প্রিন্ট?','A4 এবং 100% বেছে নিন।']];
const $=s=>document.querySelector(s),get=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('lang','en'),theme=get('theme','light'),urls=[];
const t=k=>U[lang][k],nm=x=>lang=='bn'?x.bn:x.en;
const el=(tag,a={},...k)=>{const e=Object.assign(document.createElement(tag),a);e.append(...k);return e};
const card=(href,ic,name,i)=>{const a=el('a',{href,className:'card'},el('b',{textContent:ic}),el('span',{textContent:name}));a.style.animationDelay=Math.min(i,12)*30+'ms';return a};
const grid=l=>el('div',{className:'grid'},...l.map((x,i)=>card('index.html#tool='+x.id,x.ic,nm(x),i)));
function frame(){document.documentElement.dataset.theme=theme;document.documentElement.lang=lang;
const link=(h,k)=>el('a',{href:h,className:'btn',textContent:t(k)});
$('header').replaceChildren(el('a',{href:'index.html',className:'logo',textContent:'Docpopo'}),el('nav',{},link('popular.html','pop'),link('faq.html','faq'),el('button',{textContent:lang=='en'?'বাংলা':'English',onclick:()=>{lang=lang=='en'?'bn':'en';set('lang',lang);draw()}}),el('button',{textContent:theme=='light'?'🌙':'☀️',ariaLabel:'Dark mode',onclick:e=>{theme=theme=='light'?'dark':'light';set('theme',theme);document.documentElement.dataset.theme=theme;e.target.textContent=theme=='light'?'🌙':'☀️'}})));
$('footer').replaceChildren(el('strong',{textContent:'Docpopo'}),el('a',{href:'index.html',textContent:t('home')}),el('a',{href:'popular.html',textContent:t('pop')}),el('a',{href:'faq.html',textContent:t('faq')}))}
function output(r,box){if(Array.isArray(r))return r.forEach(x=>output(x,box));
if(typeof r=='string'){const a=el('textarea',{value:r,readOnly:true,ariaLabel:'Result'});a.style.width='100%';box.append(a,el('button',{textContent:t('copy'),onclick:e=>{a.select();navigator.clipboard?.writeText(r).catch(()=>document.execCommand('copy'));e.target.textContent=t('copied')}}));return}
const dl=(b,n)=>{const u=URL.createObjectURL(b);urls.push(u);box.append(el('a',{href:u,download:n,className:'btn go',textContent:`${t('dl')} ${n}`}),' ')};
if(r instanceof HTMLCanvasElement){box.append(r);const n=box.querySelectorAll('canvas').length;r.toBlob(b=>dl(b,`docpopo-${n}.png`))}else if(r.b)dl(r.b,r.n);else box.append(r)}
function tool(x,m){const form=el('div',{className:'panel'}),out=el('div',{id:'out',ariaLive:'polite'}),inputs={};let file=false;
for(const s of x.f.split(';')){const i=s.indexOf(':'),k=s.slice(0,i),rest=s.slice(i+1),ty=rest[0],d=rest.slice(2);let e;
if('pPiI'.includes(ty)){file=true;e=el('input',{type:'file',accept:ty.toLowerCase()=='p'?'.pdf,application/pdf':'image/*',multiple:ty<'a'})}
else if(ty=='t')e=el('textarea',{value:d});else if(ty=='o')e=el('select',{},...d.split(',').map(o=>el('option',{textContent:o})));
else e=el('input',{type:{n:'number',d:'date',c:'color',s:'text'}[ty],value:d,step:'any'});
if(k=='to')e.selectedIndex=1;inputs[k]=e;form.append(el('label',{},lang=='bn'?BN[k]:k=='f'?'File':k=='persheet'?'Pages per sheet':k=='replacewith'?'Replace with':k[0].toUpperCase()+k.slice(1),e))}
const btn=el('button',{className:'go',textContent:t('run'),onclick:async()=>{urls.forEach(URL.revokeObjectURL);urls=[];out.replaceChildren(el('p',{textContent:t('wait')}));btn.disabled=true;
try{const v={};for(const k in inputs)v[k]=k=='f'?[...inputs[k].files]:inputs[k].value;if(file&&!v.f.length)throw Error(t('pick'));await document.fonts.load('600 20px HS','Aক');const r=await x.run(v);out.replaceChildren();output(r,out)}catch(e){out.replaceChildren(el('p',{className:'err',textContent:e.message||String(e)}))}btn.disabled=false}});
form.append(btn,out);
m.append(el('a',{href:'index.html#cat='+x.c,textContent:'‹ '+C[x.c][lang=='bn'?2:1]}),el('h1',{textContent:x.ic+' '+nm(x)}),el('p',{textContent:lang=='bn'?x.db:x.de}),form,el('div',{className:'panel'},el('strong',{textContent:t('how')}),el('ol',{},...[file&&t('h1'),t('h2'),t('h3')].filter(Boolean).map(s=>el('li',{textContent:s})))))}
function draw(){frame();const m=$('main'),page=document.body.dataset.page;m.replaceChildren();
if(page=='popular')return m.append(el('h1',{textContent:t('top')}),grid(POP.map(id=>T.find(x=>x.id==id))));
if(page=='faq')return m.append(el('h1',{textContent:t('faq')}),...FAQ.map(q=>el('details',{},el('summary',{textContent:q[lang=='bn'?2:0]}),el('p',{textContent:q[lang=='bn'?3:1]}))));
const [k,v]=location.hash.slice(1).split('='),box=el('div'),q=el('input',{id:'q',type:'search',placeholder:t('search'),ariaLabel:t('search')});
const show=()=>{const s=q.value.trim().toLowerCase();box.replaceChildren();
if(s){const l=T.filter(x=>(x.en+x.bn+x.de+C[x.c][1]).toLowerCase().includes(s));box.append(l.length?grid(l):el('p',{textContent:t('none')}))}
else if(k=='tool'&&T.some(x=>x.id==v))tool(T.find(x=>x.id==v),box);
else if(k=='cat'&&C[v])box.append(el('h1',{textContent:C[v][lang=='bn'?2:1]}),grid(T.filter(x=>x.c==v)));
else box.append(el('div',{className:'grid'},...Object.entries(C).map(([id,c],i)=>card('#cat='+id,c[0],c[lang=='bn'?2:1],i))))};
q.oninput=show;m.append(q,box);show()}
onhashchange=()=>{draw();scrollTo(0,0)};draw();
