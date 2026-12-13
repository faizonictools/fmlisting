// Inline SVG icon paths (24x24, stroke style) shared across components.
export const CATEGORY_ICONS: Record<string, string> = {
  food: '<path d="M4 10h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-5Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M7 6.5c0-1 .8-1.2.8-2.2M11 6.5c0-1 .8-1.2.8-2.2"/>',
  home: '<path d="m4 11 8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  health: '<path d="M12 20.5S4 15.6 4 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6Z"/><path d="M7 12h3l1.5-3 2 5L15 12h2"/>',
  beauty: '<path d="M12 4l1.7 4.3L18 10l-4.3 1.7L12 16l-1.7-4.3L6 10l4.3-1.7L12 4Z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/>',
  digital: '<rect x="3.5" y="5" width="17" height="12" rx="2"/><path d="m9.5 9-2 2 2 2M14.5 9l2 2-2 2M9 21h6"/>',
  business: '<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3.5 13h17"/>',
  shopping: '<path d="M5.5 8h13l-1 12h-11l-1-12Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  travel: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  automotive: '<path d="M4.5 15.5 6 9.8A2 2 0 0 1 7.9 8.3h8.2A2 2 0 0 1 18 9.8l1.5 5.7"/><path d="M4 15.5h16V19h-2.2M4 19h2.2"/><circle cx="7.5" cy="17.8" r="1.7"/><circle cx="16.5" cy="17.8" r="1.7"/>',
  education: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 18V5.5M20 18H6.5A2.5 2.5 0 0 0 4 20.5"/>',
  realestate: '<path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21"/><path d="M15 10h2.5A1.5 1.5 0 0 1 19 11.5V21M3.5 21h17"/><path d="M8 8h2M8 12h2M8 16h2M11.5 8h.01M11.5 12h.01"/>',
  construction: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5L4 16.7V20h3.3l5.2-5.2a4 4 0 0 0 5-5.3l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
};

export function icon(paths: string, size = 24): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export const PEN_ICON = '<path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4M4 20l5-1"/>';
export const SEARCH_ICON = '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';
export const PHONE_ICON = '<path d="M5 4h4l1.5 4.5L8 10a12.5 12.5 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>';
export const GLOBE_ICON = '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z"/>';
export const MAIL_ICON = '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>';
export const CHECK_ICON = '<path d="m4 10.5 4 4L16 6"/>';
