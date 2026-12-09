// Song ngữ Việt – Anh cho toàn bộ giao diện.
import { store } from './store.js';

const listeners = new Set();
let lang = store.get('lang', 'vi');

export const getLang = () => lang;
export function setLang(l) {
  lang = l === 'en' ? 'en' : 'vi';
  store.set('lang', lang);
  document.documentElement.lang = lang;
  listeners.forEach((fn) => fn(lang));
}
export const onLangChange = (fn) => listeners.add(fn);

/** L('tiếng Việt', 'English') -> chuỗi theo ngôn ngữ hiện tại. */
export const L = (vi, en) => (lang === 'en' ? en : vi);
/** Chọn trường theo ngôn ngữ từ đối tượng {vi, en}. */
export const tr = (obj) => (obj == null ? '' : typeof obj === 'string' ? obj : (obj[lang] ?? obj.vi ?? ''));

const S = {
  vi: {
    nav_home: 'Trang chủ', nav_read: 'Đọc báo', nav_write: 'Viết báo', nav_submit: 'Đăng báo & Phản biện',
    nav_translate: 'Dịch Anh ⇄ Việt', nav_library: 'Thư viện tài liệu', nav_settings: 'Cài đặt AI',
    nav_note: 'Dữ liệu chỉ lưu trên trình duyệt của bạn.',
    ai_none: '⚠️ Chưa cài khóa AI – ', ai_setup: 'cài đặt', ai_on: 'AI: ',
    copy: 'Sao chép', copied: 'Đã sao chép', download_md: 'Tải .md', download_doc: 'Tải Word (.doc)',
    to_en: 'Dịch sang English', to_vi: 'Dịch sang Tiếng Việt', stop: 'Dừng', running: 'AI đang xử lý…',
    done: 'Hoàn tất', error: 'Lỗi', regenerate: 'Viết lại', save: 'Lưu', saved: 'Đã lưu', clear: 'Xóa',
    need_key: 'Bạn cần cài khóa API (miễn phí với Google Gemini) trong mục Cài đặt AI trước.',
    drop_here: 'Kéo thả tệp vào đây hoặc bấm để chọn', out_lang: 'Ngôn ngữ kết quả',
    lang_vi: 'Tiếng Việt', lang_en: 'English', lang_bi: 'Song ngữ (Anh + Việt)',
    ask: 'Hỏi', print: 'In / Lưu PDF', truncated: 'Kết quả bị cắt do quá dài – hãy bấm "Viết tiếp" hoặc chia nhỏ yêu cầu.',
    cont: 'Viết tiếp',
  },
  en: {
    nav_home: 'Home', nav_read: 'Read papers', nav_write: 'Write a paper', nav_submit: 'Submit & Revise',
    nav_translate: 'Translate EN ⇄ VI', nav_library: 'Resource library', nav_settings: 'AI settings',
    nav_note: 'Your data stays in your browser only.',
    ai_none: '⚠️ No AI key yet – ', ai_setup: 'set up', ai_on: 'AI: ',
    copy: 'Copy', copied: 'Copied', download_md: 'Download .md', download_doc: 'Download Word (.doc)',
    to_en: 'Translate to English', to_vi: 'Translate to Vietnamese', stop: 'Stop', running: 'AI is working…',
    done: 'Done', error: 'Error', regenerate: 'Regenerate', save: 'Save', saved: 'Saved', clear: 'Clear',
    need_key: 'Please add an API key (free with Google Gemini) in AI settings first.',
    drop_here: 'Drag & drop files here or click to choose', out_lang: 'Output language',
    lang_vi: 'Vietnamese', lang_en: 'English', lang_bi: 'Bilingual (EN + VI)',
    ask: 'Ask', print: 'Print / Save PDF', truncated: 'Output was cut off (too long) – click "Continue" or split the request.',
    cont: 'Continue',
  },
};
export const t = (k) => S[lang][k] ?? S.vi[k] ?? k;
