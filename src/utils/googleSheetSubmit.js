/**
 * Sends form submission payloads to a Google Sheet via the hardened Apps Script Web App.
 * Configure VITE_GOOGLE_SHEET_URL in your .env file.
 */
const PAGE_LOADED_AT = Date.now();

export const submitToGoogleSheet = async (payload) => {
  const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;

  const row = {
    source: (payload.source || 'contact').toLowerCase(),
    name: (payload.name || '').trim(),
    email: (payload.email || '').trim(),
    phone: (payload.phone || '').trim(),
    selectedProgram: (payload.selectedProgram || '').trim(),
    message: (payload.message || '').trim(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    form_ts: payload.form_ts || PAGE_LOADED_AT,
    fill_ms: Math.max(0, Date.now() - (payload.form_ts || PAGE_LOADED_AT)),
    website: payload.website || '' // honeypot (must remain empty for humans)
  };

  if (!sheetUrl) {
    console.warn('VITE_GOOGLE_SHEET_URL is not configured. Form payload:', row);
    return { ok: false, skipped: true };
  }

  // Google Apps Script Web Apps reject CORS preflight for application/json;
  // text/plain with no-cors delivers the JSON body reliably from browsers.
  await fetch(sheetUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify(row)
  });

  return { ok: true };
};
