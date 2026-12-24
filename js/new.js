const PDFJS='pdfjs-dist@3.11.174/build/';
const bar=p=>{let b=$('#out progress');if(!b){b=document.createElement('progress');b.max=1;out.prepend(b)}b.value=p};
Object.assign(X,{
async 'pdf-to-word'(){await lib('docx@8.5.0/build/index.umd.js');const all=[];let found=0;
 await pages(async(p,n)=>{const items=(await p.getTextContent()).items.filter(i=>i.str.trim()),rows=[];
  for(const i of items){const y=i.transform[5];let r=rows.find(r=>Math.abs(r.y-y)<3);if(!r)rows.push(r={y,a:[]});r.a.push(i)}
  rows.sort((a,b)=>b.y-a.y);const sizes=items.map(i=>i.height).sort((a,b)=>a-b),body=sizes[sizes.length>>1]||11,paras=[];let last;
  for(const r of rows){r.a.sort((a,b)=>a.transform[4]-b.transform[4]);let t='',end;for(const i of r.a){if(end!=null&&i.transform[4]-end>i.height*.2&&!t.endsWith(' '))t+=' ';t+=i.str;end=i.transform[4]+i.width}
   const size=Math.max(...r.a.map(i=>i.height))||body,head=size>body*1.25,prev=paras.at(-1);
   if(prev&&!head&&!prev.head&&last-r.y<size*1.7)prev.t+=' '+t;else paras.push({t,size,head});last=r.y}
  found+=paras.length;paras.forEach((q,k)=>all.push(new docx.Paragraph({pageBreakBefore:n>1&&!k,heading:q.head?(q.size>body*1.7?'Heading1':'Heading2'):undefined,spacing:{after:160},children:[new docx.TextRun({text:q.t,size:Math.round(q.size*2),font:{ascii:'Calibri',hAnsi:'Calibri',cs:'Nirmala UI'}})]})))});
 if(!found)throw Error('No text found. This PDF looks scanned: use OCR English+Bangla on page images first.');
 save(await docx.Packer.toBlob(new docx.Document({sections:[{children:all}]})),'converted.docx')},
async 'word-to-pdf'(){const f=files()[0];if(!/\.docx$/i.test(f.name))throw Error('Choose a .docx file (old .doc is not supported)');
 await lib('mammoth@1.8.0/mammoth.browser.min.js');await lib('html2pdf.js@0.10.2/dist/html2pdf.bundle.min.js');
 const r=await mammoth.convertToHtml({arrayBuffer:await f.arrayBuffer()}),d=document.createElement('div');d.id='doc';d.innerHTML=r.value;
 d.querySelectorAll('a[href]').forEach(a=>{if(!/^(https?:|mailto:|#)/i.test(a.getAttribute('href')))a.removeAttribute('href')});
 out.append(d);await document.fonts.load("16px 'Hind Siliguri'",'অA');
 const blob=await html2pdf().set({margin:12,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,windowWidth:800},jsPDF:{unit:'mm',format:'a4'},pagebreak:{mode:['css','legacy'],avoid:['tr','p','li','img','h1','h2','h3']}}).from(d).outputPdf('blob');
 save(blob,'document.pdf')},
async 'pdfa-converter'(){const P=PDFLib,part=V('level')==='PDF/A-1b'?1:2,d=await P.PDFDocument.create();
 await pages(async(p,n)=>{const v=p.getViewport({scale:1});await addJpg(d,await render(p,2),.92,v.width,v.height);bar(n/(n+1))});
 const now=new Date();now.setMilliseconds(0);const title='Archived document',who='Docpopo';
 d.setTitle(title);d.setProducer(who);d.setCreator(who);d.setCreationDate(now);d.setModificationDate(now);
 const c=d.context,iso=now.toISOString().replace('.000Z','Z');
 const xmp=`<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmp="http://ns.adobe.com/xap/1.0/" xmlns:pdf="http://ns.adobe.com/pdf/1.3/"><pdfaid:part>${part}</pdfaid:part><pdfaid:conformance>B</pdfaid:conformance><dc:title><rdf:Alt><rdf:li xml:lang="x-default">${title}</rdf:li></rdf:Alt></dc:title><xmp:CreatorTool>${who}</xmp:CreatorTool><xmp:CreateDate>${iso}</xmp:CreateDate><xmp:ModifyDate>${iso}</xmp:ModifyDate><pdf:Producer>${who}</pdf:Producer></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`;
 d.catalog.set(P.PDFName.of('Metadata'),c.register(c.stream(new TextEncoder().encode(xmp),{Type:'Metadata',Subtype:'XML'})));
 const icc=c.register(c.stream(Uint8Array.from(atob(SRGB),x=>x.charCodeAt(0)),{N:3}));
 d.catalog.set(P.PDFName.of('OutputIntents'),c.obj([c.obj({Type:'OutputIntent',S:'GTS_PDFA1',OutputConditionIdentifier:P.PDFString.of('sRGB IEC61966-2.1'),DestOutputProfile:icc})]));
 const id=P.PDFHexString.of([...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join(''));c.trailerInfo.ID=c.obj([id,id]);
 const bytes=await d.save({useObjectStreams:false});if(part===1)bytes[7]=52;
 save(new Blob([bytes],{type:'application/pdf'}),`archive-pdfa-${part}b.pdf`)},
async 'mp4-to-mp3'(){const f=files()[0];if(f.size>1e9)throw Error('File is over 1 GB, too large for a browser. Cut it into smaller parts.');
 bar(0);await lib('@ffmpeg/ffmpeg@0.11.6/dist/ffmpeg.min.js');
 const ff=FFmpeg.createFFmpeg({mainName:'main',corePath:CDN+'@ffmpeg/core-st@0.11.1/dist/ffmpeg-core.js'});
 ff.setProgress(({ratio})=>bar(Math.min(Math.max(ratio,0),1)));
 try{await ff.load().catch(()=>{throw Error('Audio engine did not load. Check your internet.')});
  ff.FS('writeFile','in',new Uint8Array(await f.arrayBuffer()));
  await ff.run('-i','in','-vn','-b:a',V('bitrate')+'k','out.mp3');
  let data;try{data=ff.FS('readFile','out.mp3')}catch{throw Error('No audio track found, or the file is unsupported.')}
  if(!data.length)throw Error('No audio track found.');
  const blob=new Blob([data.slice().buffer],{type:'audio/mpeg'}),a=document.createElement('audio');a.controls=true;a.src=URL.createObjectURL(blob);out.append(a);save(blob,f.name.replace(/\.\w+$/,'')+'.mp3')}
 finally{try{ff.exit()}catch{}}}});
