# Natalia + Martin — Wedding Website

> **Visual checklist (anyone can view):** https://www.natimartinwedding.com/guide.html
> Every section of the site with what's done, to do and broken. Not linked from the wedding site itself.

The source of truth for **www.natimartinwedding.com**. Every word on the site starts here. Change the copy in this file first, then update `index.html` to match.

Last synced with the live site: **December 15, 2026** (commit `7b6e284`).

---

## The facts

| | |
|---|---|
| Couple | Natalia Gonzalez + Martin |
| Date | Friday, November 26, 2027 |
| Venue | Secret Gardens Miami |
| Address | 14450 SW 248th St, Homestead, Florida 33032 |
| Venue website | https://www.secretgardensmiami.com/ |
| Ceremony time | 4:30 pm (draft, to confirm with the planner) |
| Thanksgiving gathering | Considering Thursday, November 25 (to be confirmed) |
| Dress code | Garden party formal |
| RSVP | Not open yet; deadline announced with the invitations |
| Registry | Coming soon |
| Website | https://www.natimartinwedding.com (GitHub Pages, repo `n7gonzalez/natimartinwedding`, branch `main`) |

---

## Checklist

This list drives the [visual checklist](https://www.natimartinwedding.com/guide.html). Tick a box (`- [x]`) when something is done. Start a line with `**Broken:**` for something that's broken. Add a note after ` — `. Waves are `###` headings and sections are `####`.

The site goes out in two waves: first the **Save the Date**, then the **full website** with all the details.

### Wave 1: Save the Date

#### Save the Date (`#save-the-date`)
- [x] Date and venue set — Friday, November 26, 2027 · Secret Gardens Miami
- [x] Website live at www.natimartinwedding.com
- [ ] Save the Date wording — e.g. names, date, Miami, "invitation to follow"
- [ ] Save the Date design — card, email or both
- [ ] Guest list with emails or mailing addresses
- [ ] Send date
- [ ] What the website shows during wave 1 — e.g. just the envelope and Home
- [ ] **Broken:** Add to calendar — `wedding.ics` is missing

### Wave 2: Full website

#### 1. Opening screen (`#intro`)
- [x] "A love letter from" · Natalia + Martin
- [x] Lace envelope, tap to open
- [x] Skip animation link

#### 2. Home (`#home`)
- [x] Natalia & Martin · ARE GETTING MARRIED!
- [x] Friday, November 26, 2027 · Secret Gardens Miami · Florida
- [x] Live countdown
- [x] See the schedule button
- [ ] **Broken:** Add to calendar — `wedding.ics` is missing
- [ ] **Broken:** Corner art — `botanical.svg` is missing

#### 3. Our love story (`#story`)
- [x] Intro: From Gainesville to a garden in Miami.
- [x] Seven moments written — Missed connection · Martin and Nati meet in San Diego · The first date · Five hours apart · No more goodbyes · Back where it all began · The big day!
- [ ] Seven love story photos — 6 of 7 added; still need *see you there ♥*

#### 4. A day of love (`#schedule`)
- [x] Draft timeline with icons
- [ ] Final times — refine with the planner
- [x] Add to calendar

#### 5. Meet us in the garden (`#venue`)
- [x] Venue photo, credited to secretgardensmiami.com
- [x] Address
- [x] Map and Directions button

#### 6. What to wear (`#attire`)
- [x] Garden party formal
- [x] Seven earthy colour swatches
- [x] "Wear something already loved" note

#### 7. Travel (`#travel`, plus its own page `travel.html`)
- [x] Travel page: getting around, what to see, Thanksgiving weekend (English and Spanish)
- [x] Where to eat: 12 places, Cuban and Venezuelan included
- [x] Airbnb areas, and notes for guests who live in Florida
- [x] Partner hotel cards: Hampton Inn, Miami Marriott and Courtyard by Marriott, all Dadeland
- [x] Room block: $189 per night + tax ($213.57 total), book by November 11, 2027
- [ ] Hampton Inn: booking link and nights covered (top of `hotel.js`)
- [ ] Both Marriotts: rates, dates and booking links, or set `show: false` in `hotel.js` if a deal falls through
- [ ] Parking recommendations

#### 8. Little moments (`#gallery`)
- [x] Gallery photos: 27 added
- [ ] **Broken:** Not in the menu

#### 9. Will you join us? (`#rsvp`)
- [x] Heading and message
- [ ] RSVP Google Form link
- [ ] RSVP deadline
- [ ] **Broken:** Nowhere to add the form link — `config.js` is missing

#### 10. Registry (`#registry`)
- [ ] Registry link
- [ ] **Broken:** Not in the menu

#### 11. A few little details (`#faq`)
- [x] When is the wedding?
- [x] Where is the wedding?
- [x] Will there be a Thanksgiving gathering?
- [x] When should I RSVP? — answer updates once the deadline is set

#### 12. Footer
- [x] N & M monogram
- [x] Natalia & Martin · 11.26.2027
- [x] Open our invitation again

---

## Page content

The site has an opening screen (the envelope), then one long page of sections in this order. Section ids are in brackets, which is what the menu links to.

### Browser tab title

> Natalia & Martin | November 26, 2027

### 1. Opening screen (`#intro`)

- Eyebrow: **A love letter from**
- Heading: **Natalia + Martin**
- Lace envelope with a card; tapping it opens the site
- Hint: **Tap card to open your invitation**
- Link: **Skip animation**

### Menu

Home · Our Story · Schedule · The Garden · What to Wear · Travel · FAQs · RSVP

(Gallery and Registry are on the page but not in the menu.)

### 2. Home (`#home`)

- Heading: **Natalia & Martin**
- Eyebrow: **ARE GETTING MARRIED!**
- Friday, November 26, 2027
  Secret Gardens Miami · Florida
- Live countdown: Days / Hours / Minutes / Seconds, to midnight Miami time on November 26, 2027
- Button: **See the schedule** (goes to Schedule)
- Link: **Add to calendar** (`wedding.ics`, currently missing)

### 3. Our love story (`#story`)

- Heading: **Our love story**

Four moments, each a polaroid. After *go gators!*, the captions are the dates the photos were taken (MM.DD.YY in English, DD.MM.YY in Spanish).

**2015 – 2021 · Missed connection**
Caption: *go gators!*
Natalia and Martin both studied mechanical engineering at the University of Florida, walking the same halls for years without ever sharing a class. But Martin noticed her all along, and a string of lighthearted messages kept them in each other’s orbit.

**November 2022 · Martin and Nati meet in San Diego**
Caption: *11.11.22*
On his way home from Taiwan, Martin stopped in San Diego and messaged Natalia for recommendations. She offered to show him around herself, and they spent twelve dreamy hours wandering the city. A month later, back home in Miami, they had their first real date.

**2023 – 2024 · Five hours apart**
Caption: *02.03.23*
Work took Martin to Phoenix while Natalia continued her doctorate in San Diego. Every month they gladly crossed the five hours of desert between them, until Martin packed up and followed his heart to San Diego for good.

**February 7, 2026 · Back where it all began**
Caption: *02.07.26*
Martin brought Natalia back to Coronado Island, to the very spot where they shared their first kiss. There, with the San Diego skyline across the water, he asked her to marry him. She said YES!

Closing line: And now, our favorite chapter yet. We can’t wait to celebrate with you.

### 4. A day of love (`#schedule`)

- Heading: **A day of love**
- Friday, November 26, 2027 · Secret Gardens Miami

*Draft times, to refine with the planner.* Each moment has its own icon.

**4:00 pm · Arrival**
Leave your keys with the valet, wander the gardens, say hello to the swans and find a seat.

**4:30 pm · Ceremony**
Thirty minutes, two vows and one kiss, in the last golden light of the day.

**5:00 pm · Cocktail hour**
Sunset over the water, signature drinks and passed bites.

**6:00 pm · Reception**
Dinner, toasts and dancing until 10:30.

The reception:

- 6:00 · Grand entrance & first dance
- 6:20 · Dinner is served
- 7:10 · Toasts
- 7:30 · Dance floor opens
- 8:30 · Cake & dessert
- 10:20 · Last dance & farewell

Note: Times may shift a little as we finalize the day.
Link: Add to calendar (`wedding.ics`)

### 5. Meet us in the garden (`#venue`)

- Heading: **Meet us in the garden**
- Photo: the ceremony space from above (`wedding-media/garden-aisle.jpg`), credited and linked to secretgardensmiami.com
- Address: Secret Gardens Miami, 14450 SW 248th St, Homestead, Florida 33032
- Fold-out: **View on map** (embedded Google Map)
- Button: **Directions** (opens Google Maps)

### 6. What to wear (`#attire`)

- Heading: **What to wear**
- The dress code is ***garden party formal*** attire.
- Although you may wear whatever formal attire you feel comfortable in, we especially welcome earthy tones such as these:
- Seven colour swatches: `#5d7a2b` `#7B825A` `#8494A1` `#937C91` `#b15a03` `#681b14` `#491B12`
- In the spirit of our love for the environment, we warmly encourage you to wear something already loved — whether borrowed, thrifted, or rediscovered in your own wardrobe.

### 7. Travel (`#travel`)

- Heading: **Travel**
- Intro: Where to stay, and how to find us
- Partner hotel cards: everything about the hotels lives at the top of `hotel.js` and shows on both pages.
- Button: See the full travel guide, opens `travel.html`

The words of the guide are in `travel.html`, its look is in `travel.css`, and its Spanish is in `language.js` under "Travel page". Its menu links point to `full-website.html`; change them if that file is ever renamed.

### 8. Little moments (`#gallery`)

- Heading: **Little moments**
- A revolving album of 27 photos, in `photos/gallery/` (plus `photos/climbing-gym-wall.jpg`). It turns by itself every few seconds; guests can also swipe, use the arrows, or tap a dot. Captions, in order:
  1. She said yes! — `the-lift`
  2. Hot air balloon over San Diego — `balloon`
  3. Glacier National Park — `mountain-kiss`
  4. Rosarito, Mexico — `umbrella`
  5. Rock climbing in Red Rocks, Nevada — `red-rock-climb`
  6. 1-year anniversary in Ensenada, Mexico — `sparkler`
  7. Miami Beach time — `beach-embrace`
  8. Eseverri family at Glacier National Park — `boardwalk-group`
  9. Surprise engagement party — `sunset-kiss`
  10. Joshua Tree National Park half marathon — `joshua-tree-race`
  11. Snowboarding in Mammoth, CA — `snowy-sign`
  12. Proposal on Coronado Island — `the-proposal`
  13. Bike ride in Mission Hills — `bike-ride`
  14. Big Sur, CA — `trail-kiss`
  15. climbing buddies — `climbing-gym-wall`
  16. Couples trip to Rosarito, Mexico — `ocean-view`
  17. Twinning! — `morning-glories`
  18. Big Sur with friends — `coast-friends`
  19. Nati’s PhD graduation! — `graduation`
  20. Colorado hiking — `alpine-garden`
  21. Mountain peak in Glacier National Park — `ridge-cuddle`
  22. Nati defended her thesis — `sunflowers`
  23. Eseverri family hike — `ridge-group`
  24. Hugging on the mountaintop — `mountain-hug`
  25. Coronado Island engagement — `bouquet-skyline`
  26. She was excited, if you can’t tell — `the-ring`
  27. first date, Miami, FL — `miami`

### 9. Will you join us? (`#rsvp`)

- Heading: **Will you join us?**
- We can't wait to celebrate with you.
- Button: **RSVP coming soon**
- Our response form will be available here once invitations are sent.

### 10. Registry (`#registry`)

- Heading: **Registry**
- Details coming soon.

### 11. A few little details (`#faq`)

**When is the wedding?**
Friday, November 26, 2027.

**Where is the wedding?**
Secret Gardens Miami, Florida.

**Will there be a Thanksgiving gathering?**
We are considering a gathering on Thursday, November 25. Details will be shared once confirmed.

**When should I RSVP?**
Our RSVP deadline will be announced with the invitations.

### 12. Footer

- Monogram: **N & M**
- Natalia & Martin · 11.26.2027
- Button: **Open our invitation again** (replays the envelope)

---

## Look and feel

**Idea:** old Florida keepsakes. Postcards, polaroids, stamps and pressed botanicals, with Fig & Olive flowers tucked around each card.

**Fonts** (Google Fonts)

| Font | Used for |
|---|---|
| DM Serif Display | Section headings, dates, address |
| Karla | Body text, buttons, labels |
| Caveat | Handwritten polaroid captions |
| Mr Dafoe | "Will you join us?" and the N & M monogram |
| Georgia | Opening screen and Home heading |

**Colours** (from the December 12 mood board: forest green, chartreuse, burnt orange, dusty rose, wine)

| Name | Hex | |
|---|---|---|
| Wine | `#701232` | Headings, buttons |
| Deep wine | `#4a0c22` | |
| Forest green | `#1f3d24` | |
| Deep green | `#142a18` | Footer |
| Burnt orange | `#b85a22` | Dates, tags |
| Chartreuse | `#a3a83a` | |
| Dusty rose | `#ad5a72` | |
| Blush | `#f4e7e6` | |
| Sage | `#eef0d6` | |
| Paper | `#faf5e9` | Background |
| Ink | `#343d30` | Body text |

The opening screen, Home and What to wear keep the original palette: wine `#702b3c`, green `#46583a`, blue `#a7bdd9`.

**Layout:** full-width colour bands, content up to 1180px wide, two columns that stack on phones (under 760px).

### Moodboard

Natalia's Pinterest board: [Wedding (119 pins)](https://www.pinterest.com/natalia73455/wedding/)

The first 10 pins, as they appeared on December 15, 2026. Images are linked from Pinterest, not stored in this repo.

**Themes:** burgundy + olive green, garden dinners by candlelight, white calla lilies, botanical stationery, eco-friendly touches (seed-paper favours, leaf confetti), chartreuse and soft blue accents.

<table>
<tr>
<td width="20%"><img src="https://i.pinimg.com/736x/16/53/93/1653933d43d0523ab93f91ff2978a213.jpg" alt="Burgundy and olive green mood collage"><br><sub>Burgundy + olive green palette</sub></td>
<td width="20%"><img src="https://i.pinimg.com/736x/19/33/db/1933dbbfdf037960330fb80ed02d0078.jpg" alt="Photos hanging on strings from garden trees"><br><sub>Hanging photos in the trees</sub></td>
<td width="20%"><img src="https://i.pinimg.com/736x/07/a8/21/07a821b9b2e3687889a463694a726ae5.jpg" alt="Couple running under a willow tree"><br><sub>Couple under a willow</sub></td>
<td width="20%"><img src="https://i.pinimg.com/736x/89/dd/b5/89ddb596aa3d72aab8bb182e819e2cd6.jpg" alt="White calla lily installation against sage drapes"><br><sub>Calla lily installation</sub></td>
<td width="20%"><img src="https://i.pinimg.com/736x/f0/7f/d1/f07fd16bf54f33307faf6630faec729e.jpg" alt="Long candlelit dinner table on a lawn"><br><sub>Candlelit garden dinner</sub></td>
</tr>
<tr>
<td><img src="https://i.pinimg.com/736x/67/2e/cb/672ecb70e626aa9e37efb6c7ba16ed32.jpg" alt="Burgundy and green invitation suite"><br><sub>Burgundy + green invitations</sub></td>
<td><img src="https://i.pinimg.com/736x/89/7f/b0/897fb08e9afbcf1f35d149b6ad92dfb4.jpg" alt="Burgundy save the date with botanical lilies"><br><sub>Botanical save the date</sub></td>
<td><img src="https://i.pinimg.com/736x/1d/10/7a/1d107ad33c9ad9820ced1b07efb14619.jpg" alt="Thank-you cards holding plant cuttings"><br><sub>Plant-cutting favours</sub></td>
<td><img src="https://i.pinimg.com/736x/20/51/46/2051460db1c71886c3e9e8b13c79475f.jpg" alt="Confetti punched from leaves"><br><sub>Eco-friendly leaf confetti</sub></td>
<td><img src="https://i.pinimg.com/736x/c4/5e/e1/c45ee181018da064b734f69c72a34b80.jpg" alt="Chartreuse, soft blue and cherry red colour collage"><br><sub>Spinach green + placid blue</sub></td>
</tr>
</table>

---

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site (styles, text and scripts in one file) |
| `language.js` | The English/Español switch and every Spanish translation. When you change English words in a page, change them here too, or that line shows in English to Spanish readers |
| `wedding-es.ics` | The calendar file in Spanish |
| `CNAME` | Points GitHub Pages at www.natimartinwedding.com |
| `assets/swan-garden.jpg` | Venue photo |
| `assets/florida-landscape.jpg`, `assets/art-moss.jpg`, `assets/petal-paper.jpg` | Background textures and paintings |
| `etsy_floral_art/web/*.webp` | Web-sized flowers used on the site (12) |
| `etsy_floral_art/*.png` | Full-size Etsy originals (not loaded by the site) |

Story photos are set in `index.html` near the bottom: add `img: "photos/first-date.jpg"` to a moment to replace its placeholder.

---

## Travel page photos

- Photos are in `photos/travel/`. Most come from Wikimedia Commons under free licences; each one is credited (with author and licence) in the "Photo credits" list at the bottom of `travel.html` (only photos whose license asks for credit; CC0 and public domain are left out). If a photo is swapped, update its credit too.
- Photos from Google Maps were taken out (not free to reuse). Dadeland Mall, Downtown Dadeland and the "What to see" Coral Gables card show drawings until we have our own photos or permission.
- Dish photos are typical examples, not from the restaurants. Versailles and the Knaus Berry Farm rolls are the real thing.
- All three hotel photos: from the hotels' own galleries (credited, with a link, under Photo credits; set `photoCredit` in `hotel.js`). Hotel cards take a photo: put it in `photos/hotels/` and set `photo` in `hotel.js`. Ask each hotel's sales contact for one we may use.
- Only the hotel cards, Airbnb areas and Getting around have photos. Where to eat and What to see use drawings, so the page loads faster.

## Travel map (Eat and explore)
- Built by /home/claude/travel: explore.py (pins, labels, Metrorail, MIA Mover, roads), doodles.py (drawings), watercolor.py (paints wedding-media/map-watercolor.webp), geoprep.py (geo.json).
- Coastline and roads: Natural Earth 1:10m (public domain). Neighborhood outlines: community-drawn Miami-Dade neighborhoods (dimroc/urbanevents; Wynwood from click_that_hood). Edges are approximate.
- Map drags, zooms (pinch, wheel), pins keep their size when zoomed.
