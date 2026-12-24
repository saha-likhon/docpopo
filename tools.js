import {$,files,hooks,msg,val,base,download,zip,jpeg,run} from './app.js';
const tool=document.body.dataset.tool, cv=$('#cv');
const canvas=(w,h)=>{if(!(w>=1&&h>=1&&w*h<=4e7))throw Error('Choose a size between 1 pixel and 40 megapixels.');const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c};
const image=async f=>{try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error(`${f.name||'This file'} is not a readable image.`)}};
function paint(src,w,h,bg){const c=canvas(w,h),g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);return c}
// Fill a box with the image, honouring zoom and position
function cover(g,im,x,y,w,h,zoom=1,px=.5,py=.5){const s=Math.max(w/im.width,h/im.height)*zoom,sw=w/s,sh=h/s;g.drawImage(im,(im.width-sw)*px,(im.height-sh)*py,sw,sh,x,y,w,h)}
const pos=()=>[+val('zoom'),val('px')/100,val('py')/100];
async function save(c,fmt,name,q=.92){if(fmt==='jpeg')c=paint(c,c.width,c.height,'#fff');
  const b=await new Promise(r=>c.toBlob(r,'image/'+fmt,q));if(!b||b.type!=='image/'+fmt)throw Error('This browser cannot save that format. Choose another.');
  return [`${name}.${fmt==='jpeg'?'jpg':fmt}`,b,b.type]}
const one=async(...a)=>{const [n,b,t]=await save(...a);download(b,n,t)};
let segmenter;
async function cutout(file){msg('Removing background. The first run downloads the model, so please wait.');
  segmenter??=import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5').then(t=>t.pipeline('background-removal','Xenova/modnet',{dtype:'fp32'})).catch(e=>{segmenter=null;throw Error('The background model could not load. Check your connection and try again.')});
  const url=URL.createObjectURL(file);try{const out=await (await segmenter)(url);return (Array.isArray(out)?out[0]:out).toCanvas()}finally{URL.revokeObjectURL(url)}}

async function batch(fmt,q){const items=[];for(const [i,f] of files.entries()){const im=await image(f);items.push(await save(paint(im,im.width,im.height),fmt,`${f.name.replace(/\.\w+$/,'')}-${i+1}`,q))}await zip(items,'images.zip')}
run['image-compressor']=async()=>{await batch(val('fmt'),val('q')/100);return 'Done. An already small image can come out larger; keep the original then.'};
run['format-converter']=()=>batch(val('fmt'),.92);
run['resize-image-to-kb']=async()=>{const max=val('kb')*1024;if(!(max>0))throw Error('Enter a target size in KB.');const im=await image(files[0]);
  for(let s=1;im.width*s>=16&&im.height*s>=16;s*=.85){const c=paint(im,im.width*s,im.height*s,'#fff');let lo=.2,hi=.95,best;
    for(let i=0;i<7;i++){const q=(lo+hi)/2,b=await jpeg(c,q);if(b.size<=max){best=b;lo=q}else hi=q}
    if(best){download(best,base()+'.jpg','image/jpeg');return `Done: ${(best.size/1024).toFixed(1)} KB, ${c.width} × ${c.height} px.`}}
  throw Error('That target is too small for this image.')};
run['image-resizer']=async()=>{const im=await image(files[0]);let w=+val('w'),h=+val('h');if(!w&&!h)throw Error('Enter a width or height.');w||=h*im.width/im.height;h||=w*im.height/im.width;await one(paint(im,w,h),val('fmt'),base()+'-resized')};
run['social-image-resizer']=async()=>{const im=await image(files[0]),[w,h]=val('size').split('x').map(Number),c=canvas(w,h),g=c.getContext('2d');
  if(val('fit')==='crop')cover(g,im,0,0,w,h);else{g.fillStyle=val('bg');g.fillRect(0,0,w,h);const s=Math.min(w/im.width,h/im.height);g.drawImage(im,(w-im.width*s)/2,(h-im.height*s)/2,im.width*s,im.height*s)}
  await one(c,'jpeg',`${base()}-${w}x${h}`)};
