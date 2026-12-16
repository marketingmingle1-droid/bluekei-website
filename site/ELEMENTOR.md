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
| Marker Red | `#FF1F44` | Tiny square marker before kickers only. Never text or buttons |
| Sky | `#8FB0FF` | Kicker and link text on navy |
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
| Kicker | 600 | 100% | 15 px, Signal Blue, red 8 px square before it |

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
| 01 | Home / Hero | Full width, min height 100vh (fills the first screen), content centred vertically, padding 120 px top, 200 px bottom (room for the What's new cards that overlap the video). Background type **Video**: `assets/video/hero-loop.mp4` (12 s seamless loop, no sound), Play once off, Play on mobile on, fallback image `hero-loop-poster.jpg`. Section background charcoal `#111316`. Background overlay: charcoal gradient (`rgba(17,19,22,…)`), darker at the top, bottom and left, so the video keeps its own steel grey (see `.bk-home .hs-hero__media::after`). Add the light sweep with an HTML widget holding `<span class="hs-hero__sweep"></span>` and the sweep CSS. Load `assets/css/home.css` and `assets/js/home.js` on the home page | Header: Astra header builder, sticky, transparent with a charcoal glass bar (`rgba(17,19,22,.38)`, backdrop blur 18 px, 1 px white line at the bottom; darker `.82` once scrolled). Logo white, "Book a discussion" button in Signal Blue. No eyebrow. H1 at 36 to 66 px in two lines: "Turning engineering complexity" / "into **Connected Systems.**" (bold). Text, then 2 Buttons (solid blue, outline white) |
| 02 | Home / What's new | White background, padding 0 top, 96 px bottom, anchor id `news`. 2 columns 4:8. The cards column has a negative top margin (-152 px desktop, -152 px tablet, -116 px phone) and a higher z-index, so about 40% of each card sits over the bottom of the hero video. Left column: 56 px top padding. On tablet and phone the cards come first, the heading after | Left: Heading "What's new **at BlueKei.**", Text, Button (outline navy) "View all news", link "Follow BlueKei on LinkedIn". Right: **Loop Grid** (Pro) of the 3 latest posts (event, blog, training), or 3 × Call to Action: photo on top (190 px), tag and date in small caps, navy title, round arrow. Cards: Paper `#F4F7FC`, 1 px Line border, radius 8. Middle card: white, 1.5 px Signal Blue border, taller (photo 210 px), filled blue arrow. One column on phones |
| 03 | Home / Intro | Boxed, 1 column | Text widget, 20 to 26 px, Navy, max width 920 px. Then 4 × Counter widgets in a row under a thin line (70+ Clients served, 40+ Implementations, 6.5K+ Hours of training, 5 Industries), numbers 36 to 56 px, line icons in deep blue `#1F55E0`, thin dividers between. 2 × 2 on phones |
| 04 | Home / Challenges | Boxed. Heading, then 2 columns | Eyebrow + Heading (bold second half). Left: large pull quote. Right: Text and an Icon List of 4 challenges |
| 05 | Home / Services | Boxed. Split heading row (heading left, lead text right), then 3 columns, no gap | 3 × Call to Action cards (photo on top, tag, title, text, link). Middle card on Signal Blue |
| 06 | Home / Industries | Background `#0B2347`, bottom padding 0. Heading row, then a full-width 720 px stage. Kept from the previous homepage | "Cards opening" stage: the selected industry's photo fills the stage with a dark left-to-right overlay, big title + text + button on the left, the other 4 industries as photo cards on the right (176 × 240, bleeding off the right edge), arrows, progress bar and a big number below. Clicking a card grows it into the background. No Elementor widget does this: paste the section's HTML into an HTML widget and load `home.css` + `home.js`. Closest no-code fallback: Elementor Pro Loop Carousel with one slide per industry. On phones the cards become a sideways-scrolling row under the text |
| 07 | Home / Approach | White, boxed. Heading, then 4 columns | 4 steps (Assess, Pilot, Implement, Train): big number, title, short text. Icon Box or Text widgets |
| 08 | Home / Photo band | Full width, about 60 vh, background photo with dark overlay | One short caption line in white, bottom left |
| 09 | Home / Readiness | Boxed, 2 columns | Image (blue block offset behind it), Eyebrow, Heading, Text, Icon List (check icons), Button |
| 10 | Home / Case studies | Boxed. Split heading row, then grid: 1 big card + 2 small | Call to Action cards with photo, industry and client line, title. Anchor id `cases` |
| 11 | Home / Testimonials | Boxed, 2 columns | 2 × Testimonial widgets (quote, name, role, company) |
| 12 | Home / Perspectives | White, boxed. Heading row with button, then 2 columns | Left: featured post (big image, tag, title). Right: list of 4 posts with small image, tag and title. Loop Grid with 2 templates, or Posts widget |
| 13 | Home / HyperKube | Navy to Deep gradient, 2 columns | Heading, Text, Icon List, Button. Right: Image widget with the real HyperKube screenshot |
| 14 | Home / FAQs | Boxed, 2 columns 4:8 | Heading. **Accordion** widget, + / − icons in Signal Blue. Also add FAQ schema (Rank Math or Yoast) |
| 15 | Home / Contact | Navy, 2 columns | Left: Heading, Text, Image. Right: **Form** widget (Pro) on white, radius 8: service chips, Name, Work email, Company, Industry (select), Message. Actions After Submit: Email + Collect Submissions |
| 16 | Footer | Night `#071631` | Astra footer builder or an Elementor footer template: logo, line, address, link columns, legal links, photo credits |

Section numbers (`.hs-num`) are in the HTML but hidden. Leave them out in Elementor.

## 3. Motion (keep it subtle)

- Home hero video: a 12 s loop fades in over its poster once playing. It pauses when the hero is off screen, and is not loaded for visitors who reduce motion or have data saver on. Elementor's own background video does not do this; use the HTML in `index.html` and `home.js` if you want the same behaviour.
- Home hero light sweep: a soft white light band crosses the hero every 9 s (CSS only, off for reduced motion).
- Home hero: text rises once on load (Elementor Entrance Animation "Fade In Up", delays 0 / 80 / 160 ms). No autoplay, no thumbnails.
- What's new cards: rise in one after another on load (delays 250 / 340 / 430 ms). On hover a card lifts 4 px, its border darkens, the photo zooms to 1.04 and the round arrow fills navy and moves 2 px.
- Other cards: photos zoom to 1.04 on hover, link arrows move 3 px. All in `home.css`, copy the hover rules into Site Settings › Custom CSS.
- Industries: clicking a card grows it to fill the stage (600 ms, View Transitions API). Browsers without it, and visitors who reduce motion, get a simple fade.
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
- Confirm the "5 Industries" figure in the hero stats
- HyperKube product screenshot or short video
- Their own photos to replace every stand-in in `assets/img/stock/`

## 5. Service pages

Pages: `services/index.html` (overview), `services/systems-engineering-consulting/`, `services/implementation/`, `services/training/`. They are generated from one script so copy stays in one place: edit `tools/build-pages.mjs`, then run `node tools/build-pages.mjs` from `site/`. Do not hand-edit the generated HTML.

All four pages reuse the homepage header, footer, buttons and FAQ. Save these as Elementor templates once and drop them into each page:

| Template | Used on | Elementor build |
|---|---|---|
| Page hero | all 4 | Navy grid background. Breadcrumbs (Rank Math or Yoast breadcrumb widget), two-tone Heading, Text, Buttons. Right: "Where this service sits" box, an Icon List with the current service marked "You are here" (set per page) |
| Who it's for | 3 service pages | Heading left, 2-column Icon List with chevron bullets |
| What you get | 3 service pages | 2 columns 5:7. Right: numbered list (Icon List with numbers, or Text Editor with an ordered list) |
| Areas of focus | Consulting, Implementation | 3-column grid of Icon Box widgets, white cards, 1 px Line border |
| How it runs | 3 service pages | Navy. 4 steps in a row with a connecting line (HTML widget, or 4 Icon Boxes). Text below for typical duration |
| Proof | 3 service pages | Two dashed placeholder cards (case study 7, testimonial 5). Replace with the real case study card and Testimonial widget when ready |
| Related pages | all 4 | 3 columns of Button widgets styled as outline chips |
| Closing CTA | all 4 | Navy, heading left, buttons right |
| Overview: which service | overview | Table or 2-column rows: situation quote left, linked service right |
| Training: courses | training | One block per track: heading + 2-column grid of cards. Each card: title, text, small table (Duration, For, Group size). Add the calendar link once it exists |

Service schema and FAQ schema are in each page's `<head>` as JSON-LD. In WordPress, let Rank Math or Yoast output these instead, and confirm the domain (`https://bluekei.com/` is a guess).

## 6. About page

`about/index.html`, built by the same script (`tools/build-pages.mjs`). Copy source: the "BlueKei - About Us Page Content" doc (11 Dec).

| Section | Elementor build |
|---|---|
| Hero | Page hero template, with an Image widget on the right instead of the service path |
| Who we are | 2 columns 4:7. Right: Text Editor + 3 Counter widgets (70+, 40+, 6.5K+) |
| Why we exist | Navy. 2 columns: label + large text for Vision and Mission. Wording is proposed, needs BlueKei's approval |
| What guides our work | 5 Icon Boxes, 3 + 2 centred |
| Our journey | Tint background, centred heading. **Arc timeline**: the years sit on a large dotted arc; clicking a year (or the arrows, arrow keys, or a swipe) turns the arc so that year moves to the top, with the big year, its milestones and three photos underneath (chosen year in colour, neighbours in grey). No Elementor widget does this: HTML widget + `bluekei.css` / `bluekei.js`. Plays on its own (next year every 5 s, `data-autoplay="5000"`, loops), with a pause/play button whose ring fills while waiting. Pauses on mouse hover, keyboard focus, when off screen or the tab is hidden; off for visitors who reduce motion. Photos are `assets/img/stock/tl-YEAR.jpg` stand-ins |
| Our team | **Leadership spotlight**: one director at a time (big name, role, line, bio, LinkedIn, portrait fading in from the right), arrows, and a strip of avatar tabs below. **Principal consultants and Advisors**: rows of tall photo cards; the open one is wide and in colour with name, area and line, the others are narrow and grey with the name running up a navy tab. Opens on hover, focus or tap. On phones the cards stack and open downwards. No Elementor widget does either: HTML widget + `bluekei.css` / `bluekei.js`. Photos are `assets/img/stock/team-01.jpg` to `team-11.jpg` (directors 01 to 03, consultants 04 to 08, advisors 09 to 11), each tagged "Stand-in photo": delete the `.bk-standin` tags when the real headshots go in |
| Recognition, Partners | 2 cards that open a pop-up. Elementor Pro: Popup Builder, triggered by the card's button. Free: the native `<dialog>` in the HTML widget plus `bluekei.js` |
| What we do, Our expertise, Industries | Reuse the service cards, numbered list and chip links from the service pages |
| Closing | Closing CTA template |

Schema in the page: AboutPage, Organization (founded 2020-05), one Person per director, BreadcrumbList. Let Rank Math or Yoast output these in WordPress.

Service page placeholders still to fill: engagement lengths, reply time, the hands-on percentage and trainer credentials on Training, which courses are confirmed (anything marked `[To confirm]`), real case studies and testimonials for each service.

Open decisions from the 12 Dec call that affect this page: five industries (this build uses five), which three case studies go live, and whether the testimonials section is added.
