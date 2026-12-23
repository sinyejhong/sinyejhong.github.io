# ASI² LAB — Lab & Personal Website

Official website of **ASI² Lab** — *Autonomous Systems and Intelligent Interaction Laboratory* (自主系統與智慧互動實驗室), directed by **Dr. Sin-Ye Jhong (鍾昕燁)** at the Graduate Institute of Intelligent Manufacturing Technology (GIMT), National Taiwan University of Science and Technology (NTUST).

🔗 **Live site:** <https://sinyejhong.github.io>

---

## About the Lab

ASI² Lab conducts research at the intersection of **computer vision**, **deep learning**, and **embodied AI**, with a focus on building reliable autonomous systems for real-world deployment in smart manufacturing, mobility, and healthcare.

### Research Pillars

- 🛰️ **Resilient Perception & Multimodal Fusion for Autonomous Systems** — All-weather autonomy through LiDAR / Radar / Camera / Thermal / DVS fusion; 2D/3D object detection; ADAS, V2X, and UAV perception.
- 🔍 **Intelligent Visual Inspection & Human-Centric AIoT** — Industrial defect inspection, medical imaging, biometrics, edge–cloud collaboration, and generative defect synthesis (Diffusion-based).
- 🤖 **Embodied Intelligence & Generative Robotics** — Vision-Language Navigation (VLN), end-to-end Vision-Language-Action (VLA) models, LLM-based multi-agent cooperation, and language-driven proactive safety.

### Director

**Dr. Sin-Ye Jhong (鍾昕燁)** received his Ph.D. in Engineering Science from National Cheng Kung University (NCKU) in 2024, served as a Visiting Scholar at the University of South Florida (USF) supported by the NSTC 千里馬計畫, and is currently Assistant Professor at GIMT, NTUST. He is the recipient of **four Best Ph.D. Thesis Awards** (IEEE Tainan Section, IET Taipei Local Network, 中華民國系統學會, 中華民國消費電子學會, 2025) and serves as PI on NSTC and industry projects spanning autonomous mobile robots and industrial AI.

