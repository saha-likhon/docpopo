# Docpopo (64 tools)
Static site, no build step.

## Deploy to GitHub Pages
1. Unzip and copy everything to the root of your `docpopo` repository (replacing the old files).
2. Commit and push. In Settings → Pages choose "Deploy from a branch", `main`, `/ (root)`.

Local test: `python3 -m http.server`, then open http://localhost:8000 . Old `tool-name.html` links redirect.

## Tools

**PDF (20)**: Merge PDF, JPG to PDF, Split PDF, Rotate PDF, Delete PDF Pages, Watermark PDF, Page Numbers, Compress PDF, PDF to JPG, PDF to Text, Scan to PDF, Protect PDF, Unlock PDF, Text to PDF, Sign PDF, PDF Editor, Repair PDF, PDF to Word, Word to PDF, PDF/A Converter

**Image (10)**: Image Compressor, Resize Image to KB, Image Resizer, Format Converter, Image Cropper, Photo Enhance, Spot Healing Brush, Background Remover, Image Upscaler, HEIC to JPG

**Bangladesh (11)**: Job Application Photo, Signature Resizer, Passport Photo Maker, Photo Print Sheet, Bangla OCR, Bijoy Unicode Converter, Bangla Typing Phonetic, NID Photo Crop, Admit Card Photo, Passport Photo Print Sheet, GPA Calculator BD

**Utility (11)**: QR Code Generator, Age Calculator, Word Counter, Percentage Calculator, Password Generator, JSON Formatter, Unit Converter, Image to Text, OCR English+Bangla, QR Code Scanner, MP4 to MP3

**Social (7)**: Watermark Image, Profile Picture Maker, Meme Generator, Social Image Resizer, Fancy Text Generator, Caption Formatter, Hashtag Generator

**Business (5)**: EMI Calculator, Invoice Generator, Service Agreement, CV Builder, Barcode Generator

## Limitations
- PDF to Word keeps text structure only. Scans need OCR.
- Word to PDF produces image-based pages with simplified layout.
- PDF/A output is image-based and not certified. Check with veraPDF if required.
- MP4 to MP3 is limited by device memory.
- Background remover, upscaler, repair, unlock and protect are approximate or basic.
- pdf.js, docx, mammoth, html2pdf, ffmpeg, tesseract and others load from jsDelivr and need internet.
