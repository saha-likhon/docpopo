/* Docpopo v3 — Lovable design (docpopo-everyday-tools, approved 25 Dec 2026)
   applied over the working 64 tools in tools.js. */
const CATS=[
{id:'pdf',icon:'file-text',tone:'pink',name:['PDF Tools','পিডিএফ টুল'],blurb:['Merge, split and tidy PDFs','পিডিএফ জোড়া, ভাগ ও গোছানো']},
{id:'img',icon:'image',tone:'blue',name:['Image Tools','ছবির টুল'],blurb:['Resize, compress and edit','আকার বদল, কমপ্রেস ও সম্পাদনা']},
{id:'print',icon:'printer',tone:'pink',name:['Photostat & Print','ফটোস্ট্যাট ও প্রিন্ট'],blurb:['Copies, sheets and print prep','কপি, শিট ও প্রিন্টের প্রস্তুতি']},
{id:'text',icon:'type',tone:'blue',name:['Text Tools','টেক্সট টুল'],blurb:['Count, clean and compare text','লেখা গোনা, পরিষ্কার ও তুলনা']},
{id:'conv',icon:'arrow-left-right',tone:'pink',name:['Converter Tools','কনভার্টার টুল'],blurb:['Units, numbers and formats','একক, সংখ্যা ও ফরম্যাট']},
{id:'util',icon:'wrench',tone:'blue',name:['Utility Tools','ইউটিলিটি টুল'],blurb:['Everyday generators and calculators','রোজকার জেনারেটর ও হিসাব']}];
const POP=['merge','compress','img2pdf','resize','passport','pdf2img','split','qr','idcard','count','password','imgformat'];
const FAQ=[
[['Is Docpopo really free?','Docpopo কি সত্যিই ফ্রি?'],['Yes. All 64 tools are free to use, with no paid tier and no limits tied to an account.','হ্যাঁ। ৬৪টি টুলই বিনামূল্যে ব্যবহার করা যায়। কোনো পেইড প্ল্যান বা অ্যাকাউন্ট-নির্ভর সীমা নেই।']],
[['Do I need to create an account?','অ্যাকাউন্ট খুলতে হবে কি?'],['No. There is no sign-up and no login. Open a tool and start using it.','না। কোনো সাইন-আপ বা লগইন নেই। টুল খুলুন আর কাজ শুরু করুন।']],
[['Are my files uploaded anywhere?','আমার ফাইল কি কোথাও আপলোড হয়?'],['No. Your files are processed inside your own browser and are never uploaded to a server.','না। আপনার ফাইল আপনার নিজের ব্রাউজারেই প্রসেস হয়, কোনো সার্ভারে আপলোড হয় না।']],
[['Are there any ads?','এখানে কি বিজ্ঞাপন আছে?'],['No. Docpopo has no ads.','না। Docpopo-তে কোনো বিজ্ঞাপন নেই।']],
[['What kinds of tools are there?','কী কী ধরনের টুল আছে?'],['There are six groups: PDF Tools, Image Tools, Photostat & Print, Text Tools, Converter Tools and Utility Tools.','ছয়টি বিভাগ আছে: পিডিএফ টুল, ছবির টুল, ফটোস্ট্যাট ও প্রিন্ট, টেক্সট টুল, কনভার্টার টুল এবং ইউটিলিটি টুল।']],
[['Does it work on a phone?','ফোনে কি কাজ করে?'],['Yes. Docpopo is designed for phones first and works in the browser on tablets and computers too.','হ্যাঁ। Docpopo প্রথমেই ফোনের জন্য নকশা করা, আর ট্যাবলেট ও কম্পিউটারের ব্রাউজারেও চলে।']],
[['Which languages can I use?','কোন কোন ভাষায় ব্যবহার করা যায়?'],['English and Bangla. Use the language switch at the top of any page.','ইংরেজি ও বাংলা। যেকোনো পৃষ্ঠার ওপরের ভাষা বদলের বোতাম ব্যবহার করুন।']],
[['Is there a dark mode?','ডার্ক মোড আছে কি?'],['Yes. Tap the sun or moon button at the top to switch between light and dark.','হ্যাঁ। ওপরের সূর্য বা চাঁদ বোতামে চাপ দিয়ে লাইট ও ডার্ক বদলান।']],
[['How do I find a tool quickly?','দ্রুত টুল খুঁজব কীভাবে?'],['Type part of its name in the search box at the top. The list filters as you type.','ওপরের সার্চ বক্সে টুলের নামের অংশ লিখুন। লেখার সাথে সাথে তালিকা ছোট হয়ে আসবে।']]];
const MERGE_FAQ=[
[['Are my PDFs uploaded?','আমার পিডিএফ কি আপলোড হয়?'],['No. The files are read and joined inside your browser. They never leave your device.','না। ফাইলগুলো আপনার ব্রাউজারেই পড়া ও জোড়া হয়। আপনার ডিভাইসের বাইরে যায় না।']],
[['Can I change the order of the files?','ফাইলের ক্রম বদলানো যাবে?'],['Yes. Use the up and down arrows beside each file, or sort the whole list by name.','হ্যাঁ। প্রতিটি ফাইলের পাশের ওপর-নিচ তীর ব্যবহার করুন, অথবা পুরো তালিকা নাম অনুযায়ী সাজান।']],
[['Will the quality change?','মান কি বদলাবে?'],['No. Pages are copied as they are, so text, images and page sizes stay the same.','না। পৃষ্ঠাগুলো হুবহু কপি হয়, তাই লেখা, ছবি ও পৃষ্ঠার আকার একই থাকে।']],
[['Why did one of my files fail?','একটি ফাইল কেন কাজ করল না?'],['A file that is password-protected or damaged cannot be read. Remove it from the list, or unlock it first, and try again.','পাসওয়ার্ড দেওয়া বা নষ্ট ফাইল পড়া যায় না। সেটি তালিকা থেকে সরান বা আগে আনলক করুন, তারপর আবার চেষ্টা করুন।']],
[['Is there a file size limit?','ফাইলের আকারের সীমা আছে কি?'],['Docpopo sets no limit. Because the work happens on your device, very large files depend on how much memory it has.','Docpopo কোনো সীমা দেয়নি। কাজটি আপনার ডিভাইসে হয় বলে খুব বড় ফাইল ডিভাইসের মেমোরির ওপর নির্ভর করে।']]];
const BN_LABEL={f:'ফাইল',pages:'পৃষ্ঠা',angle:'কোণ',start:'শুরু',text:'লেখা',width:'প্রস্থ (px)',height:'উচ্চতা (px)',quality:'মান (1-100)',left:'বাম %',top:'উপর %',right:'ডান %',bottom:'নিচ %',direction:'দিক',brightness:'উজ্জ্বলতা',contrast:'কনট্রাস্ট',amount:'পরিমাণ',color:'রং',radius:'ব্যাসার্ধ %',copies:'কপি',darkness:'গাঢ়তা',threshold:'সীমা',persheet:'প্রতি শিটে পৃষ্ঠা',margin:'মার্জিন (pt)',price:'প্রতি পৃষ্ঠার দাম',discount:'ছাড় %',stamp:'সিল',style:'ধরন',spacing:'ফাঁক (mm)',mode:'পদ্ধতি',order:'ক্রম',find:'খুঁজুন',replacewith:'বদলে দিন',paragraphs:'অনুচ্ছেদ',second:'দ্বিতীয় লেখা',value:'মান',from:'থেকে',to:'এ',format:'ফরম্যাট',length:'দৈর্ঘ্য',count:'সংখ্যা',birthdate:'জন্মতারিখ',end:'শেষ',a:'প্রথম সংখ্যা',b:'দ্বিতীয় সংখ্যা',seconds:'সেকেন্ড',algorithm:'অ্যালগরিদম'};
const $=s=>document.querySelector(s);
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('lang','en')==='bn'?'bn':'en';
let theme=get('theme','light')==='dark'?'dark':'light';
let query='',urls=[],mergeItems=[],fieldVals={};
const p=a=>lang==='bn'?a[1]:a[0];
const BN_DIGITS=['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const n=v=>lang==='bn'?String(v).replace(/\d/g,d=>BN_DIGITS[+d]):String(v);
const catOf=id=>CATS.find(c=>c.id===id);
const toolData=x=>TOOL_DATA[T.indexOf(x)];
const toolName=x=>{const d=toolData(x);return lang==='bn'?d[1]:d[0]};
const toolDesc=x=>{const d=toolData(x);return lang==='bn'?d[3]:d[2]};
const icon=(name,cls='ic')=>`<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtSize=b=>b<1024*1024?`${Math.max(1,Math.round(b/1024))} KB`:`${(b/1024/1024).toFixed(1)} MB`;

function header(page){
  document.documentElement.dataset.theme=theme;
  document.documentElement.lang=lang;
  $('header').className='site';
  $('header').innerHTML=`<div class="header-in">
    <a class="logo-link" href="index.html"><span class="logo-box"><img src="logo.jpg" alt="Docpopo" width="44" height="44"></span><span class="logo-name">Docpopo</span></a>
    <div class="header-tools">
      <div class="lang-pill ${lang==='bn'?'bn':''}" role="group" aria-label="${p(['Language','ভাষা'])}"><span class="thumb"></span>
        <button type="button" data-lang="en" aria-pressed="${lang==='en'}" aria-label="English" class="${lang==='en'?'on-en':''}">EN</button>
        <button type="button" data-lang="bn" aria-pressed="${lang==='bn'}" aria-label="বাংলা" class="${lang==='bn'?'on-bn':''}">বাং</button>
      </div>
      <button type="button" class="dark-btn" id="darkBtn" aria-label="${theme==='dark'?p(['Switch to light mode','লাইট মোড চালু করুন']):p(['Switch to dark mode','ডার্ক মোড চালু করুন'])}"><span class="animate-pop" style="display:grid;place-items:center">${icon(theme==='dark'?'sun':'moon')}</span></button>
    </div>
    <div class="header-row2">
      <label class="search-wrap">${icon('search')}<span class="sr-only">${p(['Search tools','টুল খুঁজুন'])}</span>
        <input id="q" type="search" value="${esc(query)}" placeholder="${p(['Search tools','টুল খুঁজুন'])}" autocomplete="off">
        ${query?`<button type="button" class="search-clear animate-pop" id="qClear" aria-label="${p(['Clear search','সার্চ মুছুন'])}">${icon('x')}</button>`:''}
      </label>
      <nav class="main" aria-label="${p(['Main','প্রধান'])}">
        <a href="popular.html" class="tone-pink ${page==='popular'?'active':''}">${icon('flame')}${p(['Popular','জনপ্রিয়'])}</a>
        <a href="faq.html" class="tone-blue ${page==='faq'?'active':''}">${icon('circle-help')}${p(['FAQ','প্রশ্নোত্তর'])}</a>
      </nav>
    </div>
  </div>`;
  $('header').querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{if(lang!==b.dataset.lang){lang=b.dataset.lang;set('lang',lang);draw(true)}});
  $('#darkBtn').onclick=()=>{theme=theme==='light'?'dark':'light';set('theme',theme);document.documentElement.dataset.theme=theme;const b=$('#darkBtn');b.innerHTML=`<span class="animate-pop" style="display:grid;place-items:center">${icon(theme==='dark'?'sun':'moon')}</span>`;b.setAttribute('aria-label',theme==='dark'?p(['Switch to light mode','লাইট মোড চালু করুন']):p(['Switch to dark mode','ডার্ক মোড চালু করুন']))};
  const q=$('#q');
  q.oninput=()=>{
    query=q.value;
    const pageNow=document.body.dataset.page;
    const hash=location.hash;
    if(pageNow!=='index'){location.href='index.html#q='+encodeURIComponent(query);return}
    if(hash.startsWith('#tool=')){history.replaceState(null,'','#q='+encodeURIComponent(query));draw(true);return}
    history.replaceState(null,'',query?'#q='+encodeURIComponent(query):location.pathname);
    renderMain();restoreSearch();
  };
  const qc=$('#qClear');
  if(qc)qc.onclick=()=>{query='';history.replaceState(null,'',location.pathname);draw(true)};
}
function restoreSearch(){const q=$('#q');if(q&&document.activeElement!==q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
function footer(){
  $('footer').className='site';
  $('footer').innerHTML=`<div class="footer-in">
    <a class="footer-logo" href="index.html">Docpopo</a>
    <nav aria-label="${p(['Footer','ফুটার'])}">
      <a href="index.html" class="tone-blue">${p(['Home','হোম'])}</a>
      <a href="popular.html" class="tone-pink">${p(['Popular','জনপ্রিয়'])}</a>
      <a href="faq.html" class="tone-blue">${p(['FAQ','প্রশ্নোত্তর'])}</a>
      ${CATS.map(c=>`<a href="index.html#cat=${c.id}" class="tone-${c.tone}">${p(c.name)}</a>`).join('')}
    </nav></div>`;
}
function toolCard(x,i,rank){
  const c=catOf(x.c);
  return `<a class="tool-card lift-card animate-rise tone-${c.tone}" style="animation-delay:${Math.min(i,11)*35}ms" href="index.html#tool=${x.id}">
    <span class="tool-icon">${icon(TOOL_ICONS[T.indexOf(x)])}</span>
    <span class="grow"><span class="tool-name">${esc(toolName(x))}</span><span class="tool-desc">${esc(toolDesc(x))}</span></span>
    ${rank!==undefined?`<span class="rank">${n(rank)}</span>`:icon('arrow-up-right','tool-arrow')}
  </a>`;
}
function faqList(items){
  return `<div class="faq-list">${items.map((it,i)=>`
    <div class="faq-item animate-rise tone-${i%2===0?'pink':'blue'}" style="animation-delay:${i*40}ms">
      <button type="button" class="faq-q" aria-expanded="false"><span>${esc(p(it[0]))}</span>${icon('chevron-down')}</button>
      <div class="faq-a">${esc(p(it[1]))}</div>
    </div>`).join('')}</div>`;
}
function bindFaq(root){
  root.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-q').onclick=()=>{
      const was=item.classList.contains('open');
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(x=>{x.classList.remove('open');x.querySelector('.faq-q').setAttribute('aria-expanded','false')});
      if(!was){item.classList.add('open');item.querySelector('.faq-q').setAttribute('aria-expanded','true')}
    };
  });
}
function homeHTML(){
  const facts=[['64 free tools','৬৪টি ফ্রি টুল'],['No ads','বিজ্ঞাপন নেই'],['No account','অ্যাকাউন্ট লাগে না'],['Files stay in your browser','ফাইল ব্রাউজারেই থাকে']];
  const q=query.trim().toLowerCase();
  const groups=CATS.map(c=>({c,tools:T.filter(x=>x.c===c.id&&(!q||toolData(x)[0].toLowerCase().includes(q)||toolData(x)[1].includes(q)))}))
    .filter(g=>g.tools.length);
  return `<h1 class="sr-only">Docpopo</h1>
  <ul class="facts animate-rise">${facts.map((f,i)=>`<li class="tone-${i%2===0?'blue':'pink'}">${p(f)}</li>`).join('')}</ul>
  <section aria-label="${p(['Categories','বিভাগ'])}" class="cat-grid">
    ${CATS.map((c,i)=>`<a href="#cat=${c.id}" data-scroll="${c.id}" class="cat-card lift-card animate-rise tone-${c.tone}" style="animation-delay:${i*50}ms">
      <span class="cat-icon">${icon(c.icon)}</span>
      <span><span class="cat-name">${p(c.name)}</span><span class="cat-count">${n(T.filter(x=>x.c===c.id).length)} ${p(['tools','টি টুল'])}</span></span>
    </a>`).join('')}
  </section>
  <a href="popular.html" class="pop-banner lift-card animate-rise tone-pink">
    <span class="pop-icon">${icon('flame')}</span>
    <span class="pop-text">${p(['See the 12 most popular tools','সবচেয়ে জনপ্রিয় ১২টি টুল দেখুন'])}</span>
    ${icon('arrow-right','pop-arrow')}
  </a>
  ${groups.length===0?`<div class="empty animate-pop">${icon('search-x')}<p class="t">${p(['No tool matches that name','এই নামে কোনো টুল পাওয়া যায়নি'])}</p><p class="s">${p(['Try a shorter word.','আরও ছোট শব্দ দিয়ে খুঁজুন।'])}</p></div>`:''}
  ${groups.map(({c,tools})=>`
    <section id="sec-${c.id}" class="cat-sec tone-${c.tone}">
      <div class="sec-head"><span class="sec-icon">${icon(c.icon)}</span>
        <div class="grow"><h2>${p(c.name)}</h2><p>${p(c.blurb)}</p></div>
        <span class="sec-count">${n(tools.length)}</span></div>
      <div class="tool-grid">${tools.map((x,i)=>toolCard(x,i)).join('')}</div>
    </section>`).join('')}
  <section class="faq-sec">
    <div class="faq-head"><h2>${p(['Questions & answers','প্রশ্ন ও উত্তর'])}</h2><a href="faq.html">${p(['All questions','সব প্রশ্ন'])}</a></div>
    ${faqList(FAQ.slice(0,4))}
  </section>`;
}
function outputHTML(r,box){
  if(Array.isArray(r)){r.forEach(x=>outputHTML(x,box));return}
  if(typeof r==='string'){
    const wrap=document.createElement('div');
    wrap.innerHTML=`<textarea class="out-text" readonly aria-label="Result"></textarea>
      <button type="button" class="ghost-btn">${icon('copy')}${p(['Copy','কপি'])}</button>`;
    const ta=wrap.querySelector('textarea');ta.value=r;
    wrap.querySelector('button').onclick=e=>{ta.select();navigator.clipboard?.writeText(r).catch(()=>document.execCommand('copy'));e.currentTarget.innerHTML=icon('check')+p(['Copied','কপি হয়েছে'])};
    box.append(wrap);return;
  }
  const dl=(b,name)=>{
    const u=URL.createObjectURL(b);urls.push(u);
    const d=document.createElement('div');
    d.innerHTML=`<div class="result-head"><span class="result-check">${icon('check')}</span>
      <div style="min-width:0"><div class="result-name">${esc(name)}</div><div class="result-meta">${fmtSize(b.size)}</div></div></div>
      <a class="dl-btn" href="${u}" download="${esc(name)}">${icon('download')}${p(['Download','ডাউনলোড'])} ${esc(name)}</a>`;
    box.append(d);
  };
  if(r instanceof HTMLCanvasElement){
    const w=document.createElement('div');w.className='out-wrap';w.append(r);box.append(w);
    const num=box.querySelectorAll('canvas').length;
    r.toBlob(b=>dl(b,`docpopo-${num}.png`));
  }else if(r&&r.b)dl(r.b,r.n);
  else if(r)box.append(r);
}
function fieldLabel(k){
  if(lang==='bn')return BN_LABEL[k]||k;
  return {f:'File',persheet:'Pages per sheet',replacewith:'Replace with'}[k]||k[0].toUpperCase()+k.slice(1);
}
function workspaceHTML(x){
  if(x.id==='merge')return mergeHTML();
  const fields=x.f.split(';').map(s=>{const i=s.indexOf(':');return{k:s.slice(0,i),ty:s.slice(i+1)[0],d:s.slice(i+3)}});
  const hasFile=fields.some(f=>'pPiI'.includes(f.ty));
  const inputs=fields.map(f=>{
    if('pPiI'.includes(f.ty)){
      const multi=f.ty<'a';
      return `<div class="field"><label>${fieldLabel(f.k)}</label>
        <button type="button" class="dropzone" data-drop="${f.k}">${icon('cloud-upload')}
          <span class="dz-t">${multi?p(['Drop files here or tap to choose','ফাইল এখানে ছাড়ুন বা বেছে নিতে চাপ দিন']):p(['Drop a file here or tap to choose','ফাইল এখানে ছাড়ুন বা বেছে নিতে চাপ দিন'])}</span>
          <span class="dz-s">${p(['Files stay on your device','ফাইল আপনার ডিভাইসেই থাকে'])}</span></button>
        <input type="file" class="sr-only" data-file="${f.k}" accept="${f.ty.toLowerCase()==='p'?'.pdf,application/pdf':'image/*'}" ${multi?'multiple':''}>
        <ul class="file-list" data-list="${f.k}"></ul></div>`;
    }
    const val=fieldVals[x.id+':'+f.k]!==undefined?fieldVals[x.id+':'+f.k]:f.d;
    let ctl;
    if(f.ty==='t')ctl=`<textarea data-field="${f.k}">${esc(val)}</textarea>`;
    else if(f.ty==='o')ctl=`<select data-field="${f.k}">${f.d.split(',').map((o,i)=>`<option ${String(val)===o||(fieldVals[x.id+':'+f.k]===undefined&&f.k==='to'&&i===1)?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
    else ctl=`<input data-field="${f.k}" type="${{n:'number',d:'date',c:'color',s:'text'}[f.ty]}" value="${esc(val)}" step="any">`;
    return `<div class="field"><label>${fieldLabel(f.k)}</label>${ctl}</div>`;
  }).join('');
  return `<div class="ws-grid">
    <div class="panel tone-pink"><h3><span class="step-num">${n(1)}</span>${hasFile?p(['Add your file','ফাইল যোগ করুন']):p(['Enter your values','মান লিখুন'])}</h3>${inputs}</div>
    <div style="display:grid;align-content:start;gap:16px">
      <div class="panel tone-blue"><h3><span class="step-num">${n(2)}</span>${p(['Run the tool','টুল চালান'])}</h3>
        <button type="button" class="run-btn" id="runBtn" style="margin-top:0">${p(['Run tool','চালান'])}</button></div>
      <div class="panel tone-pink" aria-live="polite"><h3><span class="step-num">${n(3)}</span>${p(['Result','ফলাফল'])}</h3>
        <div id="out"><p class="result-empty">${p(['Your result will appear here.','ফলাফল এখানে দেখা যাবে।'])}</p></div></div>
    </div></div>`;
}
function mergeHTML(){
  return `<div class="ws-grid">
    <div class="panel tone-pink"><h3><span class="step-num">${n(1)}</span>${p(['Add your PDFs','পিডিএফ যোগ করুন'])}</h3>
      <button type="button" class="dropzone" id="mergeDrop">${icon('cloud-upload')}
        <span class="dz-t">${p(['Drop PDFs here or tap to choose','পিডিএফ এখানে ছাড়ুন বা বেছে নিতে চাপ দিন'])}</span>
        <span class="dz-s">${p(['Files stay on your device','ফাইল আপনার ডিভাইসেই থাকে'])}</span></button>
      <input type="file" class="sr-only" id="mergeInput" accept="application/pdf,.pdf" multiple aria-label="${p(['Choose PDF files','পিডিএফ ফাইল বেছে নিন'])}">
      <ul class="file-list" id="mergeList"></ul></div>
    <div style="display:grid;align-content:start;gap:16px">
      <div class="panel tone-blue"><h3><span class="step-num">${n(2)}</span>${p(['Options','অপশন'])}</h3>
        <div class="field" style="margin-bottom:0"><label for="mergeName">${p(['Output file name','নতুন ফাইলের নাম'])}</label>
          <div class="name-row"><input id="mergeName" value="${esc(fieldVals['merge:name']||'merged')}"><span>.pdf</span></div></div>
        <p style="margin:16px 0 6px;font-size:14px;font-weight:600">${p(['File order','ফাইলের ক্রম'])}</p>
        <div class="sort-row">
          <button type="button" class="sort-btn" id="sortAZ">${p(['Name A–Z','নাম ক–য'])}</button>
          <button type="button" class="sort-btn" id="sortZA">${p(['Name Z–A','নাম য–ক'])}</button>
        </div>
        <button type="button" class="run-btn" id="mergeBtn">${p(['Merge PDFs','পিডিএফ জোড়া দিন'])}</button>
        <p class="hint" id="mergeHint">${p(['Add at least two PDFs.','অন্তত দুটি পিডিএফ যোগ করুন।'])}</p></div>
      <div class="panel tone-pink" aria-live="polite"><h3><span class="step-num">${n(3)}</span>${p(['Result','ফলাফল'])}</h3>
        <div id="out"><p class="result-empty">${p(['Your merged PDF will appear here.','জোড়া লাগানো পিডিএফ এখানে দেখা যাবে।'])}</p></div></div>
    </div></div>`;
}
function bindMerge(x){
  const list=$('#mergeList'),btn=$('#mergeBtn'),hint=$('#mergeHint'),input=$('#mergeInput'),drop=$('#mergeDrop');
  const render=()=>{
    list.innerHTML=mergeItems.map((f,i)=>`<li class="animate-rise">
      <span class="file-ic">${icon('file-text')}</span>
      <span style="min-width:0"><span class="file-name">${esc(f.name)}</span><span class="file-size">${fmtSize(f.size)}</span></span>
      <span style="display:flex;flex-shrink:0">
        <button type="button" class="icon-btn" data-move="${i}:-1" ${i===0?'disabled':''} aria-label="${p(['Move up','ওপরে নিন'])}">${icon('arrow-up')}</button>
        <button type="button" class="icon-btn" data-move="${i}:1" ${i===mergeItems.length-1?'disabled':''} aria-label="${p(['Move down','নিচে নিন'])}">${icon('arrow-down')}</button>
        <button type="button" class="icon-btn" data-remove="${i}" aria-label="${p(['Remove','সরান'])}">${icon('trash-2')}</button>
      </span></li>`).join('');
    btn.disabled=mergeItems.length<2;
    hint.style.display=mergeItems.length<2?'':'none';
    $('#sortAZ').disabled=$('#sortZA').disabled=mergeItems.length<2;
    list.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{const[i,by]=b.dataset.move.split(':').map(Number);const[it]=mergeItems.splice(i,1);mergeItems.splice(i+by,0,it);render()});
    list.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{mergeItems.splice(+b.dataset.remove,1);render()});
  };
  const add=files=>{
    const pdfs=[...files].filter(f=>f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf'));
    mergeItems.push(...pdfs);render();
  };
  drop.onclick=()=>input.click();
  input.onchange=()=>{add(input.files);input.value=''};
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('drag')};
  drop.ondragleave=()=>drop.classList.remove('drag');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('drag');add(e.dataTransfer.files)};
  $('#sortAZ').onclick=()=>{mergeItems.sort((a,b)=>a.name.localeCompare(b.name));render()};
  $('#sortZA').onclick=()=>{mergeItems.sort((a,b)=>b.name.localeCompare(a.name));render()};
  $('#mergeName').oninput=e=>fieldVals['merge:name']=e.target.value;
  btn.onclick=async()=>{
    const out=$('#out');btn.disabled=true;
    btn.innerHTML=`${icon('loader-circle','ic spin')}${p(['Merging','জোড়া হচ্ছে'])} ${n(0)}/${n(mergeItems.length)}`;
    try{
      await document.fonts.load('600 20px HS','Aক');
      const r=await x.run({f:[...mergeItems]});
      const clean=($('#mergeName').value.trim().replace(/\.pdf$/i,'')||'merged')+'.pdf';
      let pages='';try{pages=(await PDFLib.PDFDocument.load(await r.b.arrayBuffer())).getPageCount()}catch{}
      urls.forEach(URL.revokeObjectURL);urls=[];
      const u=URL.createObjectURL(r.b);urls.push(u);
      out.innerHTML=`<div class="animate-pop"><div class="result-head"><span class="result-check">${icon('check')}</span>
        <div style="min-width:0"><div class="result-name">${esc(clean)}</div>
        <div class="result-meta">${pages?n(pages)+' '+p(['pages','পৃষ্ঠা'])+' · ':''}${fmtSize(r.b.size)}</div></div></div>
        <a class="dl-btn" href="${u}" download="${esc(clean)}">${icon('download')}${p(['Download PDF','পিডিএফ ডাউনলোড'])}</a>
        <button type="button" class="ghost-btn" id="mergeReset">${icon('rotate-ccw')}${p(['Start over','আবার শুরু করুন'])}</button></div>`;
      $('#mergeReset').onclick=()=>{mergeItems=[];out.innerHTML=`<p class="result-empty">${p(['Your merged PDF will appear here.','জোড়া লাগানো পিডিএফ এখানে দেখা যাবে।'])}</p>`;render()};
    }catch(e){
      out.innerHTML=`<p class="err animate-pop">${esc(e.message||String(e))}</p>`;
    }
    btn.innerHTML=p(['Merge PDFs','পিডিএফ জোড়া দিন']);render();
  };
  render();
}
function bindGeneric(x){
  const files={};
  document.querySelectorAll('[data-field]').forEach(e=>{
    e.oninput=e.onchange=()=>fieldVals[x.id+':'+e.dataset.field]=e.value;
  });
  document.querySelectorAll('[data-drop]').forEach(drop=>{
    const k=drop.dataset.drop,input=document.querySelector(`[data-file="${k}"]`),list=document.querySelector(`[data-list="${k}"]`);
    files[k]=[];
    const render=()=>{
      list.innerHTML=files[k].map((f,i)=>`<li class="animate-rise"><span class="file-ic">${icon('file-text')}</span>
        <span style="min-width:0"><span class="file-name">${esc(f.name)}</span><span class="file-size">${fmtSize(f.size)}</span></span>
        <button type="button" class="icon-btn" data-rm="${i}" aria-label="${p(['Remove','সরান'])}">${icon('trash-2')}</button></li>`).join('');
      list.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{files[k].splice(+b.dataset.rm,1);render()});
    };
    const add=fl=>{if(input.multiple)files[k].push(...fl);else files[k]=[...fl].slice(0,1);render()};
    drop.onclick=()=>input.click();
    input.onchange=()=>{add(input.files);input.value=''};
    drop.ondragover=e=>{e.preventDefault();drop.classList.add('drag')};
    drop.ondragleave=()=>drop.classList.remove('drag');
    drop.ondrop=e=>{e.preventDefault();drop.classList.remove('drag');add(e.dataTransfer.files)};
  });
  const btn=$('#runBtn'),out=$('#out');
  btn.onclick=async()=>{
    urls.forEach(URL.revokeObjectURL);urls=[];
    out.innerHTML=`<p class="result-empty">${p(['Working…','কাজ চলছে…'])}</p>`;
    btn.disabled=true;
    try{
      const v={};
      document.querySelectorAll('[data-field]').forEach(e=>v[e.dataset.field]=e.value);
      let needFile=false;
      for(const k in files){v[k]=files[k];if(!files[k].length)needFile=true}
      if(needFile)throw Error(p(['Choose a file first.','আগে ফাইল বাছাই করুন।']));
      await document.fonts.load('600 20px HS','Aক');
      const r=await x.run(v);
      out.replaceChildren();outputHTML(r,out);
    }catch(e){
      out.innerHTML=`<p class="err animate-pop">${esc(e.message||String(e))}</p>`;
    }
    btn.disabled=false;
  };
}
function toolHTML(x){
  const c=catOf(x.c),isMerge=x.id==='merge';
  const about=isMerge?[
    p(['Merge PDF joins two or more PDF files into a single document, in the order you choose. It is useful when a form, its attachments and a scanned signature page need to be sent as one file, or when chapters saved separately should become one book.','Merge PDF দুই বা তার বেশি পিডিএফ ফাইলকে আপনার পছন্দের ক্রমে একটি ডকুমেন্টে জুড়ে দেয়। ফর্ম, সংযুক্তি ও স্বাক্ষরের পৃষ্ঠা এক ফাইলে পাঠাতে, কিংবা আলাদা অধ্যায়গুলো এক বইয়ে আনতে এটি কাজে লাগে।']),
    p(['Every page is copied exactly as it is. Text stays selectable, images keep their quality, and pages of different sizes stay at their own size.','প্রতিটি পৃষ্ঠা হুবহু কপি হয়। লেখা নির্বাচনযোগ্য থাকে, ছবির মান ঠিক থাকে, আর ভিন্ন আকারের পৃষ্ঠা নিজের আকারেই থাকে।'])]
    :[lang==='bn'?x.db:x.de];
  const steps=isMerge?[
    p(['Add your PDFs by dropping them in or choosing them from your device.','পিডিএফগুলো টেনে ছাড়ুন বা ডিভাইস থেকে বেছে নিন।']),
    p(['Put them in order with the arrows, or sort by name, and set a file name.','তীর দিয়ে ক্রম ঠিক করুন বা নাম অনুযায়ী সাজান, তারপর ফাইলের নাম দিন।']),
    p(['Press Merge PDFs and download the finished file.','পিডিএফ জোড়া দিন চাপুন এবং তৈরি ফাইলটি ডাউনলোড করুন।'])]
    :[p(['Choose your file or enter your values below.','নিচে ফাইল বাছাই করুন বা মান লিখুন।']),
      p(['Adjust the options if the tool has any.','টুলে অপশন থাকলে ঠিক করে নিন।']),
      p(['Press Run tool, then copy or download the result.','চালান চাপুন, তারপর ফল কপি বা ডাউনলোড করুন।'])];
  return `
  <nav class="crumbs animate-rise" aria-label="${p(['Breadcrumb','পথ'])}">
    <a href="index.html">${p(['Home','হোম'])}</a>${icon('chevron-right')}
    <a href="index.html#cat=${c.id}">${p(c.name)}</a>${icon('chevron-right')}
    <span class="cur">${esc(toolName(x))}</span></nav>
  <div class="tool-head animate-rise tone-${c.tone}">
    <span class="tool-head-icon">${icon(TOOL_ICONS[T.indexOf(x)])}</span>
    <div style="min-width:0"><h1>${esc(toolName(x))}</h1><p>${esc(toolDesc(x))}</p></div>
  </div>
  <a href="#workspace" class="jump animate-rise" id="jumpBtn">${icon('arrow-down')}${p(['Jump to the tool','সরাসরি টুলে যান'])}</a>
  <div class="tool-cols">
    <section class="about animate-rise">
      <h2>${p(['What this tool does','এই টুল কী করে'])}</h2>
      ${about.map(t=>`<p>${esc(t)}</p>`).join('')}
      <h3>${p(['How to use it','ব্যবহারের নিয়ম'])}</h3>
      <ol class="steps">${steps.map((s,i)=>`<li class="tone-${i%2===0?'pink':'blue'}"><span class="step-num">${n(i+1)}</span><span>${esc(s)}</span></li>`).join('')}</ol>
      <p class="privacy">${icon('shield-check')}<span>${p(['Private by design: your files are processed in your browser and never uploaded.','গোপনীয়তা নিশ্চিত: আপনার ফাইল ব্রাউজারেই প্রসেস হয়, কখনো আপলোড হয় না।'])}</span></p>
    </section>
    <section>
      <h2 style="margin-bottom:16px">${p(['Questions & answers','প্রশ্ন ও উত্তর'])}</h2>
      ${faqList(isMerge?MERGE_FAQ:FAQ.slice(0,4))}
    </section>
  </div>
  <section id="workspace" class="workspace">
    <h2>${p(['Workspace','কাজের জায়গা'])}</h2>
    ${workspaceHTML(x)}
  </section>`;
}
function renderMain(){
  const m=$('main'),page=document.body.dataset.page;
  const [k,v]=location.hash.slice(1).split('=');
  if(page==='popular'){
    document.title=p(['Popular tools — Docpopo','জনপ্রিয় টুল — Docpopo']);
    m.innerHTML=`<div class="page-title animate-rise"><h1>${p(['Popular 12','জনপ্রিয় ১২'])}</h1>
      <p>${p(['The tools people reach for most.','যে টুলগুলো সবচেয়ে বেশি কাজে লাগে।'])}</p></div>
      <div class="tool-grid">${POP.map((id,i)=>toolCard(T.find(x=>x.id===id),i,i+1)).join('')}</div>`;
    return;
  }
  if(page==='faq'){
    document.title=p(['FAQ — Docpopo','প্রশ্নোত্তর — Docpopo']);
    m.innerHTML=`<div class="faq-wrap"><div class="page-title animate-rise">
      <h1>${p(['Frequently asked questions','সচরাচর জিজ্ঞাসা'])}</h1>
      <p>${p(['Short answers about how Docpopo works.','Docpopo কীভাবে কাজ করে তার সংক্ষিপ্ত উত্তর।'])}</p></div>
      ${faqList(FAQ)}</div>`;
    bindFaq(m);return;
  }
  if(k==='tool'&&T.some(x=>x.id===v)){
    const x=T.find(x=>x.id===v);
    document.title=`${toolData(x)[0]} — Docpopo`;
    m.innerHTML=toolHTML(x);
    bindFaq(m);
    const jump=$('#jumpBtn');
    jump.onclick=e=>{e.preventDefault();$('#workspace').scrollIntoView({behavior:'smooth'})};
    if(x.id==='merge')bindMerge(x);else bindGeneric(x);
    return;
  }
  document.title='Docpopo — 64 free browser tools';
  m.innerHTML=homeHTML();
  bindFaq(m);
  m.querySelectorAll('[data-scroll]').forEach(a=>a.onclick=e=>{
    e.preventDefault();
    history.replaceState(null,'','#cat='+a.dataset.scroll);
    const sec=$('#sec-'+a.dataset.scroll);
    if(sec)sec.scrollIntoView({behavior:'smooth'});
  });
  if(k==='cat'&&catOf(v)){
    const sec=$('#sec-'+v);
    if(sec)requestAnimationFrame(()=>sec.scrollIntoView());
  }
}
function draw(keepSearch){
  const page=document.body.dataset.page;
  const [k,v]=location.hash.slice(1).split('=');
  if(k==='q')query=decodeURIComponent(v||'');
  header(page);footer();renderMain();
  if(keepSearch&&query)restoreSearch();
}
onhashchange=()=>{draw(false);if(!location.hash.startsWith('#cat='))scrollTo(0,0)};
draw(false);
