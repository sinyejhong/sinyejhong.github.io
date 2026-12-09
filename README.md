# ASI² LAB — Lab & Personal Website

Official website of **ASI² Lab** — *Autonomous Systems and Intelligent Interaction Laboratory* (自主系統與智慧互動實驗室), directed by **Dr. Sin-Ye Jhong (鍾昕燁)** at the Graduate Institute of Intelligent Manufacturing Technology (GIMT), National Taiwan University of Science and Technology (NTUST).

🔗 **Live site:** <https://sinyejhong.github.io>

---

## About the Lab

ASI² Lab conducts research at the intersection of **computer vision**, **deep learning**, and **embodied AI**, with a focus on building reliable autonomous systems for real-world deployment in smart manufacturing, mobility, and healthcare.

### Research Pillars

- 🛰️ **Resilient Perception & Multimodal Fusion for Autonomous Systems** — All-weather autonomy through LiDAR / Radar / Camera / Thermal / DVS fusion; 2D/3D object detection; ADAS, V2X, and UAV perception.
- 🔍 **Intelligent Visual Inspection & Human-Centric AIoT** — Industrial defect inspection, medical imaging, biometrics, edge–cloud collaboration, and generative defect synthesis (Diffusion-based).
- 🤖 **Embodied Intelligence & Generative Robotics** — Semantic-driven autonomous mobile robots, VLM/LLM-based reasoning, open-world cognition, and human-in-the-loop reinforcement learning.

### Director

**Dr. Sin-Ye Jhong (鍾昕燁)** received his Ph.D. in Engineering Science from National Cheng Kung University (NCKU) in 2024, served as a Visiting Scholar at the University of South Florida (USF) supported by the NSTC 千里馬計畫, and is currently Assistant Professor at GIMT, NTUST. He is the recipient of **four Best Ph.D. Thesis Awards** (IEEE Tainan Section, IET Taipei Local Network, 中華民國系統學會, 中華民國消費電子學會, 2025) and serves as PI on NSTC and industry projects spanning autonomous mobile robots, ADAS, and industrial AI.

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
├── components/    # Cards (ProjectCard, AwardCard, MemberCard, ...), page pieces (PageHero,
│   │              #   FilterBar, FilterButton, YearHeader, ServicePanel, Hl), Icon, Lightbox, NewsCarousel
│   └── i18n/      # LangText, LangBlock, LanguageToggle
├── data/          # JSON content (see "Updating Content")
├── i18n/          # Language config, UI dictionary (ui.ts), date formatting (format.ts)
├── layouts/       # Shared BaseLayout
├── pages/         # Routes: about, research, projects, publications, awards, members, ...
├── scripts/       # Client-side scripts: language toggle (i18n.ts), filter tabs (filterTabs.ts),
│                  #   image lightbox (lightbox.ts)
├── styles/        # Global styles
└── utils/         # Build-time helpers: icon registry (icons.ts), research pillars (pillars.ts),
                   #   image sizes (imageSize.ts), data checks (checkData.ts)
public/
├── images/        # News, member, partner, and research photos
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
| `src/data/awards.json`        | Personal Honors & Lab/Student Awards (`merit` / `paper` / `competition` / `student_merit`) |
| `src/data/publications.json`  | Publication list                                                                    |
| `src/data/projects.json`      | Industry, government, and university projects                                       |
| `src/data/partners.json`      | "Our Partners" logo wall (Projects page)                                            |
| `src/data/research.json`      | Research pillars: the Home-page cards and the Research page                         |
| `src/data/service.json`       | About page: reviewer & editorial service, memberships, thesis committees, conference organization, invited talks |
| `src/data/teaching.json`      | Courses (Teaching page)                                                             |
| `src/data/members.json`       | Director and current members                                                        |
| `src/data/gallery.json`       | Lab Gallery (Members page)                                                          |

