/* Shared helpers + the Components registry */
const Components = {};

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dash = v => esc(v) || '—';

const AVATAR_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#c9d3e6"/>' +
  '<circle cx="50" cy="38" r="18" fill="#fff"/><ellipse cx="50" cy="90" rx="34" ry="30" fill="#fff"/></svg>');