run['background-remover']=async()=>{const c=await cutout(files[0]);cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0);await one(c,'png',base()+'-cutout')};

// Tools with a live preview
let img,sel,cut;
function draw(){if(!cv)return;const g=cv.getContext('2d');
  if(tool==='passport-photo-maker'&&img){const [w,h]=val('size').split('x').map(n=>Math.round(n/25.4*300));cv.width=w;cv.height=h;g.fillStyle='#fff';g.fillRect(0,0,w,h);cover(g,$('#white').checked&&cut||img,0,0,w,h,...pos())}
  if(tool==='profile-picture-maker'&&img){cv.width=cv.height=1024;const round=val('shape')==='round',r=+val('rw'),p=r+ +val('pad');
    const path=i=>{g.beginPath();round?g.arc(512,512,512-i,0,7):g.rect(i,i,1024-2*i,1024-2*i)};
    g.save();path(0);g.clip();g.fillStyle=val('bg');g.fillRect(0,0,1024,1024);path(p);g.clip();cover(g,img,p,p,1024-2*p,1024-2*p,...pos());g.restore();
    if(r){path(r/2);g.lineWidth=r;g.strokeStyle=val('ring');g.stroke()}}
  if(tool==='meme-generator'&&img){const s=Math.min(1,1600/img.width),W=cv.width=Math.round(img.width*s),H=cv.height=Math.round(img.height*s),size=Math.max(16,W/11);g.drawImage(img,0,0,W,H);
    Object.assign(g,{font:`${size}px Impact, "Arial Black", sans-serif`,textAlign:'center',textBaseline:'top',fillStyle:'#fff',strokeStyle:'#000',lineWidth:size/8,lineJoin:'round'});
    for(const id of ['top','bottom']){const lines=[''];for(const word of val(id).toUpperCase().split(/\s+/)){const t=(lines.at(-1)+' '+word).trim();if(g.measureText(t).width>W*.94&&lines.at(-1))lines.push(word);else lines[lines.length-1]=t}
      lines.forEach((t,i)=>{const y=id==='top'?size*.2+i*size*1.1:H-(lines.length-i)*size*1.1-size*.1;g.strokeText(t,W/2,y,W*.96);g.fillText(t,W/2,y,W*.96)})}}
  if(tool==='image-cropper'&&img){cv.width=img.width;cv.height=img.height;g.drawImage(img,0,0);if(sel){g.strokeStyle='#1a4fd6';g.lineWidth=Math.max(2,img.width/200);g.strokeRect(...sel)}}}
hooks.change=async()=>{img=sel=cut=null;if(!files[0])return cv&&(cv.width=cv.height=0);
  if(/\.txt$/i.test(files[0].name)){$('#text').value=await files[0].text();return live()}
  if(!cv)return;try{img=await image(files[0]);draw()}catch(e){msg(e.message,true)}};
const need=()=>{if(!img)throw Error('Add an image first.')};
run['profile-picture-maker']=async()=>{need();draw();await one(cv,'png','profile')};
run['meme-generator']=async()=>{need();draw();await one(cv,'jpeg','meme')};
run['passport-photo-maker']=async()=>{need();if($('#white').checked&&!cut){const f=files[0];cut=await cutout(f);if(f!==files[0])throw Error('The image changed. Try again.')}draw();
  const kind=val('sheet');if(kind==='one')return one(cv,'jpeg','passport-photo',.95);
  const c=canvas(...(kind==='a4'?[2480,3508]:[1800,1200])),g=c.getContext('2d'),gap=24,w=cv.width,h=cv.height,cols=Math.floor((c.width-gap)/(w+gap)),rows=Math.floor((c.height-gap)/(h+gap));
  g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#999';
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const X=(c.width-cols*(w+gap)+gap)/2+x*(w+gap),Y=(c.height-rows*(h+gap)+gap)/2+y*(h+gap);g.drawImage(cv,X,Y);g.strokeRect(X,Y,w,h)}
  await one(c,'jpeg','passport-sheet-'+kind,.95)};
