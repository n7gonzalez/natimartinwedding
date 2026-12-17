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
- [x] Seven moments written — Missed connection · Martin’s first time in San Diego · The first date · Five hours apart · No more goodbyes · Back where it all began · The big day!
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

#### 7. Getting here (`#travel`)
- [x] Tips: Flying in · Book early · Getting around
- [ ] Hotel, accommodation and parking recommendations
- [ ] **Broken:** Intro still says "coming soon" — sits above the three filled-in tips

#### 8. Little moments (`#gallery`)
- [ ] Four gallery photos — sunday mornings · us · road trip · family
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
- Intro: From Gainesville to a garden in Miami.

Four moments, each a polaroid. After *go gators!*, the captions are the dates the photos were taken (MM.DD.YY in English, DD.MM.YY in Spanish).

**2015 – 2021 · Missed connection**
Caption: *go gators!*
Natalia and Martin both studied mechanical engineering at the University of Florida, walking the same halls for years without ever sharing a class. But Martin noticed her all along, and a string of lighthearted messages kept them in each other’s orbit.

**November 2022 · Martin’s first time in San Diego**
Caption: *11.11.22*
On his way home from Taiwan, Martin stopped in San Diego and messaged Natalia for recommendations. She offered to show him around herself, and they spent twelve dreamy hours wandering the city. A month later, back home in Miami, they had their first real date.

**2023 – 2024 · Five hours apart**
Caption: *02.03.22*
Work took Martin to Phoenix while Natalia continued her doctorate in San Diego. Every month they gladly crossed the five hours of desert between them, until Martin packed up and followed his heart to San Diego for good.

**February 11, 2026 · Back where it all began**
Caption: *02.06.26*
Martin brought Natalia back to Coronado Island, to the very spot where they shared their first kiss. There, with the San Diego skyline across the water, he asked her to marry him. She said YES!

Closing line: And now, our favorite chapter yet. We can’t wait to celebrate with you.

### 4. A day of love (`#schedule`)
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

#### 7. Getting here (`#travel`)
- [x] Tips: Flying in · Book early · Getting around
- [ ] Hotel, accommodation and parking recommendations
- [ ] **Broken:** Intro still says "coming soon" — sits above the three filled-in tips

#### 8. Little moments (`#gallery`)
- [ ] Four gallery photos — sunday mornings · us · road trip · family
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
- Intro: From Gainesville to a garden in Miami.

Seven moments, each a polaroid with a handwritten caption. Six photos are in the `photos/` folder; *see you there ♥* is still a placeholder.

**2015 – 2021 · Missed connection**
Caption: *go gators!*
Natalia and Martin both studied mechanical engineering at the University of Florida, Martin from 2015 to 2020 and Natalia from 2016 to 2021. They walked the same halls for years without ever sharing a class, but Martin noticed her all along. Eventually they connected on social media, and for the next six years a string of lighthearted messages kept them in each other’s orbit.

**November 11, 2022 · Martin’s first time in San Diego**
Caption: *first meet up*
In 2021, Natalia moved west to begin her PhD at UC San Diego. A year later, Martin was on his way home from Taiwan and stopped in the city to see old friends. He had admired Natalia’s photos of San Diego for years, so he messaged her for recommendations. She sent her list of favorite places, then offered to show him around herself. The next day, they spent twelve dreamy hours wandering from one to the next. They hit it off instantly, quickly realizing that they had so much in common.

**December 2022 · The first date**
Caption: *Miami date*
From then on, hardly a day went by without a message between them. When the holidays brought them both home to Miami, they finally had their first real date: a romantic day of skateboarding by the water, good food, and endless laughter.

**2023 · Five hours apart**
Caption: *Arizona fun*
The new year took Martin to Phoenix, to help build TSMC’s 4nm factory from the ground up, and Natalia back to San Diego to continue her doctorate. Five hours of desert lay between them, and every month one or both of them drove it gladly. They set up Martin’s new apartment together, camped under the stars in Joshua Tree, and turned every visit into an adventure. Somewhere along the way, Martin fell in love with San Diego, too.

**March 2024 · No more goodbyes**
Caption: *climbing buddies*
With his heart already in San Diego, Martin packed up and followed it there. Natalia helped him settle into a new apartment, conveniently close to their local climbing gym. They spent the next year on the wall side by side, growing stronger together.

**February 11, 2026 · Back where it all began**
Caption: *engaged!*
A little over three years into their love story, Martin brought Natalia back to Coronado Island, to the very spot where they shared their first kiss. There, with the San Diego skyline across the water, he asked her to marry him. She said YES!

**November 26, 2027 · The big day!**
Caption: *see you there ♥*
And now, our favorite chapter yet. We can’t wait to celebrate with you at Secret Gardens Miami.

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

### 7. Getting here (`#travel`)

- Heading: **Getting here**
- Intro: Travel, accommodation and parking recommendations coming soon.

**Flying in**
Miami International (MIA) is the closest major airport, about an hour's drive north of Homestead. Fort Lauderdale (FLL) is a little further but often cheaper.

**Book early**
The wedding falls on the day after Thanksgiving, one of the busiest travel weekends of the year. Lock in flights and rooms as soon as you can.

**Getting around**
Secret Gardens is in Homestead, well south of the city, so plan on a rental car or rideshare. Hotel and parking details are on the way.

### 8. Little moments (`#gallery`)

- Heading: **Little moments**
- Four polaroids, all placeholders ("Add a photo"), with captions:
  *sunday mornings* · *us* · *road trip* · *family*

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
