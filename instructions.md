# INSTRUCTIONS.md — Tenzor Website Build

## Reference
Build a website for **Tenzor**, a B2B lead generation agency, inspired by the design language, layout structure, and premium feel of [kota.co.uk](https://kota.co.uk). This is a single-page scrolling website with smooth animations, bold typography, dark aesthetic, and a highly professional agency feel.

---

## Brand Identity

**Agency name:** Tenzor  
**Tagline:** We get you in front of the right people.  
**Sub-tagline:** B2B lead generation that fills your pipeline with qualified meetings — predictably.  
**Tone:** Direct, confident, premium, no fluff  
**Founder contact:** daivikpawar.dhp2006@gmail.com | +91 85911 31660  
**CTA:** Book a free call (links to Calendly — use `#` as placeholder)

---

## Tech Stack

- **HTML5** — single `index.html` file
- **CSS3** — all styles in `styles.css` (no frameworks, no Tailwind)
- **Vanilla JavaScript** — all interactions in `script.js`
- **GSAP** (load from CDN) — for scroll animations and text reveals
- **Font:** Inter from Google Fonts — weights 300, 400, 500, 600, 700
- **No build tools** — must run by opening `index.html` in a browser

### CDN links to use
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
```

---

## Design System

### Color Palette
```css
--black: #07070A;           /* primary background */
--black-2: #0D0D12;         /* card backgrounds */
--black-3: #111118;         /* section alternates */
--white: #F0F2FF;           /* primary text */
--white-muted: #8A90AA;     /* secondary text */
--white-dim: #3A3D50;       /* borders, dividers */
--blue: #4B8CF7;            /* primary accent */
--blue-dark: #0D1C38;       /* blue background tint */
--blue-light: #7AAEFF;      /* hover states */
```

### Typography
```css
--font: 'Inter', sans-serif;

/* Sizes */
--text-xs: 11px;
--text-sm: 13px;
--text-base: 15px;
--text-lg: 18px;
--text-xl: 22px;
--text-2xl: 28px;
--text-3xl: 38px;
--text-4xl: 52px;
--text-5xl: 68px;
--text-hero: clamp(44px, 7vw, 88px);

/* Weights */
--weight-light: 300;
--weight-regular: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;

/* Line heights */
--leading-tight: 1.1;
--leading-snug: 1.3;
--leading-normal: 1.6;
--leading-relaxed: 1.75;
```

### Spacing
```css
--space-xs: 8px;
--space-sm: 16px;
--space-md: 24px;
--space-lg: 40px;
--space-xl: 64px;
--space-2xl: 100px;
--space-3xl: 140px;
```

### Border Radius
```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 20px;
--radius-pill: 999px;
```

---

## File Structure

```
tenzor/
├── index.html
├── styles.css
├── script.js
└── assets/
    └── logo.svg   (Tenzor logo mark — see SVG code below)
```

### Logo SVG (`assets/logo.svg`)
```svg
<svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="10" y1="18" x2="10" y2="36" stroke="white" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M 10 22 C 10 12 22 9 27 9" stroke="white" stroke-width="5.5" stroke-linecap="round" fill="none"/>
  <circle cx="27" cy="9" r="5.5" fill="white"/>
</svg>
```

For the nav wordmark beside the mark, use:
```html
<span class="logo-mark">[SVG above]</span>
<span class="logo-text">Tenzor</span>
```

---

## Global Styles

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  background: var(--black);
  color: var(--white);
  font-family: var(--font);
  font-weight: var(--weight-regular);
  line-height: var(--leading-normal);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: var(--blue);
  color: white;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}
```

---

## Section-by-Section Specifications

---

### 1. NAVIGATION

**Behavior:** Fixed to top. On scroll past 80px, add a `scrolled` class that adds a subtle backdrop blur and thin bottom border. On mobile, collapses to hamburger.

**Structure:**
```
[Logo mark + "Tenzor"] .............. [Services ▾] [Work] [Process] [Results] [Contact] [Book a call →]
```

**Styling:**
- Height: 72px
- Background: transparent → on scroll: `rgba(7,7,10,0.92)` with `backdrop-filter: blur(12px)`
- Border bottom on scroll: `1px solid rgba(255,255,255,0.06)`
- Logo: mark SVG (32px) + "Tenzor" text in 18px, weight 600, white
- Nav links: 14px, weight 400, color `--white-muted`, hover color `--white`, transition 0.2s
- CTA button: "Book a call" — pill button, background `--blue`, color white, 13px, weight 500, padding `10px 20px`, border-radius `--radius-pill`, hover: `--blue-light`
- Services link has a dropdown with: Cold Email Outreach, LinkedIn Outreach, Lead Prospecting, Full Outbound System

**Mobile nav:**
- Hamburger icon (3 lines → X on open)
- Full-screen overlay menu, black background
- Links stack vertically, 32px font size
- Animate in with slide + fade

---

### 2. HERO SECTION

**Layout:** Full viewport height (`100vh`), vertically centered content, no images — pure typography-driven like Kota's hero.

**Content:**
```
[Small label pill] "B2B Lead Generation Agency"

[HERO HEADLINE — very large]
We get you in front of
the right people.

[Body copy]
Tenzor builds and runs your complete outbound system —
qualified meetings delivered to your calendar, predictably,
every single month.

[Two CTAs]
[Book a free call →]  [See how it works ↓]

[Trust logos row]
Apollo  •  Instantly  •  Clay  •  LinkedIn  •  HubSpot
```

**Typography:**
- Label pill: 11px, letter-spacing 2px, uppercase, blue border `1px solid var(--blue)`, color `--blue`, padding `5px 14px`, border-radius `--radius-pill`
- Headline: `clamp(44px, 7vw, 88px)`, weight 700, line-height 1.05, color white
- The word **"right people"** in the headline should be in italic style (`font-style: italic`) and color `--blue` — exactly like Kota's italic bold emphasis words
- Body copy: 18px, weight 400, color `--white-muted`, max-width 540px, line-height 1.7, margin-top 28px
- Primary CTA: Same style as nav CTA but larger — padding `14px 28px`, font-size 15px
- Secondary CTA: transparent, underline on hover, `--white-muted` color, 15px

**Trust strip:**
- Small "Trusted tools" or "Powered by" label left
- Tool names in 12px, weight 500, color `--white-dim`, separated by `·`
- Faint horizontal rule above the strip

**Background:**
- Pure black
- Subtle radial gradient: `radial-gradient(ellipse 60% 50% at 50% -10%, rgba(75,140,247,0.12) 0%, transparent 70%)` — creates a very subtle blue glow at the very top center, like a light source from above
- Add 30–40 small white dots scattered randomly across the background using canvas or CSS `::before` pseudo-elements — very faint opacity (0.15–0.25), sizes 1–3px — creates a "space/network" feel

**Animations (GSAP):**
- On page load: stagger reveal — label fades up (0s delay), headline lines reveal from bottom with clip-path (0.2s delay per line), body copy fades (0.6s), CTAs fade (0.8s), trust strip fades (1s)
- Use `gsap.from()` with `y: 40, opacity: 0, duration: 0.8, ease: "power3.out"`

---

### 3. MARQUEE STRIP (between hero and services)

**Design:** Infinite horizontal scrolling ticker, like Kota's between-section strips.

**Content:** Alternating text and a small diamond/dot separator:
```
Qualified Leads ◆ Cold Email Outreach ◆ LinkedIn Campaigns ◆ Appointment Setting ◆ Lead Prospecting ◆ Outbound Systems ◆ B2B Pipeline ◆ Done-For-You Growth ◆
```

**Styling:**
- Background: `--black-3`
- Padding: 18px 0
- Text: 13px, weight 500, letter-spacing 1.5px, uppercase, color `--white-muted`
- Diamond separator `◆`: color `--blue`, margin 0 16px
- Scrolls left continuously, no pause on hover
- Duplicate the content string 3× to ensure seamless loop

**CSS animation:**
```css
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.333%); }
}
```

---

### 4. SERVICES SECTION

**Label:** Small uppercase label "Our Services" left-aligned above heading

**Heading:** "Everything you need to fill your pipeline." (38px, weight 700)

**Layout:** Three service cards in a row. On tablet: 2 columns. On mobile: 1 column.

**Service cards:**
Each card has:
- Card number (01, 02, 03) in top-left, 11px, `--white-dim`
- Service icon (use simple SVG icons inline — mail, linkedin, chart-bar shapes)
- Service title (22px, weight 600, white)
- Sub-service tags (clickable pills listing sub-services, 12px, `--blue` color, border `1px solid var(--blue-dark)`, hover fills with `--blue-dark`)
- Description paragraph (14px, `--white-muted`, line-height 1.7)
- "Learn more →" link (13px, `--blue`, hover underline)
- Thin top border in `--blue` (3px) that appears on hover with transition

**Card 01 — Cold Email Outreach:**
Sub-tags: Prospect Research · Email Sequences · A/B Testing · Inbox Management  
Description: "We build and run personalised cold email campaigns that land in inboxes, not spam folders. From ICP targeting to sequence writing to reply management — fully done for you."

**Card 02 — LinkedIn Outreach:**
Sub-tags: Connection Campaigns · DM Sequences · Profile Optimisation · Lead Tracking  
Description: "Strategic LinkedIn outreach that starts real conversations. We target your exact decision-makers, craft messages that don't get ignored, and move prospects toward a call."

**Card 03 — Full Outbound System:**
Sub-tags: Lead Prospecting · CRM Setup · Multi-Channel · Weekly Reporting  
Description: "The complete outbound machine — email + LinkedIn running in parallel, a clean CRM pipeline, weekly reports, and a monthly strategy call. You just show up to close."

**Card styling:**
- Background: `--black-2`
- Border: `1px solid var(--white-dim)`
- Border-radius: `--radius-xl`
- Padding: 32px
- On hover: border-color transitions to `rgba(75,140,247,0.4)`, very subtle blue box-shadow `0 0 0 1px rgba(75,140,247,0.2)`
- Top blue accent line: 0 height normally, 3px on hover (transition height)
- Transition: all 0.3s ease

---

### 5. HOW WE WORK SECTION (Philosophy)

**Design:** Exactly like Kota's numbered philosophy section — 4 items, each with a number, bold title, and short description.

**Heading left:** "Results-led. Systematically built." (clamp 32px–48px, weight 700)

**Layout:** Left column = heading (sticky on desktop scroll), Right column = 4 items stacked

**4 items:**

```
01 /
Find the right people.
We build laser-targeted ICP prospect lists from Apollo, LinkedIn, and enriched databases — verified, segmented, ready to contact. No spray and pray.

02 /
Write copy that converts.
Personalised email sequences and LinkedIn messages crafted around your prospect's real pain — not generic templates. Clay-powered personalisation at scale.

03 /
Launch and run everything.
Campaigns go live across email and LinkedIn simultaneously. We manage replies, handle objections, and move prospects toward a booked call. You stay out of it.

04 /
Report, refine, repeat.
Weekly Loom reports. Monthly strategy calls. Constant A/B testing. Every week we know what's working and why — and we use that to compound your results over time.
```

**Item styling:**
- Number: 11px, `--white-dim`, letter-spacing 1px
- Title: 24px, weight 700, white, margin-top 8px
- Description: 15px, `--white-muted`, line-height 1.7, margin-top 12px, max-width 480px
- Divider: `1px solid var(--white-dim)` between items, padding 36px 0

**Scroll animation:** As user scrolls, each item fades in from bottom using GSAP ScrollTrigger, staggered by 0.15s.

---

### 6. RESULTS / STATS SECTION

**Design:** Dark section with 4 large stat numbers — like Kota's results section.

**Heading:** "The numbers speak." (38px, weight 700)

**Layout:** 4 stats in a row on desktop, 2×2 on tablet, stacked on mobile

**Stats:**
```
50–300+       "Qualified leads delivered per month per client"
3 Channels    "Email + LinkedIn + calling running simultaneously"
100%          "Done-for-you — zero effort required from your team"
14 Days       "From onboarding to first campaign going live"
```

**Styling per stat:**
- Big number/text: clamp(48px, 6vw, 72px), weight 700, white
- Blue underline accent: 3px, 40px wide, `--blue`, margin-top 8px
- Label text: 14px, `--white-muted`, margin-top 12px, max-width 180px
- Dividers between stats: vertical `1px solid var(--white-dim)`

**Animation:** Numbers count up from 0 when scrolled into view using GSAP or Intersection Observer.

---

### 7. PROCESS SECTION

**Design:** Horizontal numbered steps with connecting line — shows the exact process Tenzor runs.

**Heading:** "Your pipeline in 5 steps."

**Layout:** 5 steps in a horizontal row on desktop (scroll triggered), stacked on mobile

**5 steps:**
```
Step 1: Onboard
"60-min strategy call. We learn your ICP, offer, and target market inside out."

Step 2: Build
"We source, verify, and enrich 200–500 prospects per week from Apollo + Clay."

Step 3: Launch
"Email campaigns go live on Instantly. LinkedIn outreach begins in parallel."

Step 4: Reply
"We manage every reply, qualify interested leads, and book meetings for you."

Step 5: Report
"Weekly Loom reports. Monthly strategy calls. Constant optimisation."
```

**Styling:**
- Step number: Large background number (120px, weight 700, opacity 0.04) — decorative
- Step title: 20px, weight 600, white
- Step description: 13px, `--white-muted`, line-height 1.65
- Connecting line between steps: `1px dashed var(--white-dim)` runs horizontally between step number circles
- Step circle: 40px, border `1.5px solid var(--blue)`, color `--blue`, font 14px weight 600

---

### 8. PACKAGES SECTION

**Design:** 3 pricing cards — clean, dark, like a B2B SaaS pricing page.

**Heading:** "Pick your growth plan."
**Sub:** "All plans run on a 3-month minimum. Everything is done for you."

**Three cards:**

**Starter — $1,500/month**
- 50 qualified leads/month
- Cold email outreach
- 3-step sequence
- Weekly lead list delivery
- Monthly report

**Growth — $3,500/month** ← FEATURED (blue border, "Most popular" badge)
- 150 qualified leads/month
- Email + LinkedIn outreach
- A/B testing
- Live pipeline dashboard
- Bi-weekly strategy call
- Reply management

**Scale — $7,000/month**
- 300+ qualified leads/month
- Email + LinkedIn + calling
- Appointment setting included
- Dedicated account manager
- Weekly strategy call
- Full CRM management

**Card styling:**
- Background: `--black-2`
- Border: `1px solid var(--white-dim)`
- Featured card: border `1.5px solid var(--blue)`, slight blue glow
- "Most popular" badge: small pill, `--blue-dark` background, `--blue` text
- Price: 36px, weight 700, white
- "/month" suffix: 14px, `--white-muted`
- Feature list: checkmark `✓` in blue, 14px, `--white-muted`
- CTA button per card: outlined (Starter/Scale) or filled blue (Growth)

---

### 9. TESTIMONIALS SECTION

**Design:** Horizontal auto-scrolling carousel of testimonial cards — like Kota's testimonials.

**Heading:** "What founders say."

**Testimonials (use placeholder quotes if real ones not available):**

```
"Before Tenzor we were completely dependent on referrals. Within 6 weeks we had 14 qualified meetings booked. The system just runs — we don't touch it."
— Founder, SaaS company

"I was skeptical about cold email but the personalisation they do is genuinely impressive. Our reply rates are 4–5x what we were getting before."
— CEO, Fintech startup

"We went from 0 structured outbound to a full pipeline in under 30 days. The weekly reports alone are worth the price — we finally know what's working."
— MD, Real Estate firm

"Most agencies overpromise. Tenzor just delivers. Consistent, qualified, relevant meetings — exactly what we asked for."
— Director, B2B SaaS

"The onboarding was thorough and they really understood our ICP. By month 2 we'd already closed a deal that 5x'd the agency cost."
— Founder, Consulting firm
```

**Card styling:**
- Width: 360px, fixed
- Background: `--black-2`
- Border: `1px solid var(--white-dim)`
- Border-radius: `--radius-xl`
- Padding: 28px
- Quote text: 15px, weight 400, white, line-height 1.7
- Author: 13px, weight 500, `--white-muted`, margin-top 20px
- Blue quote mark (`"`) decorative, 48px, `--blue`, opacity 0.3, top-right

**Carousel behavior:**
- Auto-scrolls left, pauses on hover
- Navigation: prev/next arrow buttons
- Dot indicators below

---

### 10. TOOLS / TECH STACK SECTION

**Design:** Logo grid showing the tools Tenzor uses — builds credibility.

**Heading:** "Powered by the best tools."
**Sub:** "We use the same tech stack as the world's best outbound teams."

**Tools to show (text-based logos since no images, style them as dark pill badges):**
Apollo · Clay · Instantly · LinkedIn Sales Navigator · HubSpot · Hunter.io · Notion · Loom · Heyreach · Calendly

**Layout:** Flex wrap, centered, each tool in a pill:
- Background: `--black-2`
- Border: `1px solid var(--white-dim)`
- Padding: 10px 20px
- Font: 14px, weight 500, `--white-muted`
- Hover: border-color `--blue`, color `--white`
- Border-radius: `--radius-pill`

---

### 11. FAQ SECTION

**Design:** Accordion — click to expand. Minimal, clean.

**Heading:** "Common questions."

**FAQs:**

```
Q: How quickly can you get started?
A: Fast. Once you sign and pay, we book an onboarding call within 48 hours and campaigns go live within 14 days.

Q: How many meetings can I expect per month?
A: Depends on your niche, offer strength, and package. Most clients on the Growth plan see 10–30 qualified conversations per month by month 2.

Q: Do I need to do anything?
A: Almost nothing. You show up to the onboarding call, approve the email copy, and then attend the discovery calls we book. That's it.

Q: What makes Tenzor different from other lead gen agencies?
A: We combine AI-powered personalisation (Clay), multi-channel outreach, and daily human management. We don't just run campaigns — we manage the full pipeline and optimise weekly.

Q: What's the minimum commitment?
A: 3 months. Lead gen compounds over time — results in month 2 are always better than month 1. We won't take on clients who won't commit to seeing it work.

Q: Do you work with any industry?
A: We specialise in B2B — SaaS, fintech, real estate, consulting, and professional services. If you sell B2B with a deal size above $2,000, we can almost certainly help.
```

**Accordion styling:**
- Each item: `border-bottom: 1px solid var(--white-dim)`, padding 22px 0
- Question: 16px, weight 500, white
- Answer: 14px, `--white-muted`, line-height 1.7, max-height 0 → animates to full height on click
- Plus/minus icon right-aligned, rotates 45deg on open
- Smooth height transition: `max-height` approach with `transition: max-height 0.35s ease`

---

### 12. CTA SECTION (bottom of page, before footer)

**Design:** Full-width dark section with a big bold CTA — like Kota's final call-to-action.

**Content:**
```
[Large heading]
Ready to build a pipeline
that works on autopilot?

[Sub]
Let's talk about your ICP, your offer, and how fast we can get
your first qualified meetings booked.

[Big CTA button]
Book a free 15-min call →

[Or line]
Or email us directly: daivikpawar.dhp2006@gmail.com
```

**Styling:**
- Background: subtle radial gradient, blue glow centered — `radial-gradient(ellipse 80% 60% at 50% 50%, rgba(75,140,247,0.1) 0%, transparent 70%)`
- Heading: clamp(36px, 5vw, 64px), weight 700, centered
- CTA button: large, filled blue, padding `18px 40px`, font-size 17px, border-radius `--radius-pill`, hover scale(1.03) transition
- Section padding: 120px top and bottom

---

### 13. FOOTER

**Layout:**
```
[Logo + tagline]           [Services]    [Company]    [Contact]
                           Cold Email    About        email
                           LinkedIn      Process      phone
                           Full System   Results
                                        FAQ

[Bottom bar]
© 2025 Tenzor. All rights reserved.    [LinkedIn icon]
```

**Styling:**
- Background: `--black-3`
- Top border: `1px solid var(--white-dim)`
- Logo: mark SVG + "Tenzor" text
- Tagline under logo: "Qualified meetings. Predictable pipeline." — 13px, `--white-muted`
- Column headings: 11px, weight 600, uppercase, letter-spacing 1.5px, `--white-muted`
- Links: 14px, `--white-muted`, hover `--white`
- Bottom bar: `1px solid var(--white-dim)` top border, flex row space-between, 13px, `--white-muted`
- LinkedIn icon: simple SVG icon, 20px, hover `--white`

---

## Animations & Interactions

### Scroll Animations (GSAP + ScrollTrigger)
Register ScrollTrigger plugin:
```js
gsap.registerPlugin(ScrollTrigger);
```

Apply to every major section heading:
```js
gsap.utils.toArray('.reveal-heading').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  });
});
```

Apply stagger to card grids:
```js
gsap.utils.toArray('.stagger-cards').forEach(grid => {
  gsap.from(grid.children, {
    scrollTrigger: { trigger: grid, start: 'top 80%' },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.12,
    ease: 'power2.out'
  });
});
```

### Cursor (optional, adds premium feel)
Add a custom cursor — a small 8px white circle that follows the mouse with a slight lag, plus a larger 36px ring that follows more slowly. On hover over links and buttons, the ring expands to 56px and fills with `--blue` at 20% opacity.

### Hover states
- All buttons: scale(1.02) on hover, transition 0.2s
- All cards: translateY(-4px) on hover, transition 0.3s
- Nav links: color transition 0.2s

### Page loader (optional)
Simple loader: Tenzor logo mark animates in, then fades out, revealing the page. 1.2 second total.

---

## Responsive Breakpoints

```css
/* Desktop first */
@media (max-width: 1200px) { /* Large tablet */ }
@media (max-width: 900px)  { /* Tablet — 2 col grids */ }
@media (max-width: 640px)  { /* Mobile — 1 col, smaller type */ }
```

**Mobile-specific rules:**
- Hero headline: max 42px
- Nav: hamburger menu
- Service cards: full width, stacked
- Stats: 2×2 grid
- Process steps: vertical stacked
- Testimonials: single card, swipe
- Packages: stacked vertically
- FAQ: same (already stacked)
- Section padding: halved on mobile

---

## SEO & Meta Tags

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tenzor — B2B Lead Generation Agency | Qualified Meetings, Predictably</title>
<meta name="description" content="Tenzor is a B2B lead generation agency that builds and runs your complete outbound system — cold email, LinkedIn outreach, and appointment setting. Get qualified meetings delivered to your calendar every month.">
<meta property="og:title" content="Tenzor — B2B Lead Generation Agency">
<meta property="og:description" content="Qualified meetings. Predictable pipeline. Done for you.">
<meta property="og:type" content="website">
```

---

## Section Order (top to bottom)

1. Navigation (fixed)
2. Hero
3. Marquee strip
4. Services (3 cards)
5. How we work (philosophy)
6. Results / stats
7. Process (5 steps)
8. Packages (3 tiers)
9. Testimonials (carousel)
10. Tools / tech stack
11. FAQ (accordion)
12. Final CTA
13. Footer

---

## Important Design Rules

1. **Never use white backgrounds** — every section is a variation of black (`--black`, `--black-2`, `--black-3`), alternating subtly to create section separation without borders.

2. **Generous whitespace** — section padding is minimum 100px top and bottom. Don't crowd elements.

3. **Blue accent is surgical** — only use `--blue` on CTAs, key italic headline words, stat underlines, and interactive states. Never overuse it.

4. **Typography hierarchy is everything** — big bold headlines, muted body text, small uppercase labels. Every section must have this three-level hierarchy.

5. **No stock photos or placeholder images** — this is a text and data-driven website. Use abstract CSS backgrounds, SVG shapes, or coded visual elements instead. Never `<img>` with broken src.

6. **Performance** — all GSAP animations should use `will-change: transform` on animated elements. Images (if any) should be lazy-loaded.

7. **Italic emphasis** — in every major headline, the key emotional or descriptive phrase should be italic and blue, exactly like Kota does. Example: "We get you in front of the *right people.*"

8. **Section labels** — every section has a small all-caps label above the heading (like "OUR SERVICES", "HOW WE WORK") in 11px, weight 600, letter-spacing 2px, color `--white-muted`. This creates visual rhythm across the page.

---

## Content Variables to Replace

When building, use these exact values:

```
AGENCY_NAME: Tenzor
TAGLINE: B2B Lead Generation Agency
HERO_HEADLINE_LINE1: We get you in front of
HERO_HEADLINE_LINE2: the right people.
EMAIL: daivikpawar.dhp2006@gmail.com
PHONE: +91 85911 31660
CTA_TEXT: Book a free call
CTA_LINK: #contact (placeholder for Calendly)
LINKEDIN: https://linkedin.com/company/tenzor (placeholder)
```

---

## Deliverables

The final output should be:
- `index.html` — complete, single HTML file with all sections
- `styles.css` — all CSS, well-organised with section comments
- `script.js` — all JavaScript including GSAP animations, accordion, carousel, marquee, mobile nav, custom cursor

All three files should work together by simply opening `index.html` in any modern browser with no build step required.