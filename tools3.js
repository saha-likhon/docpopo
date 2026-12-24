import {$,files,hooks,msg,val,base,download,jpeg,run} from './app.js';
const tool=document.body.dataset.tool,cv=$('#cv'),g=cv?.getContext('2d',{willReadFrequently:true});
const image=async f=>{try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error('This file is not a readable image.')}};
const on=(id,ev,fn)=>$('#'+id)?.addEventListener(ev,fn);
on('copy','click',()=>navigator.clipboard.writeText($('#result').value).then(()=>msg('Copied.'),()=>msg('Copying was blocked. Select the text and copy it.',true)));

// Job photo, signature and healing brush
let img,undo=[],last;
function draw(){if(!img)return;const sig=tool==='signature-resizer';cv.width=300;cv.height=sig?80:300;g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);
  const s=Math[sig?'min':'max'](cv.width/img.width,cv.height/img.height)*val('zoom'),w=img.width*s,h=img.height*s;
  g.drawImage(img,(cv.width-w)*val('px')/100,(cv.height-h)*val('py')/100,w,h);
  if(sig&&$('#clean').checked){const d=g.getImageData(0,0,300,80),p=d.data;for(let i=0;i<p.length;i+=4)if(p[i]*.3+p[i+1]*.6+p[i+2]*.1>150)p[i]=p[i+1]=p[i+2]=255;g.putImageData(d,0,0)}}
hooks.change=async()=>{img=null;undo=[];if(!cv)return;cv.width=cv.height=0;if(!files[0])return;
  try{img=await image(files[0])}catch(e){return msg(e.message,true)}
  if(tool!=='spot-healing-brush')return draw();
  const s=Math.min(1,Math.sqrt(16e6/(img.width*img.height)));cv.width=img.width*s;cv.height=img.height*s;g.drawImage(img,0,0,cv.width,cv.height)};
const need=()=>{if(!img)throw Error('Add an image first.')};
async function photo(kb,name){need();draw();for(let q=.95;q>.2;q-=.05){const b=await jpeg(cv,q);if(b.size<=kb*1000){download(b,name,'image/jpeg');return `Done: ${(b.size/1000).toFixed(1)} KB, ${cv.width} × ${cv.height} px.`}}throw Error('Could not get under the size limit.')}
run['job-application-photo']=()=>photo(100,'job-photo.jpg');
run['signature-resizer']=()=>photo(60,'signature.jpg');
if(['job-application-photo','signature-resizer'].includes(tool))document.querySelector('main').addEventListener('input',e=>e.target.id!=='file'&&draw());

// Find the nearby patch whose surrounding ring matches best, then blend it in with colour correction
function heal(x,y,r){const R=Math.ceil(r*1.5),n=2*R+1,at=(a,b)=>g.getImageData(a-R,b-R,n,n),t=at(x,y),T=t.data,ring=[];
  for(let j=0;j<n;j+=2)for(let i=0;i<n;i+=2){const d=Math.hypot(i-R,j-R),X=x+i-R,Y=y+j-R;if(d>r&&d<=R&&X>=0&&Y>=0&&X<cv.width&&Y<cv.height)ring.push((j*n+i)*4)}
  if(!ring.length)return;let best;
  for(const k of [2.3,3.2])for(let a=0;a<16;a++){const sx=Math.round(x+Math.cos(a*Math.PI/8)*r*k),sy=Math.round(y+Math.sin(a*Math.PI/8)*r*k);
    if(sx<R||sy<R||sx>=cv.width-R||sy>=cv.height-R)continue;const S=at(sx,sy).data,off=[0,0,0];
    for(const p of ring)for(let c=0;c<3;c++)off[c]+=(T[p+c]-S[p+c])/ring.length;
    let err=0;for(const p of ring)for(let c=0;c<3;c++)err+=(T[p+c]-S[p+c]-off[c])**2;
    if(!best||err<best.err)best={err,S,off}}
  if(!best)return;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const d=Math.hypot(i-R,j-R);if(d>r)continue;const p=(j*n+i)*4,a=Math.min(1,(r-d)/(r*.35));for(let c=0;c<3;c++)T[p+c]=T[p+c]*(1-a)+(best.S[p+c]+best.off[c])*a}
  g.putImageData(t,x-R,y-R)}
if(tool==='spot-healing-brush'){cv.style.touchAction='none';let down=false;
  const dab=e=>{const b=cv.getBoundingClientRect(),x=Math.round((e.clientX-b.left)*cv.width/b.width),y=Math.round((e.clientY-b.top)*cv.height/b.height),r=+val('size');if(last&&Math.hypot(x-last[0],y-last[1])<r/2)return;last=[x,y];heal(x,y,r)};
  cv.onpointerdown=e=>{if(!img)return;down=true;last=null;undo.push(g.getImageData(0,0,cv.width,cv.height));if(undo.length>5)undo.shift();cv.setPointerCapture(e.pointerId);dab(e)};
  cv.onpointermove=e=>down&&dab(e);cv.onpointerup=cv.onpointercancel=()=>down=false;
  on('undo','click',()=>{const d=undo.pop();if(d)g.putImageData(d,0,0)})}
run['spot-healing-brush']=()=>new Promise((ok,no)=>{need();cv.toBlob(b=>{if(!b)return no(Error('The image is too large to save.'));download(b,base()+'-healed.png','image/png');ok()},'image/png')});

