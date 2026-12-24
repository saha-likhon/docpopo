import {$,files,hooks,msg,val,base,download,jpeg,run} from './app.js';
const tool=document.body.dataset.tool,cv=$('#cv');
const image=async f=>{try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error(`${f.name} is not a readable image.`)}};
function canvas(src,max){const s=Math.min(1,Math.sqrt(max/(src.width*src.height))),c=document.createElement('canvas');c.width=Math.round(src.width*s);c.height=Math.round(src.height*s);
  const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(src,0,0,c.width,c.height);return c}
const el=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
const main=document.querySelector('main');
let img,preview;

if(tool==='cv-builder'){let photo;const doc=$('#doc');
  const render=()=>{const head=[];if(photo){const i=el('img');i.src=photo;i.alt='Photo';head.push(i)}
    head.push(el('h2',val('name')||'Your name'),el('div',[val('role'),val('phone'),val('email'),val('address')].filter(Boolean).join('\n')));
    for(const [id,title] of [['summary','Career objective'],['experience','Experience'],['education','Education'],['skills','Skills'],['languages','Languages'],['personal','Personal details'],['references','References']])
      if(val(id).trim())head.push(el('h3',title),el('div',val(id).trim()));
    doc.replaceChildren(...head)};
  main.addEventListener('input',render);
  $('#photo').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{photo=r.result;render()};r.readAsDataURL(f)};
  render();run[tool]=async()=>{if(!val('name').trim())throw Error('Enter your name first.');window.print();return 'Choose “Save as PDF” in the print window.'}}

if(tool==='photo-print-sheet'){const page=document.head.appendChild(el('style'));
  const draw=()=>{if(!img)return;const mm=n=>Math.round(n/25.4*300),[W,H]=val('paper')==='A4'?[2480,3508]:[1200,1800],[w,h]=val('size').split('x').map(n=>mm(+n)),gap=18;
    const cols=Math.floor((W-gap)/(w+gap)),rows=Math.floor((H-gap)/(h+gap)),max=cols*rows,n=Math.min(max,Math.max(0,Math.floor(+val('copies')))||max);
    cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);
    if(!max)return msg('This photo size does not fit on this paper.',true);
    const s=Math.max(w/img.width,h/img.height)*val('zoom'),sw=w/s,sh=h/s;g.strokeStyle='#888';
    for(let i=0;i<n;i++){const x=(W-cols*(w+gap)+gap)/2+(i%cols)*(w+gap),y=gap+Math.floor(i/cols)*(h+gap);g.drawImage(img,(img.width-sw)*val('px')/100,(img.height-sh)*val('py')/100,sw,sh,x,y,w,h);g.strokeRect(x,y,w,h)}
    msg(`${n} copies (this sheet holds ${max}).`)};
  hooks.change=async()=>{img=null;cv.width=cv.height=0;if(files[0])try{img=await image(files[0]);draw()}catch(e){msg(e.message,true)}};
  main.addEventListener('input',e=>e.target.id!=='file'&&draw());
  const ready=()=>{if(!img||!cv.width)throw Error('Add a photo first.');draw()};
  run[tool]=async()=>{ready();download(await jpeg(cv,.95),`photo-sheet-${val('paper')}.jpg`,'image/jpeg')};
  $('#print').onclick=async()=>{try{ready();const i=el('img');i.src=cv.toDataURL('image/jpeg',.95);await i.decode();$('#doc').replaceChildren(i);
    page.textContent=`@page{size:${val('paper')==='A4'?'A4':'4in 6in'};margin:0}`;window.print()}catch(e){msg(e.message,true)}}}

// Even out shadows by comparing each pixel with its blurred surroundings, then apply the chosen look
function clean(c,look){if(look==='none')return c;const small=document.createElement('canvas');small.width=Math.max(1,c.width>>5);small.height=Math.max(1,c.height>>5);
  small.getContext('2d').drawImage(c,0,0,small.width,small.height);
  const bg=document.createElement('canvas');bg.width=c.width;bg.height=c.height;const b=bg.getContext('2d',{willReadFrequently:true});b.drawImage(small,0,0,c.width,c.height);
  const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height),p=d.data,q=b.getImageData(0,0,c.width,c.height).data,lum=(a,i)=>a[i]*.3+a[i+1]*.6+a[i+2]*.1;
  for(let i=0;i<p.length;i+=4){const k=245/Math.max(60,lum(q,i));
    if(look==='colour')for(let j=0;j<3;j++)p[i+j]=(p[i+j]*k-128)*1.2+128;
    else{const v=lum(p,i)*k;p[i]=p[i+1]=p[i+2]=look==='bw'?(v>185?255:0):(v-128)*1.3+128}}
  g.putImageData(d,0,0);return c}
if(tool==='scan-to-pdf'){$('#cam').onchange=e=>{const t=new DataTransfer();[...e.target.files].forEach(f=>t.items.add(f));$('#file').files=t.files;$('#file').dispatchEvent(new Event('change'));e.target.value=''};
  run[tool]=async()=>{if(!window.PDFLib)throw Error('The PDF library did not load. Check your connection and reload.');const out=await PDFLib.PDFDocument.create();
    for(const [n,f] of files.entries()){msg(`Processing page ${n+1} of ${files.length}`);const c=clean(canvas(await image(f),4e6),val('look'));
      const j=await out.embedJpg(await(await jpeg(c,.8)).arrayBuffer()),[W,H]=c.width>c.height?[842,595]:[595,842],s=Math.min(W/c.width,H/c.height),w=c.width*s,h=c.height*s;
      out.addPage([W,H]).drawImage(j,{x:(W-w)/2,y:(H-h)/2,width:w,height:h});c.width=0}
    download(await out.save(),'scan.pdf')}}

function adjust(src,target){target.width=src.width;target.height=src.height;const W=src.width,H=src.height,s=src.getContext('2d').getImageData(0,0,W,H),p=s.data,d=new ImageData(W,H),o=d.data;
  const br=+val('bright'),ct=(100+ +val('contrast'))/100,sat=+val('sat'),sh=+val('sharp');
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,l=x?i-4:i,r=x<W-1?i+4:i,u=y?i-W*4:i,b=y<H-1?i+W*4:i,v=[0,0,0];
    for(let c=0;c<3;c++)v[c]=(p[i+c]+sh*(4*p[i+c]-p[l+c]-p[r+c]-p[u+c]-p[b+c])/2-128)*ct+128+br;
    const grey=v[0]*.3+v[1]*.6+v[2]*.1;for(let c=0;c<3;c++)o[i+c]=grey+(v[c]-grey)*sat;o[i+3]=255}
  target.getContext('2d').putImageData(d,0,0)}
if(tool==='photo-enhance'){let timer;
  hooks.change=async()=>{img=preview=null;cv.width=cv.height=0;if(files[0])try{img=await image(files[0]);preview=canvas(img,7e5);adjust(preview,cv)}catch(e){msg(e.message,true)}};
  main.addEventListener('input',e=>{if(e.target.id==='file'||!preview)return;clearTimeout(timer);timer=setTimeout(()=>adjust(preview,cv),60)});
  run[tool]=async()=>{if(!img)throw Error('Add a photo first.');const c=document.createElement('canvas');adjust(canvas(img,16e6),c);download(await jpeg(c,.93),base()+'-enhanced.jpg','image/jpeg')}}
