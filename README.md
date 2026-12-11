# A Word Found You

Scan, tap, and receive a word from Scripture for your week — from Covenant Culture.

A Word Found You is a small web app for Covenant Culture's Youth Sunday. People scan the QR code on the standee, tap once, and receive a Bible verse with a short word of encouragement. They can save it to their phone as an image, or ask for another word.

There is also a [Christmas edition](#christmas-edition), switched on at build time, where the word is a gift to unwrap.

## How it works

1. **Landing:** the Covenant Culture logo, "WAIT." and a single **Find my word** button.
2. **Discovery:** Scripture references float around the screen while a slot-machine ticker spins through them, slows down, and lands on the chosen word. This takes about 3.6 seconds the first time and about 2.8 seconds after that.
3. **The word:** a card with the title, the verse, its reference and translation, and a short encouragement.
4. **Save this for your week:** opens a sheet with a 1080×1920 image of the word, sized for a phone wallpaper or story.
   - **iPhone and iPad:** *Save to Photos* opens the share sheet. Choose *Save Image*.
   - **Android:** *Save to Gallery* downloads the image, which then shows in Downloads and the Gallery. *Share* opens the share sheet.
   - **Desktop:** *Download image*.
   - **Anywhere:** press and hold the preview to save it. This also works inside in-app browsers such as Instagram's.
5. **Give me another word:** runs the discovery again.

Words are dealt like a shuffled deck: nobody sees a repeat until they've seen every word. Progress is saved on the device (in `localStorage`), so someone who scans again next week carries on with new words.

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
npm run lint      # run oxlint
```

## Deploying

The app is a single static page. Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages and so on), then point the QR code at the production URL.

Serve it over **HTTPS**. Browsers only allow sharing files on secure pages, and that is how *Save to Photos* works on iPhone. Over plain HTTP the app falls back to downloading the image, and press-and-hold still works.

Fonts load from Google Fonts.

## Project structure

```
src/
  App.tsx                 screen flow (landing → discovering → word) and screen transitions
  experience.ts           reads VITE_SANTA_EXPERIENCE; each edition's words, copy, colours and image branding
  index.css               all styles: design tokens, screens, animations, reduced motion
  components/
    LandingScreen.tsx     intro screen and the Find my word button
    DiscoveryScreen.tsx   the anticipation sequence; owns its own timeline
    FloatingReferences.tsx, ReferenceTicker.tsx
                          pieces of the discovery screen
    WordScreen.tsx, WordCard.tsx
                          the word and its actions
    SaveSheet.tsx         image preview and save/share sheet (native <dialog>)
    BrandLogo.tsx, AmbientBackground.tsx, Button.tsx, Icons.tsx
  christmas/              Christmas edition only (see "Christmas edition")
  data/words.ts           the word library (150 messages)
  data/christmasWords.ts  the Christmas library (20 messages)
  hooks/
    useRandomWord.ts      deals words from the deck
    useWordImage.ts       pre-renders the save image
    usePrefersReducedMotion.ts
  lib/
    wordDeck.ts           no-repeat deck logic and its saved progress
    discoveryPlan.ts      discovery timings, reference positions, ticker schedule
    renderWordImage.ts    draws the save image with Canvas 2D
    saveImage.ts          how each platform saves and shares
  theme/
    tokens.ts             brand colours and fonts (mirrored as CSS variables in index.css)
    accents.ts            each word's accent colour
  types/word.ts           WordMessage and BibleTranslation types
  assets/brand/           Covenant Culture logo and smoke wave
public/                   favicon and home-screen icon
```

## The word library

Each entry in `src/data/words.ts` is a `WordMessage`:

```ts
{
  id: 'keep-going',             // unique, stable, kebab-case
  title: 'KEEP GOING.',         // short, uppercase; the last word takes the accent colour
  scripture: 'Let us not become weary in doing good, …',
  reference: 'Galatians 6:9',   // ranges use an en dash: 'Psalm 23:1–3'
  translation: 'NIV',           // NIV | ESV | NLT | CSB | NASB | NKJV | KJV
  encouragement: 'Maybe you’ve been doing the right thing …',
}
```

There are 150 messages, grouped by theme: anxiety and peace, fear and courage, grief and healing, wisdom and work, and others. By translation: NIV 74, ESV 30, NLT 19, CSB 15, NKJV 5, KJV 4, NASB 3.

**`scripture` is Bible text, quoted word for word** from the current edition of its translation: NIV 2011, ESV text edition 2025, NLT 2015, CSB 2017, NASB 2020, NKJV 1982 and KJV. Every quotation was checked against BibleGateway. Never reword it by hand. These are the only conventions applied:

- LORD and GOD, printed in small capitals in most Bibles, are written in capitals.
- Quotation marks that belong to a speech continuing beyond the quoted verses are left out.
- An excerpt that starts mid-sentence gets a capital first letter.
- Apostrophes and quotation marks are curly (’ “ ”).

**`encouragement` is original writing, not Scripture.** It is one to three sentences that speak to the reader, and it never promises more than the verse does. Church leadership should review it before launch.

### Adding a word

1. Choose a passage and translation. Copy the text exactly from the publisher's current edition (for example on biblegateway.com), following the conventions above, and end on a complete sentence.
2. Add an entry with a new, unique `id` and a short `title`.
3. Write the encouragement.
4. Run `npm run build`, which also checks the `translation` value. Then check the card on a small phone and look at the saved image.
5. Re-check the copyright numbers below, especially if you're adding NIV entries.

Each phone's saved progress stores word `id`s. If you rename an `id`, that word simply counts as unseen again.

## Scripture copyright

The KJV is public domain, except in the UK, where it is under Crown copyright. The other translations are copyrighted, and each publisher allows free use only within limits. These figures are as of October 2026:

| Translation | Publisher | Free-use limits | Used in this app |
|---|---|---|---|
| NIV | Zondervan (North America); Biblica (electronic rights, and outside North America) | ≤ 500 verses, < 25% of the work | 99 verses, 24.3% of the text |
| ESV | Crossway | ≤ 500 verses, < 25% of the work | 52 verses, 10.3% |
| NLT | Tyndale | ≤ 500 verses, ≤ 25% of the work; the policy covers print and eBook | 28 verses, 7.8% |
| NKJV | Thomas Nelson | ≤ 500 verses, ≤ 25% of the text | 9 verses, 1.9% |
| CSB | Holman | ≤ 1,000 verses, ≤ 50% of the work | 22 verses, 4.3% |
| NASB | The Lockman Foundation | ≤ 1,000 verses, ≤ 50% of the work | 3 verses, 0.8% |

Before launch:

- **The NIV is close to its limit.** Adding a few more NIV entries would take it past 25% of the text.
- **The saved image may need permission.** NIV and NKJV free use excludes products where "the verse stands alone, such as artwork, note cards".
- **Ask for written permission** from Biblica (NIV in an app) and Tyndale (NLT in an app).
- **Add a full copyright notice.** The card and the saved image show each translation's abbreviation, which several publishers require for church use, but most also expect a full notice somewhere in the app. Add a credits line using each publisher's exact wording.

Publishers' terms change, so check each one's current permissions page.

## Design notes

- Brand colours are sampled from the Covenant Culture logo. They live in `src/theme/tokens.ts` and as CSS variables in `src/index.css`. Keep the two in sync: the save image reads the TypeScript tokens.
- Headlines use Barlow Condensed and body text uses Manrope.
- Each word gets one of five accent colours (orange, purple, green, coral or amber), based on its position in the list.
- Screen changes use React's `<ViewTransition>`: the logo shrinks into place and the found reference flies into the card. Browsers without the View Transitions API switch screens without the animation.
- When someone has *reduce motion* turned on, animations are switched off and the discovery sequence takes about 1.4 seconds.

## Christmas edition

The Christmas edition is the same app dressed for Christmas: a wrapped gift on the landing screen, an unwrapping in place of the reference ticker, and its own library of 20 Christmas words. It keeps the name *A Word Found You* and the Covenant Culture logo. One build variable switches it on, and the two editions are never live at the same time.

### Turning it on and off

The variable is `VITE_SANTA_EXPERIENCE`. It is read when the app is **built**, so a change only takes effect after a new build. `true` (exactly) builds the Christmas edition. Leaving the variable out, or giving it any other value, builds the standard edition.

**Locally:** copy `.env.example` to `.env.local` (which git ignores) and set `VITE_SANTA_EXPERIENCE=true`. Then use `npm run dev`, or `npm run build` and `npm run preview`. You can also set it for one command:

```bash
VITE_SANTA_EXPERIENCE=true npm run dev
```

**At the host** (Netlify, Vercel, Cloudflare Pages and so on): add an environment variable `VITE_SANTA_EXPERIENCE` with the value `true` in the site's build settings, then trigger a new deploy. To go back after Christmas, remove the variable (or set it to `false`) and deploy again. The QR code and URL stay the same.

### What changes

1. **Landing:** a red gift box with a green ribbon and bow bobs and sparkles under the logo. "A GIFT FOR YOU." and **Unwrap my word**. Tapping the box works too.
2. **Unwrapping:** the ribbon unties and slides off, the lid lifts and tumbles away, light and confetti burst out, and the word card rises out of the box into the word screen. This takes about 3.5 seconds the first time and about 2.7 seconds after that. With *reduce motion* on it uses fades only and takes about 1.4 seconds.
3. **The word:** the same card in red, green and gold. **Save this for Christmas** and **Unwrap another gift**, which brings a new wrapped box.
4. **The saved image:** a warm snow-white background with red, green and gold glows, a star, light snow and gold sparkles. It shows "A WORD FOUND YOU" and "CHRISTMAS 2026" (the year the image is made).

The page title, description and theme colour change with the edition. The Christmas library deals from its own deck (`a-word-found-you:christmas-deck:v1` in `localStorage`), so it doesn't disturb anyone's progress through the standard library.

### How it is built

- `src/experience.ts` is the only place the variable is read. It exports `IS_CHRISTMAS` and `experience`: the active edition's words, deck key, copy, accent colours, palette and image branding. Shared components read their copy and colours from `experience`.
- `src/christmas/` holds the Christmas-only screens and styles: `GiftLanding.tsx`, `UnwrapScreen.tsx` (and `unwrapPlan.ts`, its timings), `GiftBox.tsx` (the box, drawn in SVG), `ChristmasBackground.tsx`, `Twinkle.tsx`, `festiveBackground.ts` (the save image background), `page.ts` (title and meta tags) and `christmas.css`. `christmas.css` is only linked in Christmas builds. Its overrides of shared styles (buttons, the card, the save sheet and so on) are scoped under `[data-edition='christmas']`, its own classes (`.gift`, `.unwrap`, `.xmas-bg` and so on) are used by the Christmas screens alone, and `index.css` is unchanged. Its colours are mirrored in `christmasColors` in `src/theme/tokens.ts`.
- `vite.config.ts` adds two plugins to Christmas builds only. One rewrites `index.html` (title, description, theme colour, the stylesheet and `data-edition="christmas"` on `<html>`, set before anything renders). The other drops the smoke-wave image, which only the standard edition uses.
- Each build contains only its own edition. The standard build has none of the Christmas screens, styles or words, and the Christmas build has none of the 150 standard words. To check, build the Christmas edition and search `dist/` for a phrase found only in `words.ts`.
- Colours: red `#C8102E`, deep green `#13683B` and gold `#E0A92E` on snow white `#FDFAF5`. Gold text uses darker shades (`#A87508` for titles, `#8A5F06` for small text) so that display text has at least 3:1 contrast and small text at least 4.5:1.

### The Christmas library

`src/data/christmasWords.ts` follows the same rules and conventions as the main library: Scripture is quoted word for word from the stated translation, and the encouragements are original. Its 20 words cover three themes:

- **The Christmas story** (prophecy and nativity): *Unto us* (Isaiah 9:6, KJV), *Not too small* (Micah 5:2, CSB), *God with us* (Matthew 1:23, KJV), *Nothing impossible* (Luke 1:37, ESV), *Good news* (Luke 2:10–11, KJV), *Peace on earth* (Luke 2:14, KJV), *Worth the journey* (Matthew 2:10–11, CSB).
- **Why Jesus came:** *The Word came close* (John 1:14, ESV), *The greatest gift* (John 3:16, NIV), *Right on time* (Galatians 4:4–5, NLT), *His name is Jesus* (Matthew 1:21, ESV), *Grace has appeared* (Titus 2:11, NIV), *Beyond words* (2 Corinthians 9:15, NLT), *A great light* (Isaiah 9:2, ESV).
- **The spirit of Christmas:** *Joy and peace* (Romans 15:13, NASB), *A gift of peace* (John 14:27, NKJV), *Every good gift* (James 1:17, NKJV), *Give gladly* (2 Corinthians 9:7, NIV), *Love like him* (John 13:34–35, NIV), *Give thanks* (Psalm 136:1, KJV).

By translation: KJV 5, ESV 4, NIV 4, CSB 2, NLT 2, NKJV 2, NASB 1. Six entries reuse a verse from `words.ts` exactly, with a new title and encouragement: John 3:16, Romans 15:13, John 14:27, 2 Corinthians 9:7, John 13:34–35 and Psalm 136:1. They are marked "Reused" in the file.

Every quotation was checked against BibleGateway in December 2026. Three differ from the publisher's text only by the convention for speech that runs on past the quoted verses: Luke 1:37 (ESV) and Matthew 1:21 (ESV) leave out the closing quotation mark, and John 13:34–35 (NIV) leaves out both, as it already does in `words.ts`.

**Needs checking:** nothing. If you add or change a verse, check it against the publisher's current text and add it here until you have.

### Christmas copyright

Measured the same way as the main library, with the Christmas library as the work, because the two editions are never published together. These figures are as of December 2026, and the limits are those in the table above:

| Translation | Used in the Christmas edition |
|---|---|
| KJV | 6 verses, 11.5% of the text (public domain, except Crown copyright in the UK) |
| NIV | 5 verses, 8.2% |
| ESV | 4 verses, 6.6% |
| CSB | 3 verses, 6.8% |
| NLT | 3 verses, 4.0% |
| NKJV | 2 verses, 4.8% |
| NASB | 1 verse, 2.2% |

Each translation is well inside its limits. Because the library is small, a few more entries in one translation move its share quickly: re-check after any change.

The notes under "Before launch" apply to the Christmas edition too. In particular, **the saved image may need permission**: the Christmas library includes NIV (John 3:16, Titus 2:11, 2 Corinthians 9:7, John 13:34–35) and NKJV (John 14:27, James 1:17), whose free use excludes products where "the verse stands alone, such as artwork, note cards". The encouragements should also be reviewed by church leadership.

### Testing the Christmas edition

As in [Testing](#testing), with `VITE_SANTA_EXPERIENCE=true`: run `npm run build` for both editions, go through landing → unwrap → word → save → unwrap another several times on a phone-sized and a small screen, and once with *reduce motion* on.

## Testing

There is no automated test suite. Before a release:

- Run `npm run lint` and `npm run build`.
- Go through the whole flow on a phone-sized screen and on a small one, such as an iPhone SE.
- Open the save sheet and check the image.
- On real phones over HTTPS, save to Photos on an iPhone and to the Gallery on Android.
