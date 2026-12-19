/* ===== HOTELS: FILL THIS IN =====
   These cards show on the main website and on the Travel page.
   Type between the quotes. While a rate is empty, the card asks guests to wait for the details.
   To hide a hotel, change its  show: true  to  show: false .
   Write dates in English like the examples; the Spanish version is made for you.

     link     the hotel's booking link, starting with https://
     phone    for hotels you book by phone, like '(305) 269-0072'
     cancel   until when guests can cancel for free
     rate     price per night before tax, like '$189'
     total    price per night with taxes and fees, like '$213.57'
     nights   nights guests can stay at that rate, like 'November 1–5, 2027'
     bookBy   last day to book at that rate, like 'November 11, 2027'
     google   the hotel's star rating on Google, like '4.2' (leave empty to hide)
     photo    a photo of the hotel, like 'photos/hotels/hampton.webp' (leave empty for none)  */
const HOTELS = [
  {
    name: 'Hampton Inn Miami Dadeland', show: true, near: 'Closer to Metrorail, airport and Miami attractions', photo: 'photos/hotels/hampton-inn.webp', photoAlt: 'The front of the Hampton Inn Miami Dadeland, with its covered entrance and palm trees', photoCredit: ['Hilton', 'https://www.hilton.com/en/hotels/miadlhx-hampton-miami-dadeland/gallery/'], google: '4.2',
    link: '', phone: '(305) 269-0072', rate: '$189', total: '$213.57', nights: 'November 25–27, 2027', bookBy: 'November 11, 2027', cancel: 'Up to 24 hours before arrival',

    address: '8200 SW 70th Ave, Miami, FL 33143',
    about: 'Good value, with an outdoor pool. A 10 min walk from the Metrorail, so it’s a good base for exploring Miami.',
    facts: [['Breakfast', 'Free'], ['Parking', 'Free'], ['Metrorail, Dadeland North', '10 min walk'], ['Dadeland Mall', '10 min walk']],
    map: 'Hampton+Inn+Miami+Dadeland&query_place_id=ChIJCVU1gb3H2YgR7y9nKN_tEuc',
    art: '<path class="f" d="M16 20h26v38H16z"/><path d="M16 58V20h26v38M42 32h16v26M10 58h52M23 28h4M31 28h4M23 36h4M31 36h4M48 40h4M48 48h4M25 58V47h8v11"/><path class="g" d="M29 11c-2-3-6-1-5 2 1 2 3 4 5 6 2-2 4-4 5-6 1-3-3-5-5-2z"/>'
  },
  {
    name: 'TownePlace Suites Miami Kendall West', show: true, near: 'Closer to the venue', photo: 'photos/hotels/towneplace.webp', photoAlt: 'The front of the TownePlace Suites Miami Kendall West, with its round drive and palm trees', photoCredit: ['Marriott', 'https://www.marriott.com/en-us/hotels/miasw-towneplace-suites-miami-kendall-west/photos/'], google: '4.4',
    link: 'https://app.marriott.com/resview2?id=1797634861924&key=GRP&app=resvlink', rate: '', total: '', nights: 'November 25–27, 2027', bookBy: 'October 26, 2027', code: 'GON', cancel: 'Up to 48 hours before arrival',
    rates: [['Studio, king bed and sofa bed', '$199'], ['Two queen beds', '$209']], totalNote: '$224.87 and $236.17',

    address: '9055 SW 162nd Ave W, Miami, FL 33196',
    about: 'All suites, with a kitchen in every room. Closer to the wedding; you’ll need a car.',
    facts: [['Breakfast', 'Free'], ['Parking', 'Free'], ['Secret Gardens', '12 miles, about 30 min'], ['Miami airport', '20 miles, about 40 min']],
    map: 'TownePlace+Suites+by+Marriott+Miami+Kendall+West',
    art: '<path class="f" d="M14 24h44v34H14z"/><path d="M14 58V24h44v34M8 58h56M14 24l22-12 22 12M20 32h6M30 32h6M40 32h6M50 32h2M20 41h6M30 41h6M40 41h6M32 58V49h8v9"/><path class="g" d="M58 8c-2 3-1 6 2 7-3-3-2-6-2-7z"/>'
  }
];

(() => {
  const row = (a, b, soon) => `<div><dt>${a}</dt><dd${soon ? ' class="soon"' : ''}>${b}</dd></div>`;
  const line = (a, v, text) => v ? row(a, text || v) : row(a, 'Coming soon', true);
  const stars = (g) => g ? `<p class="rating"><span class="stars" style="--r: ${parseFloat(g)}" aria-hidden="true"><i></i></span> <b>${g}</b> <span>on Google</span></p>` : '';
  const card = (h) => {
    const link = /^https:\/\//.test(h.link.trim()) ? h.link.trim().replace(/"/g, '%22') : '';
    const deal = h.rates
      ? `<dl class="deal">${h.rates.map(([t, r]) => row(t, r + ' per night + tax')).join('')}${line('Total per night, with tax', h.totalNote)}${line('Nights at this rate', h.nights)}${line('Book by', h.bookBy)}${h.code ? row('Group code', h.code) : ''}${h.cancel ? row('Free cancellation', h.cancel) : ''}</dl>`
      : h.rate
      ? `<dl class="deal">${line('Our group rate', h.rate, h.rate + ' per night + tax')}${line('Total per night, with tax', h.total)}${line('Nights at this rate', h.nights)}${line('Book by', h.bookBy)}${h.phone ? row('Phone', h.phone) : ''}${h.cancel ? row('Free cancellation', h.cancel) : ''}</dl>`
      : '<p class="wait">We’re arranging a group rate here. Please wait for the details before you book.</p>';
    const tel = h.phone ? h.phone.replace(/[^0-9]/g, '') : '';
    const book = link ? `<a class="book" href="${link}" target="_blank" rel="noopener">Book a room</a>` : tel ? `<a class="book" href="tel:+1${tel}">Call to book</a>` : (h.rate || h.rates) ? '<span class="book">Booking link coming soon</span>' : '';
    const photo = h.photo ? `<img class="hotel-photo" src="${h.photo}" alt="${h.photoAlt || h.name}" loading="lazy">` : '';
    return `<li class="spot hotel">${h.near ? `<p class="near">${h.near}</p>` : ''}${photo}<div class="pic"><svg viewBox="0 0 72 66" aria-hidden="true">${h.art}</svg></div><div class="say">
<h4>${h.name}</h4>${stars(h.google)}<p class="when">${h.address}</p><p>${h.about}</p>
<dl>${h.facts.map(([a, b]) => row(a, b)).join('')}</dl>
${deal}${tel && !link ? '<p class="how">Call the hotel and ask for the Natalia &amp; Martin wedding rate.</p>' : ''}
<div class="stay-go">${book}<a class="map" href="https://www.google.com/maps/search/?api=1&amp;query=${h.map}" target="_blank" rel="noopener">See it on a map</a></div></div></li>`;
  };
  const list = HOTELS.filter((h) => h.show);
  document.querySelectorAll('[data-hotel-credits]').forEach((ul) => {
    ul.insertAdjacentHTML('afterbegin', list.filter((h) => h.photo && h.photoCredit).map((h) => `<li>${h.name} <span>${h.photoCredit[0]}</span> <a href="${h.photoCredit[1]}" target="_blank" rel="noopener">${new URL(h.photoCredit[1]).hostname.replace(/^www\./, "")}</a></li>`).join(''));
  });
  document.querySelectorAll('[data-hotels]').forEach((e) => { e.innerHTML = list.map(card).join(''); e.dataset.hotels = list.length; });
})();