Optional fields: an item in `news.json` / `engagements.json` may set `coverPosition` (a CSS `object-position` value such as `"center 40%"`; default is centred) or `coverFit: "contain"` (show the whole image — e.g. a logo — instead of cropping it). Both apply only to the card cover (the item's first image), not to the detail gallery. A link in the director's `links` array in `members.json` may add `label_zh` for its Chinese label; without it the English `label` is shown in both languages.

Use trailing slashes on internal page links (`/about/`, `/about/#pa-talks`). Set `<img>` dimensions at build time with `getImageSize()` from `src/utils/imageSize.ts` instead of hard-coding `width` and `height`. Award and gallery dialog IDs use `award-<id>` and `gallery-<id>`, so keep the data IDs unique in `awards.json` and `gallery.json`. `NewsCarousel.astro` uses one processed `<script>` that reads `data-carousel-id` and `data-total-pages`. Do not add `define:vars` or a `lang` attribute to that script.

The biography in `src/pages/about.astro` is still written in the page (highlighted words use `<Hl>`). A talk, session chair or thesis committee that has photos for a Home-page card goes into **both** `engagements.json` (the Home carousel) and `service.json` (the About page list); update the two together.

Drop image files into `public/images/<section>/` and reference them as `/images/<section>/<file>`.

### Rules of the data files

JSON cannot hold comments, so the rules the pages rely on are listed here. `news.json`, `engagements.json`, `service.json` and `teaching.json` are shown in the order of the file, so a new entry goes first (newest first); `partners.json` and `research.json` keep their file order too. Only projects, publications and awards are sorted by the pages. A `_zh` field is optional; without it (or when it is `""`) the English text shows in both languages.

For `service.json`, `teaching.json`, `projects.json`, `partners.json` and `research.json` the build checks every entry and stops with a message naming the file and the entry when a required field is missing or empty, a field is not one the page reads (a typo, or a field of another kind of entry), or a value is not one of those allowed below.

**`service.json`** — three lists: `reviewer`, `memberships` and `activities`. To add an entry, copy one of the same kind, change the values and put it **first among the entries of its category** (newest first); reviewer and membership entries go where they should appear. The page adds all punctuation: do not put quotes around `title` or `session`, brackets around `note`, or a trailing comma after `role`. The counts on the tab buttons are worked out at build time.

| List / `category` | Required | Optional |
| :-- | :-- | :-- |
| `reviewer`, `category` `journal` or `conference` | `role` (e.g. `Reviewer`), `venue` | `role_zh`, `venue_zh` |
| `memberships` (no category) | `role` (e.g. `Member`), `org` | `role_zh`, `org_zh` |
| `activities`, `thesis` (thesis committee) | `date` (`YYYY.MM.DD`), `role`, `org` | `role_zh`, `org_zh`, `note`, `note_zh`, `url` |
| `activities`, `conference` (conference organization) | `date` (`YYYY`), `role`, `venue` | `role_zh`, `venue_zh`, `session`, `session_zh`, `note`, `note_zh`, `url` |
| `activities`, `talks` (invited talks) | `date` (`YYYY`), `title`, `org` | `title_zh`, `org_zh`, `note`, `note_zh`, `url` |

`talks` stays plural (the deep link is `/about/#pa-talks`). `date` is shown as written. A `note` (e.g. an award) appears in brackets after the entry; with a `url` the whole entry links out.

**`teaching.json`** — one object per course, shown in file order: newest semester first, a new course at the top (copy a course, then change the values). Required: `code`, `name`, `level`, `semester`; optional: `name_zh`, `level_zh`, `semester_zh`, `description`, `description_zh`, `tags`. A `level` of exactly `Graduate` gets the purple badge, any other value the blue one. `tags` are English keywords shown as `#tag`; without `tags` (or with `[]`) the row is left out.

**`projects.json`** — required: `id`, `title`, `funder`, `duration`, `role`, `type`; optional: `funder_zh`, `role_zh`, `description`, `description_zh`, `pillar`, `logo`, `status`. `title` is one field (no `title_zh`). By convention a new project takes the next `id` and goes first; the page sorts anyway, latest end first.
- Ongoing / completed is worked out from `duration` against the current year and month in Taiwan time (`Asia/Taipei`) at build time; the `status` field is not read.
- `duration` is `YYYY.MM - YYYY.MM` (the dash may be `-` or `–`, spaces optional; months `1`–`12`, with or without a leading zero). An end of `Present` (any case) or no end (`YYYY.MM`) means ongoing, sorted first.
- `type` is `industry`, `government` or `university` (the stats, the filter tabs and the badge use it); `pillar`, if given, is a key of `src/utils/pillars.ts` (the watermark). Without `logo` the funder shows with a 🏢 icon.

**`partners.json`** — one object per column of "Our Partners": `title` (required), `title_zh`, `emoji` (optional) and `partners`. Each partner has `name` (tooltip and alt text, English only) and `logo` (a path under `public/`, size read at build time), and optionally `url`; without `url` the logo is shown but is not a link. To add a partner, add an object to that column's `partners`.

**`research.json`** — one object per research pillar, in display order (Research Pillar 01, 02, 03). Required: `id`, `title`, `overview`, `image`, `topics` (each with `title` and `description`, plus optional `title_zh`, `description_zh`); optional: `title_zh`, `overview_zh`, `keywords` (English tags for "Key Technologies"; without them the block is left out). `id` must be a key of `src/utils/pillars.ts` (icon, link, colour on the Home page) and of `themes` in `src/pages/research.astro` (colours and the short Chinese name of the page's menu); it is also the anchor `/research/#id`. The English menu name is the part of `title` before `&`. A new pillar therefore needs all three: `pillars.ts`, `themes` and `research.json`.

### Shared components and conventions

- **`Icon`** (`src/components/Icon.astro`, paths in `src/utils/icons.ts`): `<Icon name="mail" class="w-4 h-4" />`; `sw` sets the stroke width (default 2). A new icon is one more entry in `icons.ts`; an unknown name fails the build.
- **`LangText`** (`src/components/i18n/`): `<LangText k="nav.home" />` for a string of the dictionary `src/i18n/ui.ts`, or `<LangText en={…} zh={…} />`; without `zh` only the English is written. Text with markup (links, bold) uses `LangBlock` with `en` / `zh` slots. The page language is switched in the browser (`html[data-lang]`); both languages are in the HTML.
- **`Lightbox`**: the image dialog of award certificates and gallery items; the element that opens it has `data-lightbox="<dialog id>"`. A page that uses it must load the listeners in its own `<script>` with `import "../scripts/lightbox";` (as `awards.astro` and `members.astro` do).
- **`PageHero`**: the page header of every page except Home and About (title, subtitle, optional counter box).
- **`FilterBar`**, **`FilterButton`** and **`src/scripts/filterTabs.ts`**: the filter tabs (Awards, Projects, Publications, About, the Members gallery). Counts on the buttons are worked out at build time; `initFilterTabs()` switches the active tab and `showMatching()` shows the matching items.
- **`YearHeader`**, **`ServicePanel`**, **`Hl`**: the year dividers of year-grouped lists, the panels of the About page's Professional Activities, and the highlighted words of the biography.
- **`src/utils/pillars.ts`**: names, links, colours and icons of the research pillars and activity categories; the `pillar` of `news.json` / `engagements.json` / `projects.json`, the `researchArea` of `publications.json`, the `research_group` of `members.json` and the `id` of `research.json` all point here.
- **`dateInfo()`** (`src/i18n/format.ts`): every display form of a `YYYY-MM-DD` date (computed in UTC; "NEW" badges count 60 days back from the build). A date that is not a valid `YYYY-MM-DD` fails the build.
- Tailwind only sees complete class names: write them out in full (never build one like `` `bg-${color}-50` ``). It also reads comments, strings and this README, so an English word that is also the name of a Tailwind class adds a rule to the CSS; compare the built CSS after such edits.

---

© Sin-Ye Jhong · ASI² Lab. All content and images on this site are the property of ASI² Lab unless otherwise noted.
