# Notes to Strangers

Handwritten notes for people we haven't met yet.

This repository is the Notes to Strangers website: plain HTML, CSS and JavaScript, no build step, ready for GitHub Pages.

---

## Mission

**To make kindness to strangers ordinary, and to make it possible for the people who spread it to do it full time.**

We write short, true, handwritten notes and leave them for people we don't know. Some of those moments are filmed, always with consent, and shared so more people pick up a pen. Notes to Strangers is the home for that: the notes, the creators who make them, the work that pays them, and a direct way to help the strangers we meet.

Led by Choto ([@chotonotes](https://www.instagram.com/chotonotes/), "Service to others"), and built with friends.

### What we believe

1. **Kind, not clever.** A note is for the person who finds it, not for the camera.
2. **Consent always.** Nobody is filmed or shown without saying yes. Children are never shown.
3. **Free at the core.** Writing notes, the printable cards and the creator kit cost nothing, forever. Paid things only add.
4. **Every pound is visible.** Money meant for a person reaches that person, and we show it.
5. **Honest claims.** We only say what is true today. Goals are labelled as goals.

---

## The site

| Page | What's on it |
|---|---|
| `index.html` | Three-note unfolding hero, year-one goals, how it works, Choto's reels, Choto, Give to Strangers and its five-person pilot, example gifts, the Kindness Fund, creators, planned divisions, partners, the ten rules, Q&A, information, write/apply/contact forms, store, email signup |
| `partners.html` | Partner pack for brands, charities and schools. Prints to PDF |
| `print.html` | Free printable note cards, ten per A4 page |
| `privacy.html` | Draft privacy notice (UK GDPR) |
| `404.html` | Friendly not-found page |

### Publish on GitHub Pages

1. Repository **Settings → Pages**.
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://camptonsworld.github.io/ChotoCampton/` within a minute or two.
4. For a custom domain (for example `notestostrangers.org`), add it in the same screen and add a `CNAME` record at your domain registrar.

### Before it goes public: three settings

All in the top of `js/site.js`:

| Setting | What it does | Now |
|---|---|---|
| `CONTACT_EMAIL` | Where the note, creator and contact forms send to | `hello@notestostrangers.org` (placeholder, change to a real inbox) |
| `SIGNUP_ACTION` | The form URL from your email list provider (Buttondown, Mailchimp, ConvertKit) | Empty, so signup opens an email asking to be added |
| `STORE_URL` | Your print-on-demand store | Empty, so the store button says "soon" |

### Things marked as samples

These are on the page for the pitch and are clearly labelled. Swap them for real ones as they happen:

- **Year-one numbers** (`#impact`): each has a "Goal" tag. Change `data-count-to` and remove the tag when a number is real.
- **Pilot recipients** (`#pilot`): five "Placeholder" cards describing the kind of need, not real people.
- **Gift stories** (`#stories`): "Example" stories from £12 to £1,200. Replace with real, consented stories.
- **Store prices** (`#shop`): estimates.
- **Partner pack prices** (`partners.html`): guide prices for a first conversation.

### How it's built

- **Design**: follows Campton's philosophy (flat matte, depth from luminance and hairlines, colour is earned, one rounded sans, smooth weighty presses, reduced motion respected). Colour splashes are flat matte primaries; note cards use the colours of Choto's real index cards.
- **Notes**: the hero card's handwriting is traced from the original card into a vector (`img/hand-pure-love.svg`), so it stays crisp at any size. Other notes use Schoolbell, the closest open font to that hand.
- **Fonts**: Arial Rounded MT Bold where installed, Nunito as the stand-in elsewhere. Both note and UI fonts are self-hosted in `fonts/` (Schoolbell: Apache 2.0, Nunito: SIL OFL).
- **Tokens**: every colour, radius and timing is in `css/tokens.css`.
- **Presses**: buttons sit on a coloured edge and sink when pressed, hold at least 90 ms so the press is seen, then spring back.
- **Privacy**: no cookies, analytics or trackers. Instagram reels load from Instagram only when scrolled to. Forms open the visitor's own email app; nothing is sent without them pressing send.
- **No dependencies**: one CSS pair, one JS file, no npm.

---

## Ideas for the site

Shipped in this version: the unfolding hero, a live note maker that saves your note as a picture, printable cards, the partner pack, counting goals, and reels in context.

Next:

1. **A wall of notes.** Approved submissions shown as a scrolling wall of cards, newest first.
2. **Note map.** Where notes were left, by town only, never exact spots.
3. **Note of the day.** One note on the home page each day, written by the community.
4. **Creator profiles.** A page per creator with their reels, their rules pledge, and how to hire them.
5. **Jobs board.** Brand and charity jobs for kindness creators, filtered by town and platform.
6. **Pass-it-on codes.** A short code on each printed card; whoever finds it can log where it went next.
7. **Language versions.** Start with Welsh, Spanish and Portuguese.
8. **Accessibility pass.** Captions on every reel we host, and a high-contrast theme.

## Ideas for Notes to Strangers

1. **Note Days.** Public note-writing days in town squares, libraries and stations.
2. **Kindness Week.** One week a year where every creator posts a note a day.
3. **Note boxes.** A wooden box in cafés and libraries: take a note if you need one, leave one if you can.
4. **Pen pals with strangers.** Letters between people who've never met, matched through care homes and schools.
5. **Notes for the hard days.** Cards written ahead for hospitals, A&E waiting rooms and hospices.
6. **The note bus.** A converted van that tours UK towns with cards, pens and a camera.
7. **Collabs.** Pair Choto with creators in other countries, one note each, same day.

## Divisions

### Give to Strangers

Give straight to a person, not into a pot. People have short profiles showing a need, a cost and a deadline; gifts are paid to the thing (the shop, landlord, course), and the person posts a thank-you in a simple app. Starts with a **five-person pilot** referred by a partner charity. The full plan, including the payout app and how an internal fund grows over time, is in [`docs/give-to-strangers.md`](docs/give-to-strangers.md).

### The Kindness Fund (charity division)

The part that works with groups:

- **Notes in hospitals**: boxes of handwritten cards for wards, care homes and hospices.
- **Notes in schools**: a free lesson kit on writing and giving a kind note safely.
- **Creator grants**: small grants for cameras, travel and cards.

### Planned divisions

- **Giving Marketplace.** People offer things they don't need for free; volunteers collect and hand them to people who need them, and document it with consent. Volunteers get a real role with a record they can show employers.
- **The Living Documentary.** A never-ending film shot by everyone who leaves a note, cut together each season.
- **The Creator School.** A Skool-style academy for kindness content: filming, consent, editing, growth. Monthly membership or one-off courses, plus high-ticket coaching for creators going full time. Free starter lessons stay free.

### Brands and partners

`partners.html` is a portfolio-style pack for brands, charities and schools: reach, four ways to work together (Note Days, matched giving, giving things, creator series), guide packages, and the rules partners agree to.

---

## Shop: low or no overhead to start

Everything below can start with **no stock**: print-on-demand or digital, so nothing is bought until a customer pays.

| Product | How | Rough price | Start-up cost |
|---|---|---|---|
| **Printable card pack** | PDF / `print.html` | Free | £0 (live now) |
| **Phone wallpapers** | Digital download, pay what you like | £0+ | £0 |
| **Sticker sheet** of the hand-lettered notes | Print on demand | £4 | £0 |
| **"Pure love" tee** | Print on demand (organic cotton) | £22 | £0 |
| **Note tote** | Print on demand | £16 | £0 |
| **Send a note** | We hand-write and post your words | £5 | Cards and stamps per order |
| **Note card pack**: 50 cards and a pen | Print on demand or small batches | £8 | Small, once there's demand |
| **Classroom kit** | Printable plus stickers | £12 | £0 for the digital version |
| **Notes from Choto** | Signed note, limited run | £15 | Cards only |

Good starting tools: Printful, Printify or Teemill (UK, organic, plastic-free) for clothes and stickers; Gumroad, Ko-fi or Lemon Squeezy for digital items; a Shopify Starter or Big Cartel shop to hold it all. Profit goes to the Kindness Fund once it's set up.

---

## Legal

Notes to Strangers is not yet incorporated or registered, and the site says so. Setting it up in England (and whether as a CIC, charity or both) is being worked on separately. Until then the site takes no money.

## Credits

Notes and reels by Choto. Site by Campton and friends.