if(tool==='image-cropper'){let start;cv.style.touchAction='none';
  const at=e=>{const r=cv.getBoundingClientRect();return [Math.min(cv.width,Math.max(0,(e.clientX-r.left)*cv.width/r.width)),Math.min(cv.height,Math.max(0,(e.clientY-r.top)*cv.height/r.height))]};
  cv.onpointerdown=e=>{start=at(e);cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>start=null;
  cv.onpointermove=e=>{if(!start)return;const [x,y]=at(e),[a,b]=start,ratio=+val('ratio');let w=Math.abs(x-a),h=Math.abs(y-b);
    if(ratio){const maxW=x<a?a:cv.width-a,maxH=y<b?b:cv.height-b;w=Math.min(w,maxW,maxH*ratio);h=w/ratio}
    sel=[x<a?a-w:a,y<b?b-h:b,w,h];draw()}}
run['image-cropper']=async()=>{need();if(!sel||sel[2]<1||sel[3]<1)throw Error('Drag on the image to select an area.');const [x,y,w,h]=sel.map(Math.round),c=canvas(w,h);c.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);await one(c,val('fmt'),base()+'-cropped')};
run['qr-code-generator']=async()=>{const t=val('text');if(!t.trim())throw Error('Enter a link or some text.');const {default:Q}=await import('https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm');
  try{await Q.toCanvas(cv,t,{width:1024,margin:4,color:{dark:val('dark'),light:'#ffffff'}})}catch{throw Error('That text is too long for a QR code.')}cv.style.width='280px';await one(cv,'png','qr-code')};

