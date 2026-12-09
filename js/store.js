// Lưu trữ cục bộ (localStorage) – không gửi lên máy chủ nào.
const PREFIX = 'phdpa:';
export const store = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(PREFIX + key);
      return v == null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; }
    catch (e) { console.warn('Storage full?', e); return false; }
  },
  remove(key) { localStorage.removeItem(PREFIX + key); },
};