run['bangla-ocr']=async()=>{const {default:T}=await import('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.esm.min.js').catch(()=>{throw Error('The OCR library did not load. Check your connection.')});
  const w=await T.createWorker('ben',1,{logger:m=>msg(`${m.status} ${Math.round(m.progress*100)}%`)});
  try{const {data}=await w.recognize(files[0]);$('#result').value=data.text.trim();if(!data.text.trim())throw Error('No Bangla text was found.')}finally{await w.terminate()}};

if(tool==='bijoy-unicode-converter'){const lib=await import('./vendor/bijoy/index.js');
  on('toU','click',()=>$('#result').value=lib.bijoyToUnicode(val('text')));on('toB','click',()=>$('#result').value=lib.unicodeToBijoy(val('text')))}
if(tool==='bangla-typing-phonetic'){const {default:O}=await import('./vendor/avro.js');on('text','input',()=>$('#result').value=O.Avro.Phonetic.parse(val('text')))}

// Invoice and agreement
const doc=$('#doc');
const el=(tag,text='',kids=[])=>{const e=document.createElement(tag);e.textContent=text;e.append(...kids);return e};
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
let logo;
function addItem(){const row=el('p');row.className='row';for(const [ph,type] of [['Item','text'],['Qty','number'],['Price','number']]){const i=el('input');i.type=type;i.min=0;i.step='any';i.placeholder=ph;i.ariaLabel=ph;row.append(i)}
  const x=el('button','Remove');x.type='button';x.onclick=()=>{row.remove();invoice()};row.append(x);$('#items').append(row)}
function invoice(){const money=n=>`${val('cur')} ${n.toLocaleString('en',{minimumFractionDigits:2,maximumFractionDigits:2})}`;let sub=0;
  const rows=[...$('#items').children].map(r=>{const [a,b,c]=[...r.querySelectorAll('input')].map(i=>i.value),t=Math.round((+b)*(+c)*100)/100;sub+=t;return el('tr','',[a,b||'0',money(+c),money(t)].map(v=>el('td',v)))});
  const tax=Math.round(sub*val('tax'))/100,im=el('img');if(logo){im.src=logo;im.alt='Logo'}
  const sum=(l,v)=>el('tr','',[el('th',l),el('th'),el('th'),el('th',money(v))]);
  doc.replaceChildren(...(logo?[im]:[]),el('h2',`Invoice ${val('no')}`),el('div',`Date: ${val('date')}\n\nFrom:\n${val('from')}\n\nBill to:\n${val('to')}\n`),
    el('table','',[el('tr','',['Item','Qty','Price','Amount'].map(v=>el('th',v))),...rows,sum('Subtotal',sub),sum(`Tax ${+val('tax')}%`,tax),sum('Total',sub+tax)]))}
function clauses(){const v=id=>val(id).trim()||'__________';
  return ['SERVICE AGREEMENT',`This agreement is between ${v('provider')} (Provider) and ${v('client')} (Client).`,
  `1. Services\nThe Provider will deliver: ${v('service')}`,`2. Term\nFrom ${v('start')} to ${v('end')}.`,`3. Fee and payment\nThe fee is ${val('cur')} ${v('fee')}. Payment terms: ${v('terms')}.`,
  '4. Changes\nChanges to the services or fee must be agreed in writing.','5. Confidentiality\nEach party will keep the other’s non-public information confidential.',
  '6. Ownership\nAfter full payment, the Client owns the work made specifically under this agreement. The Provider keeps its existing tools and know-how.',
  `7. Ending the agreement\nEither party may end it with ${v('notice')} days’ written notice. The Client will pay for work done up to that date.`,`8. Governing law\nThe laws of ${v('law')} apply.`,
  `Provider signature: ____________________\nName: ${v('provider')}\nDate: ________`,`Client signature: ____________________\nName: ${v('client')}\nDate: ________`]}
const agreement=()=>doc.replaceChildren(...clauses().map((c,i)=>el(i?'p':'h2',c)));
if(doc){const render=tool==='invoice-generator'?invoice:agreement;
  if(tool==='invoice-generator'){$('#date').value=today();addItem();on('add','click',()=>{addItem();invoice()});
    on('logo','change',e=>{const r=new FileReader();r.onload=()=>{logo=r.result;invoice()};if(e.target.files[0])r.readAsDataURL(e.target.files[0])})}
  document.querySelector('main').addEventListener('input',render);render();run[tool]=async()=>{window.print();return 'Choose “Save as PDF” in the print window.'}}
on('word','click',async()=>{try{const {default:Z}=await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm'),z=new Z(),ns='http://schemas.openxmlformats.org/';
  const esc=s=>s.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const paras=clauses().map((c,i)=>'<w:p><w:pPr><w:spacing w:after="200"/></w:pPr><w:r>'+(i?'':'<w:rPr><w:b/><w:sz w:val="32"/></w:rPr>')+c.split('\n').map(l=>`<w:t xml:space="preserve">${esc(l)}</w:t>`).join('<w:br/>')+'</w:r></w:p>').join('');
  z.file('[Content_Types].xml',`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`);
  z.file('_rels/.rels',`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${ns}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`);
  z.file('word/document.xml',`<w:document xmlns:w="${ns}wordprocessingml/2006/main"><w:body>${paras}</w:body></w:document>`);
  download(await z.generateAsync({type:'blob'}),'service-agreement.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document')}
  catch{msg('Could not create the Word file. Check your connection and try again.',true)}});
