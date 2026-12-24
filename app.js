export const $=s=>document.querySelector(s), tool=document.body.dataset.tool;
const theme=t=>{document.documentElement.dataset.theme=t};
let saved;try{saved=localStorage.theme}catch{}
theme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);try{localStorage.theme=t}catch{}};

// Keeps files chosen on the homepage available to the tool page (stays on this device)
function store(value){return new Promise((ok,no)=>{const r=indexedDB.open('docpopo',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=()=>no(r.error);
  r.onsuccess=()=>{const t=r.result.transaction('f','readwrite'),s=t.objectStore('f'),g=s.get('x');
    if(value)s.put(value,'x');else s.delete('x');t.oncomplete=()=>ok(g.result);t.onerror=()=>no(t.error)}})}

export let files=[];
export const hooks={};
export const msg=(t,err)=>{$('#msg').textContent=t;$('#msg').className=err?'err':''};
const drop=$('.drop'), input=$('#file');
function add(list){
  const all=[...list], ok=all.filter(f=>!tool||input.accept.split(',').some(x=>f.name.toLowerCase().endsWith(x)));
  if(ok.length<all.length)msg('Some files were skipped because they are the wrong type.',true);else msg('');
  if(!tool){store(ok).then(()=>msg('Files ready. Now choose a tool below.'),()=>msg('Your browser blocked temporary storage. Choose a tool, then add the file there.',true));return}
  if(!ok.length)return;
  files=input.multiple?files.concat(ok):[ok[0]];render();
}
function render(){hooks.change?.();const l=$('#list');l.replaceChildren(...files.map((f,i)=>{const li=document.createElement('li');li.textContent=f.name;
  const btn=(t,label,fn)=>{const b=document.createElement('button');b.textContent=t;b.ariaLabel=label;b.onclick=()=>{fn();render()};li.append(b)};
  if(input.multiple){btn('↑','Move up',()=>{if(i)[files[i-1],files[i]]=[files[i],files[i-1]]});btn('↓','Move down',()=>{if(i<files.length-1)[files[i+1],files[i]]=[files[i],files[i+1]]})}
  btn('Remove','Remove file',()=>files.splice(i,1));return li}))}
if(drop){input.onchange=()=>{add(input.files);input.value=''};
['dragover','dragleave','drop'].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.toggle('over',n==='dragover');if(n==='drop')add(e.dataTransfer.files)}));}
if(tool&&drop)store(null).then(f=>f&&add(f),()=>{});

const lib=()=>{if(!window.PDFLib)throw Error('The PDF library did not load. Check your connection and reload.');return window.PDFLib};
const bytes=async f=>new Uint8Array(await f.arrayBuffer());
export const val=id=>$('#'+id).value;
export const base=()=>files[0].name.replace(/\.\w+$/,'');
export function download(data,name,type='application/pdf'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
export async function zip(items,name){if(items.length===1)return download(items[0][1],items[0][0],items[0][2]);
  const {default:Z}=await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm'),z=new Z();
  items.forEach(([n,d])=>z.file(n,d));download(await z.generateAsync({type:'blob'}),name,'application/zip')}
async function load(f){return lib().PDFDocument.load(await bytes(f))}
async function pick(src,indexes){const d=await lib().PDFDocument.create();(await d.copyPages(src,indexes)).forEach(p=>d.addPage(p));return d}

function group(part,n){const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/),a=+m?.[1],b=+(m?.[2]??a);
  if(!m||a<1||b>n||a>b)throw Error(`"${part}" is not a valid page range. This PDF has ${n} pages.`);
  return Array.from({length:b-a+1},(_,i)=>a-1+i)}
const pages=(text,n)=>[...new Set(text.split(',').flatMap(p=>group(p,n)))];

async function openJs(f){const js=await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs');
  js.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';
  return js.getDocument({data:await bytes(f),isEvalSupported:false}).promise}
