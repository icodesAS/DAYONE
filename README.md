# DAY ONE Fitness

Static marketing website for **DAY ONE Fitness**, a demonstration neighbourhood strength and conditioning gym in Sector 9, Panchkula, Haryana (serving Panchkula, Chandigarh and Mohali).

## Stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`, unoptimised images)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with CSS custom properties
- **Typography:** Big Shoulders (display), Hanken Grotesk (body/UI), and Caveat (handwritten notes) via `next/font/google`
- **Icons:** `lucide-react`
- **Package manager:** `pnpm`

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page: hero, trainers intro, 90-day receipts, programmes list, Day 1 to Day 90 timeline, before/after slider, member reviews, Tricity areas & FAQ, call to action |
| `/glow-ups` | Demo member glow-ups with URL-synced category filters (`?category=weight-loss`) |
| `/glow-ups/[slug]` | Static case studies for demo member glow-ups |
| `/programmes` | Six training programmes, plans/timetable overview, inclusions, process, and FAQ |
| `/pricing` | Membership pricing page header |
| `/facilities` | Facilities page header |
| `/trainers` | Gym story, timeline, coaching principles, trainer bios, standards table, and Sector 9 details |
| `/contact` | Free trial pass enquiry form and Sector 9 map |
| `/privacy` | Demo privacy policy template |
| `/terms` | Demo terms of service template |
| `/sitemap` | Full HTML sitemap of all routes |

## Static build

```bash
pnpm install
pnpm build
```

The static site is exported to `out/`.

## Demo notice

DAY ONE Fitness is a fictional demonstration business. Member glow-ups, reviews, GSTIN, and stock photography placeholders are for showcase purposes.
