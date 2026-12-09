// Đọc tệp: PDF (base64 + trích văn bản), Word (.docx), văn bản, CSV.
const PDFJS = new URL('../vendor/pdf.min.mjs', import.meta.url).href;
const PDFJS_WORKER = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;
const MAMMOTH = new URL('../vendor/mammoth.browser.min.js', import.meta.url).href;

export const MB = 1024 * 1024;

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

let pdfjs = null;
async function loadPdfjs() {
  if (!pdfjs) {
    pdfjs = await import(PDFJS);
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  }
  return pdfjs;
}

/** Trích văn bản từ PDF (trả về {text, pages}). */
export async function pdfToText(file) {
  const lib = await loadPdfjs();
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await lib.getDocument({ data }).promise;
  const out = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    let line = '';
    let lastY = null;
    for (const it of tc.items) {
      const y = it.transform ? it.transform[5] : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) { out.push(line); line = ''; }
      line += it.str + (it.hasEOL ? '\n' : '');
      lastY = y;
    }
    out.push(line, `\n[--- page ${i} ---]\n`);
  }
  return { text: out.join('\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n'), pages: doc.numPages };
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Cannot load ' + src));
    document.head.appendChild(s);
  });
}

export async function docxToText(file) {
  await loadScript(MAMMOTH);
  const r = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return r.value;
}

export const fileKind = (file) => {
  const n = file.name.toLowerCase();
  if (n.endsWith('.pdf') || file.type === 'application/pdf') return 'pdf';
  if (n.endsWith('.docx')) return 'docx';
  if (/\.(txt|md|csv|tsv|tex|bib|json|ris)$/.test(n) || file.type.startsWith('text/')) return 'text';
  return 'other';
};

/** Đọc bất kỳ tệp hỗ trợ thành văn bản thuần. */
export async function anyToText(file) {
  const k = fileKind(file);
  if (k === 'pdf') return (await pdfToText(file)).text;
  if (k === 'docx') return docxToText(file);
  if (k === 'text') return file.text();
  throw new Error('Định dạng chưa hỗ trợ / unsupported file: ' + file.name + ' (PDF, DOCX, TXT, CSV)');
}