📬 [Email](mailto:sinyejhong@mail.ntust.edu.tw) · [Google Scholar](https://scholar.google.com/citations?user=0aR6RcIAAAAJ) · [ORCID](https://orcid.org/0000-0003-4481-1633) · [LinkedIn](https://www.linkedin.com/in/sin-ye-jhong-864593128) · [Faculty Profile](https://innc.ntust.edu.tw/p/405-1111-137656,c11515.php?Lang=zh-tw)

---

## Tech Stack

| Layer        | Technology                                       |
| :----------- | :----------------------------------------------- |
| Framework    | [Astro 5](https://astro.build/) (static site)    |
| UI           | Astro components + [Tailwind CSS 4](https://tailwindcss.com/) |
| Content      | JSON-driven (`src/data/`)                        |
| Hosting      | GitHub Pages                                     |

## Project Structure

```text
src/
├── components/    # Cards (ProjectCard, AwardCard, MemberCard, ...), page pieces (PageHero, FilterBar,
│   │              #   FilterButton, YearHeader, ServicePanel, SectionNav, NextSteps, Hl), Icon, Lightbox,
│   │              #   NewsCarousel
│   └── i18n/      # LangText, LangBlock, LanguageToggle
├── data/          # JSON content (see "Updating Content")
├── i18n/          # Language config, UI dictionary and contact details (ui.ts), date formatting (format.ts)
├── layouts/       # Shared BaseLayout
├── pages/         # Routes: about, research, projects, publications, awards, members, ...
├── scripts/       # Client-side scripts: language toggle (i18n.ts), filter tabs (filterTabs.ts),
│                  #   image lightbox (lightbox.ts)
├── styles/        # Global styles
└── utils/         # Build-time helpers: icon registry (icons.ts), research pillars (pillars.ts),
                   #   image sizes and cover thumbnails (imageSize.ts), data checks (checkData.ts),
                   #   the Awards page's first year (awards.ts)
public/
├── images/        # News, member, partner, and research photos
├── fonts/         # The Chinese font: Noto Serif TC cut to the site's characters
├── thumbs/        # Card-cover thumbnails, made on dev and build (not in git)
├── videos/        # Hero background video
└── document/      # CV and supporting documents (PDF)
```

## Local Development

```sh
npm install
npm run dev      # → http://localhost:4321
npm run build    # → ./dist/
npm run preview  # preview production build
```

## Updating Content

Most content is data-driven. Edit the JSON files under `src/data/` and the site rebuilds automatically.

| File                          | Purpose                                                                             |
| :---------------------------- | :---------------------------------------------------------------------------------- |
| `src/data/news.json`          | Home-page "Awards & Highlights" carousel (team awards, honors, milestones)          |
| `src/data/engagements.json`   | Home-page "Talks & Engagements" carousel (talks, session chairs, thesis committees, visits, editorial service) |
| `src/data/awards.json`        | About's Honors & Awards and the Lab & Student Awards page (`merit` / `paper` / `competition` / `student_merit`) |
| `src/data/publications.json`  | Publication list                                                                    |
| `src/data/projects.json`      | Industry, government, and university projects                                       |
| `src/data/partners.json`      | "Our Partners" logo strip above the filter tabs (Projects page)                     |
| `src/data/research.json`      | Research pillars: the Home-page cards and the Research page                         |
| `src/data/career.json`        | About page: Education and Work Experience                                           |
| `src/data/service.json`       | About page: reviewer & editorial service, memberships, thesis committees, conference organization, invited talks |
| `src/data/teaching.json`      | Courses (Teaching page)                                                             |
| `src/data/joinus.json`        | Join Us page: "Why Join", "Open Positions" and "What We're Looking For"             |
| `src/data/members.json`       | Director and current members                                                        |
| `src/data/gallery.json`       | Lab Gallery (Members page)                                                          |

Use trailing slashes on internal page links (`/about/`, `/about/#pa-talks`). Set `<img>` dimensions at build time with `getImageSize()` from `src/utils/imageSize.ts` instead of hard-coding `width` and `height`. Award and gallery dialog IDs use `award-<id>` and `gallery-<id>`, so keep the data IDs unique in `awards.json` and `gallery.json`. `NewsCarousel.astro` uses one processed `<script>` that reads `data-carousel-id`, `data-total-pages` and `data-eager-pages` (the pages whose covers load at once, which are also the pages the auto-cycle shows). Do not add an `import`, `define:vars` or a `lang` attribute to that script (it must stay inline).

The biography in `src/pages/about.astro` is still written in the page (highlighted words use `<Hl>`). The numbers in it (papers, paper awards, competition awards, patents) and the competition results it lists are written by hand: when a patent, a paper award or a competition result is added, update them in both languages. A talk, session chair, thesis committee or editorial service that has photos for a Home-page card goes into **both** `engagements.json` (the Home carousel) and `service.json` (the About page: talks, session chairs and thesis committees in `activities`, editorial and reviewer service in `reviewer`); update the two together.

Drop image files into `public/images/<section>/` and reference them as `/images/<section>/<file>` (without `public`). `getImageSize()` reads only files under `public/images/`, so every image path, `logo` included, must start with `/images/`; any other path gets no `width` / `height` (the build only prints a warning) and may not load.

Files in `public/images/` go online exactly as they are: the build does not resize or recompress them. Save a new image at 2–3 times the size it is shown at, never the camera original: about 270 px on the short side for a member photo (shown in a 90 px circle), about 480 px on the long side for a partner or university logo (PNG with a transparent background), and about 680 px wide for the director's photo on the About page (`members/sinyejhong.jpg`). Two files are reduced copies of another image: `members/sinyejhong2-card.jpg` (530 × 707, the director's card on the Members page) of `members/sinyejhong2.jpg`, and `Logo2-watermark.png` (1024 × 296, the Join Us watermark) of `Logo2.png`. When you replace one of those originals, make its copy again at the same size.

Card covers are the one exception, and it needs no work: for the first image of every item in `news.json`, `engagements.json`, `gallery.json` and `awards.json`, `astro dev` and `astro build` write a smaller WebP copy to `public/thumbs/` (same path plus `.webp`; not in git), and the Home carousel, gallery and award cards show it (`thumbOf()` in `src/utils/imageSize.ts`). The detail view and the lightboxes still open the original; until it has loaded, a lightbox shows the cover's copy in the first photo's place. A cover without a copy (another format, a copy that would not be smaller, or an image added while `astro dev` runs; that one gets its copy on the next start) shows the original. `public/thumbs/` is a build product: it can be deleted at any time and is made again on the next `astro dev` or `astro build`. The size (`.resize`) and quality (`.webp`) are set in `coverThumbs()` in `astro.config.mjs`; after changing them, delete `public/thumbs/`, because a copy that is already there is not made again.

### Rules of the data files

JSON cannot hold comments, so the rules the pages rely on are listed here. A `_zh` field is optional; without it (or when it is `""` or only spaces) the English text shows in both languages.

A file is shown in its own order, newest entry first, so a new entry goes at the top. `service.json`, `projects.json`, `publications.json`, `awards.json` and `members.json` have rules of their own, below. `partners.json`, `research.json`, `career.json` and `joinus.json` go by place, not by date: put an entry where it should appear.

For `service.json`, `teaching.json`, `projects.json`, `partners.json`, `research.json`, `career.json` and `joinus.json` the build checks every entry and stops with a message naming the file and the entry (a project by its `id`; any other entry, or a project without `id`, by its position counted from 0) when:

- a required field is missing (`missing role`) or empty (`venue is empty`: `""`, only spaces, `null` or `[]`);
- `tags`, `keywords`, `topics` or `partners` is not a list `[…]`, or `tags` / `keywords` has an empty item;
- an optional `_zh` field is filled but its English field is not (`description_zh` without `description`): fill in the English as well;
- a field is not one the page reads (a typo, or a field of another kind of entry);
- a value is not one of those allowed below.

An optional field that is `""` or only spaces counts as left out: a blank `url` gives no link, a blank `_zh` the English text. A field whose name starts with `_` (e.g. `"_note": "grant number to follow"`) is a private note: the build accepts it and no page shows it. This holds in these seven files. The other six have no field check: an extra field or a misspelt optional one (with or without `_`) is not reported and simply not shown, while a missing or misspelt `text` or `date` (`news.json`, `engagements.json`), `category` (`awards.json`), `authors` or `type` (`publications.json`) or `images` (`gallery.json`) stops the build with a JavaScript error that does not name the entry.

#### `service.json`

Three lists: `reviewer`, `memberships` and `activities`. To add an entry, copy one of the same kind, change the values and put it **first among the entries of its category** (newest first); reviewer and membership entries go where they should appear. The journals of `reviewer` have a set order: IEEE and ACM Transactions first, then the other journals, each of the two groups by JCR rank, best first (the JIF percentile of the journal's best category in the newest JCR year; last sorted with JCR 2025). Look up the rank of a journal before adding it. The page adds all punctuation: do not put quotes around `title` or `session`, brackets around `note`, or a trailing comma after `role`. The counts on the tab buttons are worked out at build time.

| List / `category` | Required | Optional |
| :-- | :-- | :-- |
| `reviewer`, `category` `journal` or `conference` | `role` (e.g. `Reviewer`), `venue` | `role_zh`, `venue_zh` |
| `memberships` (no category) | `role` (e.g. `Member`), `org` | `role_zh`, `org_zh` |
| `activities`, `thesis` (thesis committee) | `date` (`YYYY.MM.DD`), `role`, `org` | `role_zh`, `org_zh`, `note`, `note_zh`, `url` |
| `activities`, `conference` (conference organization) | `date` (`YYYY`), `role`, `venue` | `role_zh`, `venue_zh`, `session`, `session_zh`, `note`, `note_zh`, `url` |
| `activities`, `talks` (invited talks) | `date` (`YYYY`), `title`, `org` | `title_zh`, `org_zh`, `note`, `note_zh`, `url` |

`talks` stays plural (the deep link is `/about/#pa-talks`). `date` is shown as written. A `note` (e.g. an award) appears in brackets after the entry; with a `url` the whole entry links out.

#### `teaching.json`

One object per course, shown in file order: newest semester first, a new course at the top (copy a course, then change the values). Required: `code`, `name`, `level`, `semester`; optional: `name_zh`, `level_zh`, `semester_zh`, `description`, `description_zh`, `tags`. A `level` of exactly `Graduate` gets the purple badge, any other value the blue one. `tags` is a list of English keywords (`["Embodied AI", "Robot Learning"]`), each shown as `#tag`; without `tags` (or with `[]`) the row is left out.

#### `projects.json`

Required: `id`, `title`, `funder`, `duration`, `role`, `type`; optional: `funder_zh`, `role_zh`, `description`, `description_zh`, `pillar`, `logo`, `status`. `title` is one field (no `title_zh`). By convention a new project takes the next `id`, and the file is kept in the order the page shows (latest end first, then latest start), so a new project goes where its `duration` puts it; the page sorts anyway.
- Ongoing / completed is worked out from `duration` against the current year and month in Taiwan time (`Asia/Taipei`) at build time; the `status` field is not read.
- `duration` is `"YYYY.MM - YYYY.MM"`, `"YYYY.MM - Present"` or `"YYYY.MM"` (the dash may be `-` or `–`, spaces optional; months `1`–`12`, with or without a leading zero; `Present` in any case). The start may not be later than the end, and a dash needs an end after it (`"2025.03 - "` fails). `Present` or no end means ongoing, sorted first.
- `type` is `industry`, `government` or `university` (the stats, the filter tabs and the badge use it); `pillar`, if given, is a key of `src/utils/pillars.ts` (the watermark). `logo` is a path starting with `/images/` (e.g. `/images/Logo/NSTC.png`); without `logo` the funder shows with a 🏢 icon.

#### `publications.json`

Its fields are not checked by the build.
- Order: the page sorts by `year` only, newest first, and keeps the file order within a year. The file is grouped by `type` (journal, then conference, then patent), each group newest first by the date in `venueDetail`: for a journal article the last month given, for a conference paper the first day of the conference (its month, when no day is given), for a patent the day of the grant. A new publication goes where its date puts it, usually first in its group.
- `type` is `journal`, `conference` or `patent`; `researchArea` is `perception`, `aiot` or `embodied` (a pillar key — `inspection`, `robotics` — works too). A misspelt `researchArea` stops nothing: the publication shows without the pillar watermark, only under "All pillars" on Publications, and is left out of the "Related publications (n)" counts on Research.
- `badges` are shown as written (the same in both languages) and coloured by their text: exactly `SCI`, `ESCI`, `Top Tier` or `Industry Collaboration`; containing `Q1`, `Q2`, `Q3` or `Q4` (`CiteScore Rank: Q1`), `Best Paper Award`, `Best Student Paper Award` or `Presentation Award`; or starting with `IF:` (`PublicationItem.astro`); any other badge has no colour.
- `highlight: true` gives the card a yellow border and background and a “★ Featured” badge. `link` makes the title a link, except `"#"`, which leaves it plain text; `doi` adds a line “DOI: …” linking to `https://doi.org/<doi>`. In `authors` the PI is highlighted wherever a name contains `S.-Y. Jhong`, `鍾昕燁` or `钟昕烨`; a `*` in a name is shown as written and dropped in the JSON-LD. The search box looks in the title, the authors, `venue`, `venueDetail`, the year, the badges and the DOI. `id` is not read.

#### `awards.json`

Its fields are not checked by the build. One file for two pages:
- About lists every award except `student_merit`, as title · event.
- The Awards page shows the awards from 2025 on: every `student_merit`, `paper` and `competition` award, and a `merit` award only with `"lab": true`. The year is `awardsSince` in `src/utils/awards.ts`: the page's filter and its hero's “(2025 - Present)” / “（2025 - 至今）” read it, and so does Home's award count (which adds the `student_merit` awards from that year on).
- `"lab": true` marks an honor of the lab as a whole, not the PI's own. About's list gives it an “ASI² Lab” tag after the event.
- `description` / `description_zh` (optional) and `images` show only on the Awards page, so an award that page leaves out has no description; a card without one has no description line. By convention a conference paper award's description is the paper's title (in straight quotes; in 「」 in the Chinese field; when the title is in Chinese, `description` holds a short English summary instead, because it is set in italics) and a competition award's is the category and the place (“First Prize in the Graduate Student category”).
- `images` is optional and gives the card its thumbnail and image dialog. A single image is labelled “Certificate” / 「獎狀」, so it must be the certificate, not a photo. Two or more are counted and called images (“View 3 images”); put the certificate first, because the first image is the card's cover.
- Order: sorted like `publications.json`, by `year` only. The file is grouped by `category` (now `merit`, `paper`, `competition`), each group newest first.

#### `news.json` / `engagements.json`

Their fields are not checked by the build, but a `date` that is not a valid `YYYY-MM-DD` fails it. An item has `text` and `date` and may have:
- `text_zh`, and `images`: the first is the card's cover, the detail view shows them all. For the cover only, `coverPosition` is a CSS `object-position` value such as `"center 40%"` (default: centred), and `coverFit: "contain"` shows the whole image (e.g. a logo) instead of cropping it.
- `pillar`, a key of `pillars` in `src/utils/pillars.ts` (`aiot` and `embodied`, the names `researchArea` uses for `inspection` and `robotics`, work too): the watermark in the card's corner, its link, and the label in the detail view. An unrecognised value gives no watermark, and the detail view shows the value itself.
- Marks, each with a `_zh` twin for `text_zh` (without the twin the English marks are tried on the Chinese text): `links` (`{ "label": "url" }`, opened in a new tab), `emphasis` (a list of texts set in bold) and `highlights` (a list of texts set in the accent colour). A mark must be written exactly as in the text and is set at its first occurrence. One that is not found, or that overlaps a mark set before it (links first, then `emphasis`, then `highlights`, each in the order written), is left out without a message: a link whose label is not in the text simply disappears (`highlightText()` in `src/components/NewsCarousel.astro`).

#### `gallery.json`

Its fields are not checked by the build, but an empty `images` list or a `date` that is filled in and is not a valid `YYYY-MM-DD` fails it; without `date` (or with `""` or `null`) the card shows no date. An item has `id`, `title`, `description`, `category` and `images` (the first is the card's cover, the dialog shows them all), and may have `title_zh`, `description_zh` and `date` (`YYYY-MM-DD`: the date tile on the cover and the date under the title).
- What goes in: team awards with photos of the ceremony or the booth, competitions, papers presented at a conference, visits, lab events and equipment. An activity whose only images are certificates stays in `news.json` / `awards.json`.
- `category` is `Activity` or `Equipment`, the two tabs and their badges (`GalleryCard.astro`, `members.astro`); another value keeps its name on the badge, looks like Activity and shows only under "All".
- The card shows two lines of the title (`line-clamp-2`) and, on hover, two of the description; the dialog shows both in full. Where the cards are narrowest (windows about 320, 640 and 1024 px wide) two lines hold about 48 characters in English or 25 in Chinese: look at a longer title at those widths.

#### `members.json`

Its fields are not checked by the build, and a missing or misspelt one does not stop it: the card lacks that text, photo or link (a wrong `photo` path only prints a warning), and without `name` the accessible name of a card that is a link starts with “undefined”. An entry has `name`, `photo`, `role` / `role_zh`, `email` and `status`: the entry with `status` `director` heads the page, then come the `current` members in file order; an entry with another `status`, or none, is not shown.
- A current member's `research_group` gives the card its research pillar by the words it contains, case ignored (`groupPillar()` in `src/utils/pillars.ts`): `perception` or `driving` → `perception`, else `inspection`, `aiot` or `smart` → `inspection`, else `embodied` or `robot` → `robotics`. The pillar gives the card its watermark and hover colours and makes the whole card a link to the pillar on Research; with none of these words the card is plain and not a link.
- The director's card ignores `research_group` (it has a star and links to About) and alone shows `affiliations` / `affiliations_zh` (one line per item, the Chinese one at the same position) and `links`, each with `label`, `url`, an optional `label_zh` (without it the English label shows in both languages) and `icon`: `scholar`, `university` or `id-card` (left out: an external-link icon; any other value: no icon).
- A current member may also have `coadvisor` / `coadvisor_zh`, a small badge above the name (no entry has one now). `id`, `topic`, `topic_zh` and `research_group_zh` are shown nowhere.

#### `partners.json`

One object per group of "Our Partners" (the strip above the filter tabs: from 768 px wide each group's `emoji` and `title` / `title_zh` stand above its logos; phones show the logos four to a row without the group titles): `title` (required), `title_zh`, `emoji` (optional) and `partners`. Each partner has `name` (tooltip and alt text, English only) and `logo` (`/images/Logo/<file>`, the file placed in `public/images/Logo/`; its size is read at build time), and optionally `url`; without `url` the logo is shown but is not a link. To add a partner, add an object to that group's `partners`. The strip fits today's eight logos in one row from 768 px wide; a ninth wraps a group to a second row at 768 px and from 1280 px (the strip grows by about 80 px), so look at the page at those widths after adding one.

#### `research.json`

One object per research pillar, in display order (Research Pillar 01, 02, 03). Required: `id`, `title`, `overview`, `image`, `topics` (each with `title` and `description`, plus optional `title_zh`, `description_zh`); optional: `title_zh`, `overview_zh`, `keywords` (a list of English tags for "Key Technologies"; without them the block is left out). `id` must be one of the research pillars in `researchPillarKeys` of `src/utils/pillars.ts` (`perception`, `inspection`, `robotics`); each has an entry in `pillars` there (icon, link, colour on the Home page) and in `themes` of `src/pages/research.astro` (the page's colours; the type of `themes` asks for one per key); the page's menu shows the pillar's `label` / `labelZh` of `pillars.ts`. `id` is also the anchor `/research/#id` and the pillar tab `/publications/#id` (the Research page links there, with the counts of the publications and the projects of the pillar). A new pillar therefore needs `pillars` and `researchPillarKeys` in `pillars.ts`, `themes` and `research.json`.

#### `joinus.json`

The three card groups of the Join Us page, each shown in file order: `benefits` ("Why Join": `icon`, `color`, `title`, `text`), `positions` ("Open Positions": `icon`, `title`, `text` and `tags`, each tag with `color` and `text`) and `requirements` ("What We're Looking For": `title` and `items`, each item with `text`). These fields are required, `tags` and `items` are lists `[{ … }]`, and every `title` and `text` may have a `_zh` (no other field is accepted). `icon` is a name from `src/utils/icons.ts` (an unknown name fails the build, naming the icon); `color` is the Tailwind classes of the icon or tag: copy those of a neighbouring entry, because a misspelt class is not reported (the colour is just missing). The contact details, addresses and the map stay in the page and in `src/i18n/ui.ts`.

#### `career.json`

The About page's Education and Work Experience cards: two lists, `education` and `experience`, each shown in file order (put a new entry where it should appear; copy one, then change the values). One entry is one card (the props of `TimelineCard`). Required: `title`, `organization`, `period`, `location`, `iconType`; optional: `title_zh`, `organization_zh`, `organizationUrl`, `period_zh`, `location_zh`, `department`, `department_zh`, `certificateUrl`, `certificateLabel`, `certificateLabel_zh`, `watermarkLogo`, `watermarkBottom`, `watermarkRight`.
- `iconType` picks the icon and the colours (`types` in `src/components/TimelineCard.astro`): `phd`, `masters`, `bachelors`, `professor`, `research`, `visiting`, `industry` or `leadership`; any other value fails the build.
- `period` is shown as written (`"2019 - 2024"`, `"2025"`); one containing `Present` (any case, e.g. `"2025 - Present"`) is a current position and gets the "Current" badge. Its Chinese goes in `period_zh` (`"2025 - 至今"`).
- `organizationUrl` makes the organization a link. `certificateUrl` (a file in `public/document/`, e.g. `/document/<file>.pdf`) adds a small document link after the title, labelled `certificateLabel` / `certificateLabel_zh` (default "Certificate" / "證明文件").
- `watermarkLogo` is the faint logo in the card's bottom right corner, an image path as described above (`/images/Logo/<file>`); a path not starting with `/images/` fails the build. Without it the card has no logo. `watermarkBottom` / `watermarkRight` move the logo from its default place, `0.5rem` from the bottom and right edges (CSS lengths such as `"0.25rem"`).

### Shared components and conventions

- **`Icon`** (`src/components/Icon.astro`, paths in `src/utils/icons.ts`): `<Icon name="mail" class="w-4 h-4" />`; `sw` sets the stroke width (default 2). A new icon is one more entry in `icons.ts`; an unknown name fails the build.
- **`LangText`** (`src/components/i18n/`): `<LangText k="nav.home" />` for a string of the dictionary `src/i18n/ui.ts`, or `<LangText en={…} zh={…} />`; without `zh` (or with `""` or only spaces) only the English is written. Text with markup (links, bold) uses `LangBlock` with `en` / `zh` slots. Where the English is set in italics, the Chinese stays upright (its fonts have no italics, so the browser would slant the characters): add `*:data-lang-zh:not-italic` next to `italic`, as on the award descriptions and the Teaching quote. It only reaches the `zh` text: keep Chinese characters out of the English of such a string, and give it a `zh`. The page language is switched in the browser (`html[data-lang]`); both languages are in the HTML.
- **Chinese font** (`src/styles/global.css`, `public/fonts/`): Chinese mode sets its Chinese text in Noto Serif TC (SIL Open Font License 1.1) from one file of the site's own, `public/fonts/noto-serif-tc-site.woff2` (family `Noto Serif TC Site`, first in `--font-cjk`): the characters of the built pages, cut from Noto Serif TC 2.003 with its weight axis, OpenType features and name table. `public/fonts/OFL.txt` goes with it: the licence asks for the copyright notice and the licence with every copy.
  - Google Fonts' `Noto Serif TC` (the `<link>` in `BaseLayout`) comes next in the list, so a character missing from the file still shows: the browser fetches the Google file that holds it. A switch to Chinese asks for the site's file first (`applyLanguage()` in `src/scripts/i18n.ts`), or Firefox fetches Google's files while it downloads.
  - Cutting the file again is optional, worth it when new text brings many new characters. The source is `NotoSerifTC[wght].ttf` of Google Fonts' repository, <https://github.com/google/fonts/tree/main/ofl/notoseriftc> (sha256 `0077e18f57c6908f4a000969880940bdb0dad057c0e8d98b49dc364c3d1b09c6`, version string `Version 2.003-H1;hotconv 1.1.1;makeotfexe 2.6.0`). It takes a Python with fontTools and `brotli` or `brotlicffi` (the shipped file was cut with fontTools 4.63; 4.25 drops the font's BASE table). After `npm run build`, in Git Bash:

    ```sh
    # the characters of the built pages, in chars.txt
    node -e 'const fs=require("fs"),s=new Set;for(const f of fs.readdirSync("dist",{recursive:true}))if(/\.(html|js)$/.test(f))for(const c of fs.readFileSync("dist/"+f,"utf8"))if(c>"~")s.add(c);fs.writeFileSync("chars.txt",[...s].join(""))'
    python -m fontTools.subset "path/to/NotoSerifTC[wght].ttf" --text-file=chars.txt --layout-features='*' --name-IDs='*' --flavor=woff2 --output-file=public/fonts/noto-serif-tc-site.woff2
    rm chars.txt
    ```

  - To check, open each page in Chinese on its own, with the cache off, scroll it to its end and look in the browser's network panel for files from `fonts.gstatic.com/s/notoseriftc/`. Expected (Chrome, 2026-12-23): none, except four on Publications (检, 测, 烨, 贤 in one patent's title and inventors) and one each on About and Projects (the variation selector U+FE0F after 🏛), as the 2.003 source has none of these five.
- **`Lightbox`**: the image dialog of awards and gallery items; the element that opens it has `data-lightbox="<dialog id>"`. A page that uses it must load the listeners in its own `<script>` with `import "../scripts/lightbox";` (as `awards.astro` and `members.astro` do). With two or more images, each is labelled “1 / n” (hidden from screen readers: the alt text says it).
- **`PageHero`**: the page header of every page except Home, About and 404 (title, subtitle, optional counter box). The subtitle's lines are balanced (`text-balance`), so no word or character is left alone on its last line.
- **`FilterBar`**, **`FilterButton`** and **`src/scripts/filterTabs.ts`**: the filter tabs (Awards, Projects, Publications, About, the Members gallery). Counts on the buttons are worked out at build time; `initFilterTabs()` switches the active tab and `showMatching()` shows the matching items. A visitor's own click on a tab in a filter bar (on Publications also typing in the search box or clearing it) leaves the page where it is, except that a list whose start was up under the stuck bar comes back to 20 px below it, or as near as a page made too short allows (`land()`: it notes both places before the change, because the browser's scroll anchoring moves the page with a card that stays: a page that is to stay is set back after the change, and the way to a list's start sets out from where the anchoring left the page, or from the old place if that is above the start); clicks made by the script (from the hash) never scroll. Clearing the search also puts the focus back in the search box, which can scroll the page to bring the box into view. On Projects and Awards the bar and the list share a wrapper, so from 768 px wide the bar sticks only while the list is on screen and leaves with it instead of covering "Continue exploring"; `land()` reckons with the bar where it sticks, not where the end of the wrapper has pushed it. `initFacets()` runs several rows of tabs over one list (Publications: type and research pillar, together with the search): each tab counts what it would show (one that would show nothing looks lighter, `data-empty`, unless it is the chosen one), and the choices other than "All" stay in the address, `#journal`, `#perception` or `#conference&robotics` (any order), so `/publications/#<pillar id>` opens with that pillar's tab. A later change of the hash (Back, Forward, the address bar) selects the tabs it names; a row it does not name goes back to "All", as do both rows without a hash, and a hash naming no tab (the skip link's `#main-content`) changes nothing. `/publications/` opened with tabs in the address (a link, the address bar) starts with the filter bar right under the header (phones: its two rows of tabs). Back, Forward and a reload keep the place left and the search: Publications stores the place in `history.state` on `pagehide`; on `pageshow` it applies the text the browser put back in the search box and sets the place again, because Chrome puts the page back before the tabs filter the list (and the text back only after `load`).
- **`NextSteps`** (in `BaseLayout`, before the footer): the "Continue exploring" links. Its table `next` lists, per page, the pages to link; a name is a nav page (`/<name>/`, labelled `nav.<name>` in `ui.ts`) or has its address in `hrefs`. A page without an entry (Home, Join Us, 404) shows none.
- **`BaseLayout`'s `head` slot**: what a page needs inside `<head>`, given as `<… slot="head">`. Home uses it for a `<noscript>` style: its hero content (heading, tagline, two buttons) is hidden until the intro video ends, by classes in the HTML that only the page's script takes away, so without JavaScript the style shows it at once. Until then the two buttons are also `invisible` (`in-[.opacity-0]:invisible`): not reachable by Tab, click or touch while they cannot be seen.
- **Navigation**: `groups` in `BaseLayout` sets the bar and the mobile menu (a divider between groups) and the footer (the groups with a heading: “Research”, the PI with the research and its results, and “Team”). A name links `/<name>/` with the label `nav.<name>` of `ui.ts`; `hrefs` holds the exceptions (Home `/`, Contact `/joinus/#contact`). To add or remove a page, change `groups` and its `nav.*` label, then check the other lists of pages: the `next` table of `NextSteps` (the page's own row, and the rows that suggest it), the `pages` of About's `SectionNav` and the links of `404.astro`; for a removed page, also search `src/` for `/<name>/`.
- **`YearHeader`**, **`ServicePanel`**, **`Hl`**: the year dividers of year-grouped lists, the panels of the About page's Professional Activities, and the highlighted words of the biography.
- **`SectionNav`**: the bar of in-page links that sticks under the header on About and Research. `items` are `[id, en, zh, hover?]` (the target's `id`, the label, optional hover classes); `pages` adds links to other pages by the key of their `nav.*` label in `ui.ts`. When the links do not fit (phones), the bar scrolls sideways and its ends fade: the marked link is moved to the middle of the bar (at the top of the page, with no link marked, the bar goes back to its start), and a link reached with Tab is brought wholly into view past the fades without scrolling the page; while it keeps the keyboard focus, the bar stays put. Its script gives the bar a white band while it is stuck and marks the link of the section being read with `aria-current="true"`: of the targets that hold a line 24 px below the bar, the innermost (the last in `items`, so list an inner target after the one around it; past the inner target the mark goes back to the outer one, which is why About's bar has no link to the Memberships card inside Professional Activities, whose id `memberships` still works as a deep link); when none does, the last one above the line; at the end of the page, the last one. A link whose target is missing is never marked. Once the page has loaded, it scrolls to the deep link's target again (fonts arriving late can move it), unless the visitor has scrolled meanwhile or came back with Back, Forward or a reload (the browser restores the position itself). Keep the targets' ids: other pages link to them (`/about/#honors`, `/about/#pa-talks`).
- **Anchors under the sticky bars** (`src/styles/global.css`): `scroll-padding-top` on `html` (`--bars`) makes anchors and focused elements stop below the bars, with room for the focus ring: 4rem (the header); 8rem on pages with a `SectionNav`; 8.5rem on pages with a `FilterBar` (found by its `filter-bar` class). Publications' filter bar (search and two rows of tabs) sticks only when the window is at least 48rem wide and 50rem tall; then the offset is the header (`--hdr`: 3rem, 3.5rem from `lg`), the bar (`--pub-bar-h`, its height, written by its script) and the year, plus 3.5rem, and the year sticks under the bar (otherwise under the header). While a control of the header, a `SectionNav` or a stuck filter bar has keyboard focus (`:focus-visible`), the offset moves from `html` to the targets (`--m`, as `scroll-margin-top`): anchors land in the same place, and focusing such a control does not scroll the page. An element with `section-padding` as an anchor shows 1.5rem of its top padding (3.5rem less margin), so its heading lands 24–40 px below the bars; a card without padding needs no margin. Browsers without `:has()` keep 4rem and get no negative margin, so a heading still lands below the bars.
- **After a language switch** (`toggleLanguage()` in `src/scripts/i18n.ts`): the page's blocks wholly below the screen (each `section` in `main` but the sticky filter bars and the Home carousels, `.year-group`, `.carousel-page`) get `data-cv`, that is `content-visibility: auto` (`src/styles/global.css`): the browser skips their layout, at the size they were last drawn at (`contain-intrinsic-size: auto`), until they come near the screen. Once the Chinese font has loaded (switching to English: at once) they come back one per idle moment (`requestIdleCallback` with a 0.5 s timeout, for a page left still; one per frame where it is missing, as in Safari), and any click, key, typing, Back/Forward within the page or hash change brings all back first (except one on the language toggle itself: a second switch leaves what is still skipped as it is), so links within the page, Tab and the filters work on a page laid out in full (the browser's find and screen readers reach a skipped block's text anyway; a page that comes back from the back/forward cache goes on bringing its blocks back one by one); `overflow-clip-margin` keeps hover shadows at a block's edge whole meanwhile (not in Safari). A block holding an element with `position: fixed` that is not a modal `<dialog>` (the Home carousels' detail pop-up) must stay out, in the selector in `toggleLanguage()`: containment would make the block its containing block.
- **Forced colors** (Windows high contrast; the end of `src/styles/global.css`): forced colours drop backgrounds, so the header's current page (`aria-current="page"`), the current link of `SectionNav` (`aria-current="true"`) and pressed filter tabs (`aria-pressed="true"`) get an inner frame in the system colour `Highlight`; a focused one shows the focus ring instead. A new "current" state shown only by a background needs the same.
- **`src/utils/pillars.ts`**: names, links, colours and icons of the research pillars and activity categories; the `pillar` of `news.json` / `engagements.json` / `projects.json`, the `researchArea` of `publications.json`, the `research_group` of `members.json` and the `id` of `research.json` (one of `researchPillarKeys`) all point here.
- **`dateInfo()`** (`src/i18n/format.ts`): every display form of a `YYYY-MM-DD` date (computed in UTC; "NEW" badges count 60 days back from the build). A date that is not a valid `YYYY-MM-DD` fails the build.
- **Deployment** (`.github/workflows/deploy.yml`): every push to `main` builds and deploys the site. A daily run (set for 00:20 UTC, 08:20 Taiwan time) does the same, so the NEW badges, the ongoing / completed status of projects and the year in the footer keep up with the date without a push. GitHub starts it late: from 2026-11-25 to 12-23 the 28 scheduled runs started 0.9 to 21.4 hours after 00:20 UTC on their start dates (median 8.35 hours; 16 runs more than 8 hours late). It also turns the schedule off after 60 days without activity in the repository; “Enable workflow” in the Actions tab turns it on again.
- Tailwind only sees complete class names: write them out in full (never build one like `` `bg-${color}-50` ``). `src/styles/global.css` limits its scan to `src/` (`@import "tailwindcss" source("..")`), so this README and the other files outside `src/` add nothing to the CSS. Everything under `src/` is still scanned, comments, strings and the JSON data included: an English word there that is also the name of a Tailwind class adds a rule to the CSS, so compare the built CSS after such edits.
- **The PI's details** are written in more than one place; change them together.
  - Title and affiliation (“Assistant Professor, GIMT, NTUST”): in `src/i18n/ui.ts`, `common.piTitleShort` (Home's director card) and `footer.institute` / `footer.university`; the director's `affiliations` / `affiliations_zh` in `members.json`; the first `experience` card in `career.json`; in `src/pages/about.astro`, the line under the name in the hero, the meta `description`, the first paragraph of the biography and the JSON-LD (`jobTitle`, `affiliation`); in `src/pages/index.astro`, the paragraph on Dr. Jhong and the JSON-LD (`jobTitle`, `parentOrganization`). The university's name alone is also in the meta descriptions of the other pages (not Home's), Home's JSON-LD (the site's `name` and `description`), the `keywords` meta tag, the `og:` tags and the footer's address (`BaseLayout.astro`), the addresses on Join Us and the subtitle of Teaching: search `src/` for `National Taiwan University`, `NTUST`, `TaiwanTech` and `臺灣科技大學`.
  - Email: `contact.email` in `ui.ts` (the footer, Join Us and About) and the director's `email` in `members.json`.
  - Profile links: `profiles` in `about.astro` (the hero's buttons and the JSON-LD `sameAs`) and the director's `links` in `members.json`.
  - Outside `src/`: the top of this README and its Director section (title, affiliation, email, four of the links) and `public/document/CV.pdf` (title, affiliation, email).
  - The lab's address, in both languages: the office and the lab on Join Us (`src/pages/joinus.astro`, which also holds the map, `mapSrc`) and the footer (`src/layouts/BaseLayout.astro`).

---

© Sin-Ye Jhong · ASI² Lab. All content and images on this site are the property of ASI² Lab unless otherwise noted.
