# BlueKei site: Elementor build notes

`index.html` is the reference build. Open it in a browser to see how every section should look and behave. Each top-level section has a `data-el` name. Build each one as one Elementor Flexbox Container and save it as a template with that name (Templates › Saved Templates), so the same sections can be reused on other pages.

Stack: WordPress + Astra (free) + Elementor. The contact form needs Elementor Pro. Everything else works with free Elementor widgets plus one HTML widget.

## 1. Site settings (do these first)

**Elementor › Site Settings › Global Colors**

| Name | Hex | Use |
|---|---|---|
| Primary (Navy) | `#0F2A4E` | Dark bands, service cards |
| Secondary (Slate) | `#5B6676` | Captions, small text |
| Text (Ink) | `#0B1B33` | Body text, HyperKube band |
| Accent (Signal Blue) | `#2B67FF` | Buttons, links, chevron bullets |
| Marker Red | `#FF1F44` | Logo accent only. Never text or buttons |
| Sky | `#8FB0FF` | Link text on navy |
| Paper | `#F4F7FC` | Page background |
| Blue Tint | `#EAF0FF` | Tags |
| Line | `#D5DDE9` | Borders, dividers |
| Mist | `#C3D0E6` | Body text on navy |
| Deep Navy | `#081B3A` | Hero top, mobile menu |
| Night | `#071631` | Footer |

**Global Fonts**: Archivo (Google Font) for everything.

| Role | Weight | Width | Size desktop / mobile |
|---|---|---|---|
| H1 | 300, second line 750 | 112% (`font-stretch`) | 66 / 40 px, line height 1.04, letter spacing −2.5% |
| H2 | 300, second line 750 | 112% | 46 / 30 px, line height 1.1, letter spacing −2% |
| H3 | 700 | 112% | 21 px |
| Body | 400 | 100% | 16 px, line height 1.6 |
| Lead | 400 | 100% | 18 px, line height 1.65 |
| Kicker (eyebrow) | n/a | n/a | Not used. No section on any page has eyebrow text above its heading |

Headings are two-tone: the first part light (300), the second part bold (750) on its own line. In Elementor, put the bold part in `<b>` inside the Heading widget and add this once in Site Settings › Custom CSS:

```css
.elementor-heading-title { font-stretch: 112%; }
.elementor-heading-title b { font-weight: 750; display: block; }
```

Elementor's font picker can't set width. Copy the whole `:root` block and the `@font-face` rule from `assets/css/bluekei.css` into Site Settings › Custom CSS, and upload `assets/fonts/archivo-var.woff2` under Elementor › Custom Fonts. That gives the expanded headings that echo the BLUEKEI wordmark.

**Layout**: content width 1240 px, Flexbox Containers on, breakpoints tablet 1024 and mobile 767. Section padding 112 px top and bottom (88 tablet, 64 mobile). Radius 4 px for buttons and tags, 8 px for cards. No shadows.

**Astra › Customizer**: page layout Full Width / Stretched, page title off on all pages.

## 2. Sections

