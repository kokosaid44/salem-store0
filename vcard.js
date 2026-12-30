// Builds a vCard 3.0 string (CRLF line endings) from the site config.
const esc = (v) => String(v).replace(/([,;\\])/g, '\\$1');

export function buildVCard(config) {
  const { business, owner, contact } = config;
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(business.name)};;;;`,
    `FN:${esc(business.name)}`,
    `ORG:${esc(business.name)}`,
    `TITLE:${esc(owner.title)}`,
    `TEL;TYPE=WORK,VOICE:${contact.callNumber}`,
    `TEL;TYPE=CELL:${contact.whatsappNumber}`,
    'END:VCARD',
    '',
  ].join('\r\n');
}

export function downloadVCard(config) {
  const text = buildVCard(config);
  const blob = new Blob([text], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = config.contact.vcardFileName;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Fallback for browsers that ignore the download attribute (some iOS versions)
  setTimeout(() => {
    if (!document.hidden) window.location.href = url;
  }, 600);
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}
