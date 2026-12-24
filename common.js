const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=k=>{try{return localStorage[k]}catch{return null}},set=(k,v)=>{try{localStorage[k]=v}catch{}};
function lang(l){$$('[data-bn]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=l=='bn'?e.dataset.bn:e.dataset.en});$('#lang').textContent=l=='bn'?'English':'বাংলা';document.documentElement.lang=l;set('lang',l)}
function theme(t){document.documentElement.dataset.theme=t;set('theme',t)}
lang(get('lang')||'en');theme(get('theme')||'light');
$('#lang').onclick=()=>lang(document.documentElement.lang=='bn'?'en':'bn');
$('#dark').onclick=()=>theme(document.documentElement.dataset.theme=='dark'?'light':'dark');
let cat='All';function filter(){const q=$('#q').value.toLowerCase();$$('a.card').forEach(c=>c.hidden=!((cat=='All'||c.dataset.c==cat)&&(c.textContent+c.getAttribute('href')).toLowerCase().includes(q)));$$('.sec').forEach(s=>s.hidden=!s.querySelector('a.card:not([hidden])'));$('.pop').hidden=!!q||cat!='All'}
if($('#q')){$('#q').oninput=filter;$$('[data-f]').forEach(b=>b.onclick=()=>{cat=b.dataset.f;filter()})}