// Text tools and calculators
const out=$('#out');
const show=t=>{const d=document.createElement('div');d.className='big';d.textContent=t;out.replaceChildren(d)};
const copy=(t,label=t)=>{const b=document.createElement('button');b.textContent=label;b.style.whiteSpace='pre-wrap';b.onclick=()=>navigator.clipboard.writeText(t).then(()=>msg('Copied.'),()=>msg('Copying was blocked. Select the text and copy it.',true));return b};
const alpha=(U,l,d)=>t=>[...t].map(c=>{const n=c.charCodeAt(0);return n>64&&n<91?String.fromCodePoint(U+n-65):n>96&&n<123?String.fromCodePoint(l+n-97):d&&n>47&&n<58?String.fromCodePoint(d+n-48):c}).join('');
const styles=[alpha(0x1D400,0x1D41A,0x1D7CE),alpha(0x1D5D4,0x1D5EE,0x1D7EC),alpha(0x1D608,0x1D622),alpha(0x1D63C,0x1D656),alpha(0x1D4D0,0x1D4EA),alpha(0x1D56C,0x1D586),alpha(0x1D670,0x1D68A,0x1D7F6),alpha(0x24B6,0x24D0),alpha(0xFF21,0xFF41,0xFF10),t=>[...t].join('\u0336')+'\u0336',t=>[...t].join('\u0332')+'\u0332'];
const lists={general:'instagood daily explore community',travel:'travel wanderlust travelgram adventure',food:'food foodie homemade instafood',fitness:'fitness workout health training',business:'business smallbusiness entrepreneur marketing',photography:'photography photooftheday portrait streetphotography'};
const units={length:{mm:.001,cm:.01,m:1,km:1000,inch:.0254,foot:.3048,yard:.9144,mile:1609.344},weight:{mg:1e-6,g:.001,kg:1,tonne:1000,ounce:.028349523125,pound:.45359237},temperature:{C:1,F:1,K:1},area:{'m²':1,'km²':1e6,'ft²':.09290304,acre:4046.8564224,hectare:10000},volume:{ml:.001,litre:1,'m³':1000,'US cup':.2365882365,'US gallon':3.785411784},speed:{'m/s':1,'km/h':1/3.6,mph:.44704,knot:1852/3600},data:{byte:1,KB:1e3,MB:1e6,GB:1e9,TB:1e12,KiB:1024,MiB:1048576,GiB:1073741824}};
const day=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const text={
 'fancy-text-generator':t=>out.replaceChildren(...(t?styles.map(f=>copy(f(t))):[])),
 'caption-formatter':t=>{const r=t.split('\n').map(l=>l.trim().replace(/ {2,}/g,' ')||'\u2800').join('\n');out.replaceChildren(...(t?[copy(r)]:[]));msg(t?`${[...r].length} characters, ${(r.match(/#[\p{L}\p{N}_]+/gu)||[]).length} hashtags`:'')},
 'hashtag-generator':t=>{const skip=new Set('the and for with from this that are was you our your have has about'.split(' '));const words=(t.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[]).filter(w=>w.length>2&&!skip.has(w));
   const tags=[...new Set([...words,...(words.length>1?[words.slice(0,2).join('')]:[]),...lists[val('topic')].split(' ')])].slice(0,25).map(w=>'#'+w).join(' ');out.replaceChildren(copy(tags))},
 'word-counter':t=>{const w=(t.match(/[\p{L}\p{M}\p{N}'’-]+/gu)||[]).length;show(`${w} words\n${[...t].length} characters\n${[...t.replace(/\s/g,'')].length} without spaces\n${t.split(/[.!?।]+/).filter(s=>s.trim()).length} sentences\n${t.split(/\n\s*\n/).filter(s=>s.trim()).length} paragraphs\n${Math.ceil(w/200)} min reading time`)},
 'age-calculator':()=>{if(!val('dob')||!val('on'))return show('Choose both dates.');const a=new Date(day(val('dob'))),b=new Date(day(val('on')));if(a>b)return show('The birth date must be before the other date.');
   const Y=a.getUTCFullYear(),M=a.getUTCMonth(),D=a.getUTCDate();let months=(b.getUTCFullYear()-Y)*12+b.getUTCMonth()-M;if(b.getUTCDate()<D)months--;
   const last=new Date(Date.UTC(Y,M+months+1,0)).getUTCDate(),anchor=Date.UTC(Y,M+months,Math.min(D,last));
   let next=Date.UTC(b.getUTCFullYear(),M,D);if(next<b)next=Date.UTC(b.getUTCFullYear()+1,M,D);
   show(`${Math.floor(months/12)} years, ${months%12} months, ${Math.round((b-anchor)/864e5)} days\n${Math.round((b-a)/864e5)} days in total\nNext birthday in ${Math.round((next-b)/864e5)} days`)},
 'emi-calculator':()=>{const p=+val('p'),r=val('r')/1200,n=+val('n');if(!(p>0&&r>=0&&Number.isInteger(n)&&n>0))return show('Enter a positive amount, a rate of 0 or more and whole months.');const e=r?p*r/(1-(1+r)**-n):p/n,f=x=>x.toLocaleString('en',{maximumFractionDigits:2});show(`Monthly EMI: ${f(e)}\nTotal interest: ${f(e*n-p)}\nTotal payment: ${f(e*n)}`)},
 'unit-converter':()=>{const k=val('kind'),u=units[k],from=val('from'),to=val('to');if(val('v')==='')return show('Enter a value.');let v=+val('v');
   if(k==='temperature'){const c=from==='F'?(v-32)*5/9:from==='K'?v-273.15:v;v=to==='F'?c*9/5+32:to==='K'?c+273.15:c}else v=v*u[from]/u[to];show(`${+v.toPrecision(10)} ${to}`)}
};
function live(){text[tool]?.($('#text')?.value||'')}
const fill=()=>{const names=Object.keys(units[val('kind')]);for(const [i,id] of ['from','to'].entries())$('#'+id).replaceChildren(...names.map(n=>new Option(n)));$('#to').selectedIndex=1};
if(tool==='unit-converter')fill();
if(tool==='age-calculator'){const d=new Date();$('#on').value=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
document.querySelector('main').addEventListener('input',e=>{if(e.target.id==='file')return;if(e.target.id==='kind')fill();if(e.target.id==='ratio')sel=null;live();draw()});
if(text[tool])live();
