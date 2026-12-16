PROJECT
DAY ONE Fitness: demo marketing website for a neighbourhood gym in Panchkula, Haryana, India (serving Panchkula, Chandigarh and Mohali). Static site: no backend, no database, no login. Visitors are 18 to 40, on a phone, comparing gyms and wanting to see real results, real prices and real timings. The site must make them trust the gym, show what a 90-day glow up looks like, and get them to claim a free trial pass or message on WhatsApp. English with a light Hinglish flavour (Roman script). Currency is INR (₹). Phone numbers use +91.

STACK
Next.js App Router, TypeScript, Tailwind CSS, lucide-react, static export. Use pnpm.

COLOURS (CSS variables, use only these)
--floor: #121315 (dark sections)
--floor-2: #1B1D20 (surfaces on dark)
--floor-line: #33363B
--text-on-floor: #F4F4F2
--muted-on-floor: #A4A7AD
--concrete: #E9EAEC (light sections)
--paper: #FFFFFF
--line-light: #D3D5D9
--ink: #101214
--muted-ink: #5B5F66
--signal: #F2511F (the one accent: buttons, highlights, focus rings, tape stickers)
--signal-hover: #FF6A3A
--signal-on-light: #B53409 (same orange, darker, for text links on light backgrounds)
--error: #C62F2F (form errors only)
Text on the signal button is --ink.

FONTS (Google Fonts)
Display: Big Shoulders Display 700/800/900. Used for H1 and H2 only, and only these may be uppercase.
Body and UI: Hanken Grotesk 400/500/600/700.
Notes: Caveat 600, only for handwritten annotations on photos and stickers, max 2 per page.
Scale: H1 clamp(52px, 10vw, 150px), line-height 0.92. H2 clamp(36px, 6vw, 88px), 0.95. H3 Hanken Grotesk 700, 22px. Body 17px/1.6 (18px desktop). Small 14px.

SHAPE AND SPACING
1px hairlines. No shadows. Radius: 8px (photos, panels, inputs), 4px (tags and tape stickers), 999px (buttons).
Spacing unit 8px. Section padding 112px desktop, 72px mobile. Container max 1280px. Sections alternate --floor and --concrete/--paper.
Primary button: --signal pill, ink label in Hanken Grotesk 700, 48px minimum height, arrow in a small dark circle.
Imagery: real gym floors in warm low light, real people mid-set, honest and un-posed. Before/after pairs always use the same pose, angle, background and lighting.

MOTION
Easing cubic-bezier(0.22, 1, 0.36, 1).
1. Hero on first load: each word of the H1 rises from behind a mask, 60ms stagger, 700ms.
2. Signature: the before/after slider. When it enters the screen, the handle nudges 8% and back once so people see it can be dragged. Result numbers (weight, waist, a key lift) count up once.
3. One slow marquee strip on the Home page only (40s loop, pauses on hover and focus, static under reduced motion).
4. Photos reveal once on scroll. Hover: buttons, links and photos (scale 1.03) only.
5. Clicks animate in 200 to 300ms. Respect prefers-reduced-motion.

UX RULES
Sticky header. Mobile bottom bar with WhatsApp and Call (after the hero, hidden on /contact). WhatsApp buttons use https://wa.me/919876543210?text=... with a prefilled message ("Hi, I want a free trial pass at DAY ONE"). 2px signal focus ring. 48px tap targets. Alt text on every image. Labels above inputs. Button names: "Get a free trial pass", "See the glow-ups", "Message us on WhatsApp".

VOICE
70% plain English, 30% Gen Z / Hinglish flavour, only in headlines, buttons, captions and microcopy.
Approved: glow up, Day 1 to Day 90, locked in, no cap, receipts (for member results), level up, gym rat, vibe check (free trial), low-key, big W, "chal, shuru karein", "pehla din on us". Use each at most twice on a page.
Plain English only for prices, timings, safety, health, policies, form errors.
Never use: skibidi, rizz, sigma, alpha, gyatt, looksmaxxing, beast mode, unleash, no pain no gain, transform your body, shred, burn fat fast, get ripped, guaranteed, and any shaming word (ugly, fat, skinny, weak) for a person.

CLAIMS AND CONSENT
- No guarantees, no promised timelines. Every result shows its time (90 days), what the member did (sessions a week) and "Results vary. Every body is different."
- Demo members and images carry the label "Demo". Real members' photos only with written consent.
- No supplement, steroid or medical claims. Programmes say "Check with your doctor before you start."
- No fake scarcity: no countdown timers, no "only 3 spots left".

DO NOT
- No neon green. No gradients, glows, glitch effects, shadows, glass or blur.
- No flexing silhouettes, dumbbell icon rows, or three identical icon cards in a row. No cards inside cards.
- No tracked-out ALL CAPS labels (uppercase is only for H1/H2).
- No emoji. No oiled-model stock photos. No auto-playing video with sound. No parallax. No Lorem ipsum.
- Do not add pages or sections that were not requested.
- This project uses pnpm. Use "pnpm install", "pnpm dev" and "pnpm build". Never use npm.