| # | Template name | Container setup | Widgets |
|---|---|---|---|
| 01 | Home / Hero | Full width, padding 148 px top, 160 px bottom (the What's new strip overlaps this space). Background type **Video**: `assets/video/hero-loop.mp4` (12 s seamless loop, no sound), Play once off, Play on mobile on, fallback image `hero-loop-poster.jpg`. Background overlay: navy gradient, darker at the top, bottom and left (see `.bk-home .hs-hero__media::after`). Add the light sweep with an HTML widget holding `<span class="hs-hero__sweep"></span>` and the sweep CSS. Load `assets/css/home.css` and `assets/js/home.js` on the home page | Header: Astra header builder, sticky, transparent with a navy glass bar (`rgba(8,27,58,.42)`, backdrop blur 18 px, 1 px white line at the bottom; darker `.84` once scrolled). Logo white, "Book a discussion" button in Signal Blue. No eyebrow. H1 at 36 to 66 px in two lines: "Turning engineering complexity" / "into **Connected Systems.**" (bold). Text, then 2 Buttons (solid blue, outline white) |
| 02 | Home / What's new strip | Boxed, negative top margin (-80 px desktop, -64 px phone) so the strip sits half over the bottom of the hero. One glass panel: `rgba(244,247,252,.88)`, backdrop blur 18 px, radius 8, 1 px white line. 2 columns: 180 px label, then the scrolling track | Left: small Heading "What's new" and a "View all" link to the News section. Right: the 4 latest items (event, blog, training, blog) in a row, each a thumbnail (104 × 76), tag and date, and a 2-line title. The row scrolls sideways on its own (42 s per loop) and pauses on hover or keyboard focus; edges fade out. No Elementor widget does this exactly: paste the section HTML into an HTML widget (it is CSS only, no JS). Closest no-code option: Elementor Pro **Loop Carousel** with autoplay, continuous speed and "pause on hover". Reduced motion: no scrolling, the row can be swiped instead. On phones the label sits above the row |
| 03 | Home / Intro | Boxed, 1 column, everything centred | Text widget, 20 to 26 px, Navy, max width 920 px, centred. Button (outline) "Know more about us" linking to the About page. Then an inner container, radius 8, padding 64 px, background image `hero-implement.jpg` (cover) with a dark navy gradient overlay (`rgba(7,22,49,.94)` to `rgba(7,22,49,.78)`, 120°), holding 4 × Counter widgets (70+ Clients served, 40+ Implementations, 6.5K+ Hours of training, 5 Industries): Sky line icon 56 px (44 px on phones, stroke 1.25), white number 36 to 56 px, Mist label, thin white dividers at 18%. 2 × 2 on phones |
| 04 | Home / Challenges | Boxed, soft light-blue radial gradient background. Heading (2 lines, "keeping up?" in deep blue) with the intro text stacked below it, max width 640 px, all centre aligned. Then a 3-column stage (card / 300 to 400 px photo / card) with 2 rows, dots below, CTA band last | 4 challenge cards (number, line icon, quote, one line, round arrow), white glass with radius 14. The active card turns navy with a blue glow; a short line with a node dot joins each card to the central photo and lights up on hover and when active. Centre: a round photo of a jet engine fan (`assets/img/stock/challenge-core.jpg`, Unsplash, Pablo Romay) with a dark navy radial overlay, inside a thin dashed outline that turns slowly (40 s), no blue glow, with a centred label ("Engineering complexity" + the active card's topic). Hovering a card (or focusing it with the keyboard, or tapping it on touch screens) makes it active: it turns navy with the glow, grows 4%, and the label swaps. The dots do the same. No Elementor widget does this: paste the section HTML into an HTML widget and load `home.css` + `home.js`. Closest no-code fallback: Elementor Pro **Tabs** styled as cards around the centre photo. CTA band: navy gradient, bar-chart icon, divider, heading + text, white button to the Readiness section. Tablet: photo on top, cards 2 × 2, no lines. Phone: one column |
| 05 | Home / Services | Boxed. No eyebrow. Heading (2 lines) with the lead text below it, all centred, lead max width 640 px, then 3 columns, 24 px gap (tablet 2 + 1, phone 1) | 3 × **Flip Box** (Elementor Pro), radius 14, min height 480 (phone 440). Front: full photo with a navy fade at the bottom, number, service name, its one-line summary (the back headline, Mist, 16 px) so phones see it without flipping, and a small "Hover for details" hint ("Tap for details" on touch screens). Back: navy gradient with a soft blue corner glow; number + service name, short headline, one paragraph, 5 ticks, "Explore" link. Flip effect: 3D flip, horizontal, 0.7 s. Deep navy shadow under each card (blue tint on the back). After the flip, the back text rises in line by line (tag, headline, paragraph, each tick, link; about 70 ms apart, starting 0.28 s in) while the front name lifts away; in Elementor use Motion Effects "Fade In Up" with staggered delays. Mouse: flips on hover. Touch: tap to flip. Keyboard: tabbing to the link flips it. Reduced motion: back fades in, no rotation. Below the cards: a navy proof band (radius 16): "Built on deep practice in" with 3 capability tiles (pink round icon, gradient `#FF3D5E` to `#FF1F44`, + name). (Client names moved to their own section below) |
| 05a | Home / HyperKube | Navy to Deep gradient, 2 columns. No eyebrow; heading centred on 2 lines ("Introducing HyperKube™" / "Systems Engineering for all.") | Heading, Text, then the 4 features as a 2 x 2 grid of tiles (Icon Box widgets or an inner container grid: icon in a sky-tinted circle on top, text below, 1 px light border, 6 px radius; 1 column under 420 px; tiles rise in one after another on first view, 120 ms apart, and the icon ring pulses once; on hover the tile lifts 4 px and the ring pulses again; Motion Effects "Fade In Up" with staggered delays works in Elementor), Button. Right: the HyperKube screen inside a laptop mock-up (dark lid with 14 px bezel, small window bar, silver base wider than the lid), tilted slightly in 3D (rotate Y -14°, X 5°, Z 1° with 1800 px perspective; less on tablet and phone). In Elementor use an Image widget with the real screenshot already placed in a laptop frame, or an HTML widget with the `.hs-hk__laptop` markup and CSS |
| 05b | Home / Clients | Background `#F3F5F9`, full width strip. Sits after HyperKube | Centred H2 "70+ engineering teams trust BlueKei" ("BlueKei" in deep blue) + lead "Programmes we have worked on". Below it, one line of client names (no boxes: 18 px, weight 700, slate `#4A5568`, a small 4 px grey dot between names, name turns Navy on hover) that scrolls left on its own in a loop (40 s per lap, edges fade out, pauses on hover). The list is written twice so the loop has no gap; the second copy is hidden from screen readers. The line shows text names (ADA, CABS · DRDO, Tata Advanced Systems, Tata Motors, Bosch, Garrett, SyberJet, Radiometer) until BlueKei supplies logo files with permission to use them: put an `<img>` inside `.hs-cls__logo`. Reduced motion: still, wrapped lines. Elementor: Loop Carousel or a logo carousel widget with autoplay and linear speed, or HTML widget + `home.css` |
| 06 | Home / Industries | Section background fades `#F3F5F9` to white, side padding 32 px (12 px phone), no top/bottom padding. Inside: one full-width panel (square corners, no max width, `#0B2347`, soft deep shadow, faint blue glow top right) holding the heading and the 720 px stage. Heading: no eyebrow, H2 on 2 lines with the lead text below it, all centred, lead max width 640 px. The stage photo fades in from the panel colour at the top (260 px gradient) and darkens at the bottom, so there is no hard line between heading and photo | "Cards opening" stage: the selected industry's photo fills the stage with a dark left-to-right overlay, big title + text + button on the left, the other 4 industries as photo cards on the right (176 × 240, bleeding off the right edge), arrows, a pause/play button, progress bar and a big number below. Clicking a card grows it into the background. The stage slides to the next industry on its own every 3 s (pauses while the pointer is over the cards or controls, on keyboard focus, when off screen, or with the pause button; off for reduced motion). No Elementor widget does this: paste the section's HTML into an HTML widget and load `home.css` + `home.js`. Closest no-code fallback: Elementor Pro Loop Carousel with one slide per industry. On phones the cards become a sideways-scrolling row under the text |
| 07 | Home / Approach | White, boxed. No eyebrow. Centred heading (2 lines) with 2 short lead paragraphs below, then a light-blue panel (radius 16, gradient `#DCE7FB` to `#C9DAF7`), then the "See all services" button centred | Animated process flow: 4 steps (Assess, Pilot, Implement, Train) as round photo nodes (124 px, white ring, soft long shadow; `step-assess.jpg`, `step-pilot.jpg`, `step-implement.jpg`, `step-train.jpg`, 300 × 300) joined by a dashed navy line. Above each node, 2 white pill labels with small line icons (Gap list, Costed roadmap / Live subsystem, Early results / Models and templates, Tool links / Learning on real work, A practice that lasts) joined to the node by a short dashed line. Below: number, title, text, centred. No Elementor widget does this: paste the section HTML into an HTML widget and load `home.css` + `home.js`. No-code fallback: 4 Icon Box widgets in a row on the blue panel with a dashed divider behind. Tablet and phone: a vertical timeline (node left, text right, pills under the text, dashed line down the left) |
| 09 | Home / Readiness | Boxed, 2 columns (phone 1). No eyebrow; heading centred on 2 lines above the columns | Left: intro text, a navy result card (radar chart of the 5 answers + score out of 10 + level line + "Your first priority" tip, the weakest area shown in pink on the chart), a short note about the full assessment, Book button. Right: white form card "Quick self-check" with an "n of 5 answered" counter and 5 questions (Process, Traceability, Tools and method, Models (MBSE), Skills), each with 3 pill choices Not yet / Partly / In place (0 / 1 / 2 points; every chosen pill turns navy with white text, no red), and a "Start again" link. When the columns stack (1024 px and under) the order is: intro text, questions, result card, note, button, so the result sits right under the answers. Levels: 0 to 3 Getting started, 4 to 6 Building, 7 to 8 Established, 9 to 10 Advanced. The chart redraws with a short ease (450 ms). No Elementor widget does this: paste the section HTML into an HTML widget and load `home.css` + `home.js`. Without JS the questions still show; the result card stays empty. The question form card has a soft navy shadow, and each question gets a light shadow on hover or focus |
| 11 | Home / Case studies | Boxed. Centred heading on one line on desktop with the lead text below it (no eyebrow), then grid: 1 big card + 2 small, then a centred button "Read all case studies" linking to the Case studies page | Call to Action cards with photo, industry and client line, title. Anchor id `cases` |
| 13 | Home / Perspectives | White, boxed. Heading centred on 2 lines, then 2 columns, then the "Read the blog" outline button centred below all posts | Left: featured post (big image, tag, title). Right: list of 4 posts with small image, tag and title. Loop Grid with 2 templates, or Posts widget |
| 15 | Home / Testimonials and FAQs | Light blue gradient background, boxed, 2 equal columns, 48 px gap (stacked under 1024 px) | Left: Heading "What our / **partners say.**", then the 4 client quotes as a stacked accordion (Tata Motors, Tata Advanced Systems, Saint-Gobain Research India, NewSpace; key sentences from BlueKei's testimonials doc). Open quote on a navy gradient with a pink quote mark. The quote words stay exactly as the client wrote them: the text is Mist `#C3D0E6` and one key sentence is white, weight 600, so a skimmer gets the point. Closed rows show the company plus the person's name and short role (13 px, slate `#5B6676`), hidden on the open row; auto-advances every 12 s and pauses on hover. Use the **Accordion** widget with custom styling, or Nested Accordion. Right: Heading "Questions we hear / **most often.**", then one white card (24 px radius, soft shadow) with topic pills on top (General; MBSE and Systems Engineering; Working with us) and the questions below. Use **Tabs** (horizontal) with an **Accordion** in each tab, + / − icons. Also add FAQ schema (Rank Math or Yoast) |
| 16 | Home / Contact | Full width, min height 560 px (480 px phone), content centred. Background image `contact-team.jpg` (an Indian team around a conference table) with a flat black overlay (`rgba(0,0,0,.58)`), no blue gradient | Heading centred on 2 lines ("Let's solve your" / "engineering challenges."), one line of text, and a "Book a discussion" button. The button opens the form in a pop-up: build an Elementor **Popup** template (Pro) holding the **Form** widget (Name, Work email and Company required, each with its own error line under the field in `#C8102E`; Service with "Not sure yet" first; Industry; Message optional. The thank-you line shows only after a valid submit. 720 px wide, 18 px radius, blurred navy backdrop, close button top right). Set every "Book a discussion" button on the page (header, hero, this band) to open that popup with a Dynamic Tag › Actions › Popup |
| 17 | Footer | Night `#071631` | One footer for every page, the home page included (same markup as the inner pages: logo, line, address, then Services, Industries, Resources, Company, Product and Follow columns, legal links, photo credits). Build it once in the Astra footer builder or as an Elementor footer template. No extra space below it |

Section numbers (`.hs-num`) are in the HTML but hidden. Leave them out in Elementor.

## 3. Motion (keep it subtle)

- Home hero video: a 12 s loop fades in over its poster once playing. It pauses when the hero is off screen, and is not loaded for visitors who reduce motion or have data saver on. Elementor's own background video does not do this; use the HTML in `index.html` and `home.js` if you want the same behaviour.
- Home hero light sweep: a soft blue band crosses the hero every 9 s (CSS only, off for reduced motion).
- Home hero: text rises once on load (Elementor Entrance Animation "Fade In Up", delays 0 / 80 / 160 ms). No autoplay, no thumbnails.
- What's new strip: rises in once on load (200 ms delay), then the items scroll sideways continuously and pause on hover or focus. Hovering an item lightens it and underlines its title.
- Other cards: photos zoom to 1.04 on hover, link arrows move 3 px. All in `home.css`, copy the hover rules into Site Settings › Custom CSS.
- Industries: clicking a card grows it to fill the stage (600 ms, View Transitions API). Browsers without it, and visitors who reduce motion, get a simple fade.
- Approach: on first view the dashed line draws left to right (1.4 s) while each node pops in, then its pills and text rise in, one step after another (0.42 s apart). Then, while on screen, a small red dot runs along the line (8 s a lap, resting at the end). The pills start hidden: as the dot reaches a step, its 2 pills pop in and glow solid blue, a blue ring pulses round the photo, the number turns red, the title turns blue with a short underline and the text darkens; after about 1.3 s the highlight fades but the pills stay until the lap restarts. Titles wipe up into view on first load. Reduced motion: everything shows at once, no loop.
- Challenges: the centre photo turns very slowly (90 s, like the fan spinning) and its dashed outline turns slowly (40 s). The active card grows to 104% (400 ms) and its line shows a light pulse running toward the photo. Switching cards fades the label out and in (250 ms) and the photo brightens briefly. Reduced motion: no photo or ring spin, no pulse.
- Numbers panel: the numbers count up from 0 to their value (1.8 s, easing out) the first time the panel is on screen (`home.js`; Elementor's Counter widget does the same natively: set Starting Number 0, Duration 1800, and a suffix "+" or "K+"). Reduced motion: numbers show at their final value.
- Numbers panel: the 4 icons draw their lines in, hold, then fade out, on a 5.2 s loop, each starting a little after the one before (SVG paths use `pathLength="1"` and a stroke-dash animation). The loop runs only while the panel is on screen (`home.js`). No hover effect. Elementor fallback: Lottie widget with a looping line icon, or a plain Icon widget.
- Everything stops for visitors who set "reduce motion" (the CSS handles this).
- Inner pages (services, about) still use `bluekei.css` and `bluekei.js`.

## 4. Still to come from BlueKei

These show as highlighted placeholders in the page (`.hs-todo` on the homepage, `.bk-todo` on inner pages):

- Readiness Assessment length: `[X weeks]`, pilot length `[X to Y months]`
- One measurable result for the Tata Advanced Systems case study, and permission to name them
- Latest event title and date, next training programme and dates
- Countries served (`[India and Israel]` in the FAQ)
- Office address, phone and email for the footer
- Client quotes with name, role and company (Testimonials)
- Acronyms: on each page, the first time an acronym appears in body text it is spelled out, e.g. "Automotive SPICE (ASPICE)". Headings, menus, buttons, the footer, client logo lines and client quotes are left as written. Keep this when editing copy in Elementor.
- Confirm the "5 Industries" figure in the hero stats
- HyperKube product screenshot or short video
- Their own photos to replace every stand-in in `assets/img/stock/`

## 5. Service pages

Pages: `services/index.html` (overview), `services/systems-engineering-consulting/`, `services/implementation/`, `services/training/`. They are generated from one script so copy stays in one place: edit `tools/build-pages.mjs`, then run `node tools/build-pages.mjs` from `site/`. Do not hand-edit the generated HTML.

All four pages reuse the homepage header, footer, buttons and FAQ. Save these as Elementor templates once and drop them into each page:

| Template | Used on | Elementor build |
|---|---|---|
| Page background | 3 service pages | Page background is plain white (`#FFFFFF`) for every section between the hero and the closing photo section, including How it runs. In Elementor: Site Settings stay as they are; set this page's Body background to white (Page Settings > Style). Same on Consulting, Implementation and Training. How it runs stays dark navy on all three. |
| Page hero | all 4 | Same centred layout as the Services overview hero: full-width background photo (cover) under the same plain black overlay, breadcrumb, heading and bold subline centred on the photo. The paragraph and buttons sit in their own centred band right below the hero (`<Page> / Intro`), as on the overview; the outline button there is navy. Photos: Consulting `consulting-hero.jpg` (Unsplash 3fHg3q6IibU, The Unmistakables), Implementation `implementation-hero.jpg` (K2ChmEOHsIY, gaf clickz), Training `training-hero.jpg` (Uz8THWPXwhI, Smartworks Coworking); credits in each page footer. Breadcrumbs (Rank Math or Yoast breadcrumb widget), two-tone Heading, a bold white subline (Consulting, Implementation, Training), Text (one or two paragraphs), Buttons (Training has two: "See course dates" and an outline "Book a discussion"). No "Where this service sits" box: the hero holds only the copy (removed on review). The overview hero holds only the breadcrumb and heading, centred over a full-width background image (`services-hero.jpg`, Unsplash bIltCMXIwRE by ThisisEngineering, cover) under a plain black overlay (66% at top and bottom, 56% in the middle; no blue tint). The heading words rise in one by one on load (each word in a mask, 90 ms apart, 0.9 s ease-out; in Elementor use the Animated Headline widget or Motion Effects; off with reduced motion). The overview intro text and "Book a discussion" button sit in their own centred band (Services / Intro) right below the hero, Ink text 18 to 21 px on Paper Photo-background heroes (services pages): H1 at 36 to 62 px (32 to 44 px on phones); the tagline under it at 21 to 28 px, semibold, white, on one line on laptops. |
| Service map (hero) | 3 service pages | Under the hero tagline, a centred frosted pill (white at 16%, blur 14 px, thin white border, fully rounded) with three chips: Consulting, Implementation, Training, joined by small "→" arrows. Each chip: 48 px round photo (`svc-consulting.jpg`, `svc-implementation.jpg`, `svc-training.jpg`) with a white ring, name in bold 15 px and "Step 1 / Step 3" below. The current service chip is solid white with navy text, a Signal Blue ring and "You are here" in dark pink. The others link to their pages and lighten on hover. Phones: photo above the name, no arrows. In Elementor: a Container (Flex row, background blur via Custom CSS `backdrop-filter`) with three Icon Box or Image Box widgets set to link; style the current one per page |
| Who it's for | 3 service pages | Heading centred on one line, the bold words animated like the Proof heading (`bk-aword`), lead centred below. Heading left, 2-column Icon List with chevron bullets |
| Clients | 3 service pages | Right under the intro band. Heading centred: "Trusted by **engineering teams**". Then one full-width line of client names, no boxes (18 px, weight 700, slate `#4A5568`, 16 px on phones, a 4 px grey dot between names) that scrolls slowly to the left in a loop (40 s; 30 s on phones), pauses on hover, edges fade out. Hover: the name turns Navy, a logo goes from grey to colour. Same as the home page Clients strip. Text names stand in until BlueKei sends the logo files (put an `<img>` in each `.bk-cls__logo`). Reduced motion: no scroll, names wrap. Elementor: Logo Carousel / Image Carousel with continuous autoplay, or the HTML widget + `bluekei.css` |
| What you get | 3 service pages | Heading centred on one line on top ("What you leave with"). Below, one row of photo cards (4 on Consulting and Training, 5 on Implementation; 2 per row under 1100 px, 1 under 600 px), 440 px tall, radius 22, photo under a navy gradient from the bottom. Each card shows a number in a small glass square and the heading. On hover or keyboard focus the text slides up under the heading, the number square turns Signal Blue and the photo zooms 6%. On touch screens the text always shows. Photos (Unsplash): Consulting `get-c1` to `get-c4` (SPO0ST4nVbY Aswin Thomas Bony, RdEFWm0N84o Ngital, QiUWAuFleVg Vitaly Gariev, x16ZMxIXlyQ litoon dev); Implementation `get-i1` to `get-i5` (KEYknVPNM_Q Lightsaber Collection, fNxmdlYHRm8 Marina Zvada, 3QzMBrvCeyQ Pedro Miranda, Sbxf5Dbyerk Kier in Sight Archives, fJebhGIP0P4 Kumpan Electric); Training `get-t1` to `get-t4` (W3Q2-DrIV9o Nanda Das, umKSxAdbKsw Gilbert Pagunaling, VFMhqkiL6E4 Evgeniy Surzhan, ZmDk8tXQRS0 EnCata PD). Elementor: Flip Box or a Loop Grid with a hover reveal, or the HTML widget + `bluekei.css` |
| Call to action | 3 service pages | Full-width background photo (cover) under a dark navy overlay (`rgba(6,16,34,.72)`), 140 px top and bottom. Everything centred, one below the other: heading on two lines (bold second line), the line of text, then the buttons. Photos (Unsplash): `close-consulting.jpg` (2wICPGTLHIg, Faisal Qureshi), `close-implementation.jpg` (-6RHGcAhAHc, Daniel Miksha), `close-training.jpg` (oGOVD51arcU, Dwayne joe). Elementor: Container with Background Image + Background Overlay, Heading, Text, Buttons, all centred |
| Areas of expertise | Consulting, Implementation | Heading centred with the lead centred below it (max 640 px), then a stack carousel. The active area is a portrait photo card (280 × 400, radius 6) with a dark navy gradient panel (440 px wide, `#1B3F73` to `#081B3A`) beside it on the left: area name, one paragraph (all panel text centred), a thin divider, "CONSULTING SCOPE" / "IMPLEMENTATION SCOPE" and the scope list with white square bullets. The other 3 areas wait in a stack to the right of the card, each step 90 px further right, 10% smaller, more blurred and faded, with its number and name at the bottom. Round arrow buttons left and right (52 px, dark blue gradient `#1B3F73` to `#081B3A`, white arrow, soft shadow, brighten on hover); click a stacked card, use arrow keys or swipe. Moving: the cards slide and refocus (0.7 s), the panel slides out from behind the card (0.3 s delay). Under 820 px: one area at a time, photo on top (260 px), panel below, the same round dark blue arrows (44 px) on the photo. No JS: all 4 areas shown as a list. Below the carousel: a centred solid Button "Know more about us" linking to the About page (48 px above, 32 px on phones). Photos (Unsplash): Consulting `area-c1` to `area-c4` (-pHpyYz8KJI Lucas Liang, aaJ6l22Y1Vk QIU DEXING, Fu0SMJHZtKg Jakub Żerdzicki, FewHpO4VC9Y Umberto); Implementation `area-i1` to `area-i4` (mWc8xsxFCLc ThisisEngineering, XJJz0em19s0 Gorilla ROI, TxCYoewPnN8 Mike Hindle, c-lSQecD9oI Yuriy Vertikov). Elementor: no widget does this; HTML widget + `bluekei.css` / `bluekei.js` ("areas stack carousel"). Closest no-code fallback: Loop Carousel with a photo and text per slide |
| How it runs | Consulting, Implementation | Dark navy section (`#0F2A4E` to `#0B2242`), white heading and Mist lead. All step cards the same height (the tallest sets it). Heading and lead centred, one below the other (each sentence of the heading on its own line on laptops). Then the stages as one row of white step cards (radius 18, 1 px Line border, soft shadow), centred text: a Sky "STEP 01" pill with navy text sitting on the top edge (Signal Blue with white text on the active card), a 54 px icon in a tinted rounded square (blue, violet, sky, amber, green tints), title, short text. Thin Sky lines (45%) with a small Sky arrowhead join the cards; cards are white with no border and a deep shadow. Motion: when scrolled into view the cards rise in one by one (160 ms apart) and the lines draw in; then a highlight walks the steps every 2.4 s: the active card gets a Signal Blue border and tint, its STEP pill turns blue, its icon grows a little, and a small blue dot runs along the line to the next card. Pauses on hover and off screen; no motion with reduced motion. Under 1100 px: one column with vertical links. Note centred below. Elementor: HTML widget + `bluekei.css` / `bluekei.js` (blocks "flow steps"); no-code fallback: Icon Box widgets in a row with Motion Effects entrance |
| Our approach | Consulting, Implementation | Navy. Heading left, lead right. Stages in a row with a connecting line: 5 on Consulting, 4 on Implementation (HTML widget, or Icon Boxes). 2 per row on tablet, 1 on phones. One note line below the stages |
| Proof | 3 service pages | Heading centred on one line ("Consulting in practice"); the bold words rise in letter by letter when scrolled into view (45 ms apart), then stay still (`bk-aword`; off with reduced motion; in Elementor use the Animated Headline widget). Then two cards side by side (1 column under 900 px) in the same style as the News and Events cards: radius 34 (28 on phones), deep shadow, colour tint background (`--tint`). Case study card: photo on top (300 px) fading into the tint, title with a small dark "Case study" chip, short text, pill tags (service, industry), full-width white pill button "Read the case study". Testimonial card: navy tint, big Sky quote mark, quote, name line, tags, white button "More client stories". Card lifts 6 px on hover, photo zooms 5%. Tints: Consulting `#14304F`, Implementation `#1C4A4E`, Training `#3A2B4C`. Photos: `proof-consulting.jpg` (Unsplash xYCBw1uIP_M, ThisisEngineering), `proof-implementation.jpg` (tAnzPbVXjQo, amin khorsand), `proof-training.jpg` (HETN8rHahA8, Dwayne joe). Text is placeholder until BlueKei confirms the case study and a named testimonial; in WordPress, pull both by the service tag with a Loop Grid |
| Related pages | all 4 | Heading centred: "We **work with**". One rounded box (radius 28) in 2 columns 5:7 (stacked under 820 px). Left: dark navy gradient rail with pill chips (icon + uppercase label) for the industries only (5 today; the list centres in the rail when it fits). One chip is lit (white, pink ring) and the rail slides to keep it in view; it moves to the next chip every 3.2 s and pauses on hover or keyboard focus (no autoplay with reduced motion). Right: light blue panel with a deck of cards; the lit item's card sits in front (kicker with icon, title, one line, photo, "Open page" button), its neighbours tilt out behind it left and right. Click a chip to pick it. Phones: the rail is one row above the deck. No JS: all cards in a grid. Photos reuse `ind-*.jpg` and `svc-*.jpg`. Elementor: HTML widget + `bluekei.css` / `bluekei.js` (block "related rail"); no-code fallback: Loop Carousel of cards |
| Closing CTA | all 4 | Navy, heading left, buttons right |
| Overview: which service (situation selector) | overview | Two columns 5:7 (stacks under 1024 px: list, then the photo panel full width). Left: the 6 situations one below the other, as a list with thin dividers (line icon in a rounded square, quote, arrow; icons: compass, two arrows, shield with tick, gear, wrench, graduation cap). On hover or when active: a soft blue tint sweeps in behind the row from the left, the icon square fills Signal Blue with a small tilt and bounce, the icon redraws its lines (0.7 s), the text nudges right and turns bold, and the arrow appears. Right: a tall photo panel (min height 640 px) that stays inside the page width with rounded corners on all sides, one photo per situation (`sel-1.jpg` to `sel-6.jpg`, cover) under a dark gradient from the bottom, with "Where to start", the service, one short paragraph and 1 or 2 buttons in white over the photo. Hovering (mouse), tabbing or tapping a situation swaps the panel: the photo cross-fades (450 ms) and settles from a slight zoom, the text rises in. No Elementor widget does this: HTML widget with the section markup + `bluekei.css` / `bluekei.js` (block "situation selector"). All 6 answers are in the HTML, so the text works without JS and for search. Arrow keys move between situations. Centred line below: "Not sure? Book a discussion ..." |
| Overview: our services | overview | Light section. 3 white cards in a row (1 column under 1100 px), radius 22, 1 px Line border. Left: label (01 · Advisory, 02 · Delivery, 03 · Capability Development), service name, one short line, and a round navy arrow button at the bottom (turns Signal Blue and nudges right on hover). Right: a photo that fades in from the right (absolute image with a white-to-clear gradient over its left edge; on phones the photo sits fainter behind the text). The whole card links to the service page. The longer text and key areas live on each service page |
| Overview: capabilities, how we work | overview | Order on the page: Our services, then Capabilities, then How we work. Capabilities: heading, lead, 3 dark blue cards (Navy `#0F2A4E`, white title, Mist text, Sky link, icon in a white tile that turns Signal Blue on hover), each with an "Explore" line that becomes a link once the MBSE, Digital Engineering and Digital Thread pages exist. How we work: heading left, text and the 4-step flow right (HTML widget). Each step is a round icon (clipboard, compass, gear, cap) on a connecting line. When the list scrolls into view the steps pop in one by one, 260 ms apart: the dot scales in, the icon draws itself, then the line grows to the next step (`.bk-flow--pop` in bluekei.css, "Lists marked data-pop" in bluekei.js). On phones the steps run down a vertical line. Reduced motion shows them at once |
| Overview: where we work (industry carousel) | overview | Heading left. HTML widget with 6 tall image cards (Aerospace, Defence, Automotive, Space, Rail and Metro, MedTech), radius 30, name at the bottom over a dark fade. The centre card is full colour with its one-line description; side cards tilt away in 3D and are slightly faded. Round prev/next buttons below. Click a side card or the buttons to turn it; swipe on phones; arrow keys when focused. It opens on the middle card (Space), so cards show on both sides, then turns on its own every 3.6 s (pauses on hover, focus or off screen). The centre card links to its industry page (`.bk-wk` in bluekei.css, "Industry carousel" in bluekei.js) |
| Training: courses | training | Heading "Courses". Top bar: track tabs as large text (All, Foundations, Leadership, Masterclasses, MBSE, Certification; active tab navy with a blue underline, others grey `#7D8BA0`), then a search box and an "Everyone" audience dropdown (Students and graduates, Engineers, Senior engineers, Managers and leaders) in white rounded boxes with a soft shadow. A live count line ("14 courses", "2 of 14 courses"). Cards in a 4-column grid (3 under 1100 px, 2 under 900 px): photo (10:7, 14 px corners, dark gradient at the bottom) with the track and "length · group size" over it and a frosted square arrow button (→, opens the details; not a play icon, there is no video) at the bottom right; title (17 px, semibold) and "2 days · Next date [Month Year]" below (fill the next public date from the course schedule, or "On request"). Hover lifts the photo and zooms it slightly. Clicking a card opens one pop-up with the photo, description, Track, Duration, For, Group size, and two buttons: "See course dates" (calendar) and "Book a discussion". Phones (720 px and under): the tabs hide and each track becomes an accordion (title, one-line description, + / − round icon; first track open); search and filter still work and open the tracks that match. No match shows the dashed empty-state box. Photos `crs-01` to `crs-14.jpg` (Unsplash: 12sEHaFmqGE, 0m-6I48ChD8, lKxSeXSrKlM, sq-ecYTqVe8, D-NH1J8HO4w, gfG4lWDw0hE, KVL9FKTO--E, qJU9oH0kZdc, 4x4eyP2mMAY, rwmYLRgkjsE, TLdmnQz4Pns, FLIzAeVvHLo, EjRTM6inhBM, gxat5nfmNRc), credited in the footer. In Elementor: Course custom post type with Track and Audience taxonomies, a Loop Grid for the cards, a filter widget (JetSmartFilters, or the Loop Grid taxonomy filter) for tabs, search and dropdown, a popup template for the details, and a Nested Accordion shown on mobile only |
| Training: on-request courses | training | "Also available on request": each topic is a clickable chip (white, grey border, blue round "+" on the right; hover turns border and text Signal Blue and fills the "+"). Clicking opens a "Request a course" pop-up form: Name, Work email, Phone, Company, Course (pre-selected to the chip clicked, plus "Something else"), Number of people (1 to 5, 6 to 12, 13 to 20, More than 20), an optional note, and a "Send request" button. In Elementor: Button widgets that open one Popup with a Form widget; pass the topic with a URL parameter or a small script that sets the Course field |

### Section headings (all inner pages)

Every section heading block (heading plus its intro line) is centred, with the intro line below the heading (max width about 760 px). The bold part of each heading animates: its letters rise in one after another when the heading scrolls into view (45 ms apart, capped so long headings finish within about a second), then stay still in the normal text colour. No colour sweep. Weight: section headings use one weight (600) for the whole heading; only the closing call-to-action heading keeps the two-weight style (300 with the bold part at 750), like the page hero. Off with reduced motion. In Elementor: the Animated Headline widget (highlighted or rotating text off, use a "Typing"-style or custom entrance) or a Heading with Motion Effects.

### Book a discussion pop-up (all inner pages)

Every "Book a discussion" and "Contact" link on the inner pages opens one shared pop-up form in place (it no longer jumps to the home page). Build it once as an Elementor **Popup** with the **Form** widget and set it to open from every such button (Dynamic Tag › Actions › Popup). Fields: Name, Work email, Company (all required, error line under each field), Phone (optional), Service, Industry, Message (optional), plus a hidden field with the page title. Pre-fill: Service and Industry are set from the page the visitor came from (for example the Space page selects Industry "Space", the Implementation page selects Service "Implementation"). In Elementor use the Form widget's default values with dynamic tags, or one popup per page type. The thank-you line shows only after a valid submit. Button label "Send request".

### Header submenus (all pages)

The main nav has dropdowns on Services, Industries, Resources and About. HyperKube and Careers stay plain links.

- **Services:** Services overview, Systems Engineering Consulting, Implementation, Training & Capability Development, Course dates. Each with a one-line description under the name.
- **Industries:** Aerospace and Defence, Automotive, Space, Rail and Metro, MedTech (one page each).
- **Resources:** Case studies, Articles, News and Events, BlueKei in Action. (Course dates moved under Services, next to Training.)
- **Header size (all pages, home included):** bar 88 px tall, logo 26 px high, menu text 15 px, "Book a discussion" button 44 px tall, radius 4.
- **Button labels:** every enquiry button says "Book a discussion" (the pop-up form is pre-filled for the page). Course buttons say "See course dates". Only actions that do something different keep their own label: Request a demo, Register, Send us your CV, See open roles.
- **Breadcrumb:** all items sit on one line height (the current page lines up with the links, also on phones).
- **About:** About BlueKei, Our journey, Our team, Recognition and partners, Contact (anchors on the About page).
- **HyperKube** and **Careers** link to their own pages.

Build it in Astra's header builder with a WordPress menu (Appearance › Menus, child items under each parent), or with Elementor Pro's Nav Menu widget. Style the dropdown as a white card: radius 16, 1 px Line border, soft navy shadow, 8 px padding, links navy 15 px with 13 px grey descriptions, Paper background on hover. It opens on hover with a mouse and from a small chevron button on touch and keyboard; it fades and rises 6 px in about 200 ms. On phones the menu shows each group as a tap-to-open list. The static build has this in `.bk-dd` / `.bk-mdd` (both stylesheets) and the "Header submenus" block in both JS files.

### Screen sizes

- Focus ring (keyboard users): one style everywhere. A 2 px white ring on the element edge, then a 3 px Signal Blue `#2B67FF` outline 2 px out, so it shows on white, tint and navy. In Site Settings › Custom CSS: `:focus-visible { outline: 3px solid #2B67FF !important; outline-offset: 2px !important; box-shadow: 0 0 0 2px #FFFFFF !important; }`. Hidden radio/checkbox inputs pass the ring to the visible pill next to them.
- Smallest text is 13 px (labels, tags, credits, meta lines). The only smaller text is inside the product mock-up screens (HyperKube, the app pictures, the case study diagram), which are pictures of a screen.
- Body text stops at about 72 characters a line (`max-width: 72ch` on paragraphs, list items and quotes). Centred leads also get auto side margins. The big intro lead under each hero stops at 66ch.
- Our journey (About): the open year's heading is deep blue `#1F55E0`, not Signal Blue, for contrast on the tint background.
- Tap targets are at least 44 px on touch screens and below 1024 px (logo, breadcrumbs, footer links, step links, dots). The challenge dots are 12 px dots inside 24 px buttons on every screen.
- Large screens scale the whole layout up so it does not look tiny: a light zoom: 1.1 from 2200 px, 1.15 from 2560, 1.3 from 3000, 1.45 from 3400 (end of both stylesheets). Kept light on purpose: most 4K screens already run at 150 to 200% display scaling, so a stronger zoom looks blown up. In Elementor, set the same with custom CSS on the site, or raise the container width and type sizes per breakpoint (add a "Widescreen" breakpoint at 2200 px).
- Some stand-in photos are 1200 to 1600 px wide and look soft on 4K screens. Use 2400 px wide versions of the final photos.

Service schema and FAQ schema are in each page's `<head>` as JSON-LD. In WordPress, let Rank Math or Yoast output these instead, and confirm the domain (`https://bluekei.com/` is a guess).

### Readiness Assessment page (`services/readiness-assessment/`)

The recommended first step now has its own page. It is linked from the service map chips, the industry pages and the home page self-check note. It is not in the Services menu (removed earlier on request).

| Section | Layout | Content |
|---|---|---|
| Hero | Same as other service pages, photo `ready.jpg` | "Readiness / **Assessment**", sub line "Find out where you stand, and where to start." |
| Intro | Intro band below the hero, centred | Lead line and "Book a discussion" button |
| Facts | One centred line, dots between items | Takes [X weeks] · [On site or remote] · Fixed fee: [on request] · Ends with a leadership read-out |
| What we look at | Light grey, centred heading, 2-column cards (last card full width) | The 5 self-check areas: Process, Traceability, Tools and method, Models (MBSE), Skills. Link to the home page self-check below |
| How it runs | White, 4 numbered steps on a line joined by a thin Line rule (stacked with a vertical rule under 900 px); 44 px white circles with a 1 px border | Kick-off and document review, Interviews and workshops, Analysis, Read-out to leadership |
| What you get | Heading left, pill list right | 4 deliverables, then links to Consulting, Implementation, Training |
| FAQs, closing | Same as other pages | 5 questions |

Everything in [brackets] waits for BlueKei to confirm (length, format, fee, who takes part).

### Photo swaps after the design review

These stand-in photos were replaced because they did not match what the page says (school classrooms on Training, garment-factory workers on Implementation, a fighter jet on a land-vehicle case, the Space Shuttle for Space). All Unsplash, credited in each page footer:

| File | Unsplash ID | Photographer | Shows |
|---|---|---|---|
| `training-hero.jpg` | Uz8THWPXwhI | Smartworks Coworking | Indian team in a meeting room following a presentation |
| `about-hero.jpg` | cW4lLTavU80 (cropped to remove wall lettering) | Smartworks Coworking | Indian team meeting, one engineer presenting |
| `svc-training.jpg` | dz2ApK93Idc | Fiqih Alfarish | Team presentation in a meeting room |
| `proof-training.jpg`, `close-training.jpg` | HETN8rHahA8, oGOVD51arcU | Dwayne joe | Adults in a workshop room |
| `get-t3.jpg`, `get-t4.jpg` | VFMhqkiL6E4, ZmDk8tXQRS0 | Evgeniy Surzhan, EnCata PD | Engineers reviewing CAD and circuit designs |
| `get-i1.jpg` | KEYknVPNM_Q | Lightsaber Collection | Test equipment reading PASS |
| `get-i5.jpg` | fJebhGIP0P4 | Kumpan Electric | Engineers reviewing a 3D model |
| `close-implementation.jpg` | -6RHGcAhAHc | Daniel Miksha | Engineers at a complex test rig |
| `case-featured.jpg` | xBoA_GQ5cVs | Sushanta Rokka | Armoured wheeled vehicle (land vehicle case) |
| `ind-space.jpg` | OLorLaj7PEo | NASA Hubble Space Telescope | Engineers in clean-room suits on spacecraft hardware |
| `team-01.jpg` | emL-PA_HYpw | Leiada Krözjhen | Stand-in portrait for Stueti Gupta (still tagged "Stand-in photo") |

Real BlueKei photos (team, training rooms, project work, with client approval) should replace all of these before launch.

## 6. About page

`about/index.html`, built by the same script (`tools/build-pages.mjs`). Copy source: the "BlueKei - About Us Page Content" doc (11 Dec).

| Section | Elementor build |
|---|---|
| Hero | Page hero template, with an Image widget on the right |
| Who we are | 2 columns 4:7. Right: Text Editor + 3 Counter widgets (70+, 40+, 6.5K+) |
| Why we exist | Navy. 2 columns: label + large text for Vision and Mission. Wording is proposed, needs BlueKei's approval |
| What guides our work | 5 Icon Boxes, 3 + 2 centred |
| Our journey | Tint background, centred heading. **Arc timeline**: the years sit on a large dotted arc; clicking a year (or the arrows, arrow keys, or a swipe) turns the arc so that year moves to the top, with the big year, its milestones and three photos underneath (chosen year in colour, neighbours in grey). No Elementor widget does this: HTML widget + `bluekei.css` / `bluekei.js`. Plays on its own (next year every 5 s, `data-autoplay="5000"`, loops), with a pause/play button whose ring fills while waiting. Pauses on mouse hover, keyboard focus, when off screen or the tab is hidden; off for visitors who reduce motion. Photos are `assets/img/stock/tl-YEAR.jpg` stand-ins |
| Our team | **Leadership spotlight**: one director at a time (big name, role, line, bio, LinkedIn, portrait fading in from the right), arrows, and a strip of avatar tabs below. **Principal consultants and Advisors**: rows of tall photo cards; the open one is wide and in colour with name, area and line, the others are narrow and grey with the name in a small navy box at the foot of the card, read flat (15 px; 13 px under 1200 px), never rotated. Opens on hover, focus or tap. On phones the cards stack and open downwards. No Elementor widget does either: HTML widget + `bluekei.css` / `bluekei.js`. Photos are `assets/img/stock/team-01.jpg` to `team-11.jpg` (directors 01 to 03, consultants 04 to 08, advisors 09 to 11), each tagged "Stand-in photo": delete the `.bk-standin` tags when the real headshots go in |
| Recognition, Partners | 2 cards that open a pop-up. Elementor Pro: Popup Builder, triggered by the card's button. Free: the native `<dialog>` in the HTML widget plus `bluekei.js` |
| What we do, Our expertise, Industries | Reuse the service cards, numbered list and chip links from the service pages |
| Closing | Closing CTA template |

Schema in the page: AboutPage, Organization (founded 2020-05), one Person per director, BreadcrumbList. Let Rank Math or Yoast output these in WordPress.

Service page placeholders still to fill: engagement lengths, reply time, the hands-on percentage and trainer credentials on Training, which courses are confirmed (anything marked `[To confirm]`), real case studies and testimonials for each service.

Open decisions from the 12 Dec call that affect this page: five industries (this build uses five), which three case studies go live, and whether the testimonials section is added.

## News page (`news/index.html`)

The homepage has no news section any more: the header "Resources" link, the "What's new" strip under the hero and its cards all open this page. Same header, footer, `home.css` and `home.js` as the homepage.

| # | Container | Layout | Widgets and notes |
|---|---|---|---|
| N1 | News / Hero | Full width, min height 520 px, content at the bottom. Background image `contact.jpg` (briefing room) with a navy overlay, darkest on the left and bottom | Header as on the homepage (Resources marked current). H1 "News and / **Events**", one line of lead text. No eyebrow. In WordPress this is the News and Events page (`/news-events/`) |
| N2 | News / Cards | Boxed, light grey `#F4F6F9` | Filter pills (All, News, Upcoming events, Past events). Below the cards, a "Past events" list (date, event, BlueKei's role, place) that the same filter shows or hides, and an empty-state line when nothing matches: use Elementor Loop Grid with a taxonomy filter, or the `.hs-ncs__filter` buttons. Grid 3 columns (2 under 1024 px, 1 under 640 px), 32 px gap. Each card is a Loop Item template: 34 px radius, photo on the top half fading into a dark tint picked from the photo (set per post as a custom field, used as `--tint`), title in white with a small dark chip on the right (date or read time), 2 lines of grey text, 2 pill tags, then a full-width white pill button (Register, Read article or View dates). The whole card is clickable. On hover the card lifts 6 px and the photo zooms slightly |


## 7. Industry pages (`industries/<slug>/`)

Five pages from one template: Aerospace and Defence, Automotive, Space, Rail and Metro, MedTech. Copy is in `tools/build-pages.mjs` (`INDUSTRY_PAGES`), taken from the Drive doc "BlueKei _Industry Specific Pages Content". Build the template once in Elementor Theme Builder and fill it per page.

| # | Container | Elementor build |
|---|---|---|
| I1 | Hero | Full-width photo with a dark overlay, copy centred: breadcrumbs (Home › Industries › name), H1 (industry name), bold subline. The paragraph and the blue button ("Book a discussion") sit in their own centred band right below the hero (`<Industry> / Intro`), as on the Services overview |
| I2 | Who we've worked with | Thin band, 36 px padding: small grey line ("Trusted by … at") and client names in bold navy. Swap names for a Logo Carousel once logos and permission arrive. Hidden on Rail and Metro until there is a client |
| I3 | Context | One column, centred: heading on top, the paragraph below it (max width about 820 px) |
| I4 | Challenges | Heading, then a 2 × 2 grid of white cards (number, title, text). Rail has 5: the last card spans both columns. Aerospace and Defence uses quote cards instead ("What teams tell us") |
| I5 | How BlueKei helps | Navy. Heading and lead, then 3 photo hover cards (480 px tall, 16 px radius): Consulting, Implementation, Training, with photos `svc-consulting.jpg`, `svc-implementation.jpg`, `svc-training.jpg` under a navy gradient. At rest each card shows label, name and bold line at the bottom. On hover (or keyboard focus) the photo zooms slightly, the overlay darkens, and the dash list and "Explore" link slide up. On touch screens the list and link are always shown. In Elementor: Flip Box, or a Container with background image and Motion Effects plus a little Custom CSS for the slide-up |
| C2b | Consulting / Who it's for (people picker) | 2 x 2 grid of white cards (1 px #E3E9F2 border). Each card: a cut-out photo of the person (transparent background, no circle, `voice-*-cut.webp`, 160 x 190 px) standing on the card's bottom edge on the left, role name and a 40 px round arrow button, a thin rule, then the situation text. One card is open at a time (first on load): in its row the open card turns dark navy (#0F2A4E, white role, Mist text, Sky quote mark and arrow ring), grows sideways (flex-grow 2.2, 650 ms) and shows its text; its neighbour shrinks and its photo drops to 120 px. Desktop: hover or click; phone: a one-column accordion with 72 px photos. Roles: Programme manager, Engineering manager, Chief systems engineer, Quality and process lead (BlueKei to confirm). Elementor: two Containers (rows) in flex, each with two Containers; set the open one's flex-grow with a small script, or use a Nested Accordion per row |
| I4b | Challenges as people (Aerospace and Defence) | 4 portraits (132 px circles, white ring) on a dashed Mist arc, outer two 40 px lower. Roles: Programme manager, Chief systems engineer, Supplier and interface lead, Quality and certification lead, each with a small role icon badge. Hover, keyboard focus or tap a profile: a white speech bubble with the quote pops up above it (scale from the tail, 260 ms), and the card flips (600 ms, rotateY) to a navy back with the role in Sky caps and the explanation. A hint line "Hover or tap a profile to hear their challenge" fades once one opens. Under 1024 px: 2 columns then 1, bubbles always shown, tap flips the card. Reduced motion: crossfade instead of flip. Photos: `voice-pm.jpg`, `voice-cse.jpg`, `voice-sil.jpg`, `voice-qcl.jpg` (Unsplash stand-ins). Elementor: Flip Box widget per role (front: image + title; back: title + text, flip effect "Flip", direction right) with a Text widget above styled as the bubble, shown on hover via custom CSS `.elementor-column:hover .bubble {opacity:1}` |
| I6 | Methods and standards | 2 columns: heading left, pill chips right, with the "confirm with BlueKei" note until the list is checked |
| I6b | Talks (Space only) | Year and talk title in rows with thin dividers |
| I7 | Featured case study | One wide card: copy left (tag, title, text, "See all case studies"), navy panel right with up to 3 numbers. Pull it in by industry tag once case studies are posts |
| I8 | Related insights | 3 article cards (Loop Grid filtered by the industry tag) and "All articles" |
| I9 | FAQs, closing CTA | Same as the service pages. FAQPage schema per page |

### Industry page widgets (Automotive first; the other 4 keep rows I3, I4 and I6 until approved)

Automotive replaces I3, I4 and I6 with five widgets and adds two sections. Order: Hero, Intro, Who we've worked with, **Numbers**, **Context with digital thread**, **Challenge explorer**, **Lifecycle V**, How BlueKei helps, **Standards map**, Featured case study, Related insights, FAQs, Call to action. All behaviour is in `assets/js/bluekei.js` ("Industry widgets"), styles in `assets/css/bluekei.css` (classes start `bk-ix-`). Motion is calm: each block rises in once (24 px, 600 ms) when it scrolls into view, nothing loops, and visitors who reduce motion see the finished state.

| Row | Section | Layout | Elementor build |
| --- | --- | --- | --- |
| IX1 | Numbers | White, 72 px top and bottom. 4 columns split by 1 px Line rules (2 × 2 under 900 px). Big navy number (40 to 60 px, weight 700, wide) and a 15 px label under it. Numbers count up from 0 once (1.4 s) when in view | **Counter** widget × 4 (Starting 0, Duration 1400, suffix "+"). Values: 1200+ engineers and leaders trained across 5 countries; 70+ engineering teams; 15 tools linked on one E/E programme; **[automotive programmes: BlueKei to confirm]** |
| IX2 | Context with digital thread | Heading and lead centred, then a pill switch ("Without a shared model" / "With a digital thread", 44 px tall, selected = navy) above a 400 px panel (radius 20, Line border). **Without**: 7 tool cards scattered and slightly tilted, joined by red dashed lines. **With**: the cards glide (800 ms) into a ring round a navy "System model" box, then blue lines appear one by one. It plays once by itself 1.6 s after coming into view; after that only the switch changes it. One caption under the panel changes with the state | HTML widget (markup from the page, section `Automotive / Context`). Tool names and positions are in `tools/build-pages.mjs` → `ix.thread` |
| IX3 | Challenge explorer | Paper background. Heading, one-line lead "Pick a challenge to see what we do about it." 2 columns 5:8. Left: the 4 challenges as stacked buttons (number, title; selected = navy fill). Right: one card: photo 16:7 on top, then title, problem text, "What we do" with 3 tick lines, and a tinted "What changes" box. Switching zooms the photo in gently and fades the text up (500 to 700 ms). Under 900 px the buttons become a sideways-scrolling row above the card | **Nested Tabs** (vertical, tabs left), one tab per challenge; inside each: Image, Heading, Text, Icon List, and a Text box with the tint background. Arrow keys move between tabs |
| IX4 | Lifecycle V | Heading "Where we help, from requirement to road." 2 columns 7:4 (stacked under 1100 px). Left: a V drawn in navy (draws itself in 1.4 s), 9 numbered circles (40 px) with labels: down the left Stakeholder requirements, System requirements, System architecture, Component design; Build at the base; up the right Component testing, System integration, System verification, Vehicle validation. Dashed Sky lines join each pair across the V. Right: a navy card with the stage group (Define, Design, Build, Verify, Validate), name, what BlueKei does and tag pills (ASPICE process, standard, service). Phones: the V becomes a numbered vertical list with the card underneath | HTML widget (SVG + buttons). Stage texts in `ix.vee` |
| IX5 | Standards map | Paper background. Heading, lead "Pick a standard for a plain-language summary." 2 columns 5:7: left, pill buttons grouped under small labels (Process, Safety, Security, Systems Engineering; selected = Signal Blue fill); right, a white card with group, short name, full name, "What it asks for" and "Where a model helps". Keep the "[Confirm with BlueKei…]" note until BlueKei signs off the list | **Nested Tabs** (horizontal pills, wrap) or HTML widget |
| IX6 | Featured case study | As I7; the three numbers now count up once when in view | Counter widgets in the navy column |

Photos (Unsplash stand-ins, credited in the footer): `ind-auto-variants.jpg` (Lenny Kuhne, jHZ70nRk7Ns, robots welding a car body), `ind-auto-oem.jpg` (Bas Peperzak, tyhpK_QelPo, two engineers with a checklist at a test track), `ind-auto-assess.jpg` (Bharat Vishawakarma, ywxrpjvCbNo, two engineers checking controls inside a test car), `ind-auto-ee.jpg` (Maxim Hopman, s4d_ESS0ylA, testing a fuse and relay box). Swap for BlueKei project photos when available.

To roll out to another industry: add an `ix` block to that industry in `tools/build-pages.mjs` (numbers, thread tools, 4 explorer entries with photos, 9 V stages, standards) and rebuild.

## 8. HyperKube page (`hyperkube/`)

| # | Container | Elementor build |
|---|---|---|
| H1 | Hero | Navy grid hero in 2 columns. Left: pill label "A BlueKei product · Patent pending", H1, paragraph, 2 buttons (Request a demo, Visit hyperkube.systems). Right: HTML widget with the looping diagram (3 documents slide in, the HyperKube box pulses, 4 requirement rows appear with "Traced", "Ambiguous" and "Conflict" tags, and an "Engineer reviews and approves" line). Replace with a product screenshot or short loop video when BlueKei has one. Reduced motion shows it still |
| H2 | The problem | 2 columns, heading and one paragraph |
| H3 | What it does | 3 white cards: Analyse, Assure, Connect, each with a round blue line icon and 3 dash points. Note line linking hyperkube.systems |
| H4 | How it works | Navy. 3 steps on a line (Upload, Review, Decide and baseline), same style as "Our approach" |
| H5 | What changes | 2 × 2 white cards. "Weeks in hours" stays flagged until there is evidence |
| H6 | Built by systems engineers | 2 columns, heading and one paragraph |
| H7 | Request a demo (`#demo`) | Paper background. Copy left, Elementor Pro Form right: Name, Work email, Company, Role, Industry (select), Requirements tool (select), "What do you want to see?" (checkbox chips), notes. Note about not uploading confidential documents. Thank-you message from the doc |
| H8 | FAQs, closing CTA | 3 FAQs with schema. Closing CTA with both buttons |

## 9. Careers page (`careers/`)

| # | Container | Elementor build |
|---|---|---|
| C1 | Hero | Full-width photo, dark overlay, centred: H1, paragraph, "See open roles" (to `#roles`) and "Send us your CV" (to `#cv`). Use a photo from the Team folder once the people shown agree |
| C2 | Facts | One line: Pune and Bengaluru · SE, MBSE and Digital Engineering · Capella, Rhapsody and Sparx EA |
| C3 | What makes BlueKei different | Heading and lead, 2 × 2 cards, then a pull quote in a light panel (1 px Line border all round, radius 16) |
| C4 | Where our work shows up | Navy, 3 columns: talks and events list, partnerships and recognition, a big "10+" projects number. Link to BlueKei in Action |
| C5 | Keep growing | 2 columns: heading and lead left, numbered list right |
| C6 | In their words | 3 story cards (round photo, name and role, time at BlueKei, quote, "A normal week for me" with 3 bullets). Placeholders until BlueKei sends stories |
| C7 | Life at BlueKei | 6 tall photos in a staggered row (3 on tablet, 2 on phones), then the two offices. Placeholders until consent |
| C8 | LinkedIn strip | One line and a "Follow BlueKei on LinkedIn" button |
| C9 | How we hire | 6 steps on a line with numbers (3 per row on tablet, 2 on phones). Placeholder steps |
| C10 | Open roles (`#roles`) | Search box and 4 selects (location, type, experience, category) above the job list. Feed it from the careers portal; JobPosting schema per job page. Shows "We have no open roles right now" with a link to the CV form when empty |
| C11 | Send your CV (`#cv`) | Copy left, Elementor Pro Form right with the fields, helper text, consent checkbox and error messages from the doc. File upload: PDF or Word |
| C12 | FAQs, closing CTA | 6 FAQs, closing CTA with both buttons |

## 10. Resources pages

All four use the navy grid hero (breadcrumbs, H1, paragraph, one button), a Paper section for the list, and the navy closing CTA. Filters are pill buttons in rows with a small label; in Elementor use Loop Grid with taxonomy filters. Each list has an empty-state line from the doc.

| Page | Path | Elementor build |
|---|---|---|
| Case studies | `case-studies/` | Filters: Industry, Service. 3-column cards: tags, result headline, one big number with its label, client line, "Read the story". The 5 proposed case studies are in as placeholders. Case study page layout is in the Resources doc |
| Articles | `articles/` | A navy featured card on top, then filters (Topic, Industry, Type) and 3-column article cards (tag, title, author and read time, "Read the article"). All 21 existing blog posts, papers and talks are listed. LinkedIn follow strip below |
| Training calendar | `services/training/calendar/` | Filter: Format. One row per course date: dates and IST times, course name, format and city, fee, seats left, Register button. Register opens a pop-up form with the course chosen, then online payment. Links to the refund and terms pages |
| BlueKei in Action | `in-action/` | Filter: Type. Masonry grid of photos (3 columns, 2 on tablet, 1 on phones) with a tag and a caption that says what is happening. Placeholders until each photo has the client's written approval |

## 11. Case study and article templates

Build each once as an Elementor Theme Builder **Single** template, then every new case study or article uses it. One filled example of each is in the build.

### Case study (`case-studies/mbse-ee-product-development/`)

| Section | Container | Notes |
|---|---|---|
| Hero | `Case study / Hero` | Pill label (industry · services), H1 = the result, one-line lead, button "Book a discussion". |
| At a glance | `Case study / At a glance` | 6 fields in a 3-column grid (2 on tablet, 1 on phone): client, industry, services, duration, tools and standards, key result. Use ACF fields. |
| The challenge | `Case study / The challenge` | Two columns: H2 left, text right. "Why it mattered" is an H3 inside. |
| What we did | `Case study / What we did` | Navy. 3 to 5 numbered steps, each a title and one sentence. |
| Results | `Case study / Results` | Up to 3 number cards, then "What changed for the team" tick list. |
| Visual | `Case study / Visual` | Diagram: system model in the centre, tool areas around it. Lines draw in, nodes pop in one by one when scrolled into view. Swap for the client's own diagram if approved. |
| Client quote | `Case study / Client quote` | Named quote. Hide the section if there is none. |
| Related | `Case study / Related` | Chip links: industry, service(s), one article. |
| CTA | `Case study / Call to action` | Book a discussion, See all case studies. |

Length 400 to 700 words. `[..]` fields need the client's details and approval.

### Article (`articles/systems-engineering-vs-mbse/`)

| Section | Container | Notes |
|---|---|---|
| Header | `Article / Header` | Breadcrumbs, topic pill, title, author photo, name, role, date, reading time. A 3px blue reading-progress bar runs along the top of the window. |
| Body | `Article / Body` | Two columns on desktop: left sticky "On this page" list (highlights the section you are reading) and Share (LinkedIn, Copy link); right the text column, max 720px. On tablet and phone the contents list hides and Share sits above the text. |
| In the body | | "In short" summary box (2 to 3 sentences), subheadings, optional figure, comparison table (scrolls sideways on phone), Related service box (navy), Key takeaways (3 to 5, numbered), Questions (2 to 3, accordion, with FAQ schema), About the author. |
| Related articles | `Article / Related articles` | 3 cards, same as the Articles list cards. |
| CTA | `Article / Call to action` | Book a discussion. |

Copy is the Drive blog draft as written; the INCOSE Vision line is flagged to update before publishing. Schema: Article, BreadcrumbList, FAQPage.

### Services overview: closing CTA (`Services / Call to action`)
Centred heading, line and two buttons over a full-width photo (`services-close.jpg`) with a 72% navy overlay. Both buttons open the same Elementor Popup with the enquiry form (name, work email, phone, company, topic, message). Each button pre-selects the topic: "A general discussion" or "Readiness Assessment" (in Elementor, use a hidden field or a URL parameter per button).

### Industry pages: case study, insights, closing (all five industries)
- **Methods and standards:** heading full width, centred, on one line from 1200 px (font 26 to 34 px so the longest heading fits); chips centred under it.
- **Featured case study:** photo fills the right column (`ind-*.jpg`); "[Key result]" sits on the photo until real numbers exist. A primary "Read full case study" button plus the "See all case studies" link. Automotive links to its case study page; the others link to the case studies index until their pages exist. If stats exist, they sit in a row under the copy.
- **Related insights:** blog cards with a 3:2 photo on top (`news-blog-1..3.jpg`), slight zoom on hover. In WordPress use the post featured image in the Loop Grid card.
- **Closing call to action:** stacked and centred (heading, text, button) on a photo (`wk-*.jpg`) under a dark veil, the same build as the service pages.

### Headings and intros (all inner pages)
- Section headings (H2) run on one line: the bold part stays inline, it does not drop to its own line. Headings too long for the width wrap with balanced lines (`text-wrap: balance`). Headings in narrow side columns (FAQ, About, Careers) still wrap.
- The intro paragraph under each hero sits on two lines from 1200 px (16 to 18 px, full content width); Implementation and Training have longer intros and take three.
- Centred closing banners allow the heading the full 1240 px width.
- The service pages' client strip is boxed to 1080 px, not full bleed.
