import { L, tr } from '../i18n.js';
import { esc } from '../ui.js';
import { LIBRARY, DRIVE_FOLDER } from '../data/library.js';

const GROUPS = {
  read: { vi: '📖 Đọc báo', en: '📖 Reading papers' },
  write: { vi: '✍️ Viết báo khoa học', en: '✍️ Scientific writing' },
  submit: { vi: '🚀 Xuất bản & nộp bài', en: '🚀 Publishing & submission' },
};

export function render(root) {
  root.innerHTML = `
  <h1>📚 ${L('Thư viện tài liệu gốc', 'Source library')}</h1>
  <p class="muted">${L('App được xây dựng dựa trên 17 tài liệu kinh điển về đọc, viết và đăng báo khoa học. Bấm vào tên để mở tài liệu gốc trên Google Drive.',
    'The app is built on 17 classic resources on reading, writing and publishing. Click a title to open the original on Google Drive.')}
    <a href="${DRIVE_FOLDER}" target="_blank" rel="noopener">📁 ${L('Mở cả thư mục', 'Open the folder')}</a></p>
  ${Object.entries(GROUPS).map(([g, label]) => `
    <h2>${esc(tr(label))}</h2>
    <div class="grid grid-2">
    ${LIBRARY.filter((d) => d.group === g).map((d) => `
      <div class="card">
        <h3><a href="${d.url}" target="_blank" rel="noopener">${esc(d.title)}</a></h3>
        <p>${esc(L(d.vi, d.en))}</p>
        <p class="small"><span class="pill">${L('Dùng trong app', 'Used in app')}</span> ${esc(tr(d.used))}</p>
      </div>`).join('')}
    </div>`).join('')}`;
}
