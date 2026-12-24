const out=$('#out'),V=id=>$('#'+id).value,N=id=>{const n=Number(V(id));if(!(n>0))throw Error(id+' must be above 0');return n};
function save(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.className='btn go';a.textContent='Download '+name+' ('+Math.ceil(blob.size/1024)+' KB)';if(blob.type.startsWith('image')){const i=new Image;i.src=u;out.append(i)}out.append(a,' ')}
const say=s=>{const p=document.createElement('pre');p.style.whiteSpace='pre-wrap';p.textContent=s;out.append(p)};
const files=()=>{const f=[...$('#file').files];if(!f.length)throw Error('Choose a file first / আগে ফাইল বেছে নিন');return f};
const pdfSave=async(d,n)=>save(new Blob([await d.save()],{type:'application/pdf'}),n);
const load=async f=>PDFLib.PDFDocument.load(await f.arrayBuffer());
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
function draw(img,w,h,cover){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);const s=cover==null?null:(cover?Math.max:Math.min)(w/img.width,h/img.height);if(s==null)x.drawImage(img,0,0,w,h);else x.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);return c}
async function under(c,kb){for(let k=1;k>.02;k*=.85){const s=draw(c,Math.max(1,c.width*(k<.3?k*2:1)|0),Math.max(1,c.height*(k<.3?k*2:1)|0));const b=await toBlob(s,'image/jpeg',Math.max(.1,k*.95));if(b.size<=kb*1024)return b}throw Error('Cannot reach that size')}
async function image(){const i=await createImageBitmap(files()[0]),full=()=>draw(i,i.width,i.height);
 if(ID=='image-compressor')save(await toBlob(full(),'image/jpeg',Math.min(N('quality'),100)/100),'compressed.jpg');
 if(ID=='resize-to-kb')save(await under(full(),N('kb')),'resized.jpg');
 if(ID=='job-photo')save(await under(draw(i,300,300,true),99),'photo-300x300.jpg');
 if(ID=='signature-resizer')save(await under(draw(i,300,80,false),59),'signature-300x80.jpg');
 if(ID=='image-resizer')save(await toBlob(draw(i,N('width')|0,Math.round(i.height*N('width')/i.width)),'image/png'),'resized.png');
 if(ID=='format-converter'){const f=V('format').toLowerCase().replace('jpg','jpeg');if(!['png','jpeg','webp'].includes(f))throw Error('Use png, jpg or webp');save(await toBlob(full(),'image/'+f),'converted.'+f)}
 if(ID=='watermark-image'){const c=full(),x=c.getContext('2d');x.font=`bold ${Math.max(12,i.width/15)}px 'Hind Siliguri',sans-serif`;x.textAlign='right';x.fillStyle='#fffc';x.strokeStyle='#000a';x.strokeText(V('text'),i.width-10,i.height-10);x.fillText(V('text'),i.width-10,i.height-10);save(await toBlob(c,'image/png'),'watermarked.png')}}
async function pdf(){const {PDFDocument:D,degrees,rgb}=PDFLib,fs=files();
 if(ID=='merge-pdf'){const d=await D.create();for(const f of fs){const s=await load(f);(await d.copyPages(s,s.getPageIndices())).forEach(p=>d.addPage(p))}return pdfSave(d,'merged.pdf')}
 if(ID=='jpg-to-pdf'){const d=await D.create();for(const f of fs){const i=await createImageBitmap(f),j=await d.embedJpg(await(await toBlob(draw(i,i.width,i.height),'image/jpeg',.92)).arrayBuffer());d.addPage([i.width,i.height]).drawImage(j,{x:0,y:0})}return pdfSave(d,'images.pdf')}
 const d=await load(fs[0]),ps=d.getPages();
 if(ID=='split-pdf'){for(let n=0;n<ps.length;n++){const o=await D.create();o.addPage((await o.copyPages(d,[n]))[0]);await pdfSave(o,`page-${n+1}.pdf`)}return}
 if(ID=='rotate-pdf'){const a=N('deg');if(a%90)throw Error('Use 90, 180 or 270');ps.forEach(p=>p.setRotation(degrees((p.getRotation().angle+a)%360)))}
 if(ID=='delete-pdf-pages'){const x=[...new Set(V('pages').split(',').map(Number))].sort((a,b)=>b-a);if(x.some(n=>!(n>=1&&n<=ps.length&&Number.isInteger(n)))||x.length>=ps.length)throw Error('Enter page numbers like 1,3 and keep at least one page');x.forEach(n=>d.removePage(n-1))}
 if(ID=='watermark-pdf'){if(/[^\x20-\x7e]/.test(V('text')))throw Error('English letters only for PDF watermark');ps.forEach(p=>p.drawText(V('text'),{x:p.getWidth()*.2,y:p.getHeight()*.3,size:p.getWidth()/10,rotate:degrees(45),color:rgb(.9,.16,.4),opacity:.3}))}
 if(ID=='page-numbers')ps.forEach((p,n)=>p.drawText(`${n+1} / ${ps.length}`,{x:p.getWidth()/2-15,y:20,size:12}));
 return pdfSave(d,ID+'.pdf')}
function other(){
 if(ID=='word-counter'){const s=V('text').trim();say(`Words: ${s?s.split(/\s+/).length:0}\nCharacters: ${[...V('text')].length}`)}
 if(ID=='json-formatter')say(JSON.stringify(JSON.parse(V('text')),null,2));
 if(ID=='age-calculator'){const b=new Date(V('birth_date')),t=new Date;if(!(b<=t))throw Error('Enter a past date');let m=(t.getFullYear()-b.getFullYear())*12+t.getMonth()-b.getMonth();const add=k=>new Date(b.getFullYear(),b.getMonth()+k,Math.min(b.getUTCDate(),new Date(b.getFullYear(),b.getMonth()+k+1,0).getDate()));if(add(m)>t)m--;say(`${m/12|0} years, ${m%12} months, ${Math.floor((t-add(m))/864e5)} days`)}
 if(ID=='emi-calculator'){const P=N('loan'),n=N('months'),r=Number(V('yearly_rate'))/1200,e=r?P*r/(1-(1+r)**-n):P/n;say(`Monthly: ${e.toFixed(2)}\nTotal: ${(e*n).toFixed(2)}\nInterest: ${(e*n-P).toFixed(2)}`)}
 if(ID=='percentage-calculator')say(Number(V('percent'))*Number(V('of'))/100);
 if(ID=='password-generator'){const c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*',n=Math.min(N('length')|0,128);let s='';while(s.length<n){const x=crypto.getRandomValues(new Uint8Array(1))[0];if(x<256-256%c.length)s+=c[x%c.length]}say(s)}
 if(ID=='qr-generator'){qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,'M');q.addData(V('link'));q.make();const i=new Image;i.src=q.createDataURL(8,16);const a=document.createElement('a');a.href=i.src;a.download='qr.gif';a.className='btn go';a.textContent='Download QR';out.append(i,a)}}
$('#go').onclick=async()=>{out.textContent='';$('#go').disabled=true;try{const k=$('#file')?.accept;if(window.X?.[ID]){await X[ID]();$('#go').disabled=false;return}await(k=='.pdf'||ID=='jpg-to-pdf'?pdf():k?image():other())}catch(e){out.textContent='⚠️ '+e.message}$('#go').disabled=false};
const dz=$('.drop');if(dz){dz.ondragover=e=>e.preventDefault();dz.ondrop=e=>{e.preventDefault();$('#file').files=e.dataTransfer.files}}
