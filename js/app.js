import { t, L, setLang, getLang, onLangChange } from './i18n.js';
import { hasKey, aiLabel } from './ai.js';
import { $, $$, esc } from './ui.js';
import * as home from './pages/home.js';
import * as read from './pages/read.js';
import * as write from './pages/write.js';
import * as submit from './pages/submit.js';
import * as translate from './pages/translate.js';
import * as library from './pages/library.js';
import * as settings from './pages/settings.js';

const ROUTES = {
  '': { page: home, icon: '🏠', key: 'nav_home' },
  read: { page: read, icon: '📖', key: 'nav_read' },
  write: { page: write, icon: '✍️', key: 'nav_write' },
  submit: { page: submit, icon: '🚀', key: 'nav_submit' },
  translate: { page: translate, icon: '🌐', key: 'nav_translate' },
  library: { page: library, icon: '📚', key: 'nav_library' },
  settings: { page: settings, icon: '⚙️', key: 'nav_settings' },
};

function currentRoute() {
  const h = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[h] ? h : '';
}

function renderNav() {
  const cur = currentRoute();
  const items = Object.entries(ROUTES).map(([k, r]) => {
    const sep = k === 'translate' ? '<div class="nav-sep"></div>' : '';
    return `${sep}<a href="#/${k}" class="${k === cur ? 'active' : ''}"><span class="nav-icon">${r.icon}</span>${esc(t(r.key))}</a>`;
  });
  $('#sidebar').innerHTML = items.join('') + `<div class="nav-sep"></div><div class="nav-note">🔒 ${esc(t('nav_note'))}</div>`;
}

export function renderStatus() {
  $('#aiStatus').innerHTML = hasKey()
    ? `${esc(t('ai_on'))}${esc(aiLabel())}`
    : `${esc(t('ai_none'))}<a href="#/settings">${esc(t('ai_setup'))}</a>`;
  $$('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === getLang()));
}

function render() {
  renderNav();
  renderStatus();
  const r = ROUTES[currentRoute()];
  const app = $('#app');
  app.innerHTML = '';
  r.page.render(app);
  app.insertAdjacentHTML('beforeend', `<footer class="page-foot">PhD Paper Assistant · ${L(
    'Mã nguồn mở, miễn phí, chạy hoàn toàn trên trình duyệt. AI chỉ là trợ lý – tác giả chịu trách nhiệm về mọi nội dung và phải khai báo việc dùng AI theo quy định của tạp chí.',
    'Open-source, free, runs entirely in your browser. AI is an assistant – authors are responsible for all content and must disclose AI use per journal policy.')}</footer>`);
  document.title = `${t(r.key)} – PhD Paper Assistant`;
  $('#sidebar').classList.remove('open');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
onLangChange(render);
$$('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
window.addEventListener('ai-settings-changed', renderStatus);
document.documentElement.lang = getLang();
render();
