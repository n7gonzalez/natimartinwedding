/* ===== HOTEL ROOM BLOCK: FILL THIS IN =====
   Type between the quotes. It shows on the main website and on the Travel page.
   Anything left empty says "Coming soon".
   Write dates in English like the examples; the Spanish version is made for you. */
const ROOM_BLOCK = {
  link:   '',                    // the booking link from the hotel, e.g. 'https://www.hilton.com/...'
  rate:   '$189',                // price per night before tax
  total:  '$213.57',             // price per night with taxes and fees
  nights: '',                    // nights guests can stay at that rate, e.g. 'November 1–5, 2027'
  bookBy: 'November 11, 2027'    // last day to book at that rate
};

(() => {
  const say = { rate: (v) => v + ' per night + tax' };
  document.querySelectorAll('[data-room]').forEach((e) => {
    const k = e.dataset.room, v = (ROOM_BLOCK[k] || '').trim();
    e.textContent = v ? (say[k] ? say[k](v) : v) : 'Coming soon'; e.classList.toggle('soon', !v);
  });
  const link = ROOM_BLOCK.link.trim();
  if (/^https:\/\//.test(link)) document.querySelectorAll('.stay .book').forEach((b) => {
    const a = document.createElement('a'); a.className = 'book'; a.href = link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Book a room'; b.replaceWith(a);
  });
})();