export const jpeg=(c,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('A page is too large to convert. Try a lower quality.')),'image/jpeg',q));
async function raster(doc,n,dpi,q){const p=await doc.getPage(n),size=p.getViewport({scale:1});
  let s=dpi/72;s=Math.min(s,Math.sqrt(16e6/(size.width*size.height)));
  const v=p.getViewport({scale:s}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;
  await p.render({canvasContext:c.getContext('2d'),viewport:v,background:'white'}).promise;
  const blob=await jpeg(c,q);c.width=0;p.cleanup();return {blob,w:size.width,h:size.height}}

// Draw text in on-screen coordinates, allowing for rotated and cropped pages
function stamp(page,font,text,size,where,opts={}){
  const r=((page.getRotation().angle%360)+360)%360,{x,y,width:w,height:h}=page.getCropBox();
  const W=r%180?h:w,H=r%180?w:h,[vx,vy]=where(W,H,font.widthOfTextAtSize(text,size));
  const [px,py]={0:[x+vx,y+vy],90:[x+w-vy,y+vx],180:[x+w-vx,y+h-vy],270:[x+vy,y+h-vx]}[r];
  page.drawText(text,{...opts,x:px,y:py,size,font,rotate:lib().degrees(r+(opts.tilt||0))})}

export const run={
 async 'merge-pdf'(){if(files.length<2)throw Error('Add at least two PDF files.');const out=await lib().PDFDocument.create();
  for(const f of files){const s=await load(f);(await out.copyPages(s,s.getPageIndices())).forEach(p=>out.addPage(p))}
  download(await out.save(),'merged.pdf')},
 async 'split-pdf'(){const s=await load(files[0]),n=s.getPageCount(),t=val('range').trim();
  const groups=t?t.split(',').map(p=>group(p,n)):s.getPageIndices().map(i=>[i]),items=[];
  for(const [i,g] of groups.entries())items.push([`${base()}-part${i+1}.pdf`,await(await pick(s,g)).save(),'application/pdf']);
  await zip(items,base()+'-split.zip')},
 async 'compress-pdf'(){let data;const mode=val('mode');
  if(mode==='safe')data=await(await load(files[0])).save({useObjectStreams:true});
  else{const src=await openJs(files[0]),out=await lib().PDFDocument.create();
   for(let i=1;i<=src.numPages;i++){msg(`Compressing page ${i} of ${src.numPages}`);const r=await raster(src,i,mode==='strong'?96:150,mode==='strong'?.55:.75);
    out.addPage([r.w,r.h]).drawImage(await out.embedJpg(await r.blob.arrayBuffer()),{x:0,y:0,width:r.w,height:r.h})}
   data=await out.save()}
  const a=files[0].size,b=data.length,kb=x=>Math.round(x/1024)+' KB';
  if(b>=a)throw Error(`This PDF could not be made smaller with this setting (${kb(a)}). Try another level.`);
  download(data,base()+'-compressed.pdf');return `Done: ${kb(a)} to ${kb(b)}.`},
 async 'pdf-to-jpg'(){const d=await openJs(files[0]),items=[];
  for(let i=1;i<=d.numPages;i++){msg(`Converting page ${i} of ${d.numPages}`);items.push([`${base()}-${i}.jpg`,(await raster(d,i,+val('dpi'),.9)).blob,'image/jpeg'])}
  await zip(items,base()+'-images.zip')},
 async 'jpg-to-pdf'(){const out=await lib().PDFDocument.create();
  for(const f of files){let im;try{im=await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error(`${f.name} is not a readable image.`)}
   const c=document.createElement('canvas'),g=c.getContext('2d');c.width=im.width;c.height=im.height;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0);
   const j=await out.embedJpg(await(await jpeg(c,.92)).arrayBuffer());let W=j.width*.75,H=j.height*.75,m=0;
   if(val('size')==='a4'){[W,H]=j.width>j.height?[842,595]:[595,842];m=24}
   const s=Math.min((W-2*m)/j.width,(H-2*m)/j.height),w=j.width*s,h=j.height*s;
   out.addPage([W,H]).drawImage(j,{x:(W-w)/2,y:(H-h)/2,width:w,height:h})}
  download(await out.save(),'images.pdf')},
 async 'rotate-pdf'(){const d=await load(files[0]),all=d.getPages(),t=val('range').trim();
  (t?pages(t,all.length):d.getPageIndices()).forEach(i=>all[i].setRotation(lib().degrees((all[i].getRotation().angle+ +val('angle'))%360)));
  download(await d.save(),base()+'-rotated.pdf')},
 async 'delete-pdf-pages'(){const s=await load(files[0]),t=val('range').trim();if(!t)throw Error('Enter the pages to delete, for example 2, 4-6.');
  const gone=new Set(pages(t,s.getPageCount())),keep=s.getPageIndices().filter(i=>!gone.has(i));
  if(!keep.length)throw Error('You cannot delete every page.');download(await(await pick(s,keep)).save(),base()+'-edited.pdf')},
 async 'protect-pdf'(){const p=val('pw');if(p.length<4)throw Error('Use a password of at least 4 characters.');if(p!==val('pw2'))throw Error('The passwords do not match.');
  const d=await load(files[0]);d.encrypt({userPassword:p,ownerPassword:crypto.randomUUID(),permissions:{printing:'highResolution',copying:true,modifying:true}});
  download(await d.save(),base()+'-protected.pdf')},
 async 'unlock-pdf'(){let s;try{s=await lib().PDFDocument.load(await bytes(files[0]),{password:val('pw')})}
  catch(e){if(/password/i.test(e.message))throw Error('Wrong or missing password.');throw e}
  download(await(await pick(s,s.getPageIndices())).save(),base()+'-unlocked.pdf')},
 async 'watermark-pdf'(){const text=val('text').trim();if(!text)throw Error('Enter the watermark text.');
  const d=await load(files[0]),font=await d.embedFont('Helvetica-Bold');
  for(const p of d.getPages()){const {width,height}=p.getCropBox(),size=Math.min(+val('size'),Math.min(width,height)*1.1/font.widthOfTextAtSize(text,1));
   const k=Math.SQRT1_2;stamp(p,font,text,size,(W,H,tw)=>[W/2-tw*k/2+size*.35*k,H/2-tw*k/2-size*.35*k],{tilt:45,opacity:+val('opacity'),color:lib().rgb(.4,.4,.4)})}
  download(await d.save(),base()+'-watermarked.pdf')},
 async 'page-numbers'(){const d=await load(files[0]),font=await d.embedFont('Helvetica'),all=d.getPages(),start=Math.trunc(+val('start'))||1,pos=val('pos');
  all.forEach((p,i)=>stamp(p,font,val('format')==='of'?`${i+start} of ${all.length+start-1}`:`${i+start}`,11,(W,H,tw)=>[pos==='right'?W-tw-30:(W-tw)/2,24]));
  download(await d.save(),base()+'-numbered.pdf')},
 async 'pdf-to-text'(){const d=await openJs(files[0]);let out='';
  for(let i=1;i<=d.numPages;i++){const c=await(await d.getPage(i)).getTextContent();out+=c.items.map(t=>(t.str??'')+(t.hasEOL?'\n':'')).join('')+'\n\n'}
  if(!out.trim())throw Error('No text found. This looks like a scanned PDF, which needs OCR.');
  download(out,base()+'.txt','text/plain;charset=utf-8')}
};

if($('#go'))$('#go').onclick=async()=>{
  if(input&&!files.length&&tool!=='meme-generator')return msg('Add a file first.',true);
  $('#go').disabled=true;msg('Working…');
  try{msg(await run[tool]()||'Done. Check your downloads.')}
  catch(e){console.error(e);const m=e.message||'';
    msg(e.name==='PasswordException'||/is encrypted/.test(m)?'This PDF is password protected. Use Unlock PDF first.':
      /WinAnsi/.test(m)?'The watermark supports Latin letters, numbers and punctuation only.':
      e.name==='InvalidPDFException'||/No PDF header|parse/i.test(m)?'This file is damaged or is not a valid PDF.':m||'Something went wrong. Try another file.',true)}
  $('#go').disabled=false};
