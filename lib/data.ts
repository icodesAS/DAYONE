// Demo content. Replace before launch.

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type GlowUpCategory =
  | 'Fat loss'
  | 'Muscle gain'
  | 'Strength'
  | "Women's batch"
  | 'Beginners'

export type SiteImage = { src: string; alt: string }

export type Spec = { label: string; value: string }

export type Quote = { text: string; name: string; suburb: string }

export type GlowUp = {
  slug: string
  name: string
  title: string
  age: number
  suburb: string
  category: GlowUpCategory
  goal: string
  programme: string
  days: 90
  sessionsPerWeek: number
  startWeightKg: number
  nowWeightKg: number
  waistChangeCm: number
  liftChange: string
  featured: boolean
  summary: string
  story: {
    challenge: string
    approach: [string, string, string]
    result: string
  }
  weeklyNotes: [string, string, string, string]
  sampleDay: [string, string, string, string]
  quote: string
  images: {
    cover: SiteImage
    before: SiteImage
    after: SiteImage
    gallery: [SiteImage, SiteImage, SiteImage, SiteImage]
  }
  isDemo: true
  photoConsent: 'demo'
}

export type Programme = {
  slug: string
  name: string
  description: string
  longDescription: string
  includes: [string, string, string, string, string, string]
  sessionsPerWeek: string
  duration: string
  goodFitIf: string
  priceNote: string
  photo: SiteImage
  relatedGlowUpSlugs: [string, string]
}

export type Plan = {
  name: string
  price: string
  billing: string
  registrationNote: string
  highlight?: boolean
}

export type AddOn = {
  name: string
  price: string
  note: string
}

export type PlansData = {
  registrationFee: string
  registrationNote: string
  freeTrial: string
  tiers: Plan[]
  addOns: AddOn[]
}

export type RoadmapStep = { title: string; description: string; timeframe: string }

export type Trainer = {
  name: string
  role: string
  speciality: string
  certification: string
  bio: string
  photo: SiteImage
}

export type Facility = {
  name: string
  zone: string
  description: string
  photo: SiteImage
}

export type TimetableSlot = {
  time: string
  mon: string
  tue: string
  wed: string
  thu: string
  fri: string
  sat: string
  sun: string
}

export type Testimonial = {
  name: string
  suburb: string
  glowUpSlug: string
  quote: string
  isDemo: true
}

export type Faq = { question: string; answer: string }

export type NavLink = { label: string; href: string }

export type TimingRow = { day: string; hours: string }

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  name: 'DAY ONE Fitness',
  shortName: 'DAY ONE',
  address: 'SCO 118, Sector 20, Panchkula 134116 (demo)',
  directionsHref: 'https://maps.google.com/?q=SCO+118+Sector+20+Panchkula+134116',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  whatsappHref:
    'https://wa.me/919876543210?text=Hi%2C%20I%20want%20a%20free%20trial%20pass%20at%20DAY%20ONE',
  email: 'hello@dayonefitness.example',
  gstin: '00AAAAA0000A1Z5 (demo)',
  opened: 2019,
  currentYear: 2026,
  members: 1200,
  membersLabel: '1,200',
  teamSize: 8,
  googleRating: 4.8,
  reviewCount: 312,
  hours: 'Mon to Sat 5:30 am to 10:30 pm · Sun 7:00 am to 1:00 pm',
  womensBatch: 'Mon to Sat 9:00 to 11:00 am',
  bookingFrom: 'Pehla din on us — free 1-day trial pass',
} as const

export const yearsOpen = company.currentYear - company.opened

export const timings: TimingRow[] = [
  { day: 'Mon – Sat', hours: '5:30 am – 10:30 pm' },
  { day: 'Sunday', hours: '7:00 am – 1:00 pm' },
  { day: "Women's batch", hours: 'Mon – Sat, 9:00 – 11:00 am' },
]

/* ------------------------------------------------------------------ */
/* Images: swap any photo by editing this map only (Demo placeholders) */
/* ------------------------------------------------------------------ */

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  heroFloor: {
    src: unsplash('1534438327276-14e5300c3a48', 1400),
    alt: 'Main gym floor at DAY ONE Fitness with squat racks, dumbbells and warm low lighting',
  },
  freeWeightsZone: {
    src: unsplash('1581009146145-b5ef050c2e1e'),
    alt: 'Member mid-set with dumbbells in the free weights zone at DAY ONE Fitness',
  },
  powerRacks: {
    src: unsplash('1517836357463-d25dfeac3438'),
    alt: 'Olympic barbell and calibrated plates loaded on a power rack',
  },
  deadliftBay: {
    src: unsplash('1556817411-31ae72fa3ea0'),
    alt: 'Lifter preparing for a heavy barbell deadlift on the lifting platform',
  },
  functionalTurf: {
    src: unsplash('1599058917212-d750089bc07e'),
    alt: 'Member pushing through a functional conditioning drill on the turf lane',
  },
  cardioRow: {
    src: unsplash('1576678927484-cc907957088c'),
    alt: 'Row of treadmills and cardio bikes along the conditioning bay',
  },
  squatRackFloor: {
    src: unsplash('1540497077202-7c8a3999166f'),
    alt: 'Open gym floor with power racks, benches and rubber flooring',
  },
  kettlebellWork: {
    src: unsplash('1517963879433-6ad2b056d712'),
    alt: 'Kettlebells and battle ropes arranged in the functional zone',
  },
  pullupRig: {
    src: unsplash('1526506118085-60ce8714f8c5'),
    alt: 'Member mid-set on the pull-up rig under gym lighting',
  },
  groupStudio: {
    src: unsplash('1571902943202-507ec2618e8f'),
    alt: 'Bright studio space for group strength, Zumba and yoga sessions',
  },
  benchStation: {
    src: unsplash('1583454110551-21f2fa2afe61'),
    alt: 'Lifter pressing dumbbells on a flat bench in the free weights area',
  },
  mobilityMat: {
    src: unsplash('1518611012118-696072aa579a'),
    alt: 'Warm-up and mobility floor with mats and foam rollers',
  },
  cableTower: {
    src: unsplash('1593079831268-3381b0db4a77'),
    alt: 'Cable crossover machines and strength stations on the main floor',
  },
  conditioningSession: {
    src: unsplash('1571019614242-c5c5dee9f50b'),
    alt: 'Member performing core and conditioning work on the functional turf',
  },
  barbellSquat: {
    src: unsplash('1574680096145-d05b474e2155'),
    alt: 'Lifter mid-set during a back squat session inside a power rack',
  },
  dumbbellRack: {
    src: unsplash('1605296867304-46d5465a13f1'),
    alt: 'Full rack of rubber hex dumbbells from 2.5 kg to 50 kg',
  },
  hiitCircuit: {
    src: unsplash('1549060279-7e168fcee0c2'),
    alt: 'Small-group conditioning batch training on the functional floor',
  },
  plateLoaded: {
    src: unsplash('1532029837206-abbe2b7620e3'),
    alt: 'Member working with a barbell and calibrated bumper plates',
  },
  cardioSled: {
    src: unsplash('1517838277536-f5f99be501cd'),
    alt: 'Cardio and conditioning bay with rowers and ski-ergs',
  },
  womensFloor: {
    src: unsplash('1596357395217-80de13130e92'),
    alt: 'Morning women-only batch training with dumbbells and kettlebells',
  },
  yogaStretch: {
    src: unsplash('1584466977773-e625c37cdd50'),
    alt: 'Member stretching and cooling down in the mobility zone',
  },
  olympicLifting: {
    src: unsplash('1541534741688-6078c6bfb5c5'),
    alt: 'Member mid-set setting up for an overhead barbell press',
  },
  demoBeforeA: {
    src: unsplash('1571019614242-c5c5dee9f50b'),
    alt: 'Demo Day 1 baseline assessment photo on the Sector 20 gym floor',
  },
  demoAfterA: {
    src: unsplash('1581009146145-b5ef050c2e1e'),
    alt: 'Demo Day 90 check-in photo on the Sector 20 gym floor',
  },
  demoBeforeB: {
    src: unsplash('1518611012118-696072aa579a'),
    alt: 'Demo Day 1 beginner posture and mobility check-in photo',
  },
  demoAfterB: {
    src: unsplash('1596357395217-80de13130e92'),
    alt: 'Demo Day 90 strength session photo in the morning batch',
  },
  demoBeforeC: {
    src: unsplash('1549060279-7e168fcee0c2'),
    alt: 'Demo Day 1 baseline conditioning check-in photo',
  },
  demoAfterC: {
    src: unsplash('1574680096145-d05b474e2155'),
    alt: 'Demo Day 90 squat rack check-in photo',
  },
  portraitGurpreet: {
    src: unsplash('1500648767791-00dcc994a43e', 800),
    alt: 'Demo portrait of Gurpreet Singh, Head Coach at DAY ONE Fitness',
  },
  portraitNisha: {
    src: unsplash('1573496359142-b8d87734a5a2', 800),
    alt: "Demo portrait of Nisha Verma, Women's Batch and Mobility Coach",
  },
  portraitAman: {
    src: unsplash('1507003211169-0a1dd7228f2d', 800),
    alt: 'Demo portrait of Aman Rathore, Strength Coach at DAY ONE Fitness',
  },
  portraitKabir: {
    src: unsplash('1583454110551-21f2fa2afe61', 800),
    alt: 'Demo portrait of Kabir Sethi, Fat Loss and Nutrition Coach',
  },
} satisfies Record<string, SiteImage>

/* ------------------------------------------------------------------ */
/* Glow-ups (8 Demo Case Studies)                                      */
/* ------------------------------------------------------------------ */

export const glowUps: GlowUp[] = [
  {
    slug: 'aarav-s-fat-loss-90-days',
    name: 'Aarav S.',
    title: 'Demo: Aarav S. — 90-day fat loss in Sector 20',
    age: 29,
    suburb: 'Sector 20, Panchkula',
    category: 'Fat loss',
    goal: 'Drop waist inches and build steady weekday energy',
    programme: '90-Day Glow Up',
    days: 90,
    sessionsPerWeek: 4,
    startWeightKg: 86,
    nowWeightKg: 79,
    waistChangeCm: -7,
    liftChange: 'Goblet squat +14 kg',
    featured: true,
    summary:
      'Demo member (90 days, 4 sessions a week). Aarav paired four 50-minute morning sessions with simple ghar ka khana protein swaps. Results vary. Every body is different.',
    story: {
      challenge:
        'Long commutes between Panchkula and Chandigarh Sector 17 left Aarav skipping breakfasts and ordering late-night parathas three times a week. His lower back felt stiff every morning, and past attempts at treadmill-only routines stalled after ten days because he had no clear structure or coaching feedback on his lifting form.',
      approach: [
        'Coach Kabir set a four-day morning block at 6:30 am so every workout wrapped up before office traffic started.',
        'Sessions combined compound dumbbell lifts, sled pushes on the turf and 15 minutes of brisk incline walking.',
        'Instead of cutting out roti and dal, Aarav kept two regular meals and added curd, paneer or boiled eggs to hit daily protein.',
      ],
      result:
        'Over 90 days at four sessions a week, Aarav moved from 86 kg to 79 kg, lost 7 cm around the waist and added 14 kg to his goblet squat. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: completed all four 6:30 am sessions without hitting snooze',
      'Week 5: first 20-metre turf sled push with 60 kg loaded',
      'Week 8: waist measurement down 4 cm with steady energy at work',
      'Week 12: goblet squat moved from 16 kg to 30 kg for clean sets',
    ],
    sampleDay: [
      'Breakfast: 3 boiled eggs, 1 multigrain toast and black coffee',
      'Lunch: 2 wheat rotis, 1 bowl yellow dal, grilled paneer (120 g) and cucumber salad',
      'Evening snack: roasted chana with salted buttermilk (chaas)',
      'Dinner: chicken or soya bhurji with mixed sabzi and 1 bowl plain curd',
    ],
    quote:
      'Showing up at 6:30 am four days a week changed everything once the plan was written down for me. Kabir kept my meals realistic with normal home food, and by Day 90 my jeans fit properly again.',
    images: {
      cover: images.freeWeightsZone,
      before: images.demoBeforeA,
      after: images.demoAfterA,
      gallery: [images.freeWeightsZone, images.functionalTurf, images.dumbbellRack, images.cardioSled],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'simran-k-womens-batch-90-days',
    name: 'Simran K.',
    title: "Demo: Simran K. — Women's batch confidence & strength",
    age: 26,
    suburb: 'Sector 11, Panchkula',
    category: "Women's batch",
    goal: 'Learn barbell basics and stay consistent after work breaks',
    programme: "Women's batch",
    days: 90,
    sessionsPerWeek: 4,
    startWeightKg: 68,
    nowWeightKg: 63,
    waistChangeCm: -5,
    liftChange: 'Trap-bar deadlift +25 kg',
    featured: true,
    summary:
      "Demo member (90 days, 4 sessions a week). Simran trained in the 9:00 to 11:00 am women's batch with Nisha, moving from light dumbbells to confident barbell deadlifts. Results vary. Every body is different.",
    story: {
      challenge:
        'Simran had bought two gym memberships in the past and stopped going within three weeks because the main floor felt crowded and nobody explained how to adjust the racks. She wanted a calm morning slot where she could learn proper form at her own pace alongside other women from Panchkula.',
      approach: [
        "Nisha onboarded Simran into the 9:00 to 11:00 am women's batch, starting with bodyweight squats, rows and kettlebell carries.",
        'By week four, Simran moved onto the trap-bar deadlift and dumbbell overhead press with weekly weight jumps.',
        'Saturday mobility sessions helped loosen tight hips and shoulders from hours of laptop work.',
      ],
      result:
        'In 90 days at four sessions a week, Simran went from 68 kg to 63 kg, dropped 5 cm at her waist and added 25 kg to her trap-bar deadlift. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: first full pull-up band set with clean tempo',
      'Week 4: moved from 10 kg kettlebell to 35 kg trap-bar deadlift',
      'Week 7: completed 30-minute HIIT circuit without stopping early',
      'Week 11: hit 55 kg trap-bar deadlift for 6 controlled reps',
    ],
    sampleDay: [
      'Breakfast: moong dal chilla (2) with mint chutney and low-fat curd',
      'Lunch: 1 bowl rajma, steamed rice, salad and 100 g grilled paneer',
      'Pre-workout: 1 banana and 5 soaked almonds',
      'Dinner: 2 rotis, palak paneer and roasted veggies',
    ],
    quote:
      "Having Nisha on the floor during the 9 to 11 am women's batch took away all my hesitation. I went from being nervous near the racks to loading my own plates and enjoying every morning session.",
    images: {
      cover: images.womensFloor,
      before: images.demoBeforeB,
      after: images.demoAfterB,
      gallery: [images.womensFloor, images.kettlebellWork, images.mobilityMat, images.groupStudio],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'rohan-m-muscle-gain-90-days',
    name: 'Rohan M.',
    title: 'Demo: Rohan M. — 90-day lean muscle gain',
    age: 24,
    suburb: 'Sector 22, Chandigarh',
    category: 'Muscle gain',
    goal: 'Add lean weight and build upper-body strength',
    programme: 'Build Phase',
    days: 90,
    sessionsPerWeek: 5,
    startWeightKg: 62,
    nowWeightKg: 66,
    waistChangeCm: 1,
    liftChange: 'Bench press +15 kg',
    featured: true,
    summary:
      'Demo member (90 days, 5 sessions a week). Rohan followed a tracked 5-day Build Phase split with Aman and ate consistent calorie surpluses from home meals. Results vary. Every body is different.',
    story: {
      challenge:
        'Despite training five days a week for a year, Rohan stayed stuck at 62 kg because he switched exercises every week and skipped meals during college classes. He needed a structured hypertrophy logbook, strict rest timers and a practical meal routine that did not rely on expensive tubs.',
      approach: [
        'Aman put Rohan on an upper/lower/push/pull/legs rotation, keeping the same core lifts for all 12 weeks.',
        'Every working set was logged to add either one rep or 2.5 kg each fortnight.',
        'Kabir added two calorie-dense home snacks—banana-milk-peanut shakes and paneer bhurji—to keep intake steady.',
      ],
      result:
        'Over 90 days at five sessions a week, Rohan gained 4 kg (62 kg to 66 kg) and added 15 kg to his barbell bench press with clean form. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: locked in 2-minute rest timers between every compound set',
      'Week 5: first set of 8 unassisted bodyweight chin-ups',
      'Week 9: barbell bench press moved past 65 kg for 6 reps',
      'Week 12: finished all 5 sessions a week with +4 kg on the scale',
    ],
    sampleDay: [
      'Breakfast: 4 whole eggs, 2 brown bread slices and 1 glass milk',
      'Lunch: 3 wheat rotis, 1 bowl black dal, 150 g chicken curry and salad',
      'Evening snack: banana shake with 1 tbsp peanut butter and curd',
      'Dinner: jeera rice, 150 g paneer bhurji and sautéed greens',
    ],
    quote:
      'Stopping the random machine-hopping and following Aman’s logbook made every session count. Putting on 4 kg cleanly while adding 15 kg to my bench press gave me real receipts by Day 90.',
    images: {
      cover: images.benchStation,
      before: images.demoBeforeC,
      after: images.demoAfterC,
      gallery: [images.benchStation, images.pullupRig, images.powerRacks, images.cableTower],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'harleen-b-beginners-90-days',
    name: 'Harleen B.',
    title: 'Demo: Harleen B. — Zero-to-confident beginner',
    age: 34,
    suburb: 'Sector 8, Panchkula',
    category: 'Beginners',
    goal: 'Build a 3-day habit and fix desk-related stiffness',
    programme: 'Strength Foundations',
    days: 90,
    sessionsPerWeek: 3,
    startWeightKg: 72,
    nowWeightKg: 68,
    waistChangeCm: -4,
    liftChange: 'Barbell row +12.5 kg',
    featured: true,
    summary:
      'Demo member (90 days, 3 sessions a week). Harleen had never stepped into a weight room before Day 1 and built a steady Monday-Wednesday-Friday routine. Results vary. Every body is different.',
    story: {
      challenge:
        'As a school teacher and parent in Sector 8, Harleen only had three 50-minute windows a week and felt anxious about hurting her knees or back. She wanted patient coaching from scratch, starting with light weights and clear posture cues rather than high-speed jumping circuits.',
      approach: [
        'Gurpreet paired Harleen with Nisha for an 8-week Strength Foundations block before transitioning to full-body strength.',
        'Every workout began with 8 minutes of hip and thoracic mobility so knees and shoulders felt warm before lifting.',
        'Weights progressed in small 2.5 kg steps only when all 10 reps looked smooth.',
      ],
      result:
        'After 90 days at three sessions a week, Harleen moved from 72 kg to 68 kg, reduced her waist by 4 cm and added 12.5 kg to her barbell row. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 1: learned hip hinge and box squat mechanics with a wooden dowel',
      'Week 3: completed first 3-week streak without missing a session',
      'Week 7: knee stiffness on stairs disappeared after goblet squat work',
      'Week 12: barbell row reached 32.5 kg for 3 sets of 10',
    ],
    sampleDay: [
      'Breakfast: vegetable poha with roasted peanuts and 1 cup chai',
      'Lunch: 2 rotis, seasonal sabzi, 1 bowl masoor dal and curd',
      'Evening snack: 1 apple and handful of roasted makhana',
      'Dinner: grilled tofu or paneer tikka (120 g) with clear vegetable soup',
    ],
    quote:
      'I walked in on Day 1 scared of picking up even a 5 kg dumbbell. Having coaches explain every movement calmly three evenings a week turned fitness into the easiest part of my schedule.',
    images: {
      cover: images.mobilityMat,
      before: images.demoBeforeB,
      after: images.demoAfterB,
      gallery: [images.mobilityMat, images.yogaStretch, images.womensFloor, images.squatRackFloor],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'karan-t-strength-90-days',
    name: 'Karan T.',
    title: 'Demo: Karan T. — Heavy barbell strength block',
    age: 31,
    suburb: 'Phase 7, Mohali',
    category: 'Strength',
    goal: 'Rebuild squat and deadlift numbers safely',
    programme: 'Build Phase',
    days: 90,
    sessionsPerWeek: 4,
    startWeightKg: 81,
    nowWeightKg: 82,
    waistChangeCm: -2,
    liftChange: 'Deadlift +30 kg',
    featured: false,
    summary:
      'Demo member (90 days, 4 sessions a week). Karan drove in from Phase 7, Mohali four evenings a week to clean up his barbell technique and hit new strength numbers. Results vary. Every body is different.',
    story: {
      challenge:
        'Karan’s deadlift had stalled at 105 kg for over a year, and his lower back felt fatigued after every leg day. He used to test one-rep maxes every second Friday without structured accessory work or planned recovery weeks, leading to repeated minor tweaks.',
      approach: [
        'Aman filmed Karan’s setup in week one, fixing his brace and bar path before adding any plates.',
        'Weeks 3 to 6 focused on paused squats, Romanian deadlifts and heavy dumbbell rows in the 5–8 rep range.',
        'A planned Week 7 deload kept his nervous system fresh for the final five-week strength push.',
      ],
      result:
        'Over 90 days at four sessions a week, Karan’s deadlift climbed by 30 kg to 135 kg while his waist dropped 2 cm at a steady 82 kg. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: fixed hip height and lat tightness on deadlift setup',
      'Week 5: hit 90 kg paused back squat for 3 sets of 5',
      'Week 7: completed deload week feeling completely pain-free',
      'Week 12: pulled 135 kg deadlift cleanly for 3 reps',
    ],
    sampleDay: [
      'Breakfast: 3-egg omelette with 2 whole wheat rotis and curd',
      'Lunch: 150 g grilled chicken breast, dal tadka, brown rice and salad',
      'Evening snack: whey or sattu drink with 1 banana before training',
      'Dinner: 2 rotis, rajma or chana masala and 100 g paneer',
    ],
    quote:
      'Aman spotted a small flaw in my deadlift setup on Day 1 that nobody had pointed out in two years. Following the Week 7 deload and logging every lift got me to 135 kg safely.',
    images: {
      cover: images.deadliftBay,
      before: images.demoBeforeC,
      after: images.demoAfterC,
      gallery: [images.deadliftBay, images.barbellSquat, images.plateLoaded, images.olympicLifting],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'mehak-g-fat-loss-90-days',
    name: 'Mehak G.',
    title: 'Demo: Mehak G. — Steady 90-day Lean Reset',
    age: 28,
    suburb: 'Zirakpur',
    category: 'Fat loss',
    goal: 'Build stamina and drop waist inches sustainably',
    programme: 'Lean Reset',
    days: 90,
    sessionsPerWeek: 4,
    startWeightKg: 74,
    nowWeightKg: 67.5,
    waistChangeCm: -6,
    liftChange: 'Hip thrust +35 kg',
    featured: false,
    summary:
      'Demo member (90 days, 4 sessions a week). Mehak commuted from Zirakpur for morning Lean Reset sessions combining strength circuits and Saturday Zumba/HIIT. Results vary. Every body is different.',
    story: {
      challenge:
        'Working remotely from Zirakpur meant Mehak sat for nine hours a day and barely hit 3,000 steps. Previous crash diets left her exhausted and irritable within two weeks. She wanted a balanced plan with enjoyable group energy, honest strength tracking and realistic home-cooked meals.',
      approach: [
        'Kabir paired three 45-minute strength sessions with one Saturday HIIT or Zumba class for variety.',
        'She targeted 8,000 daily steps around her society park instead of adding extra late-night cardio.',
        'Fortnightly body scans tracked muscle retention while weight trended down steadily.',
      ],
      result:
        'In 90 days at four sessions a week, Mehak moved from 74 kg to 67.5 kg, reduced her waist by 6 cm and added 35 kg to her hip thrust. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: hit 8,000 daily steps for 10 days straight',
      'Week 4: hip thrust progressed from 30 kg to 55 kg',
      'Week 8: energy stayed high through busy family wedding prep',
      'Week 12: completed 65 kg hip thrust for 10 controlled reps',
    ],
    sampleDay: [
      'Breakfast: besan chilla (2) stuffed with grated paneer and green chutney',
      'Lunch: 1 bowl dal makhani (light), 2 rotis and kachumber salad',
      'Evening snack: 1 bowl curd with roasted flaxseeds and 1 seasonal fruit',
      'Dinner: sautéed veggies with 120 g grilled paneer or egg bhurji',
    ],
    quote:
      'Zero crash diets and zero guilt over Sunday family lunches. The morning coaches kept workouts fun, and watching my hip thrust jump 35 kg kept me excited to show up every week.',
    images: {
      cover: images.hiitCircuit,
      before: images.demoBeforeA,
      after: images.demoAfterA,
      gallery: [images.hiitCircuit, images.cardioRow, images.groupStudio, images.conditioningSession],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'jashan-p-strength-90-days',
    name: 'Jashan P.',
    title: 'Demo: Jashan P. — 90-day athletic strength',
    age: 22,
    suburb: 'Sector 15, Chandigarh',
    category: 'Strength',
    goal: 'Build explosive power and clean barbell technique',
    programme: 'Strength Foundations',
    days: 90,
    sessionsPerWeek: 4,
    startWeightKg: 75,
    nowWeightKg: 77,
    waistChangeCm: -1,
    liftChange: 'Back squat +22.5 kg',
    featured: false,
    summary:
      'Demo member (90 days, 4 sessions a week). Jashan trained with Gurpreet on squat depth, sled sprints and overhead pressing for university sports prep. Results vary. Every body is different.',
    story: {
      challenge:
        'Playing weekend cricket and football left Jashan with tight ankles and inconsistent lower-body strength. He wanted to squat deep without heel lift, sprint faster on the turf and build resilient shoulders before university trials, without adding sluggish bulk.',
      approach: [
        'Gurpreet added ankle mobility drills before every lower-body session and switched Jashan to tempo back squats.',
        'Turf sled sprints and kettlebell swings built conditioning without pounding his knees on concrete.',
        'Upper-body days balanced overhead pressing with face pulls and strict pull-ups.',
      ],
      result:
        'Over 90 days at four sessions a week, Jashan added 22.5 kg to his back squat while moving cleanly from 75 kg to 77 kg and trimming 1 cm at his waist. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: full-depth goblet squat achieved without heels lifting',
      'Week 6: completed 10x20 m turf sprints with 40 kg sled',
      'Week 9: overhead press hit 50 kg for 5 strict reps',
      'Week 12: back squat reached 102.5 kg to full depth',
    ],
    sampleDay: [
      'Breakfast: 4 egg whites + 2 whole eggs, 2 parathas (minimal ghee) and curd',
      'Lunch: 2 rotis, rajma, rice and 100 g paneer',
      'Post-training: 1 glass milk with sattu and 1 banana',
      'Dinner: 150 g chicken curry, 2 rotis and green salad',
    ],
    quote:
      'Working on ankle mobility and tempo squats with Gurpreet completely changed how I move on the field. My back squat went up 22.5 kg and my knees feel stronger than ever.',
    images: {
      cover: images.barbellSquat,
      before: images.demoBeforeC,
      after: images.demoAfterC,
      gallery: [images.barbellSquat, images.functionalTurf, images.olympicLifting, images.powerRacks],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
  {
    slug: 'anjali-r-womens-batch-90-days',
    name: 'Anjali R.',
    title: "Demo: Anjali R. — Post-desk posture & 90-day glow up",
    age: 36,
    suburb: 'Sector 4, Panchkula',
    category: "Women's batch",
    goal: 'Relieve neck stiffness and build full-body tone',
    programme: '90-Day Glow Up',
    days: 90,
    sessionsPerWeek: 3,
    startWeightKg: 66,
    nowWeightKg: 62,
    waistChangeCm: -5,
    liftChange: 'Overhead press +10 kg',
    featured: false,
    summary:
      "Demo member (90 days, 3 sessions a week). Anjali joined the 9:00 am women's batch in Sector 20 to fix desk posture and build steady strength. Results vary. Every body is different.",
    story: {
      challenge:
        'Ten years of banking work in Sector 17 left Anjali with rounded shoulders, afternoon fatigue and tight hips. She had only three mornings a week free after dropping her kids at school and needed low-impact strength training that left her energised for the rest of the day.',
      approach: [
        "Nisha built a 45-minute full-body routine inside the 9:00 to 11:00 am women's batch three days a week.",
        'Every session opened with band pull-aparts and thoracic rotations before dumbbell presses and split squats.',
        'Simple protein additions like sprouts, paneer and curd kept meals easy to prep alongside family food.',
      ],
      result:
        'In 90 days at three sessions a week, Anjali moved from 66 kg to 62 kg, lost 5 cm at her waist and added 10 kg to her dumbbell overhead press. Results vary. Every body is different.',
    },
    weeklyNotes: [
      'Week 2: shoulder stiffness eased after daily band pull-apart warm-ups',
      'Week 5: completed first 3 sets of 10 full-depth split squats',
      'Week 8: afternoon energy slumps at the office stopped',
      'Week 12: pressed 10 kg dumbbells overhead for 8 clean reps',
    ],
    sampleDay: [
      'Breakfast: 1 bowl vegetable dalia with roasted moong sprouts',
      'Lunch: 2 wheat rotis, bhindi sabzi, 1 bowl curd and 100 g paneer',
      'Evening snack: 1 cup green tea with roasted chana and almonds',
      'Dinner: 1 bowl moong dal khichdi with cucumber raita',
    ],
    quote:
      "Forty-five minutes in the women's batch three mornings a week gave me my energy back. My neck pain from desk work is gone, and I feel stronger carrying groceries and chasing the kids.",
    images: {
      cover: images.yogaStretch,
      before: images.demoBeforeB,
      after: images.demoAfterB,
      gallery: [images.yogaStretch, images.womensFloor, images.mobilityMat, images.dumbbellRack],
    },
    isDemo: true,
    photoConsent: 'demo',
  },
]

export const featuredGlowUps = glowUps.filter((g) => g.featured)

export const glowUpCategories: { label: GlowUpCategory; slug: string }[] = [
  { label: 'Fat loss', slug: 'fat-loss' },
  { label: 'Muscle gain', slug: 'muscle-gain' },
  { label: 'Strength', slug: 'strength' },
  { label: "Women's batch", slug: 'womens-batch' },
  { label: 'Beginners', slug: 'beginners' },
]

/* ------------------------------------------------------------------ */
/* Programmes (6)                                                      */
/* ------------------------------------------------------------------ */

export const programmes: Programme[] = [
  {
    slug: '90-day-glow-up',
    name: '90-Day Glow Up',
    description:
      'Our flagship 13-week coaching track combining structured strength workouts, fortnightly body scans, weekly check-ins and realistic Indian meal habits so you build measurable Day 1 to Day 90 receipts.',
    longDescription:
      'Built for members who want clear structure from Day 1 to Day 90. You get a personalised training split, fortnightly body scans, lift tracking and practical protein habits using everyday ghar ka khana. Check with your doctor before you start.',
    includes: [
      'Day 1 movement check and body scan',
      'Custom 90-day training logbook',
      'Fortnightly coach check-ins',
      'Practical Indian meal targets',
      'Full gym floor & group class access',
      'Day 90 final test and review',
    ],
    sessionsPerWeek: '4 sessions / week',
    duration: '90 days (13 weeks)',
    goodFitIf: 'You want a structured 90-day roadmap, steady accountability and clear progress logs.',
    priceNote: 'Included with Quarterly (₹6,500) or Monthly (₹2,500) + Diet Plan option',
    photo: images.heroFloor,
    relatedGlowUpSlugs: ['aarav-s-fat-loss-90-days', 'anjali-r-womens-batch-90-days'],
  },
  {
    slug: 'strength-foundations',
    name: 'Strength Foundations',
    description:
      'An 8-week beginner-friendly onboarding block teaching squat, hinge, push, pull and core bracing safely on machines, dumbbells and barbells with close coach supervision on every floor session.',
    longDescription:
      'Everyone starts at Day 1. Over 8 weeks, a coach walks you through machines, dumbbells and basic barbell patterns so you never feel lost on the gym floor. Check with your doctor before you start.',
    includes: [
      'Guided machine and rack orientation',
      '3-day full-body starter plan',
      'Posture and mobility warm-ups',
      'Form feedback in every session',
      'Gradual 2.5 kg weight progressions',
      'Zero-intimidation floor culture',
    ],
    sessionsPerWeek: '3 sessions / week',
    duration: '8 weeks',
    goodFitIf: 'This is your first gym membership or you are returning after a long break.',
    priceNote: 'Included with Monthly (₹2,500) or Quarterly (₹6,500) membership',
    photo: images.squatRackFloor,
    relatedGlowUpSlugs: ['harleen-b-beginners-90-days', 'jashan-p-strength-90-days'],
  },
  {
    slug: 'lean-reset',
    name: 'Lean Reset',
    description:
      'Steady fat-loss programming pairing 45-minute resistance circuits, turf sled intervals and daily step targets with simple calorie-aware Indian meals—built for lasting energy rather than crash dieting.',
    longDescription:
      'Designed to support sustainable fat loss while protecting muscle and joint health. We combine coached strength work with turf intervals and realistic home-food protein targets. Check with your doctor before you start.',
    includes: [
      '3 strength + 1 conditioning split',
      'Turf sleds, rowers & HIIT blocks',
      'Daily step & recovery targets',
      'Indian home-food portion guide',
      'Fortnightly waist & weight tracking',
      'Joint-friendly exercise scaling',
    ],
    sessionsPerWeek: '4 sessions / week',
    duration: '12 weeks',
    goodFitIf: 'You want to drop waist inches steadily without extreme diets or endless treadmill hours.',
    priceNote: 'Monthly ₹2,500 · Optional Diet Plan add-on ₹1,500',
    photo: images.hiitCircuit,
    relatedGlowUpSlugs: ['aarav-s-fat-loss-90-days', 'mehak-g-fat-loss-90-days'],
  },
  {
    slug: 'build-phase',
    name: 'Build Phase',
    description:
      'Progressive barbell and dumbbell hypertrophy blocks for members ready to add lean muscle and push squat, bench and deadlift numbers through logged sets, strict tempo and planned deloads.',
    longDescription:
      'Structured push-pull-legs or upper/lower blocks using power racks, calibrated plates and plate-loaded machines. Coaches review your squat, bench and deadlift form so you add weight safely. Check with your doctor before you start.',
    includes: [
      '4 or 5-day hypertrophy split',
      'Squat, bench & deadlift form checks',
      'Progressive overload logbook',
      'Scheduled Week 7 deload',
      'Calorie-surplus Indian meal tips',
      'Accessory work for lagging lifts',
    ],
    sessionsPerWeek: '4–5 sessions / week',
    duration: '12 weeks',
    goodFitIf: 'You already train regularly and want measurable muscle gain and lift numbers.',
    priceNote: 'Included with Monthly (₹2,500) to Annual (₹18,000) memberships',
    photo: images.deadliftBay,
    relatedGlowUpSlugs: ['rohan-m-muscle-gain-90-days', 'karan-t-strength-90-days'],
  },
  {
    slug: 'womens-batch',
    name: "Women's batch",
    description:
      'A dedicated Monday to Saturday 9:00 to 11:00 am floor window reserved exclusively for women members, coached by Nisha Verma with strength, mobility and conditioning scaled to your pace.',
    longDescription:
      "Every Monday to Saturday from 9:00 am to 11:00 am, the Sector 20 floor is reserved exclusively for women members, led by coach Nisha Verma. Learn barbells, kettlebells and mobility in a supportive space. Check with your doctor before you start.",
    includes: [
      'Exclusive 9:00 – 11:00 am floor access',
      'Coached by Nisha Verma',
      'Strength, mobility & HIIT mix',
      'Beginner-friendly rack guidance',
      'Zumba & yoga studio classes',
      'Private changing and locker area',
    ],
    sessionsPerWeek: '3–5 sessions / week',
    duration: 'Ongoing monthly',
    goodFitIf: 'You prefer a dedicated women-only morning slot with hands-on coaching.',
    priceNote: 'Included in all standard memberships from ₹2,500 / month',
    photo: images.womensFloor,
    relatedGlowUpSlugs: ['simran-k-womens-batch-90-days', 'anjali-r-womens-batch-90-days'],
  },
  {
    slug: 'personal-training',
    name: 'Personal training',
    description:
      'Dedicated 1-on-1 floor coaching tailored to your exact schedule, injury history and 90-day goals—with every rep watched, loads adjusted weekly and WhatsApp check-ins between sessions.',
    longDescription:
      'Work directly with Gurpreet, Nisha, Aman or Kabir for 12 coached sessions a month. Ideal if you are returning from a break, preparing for an event, or want maximum accountability in 50 minutes. Check with your doctor before you start.',
    includes: [
      '12 dedicated 1-on-1 sessions / month',
      'Flexible morning or evening slots',
      'Custom mobility warm-ups',
      'Weekly form & load adjustments',
      'WhatsApp check-ins between sessions',
      'Body scan & custom diet guidance',
    ],
    sessionsPerWeek: '3 coached sessions / week',
    duration: 'Monthly renewable',
    goodFitIf: 'You want 100% hands-on coaching, custom pacing and zero guesswork.',
    priceNote: '₹8,000 / month add-on (12 sessions) + active gym membership',
    photo: images.olympicLifting,
    relatedGlowUpSlugs: ['karan-t-strength-90-days', 'harleen-b-beginners-90-days'],
  },
]

/* ------------------------------------------------------------------ */
/* Plans & Add-ons                                                     */
/* ------------------------------------------------------------------ */

export const plans: PlansData = {
  registrationFee: '₹1,000',
  registrationNote: 'One-time registration fee ₹1,000 (waived on Annual plan)',
  freeTrial: 'One day pass — pehla din on us',
  tiers: [
    {
      name: 'Monthly',
      price: '₹2,500',
      billing: 'per month',
      registrationNote: '+ ₹1,000 one-time registration',
    },
    {
      name: 'Quarterly',
      price: '₹6,500',
      billing: '3 months (₹2,167 / month)',
      registrationNote: '+ ₹1,000 one-time registration',
      highlight: true,
    },
    {
      name: 'Half-yearly',
      price: '₹11,000',
      billing: '6 months (₹1,833 / month)',
      registrationNote: '+ ₹1,000 one-time registration',
    },
    {
      name: 'Annual',
      price: '₹18,000',
      billing: '12 months (₹1,500 / month)',
      registrationNote: 'Registration ₹1,000 waived free',
    },
  ],
  addOns: [
    {
      name: 'Personal training',
      price: '₹8,000 / month',
      note: '12 dedicated 1-on-1 coached sessions a month',
    },
    {
      name: 'Body scan',
      price: '₹500',
      note: 'InBody-style composition & measurement check',
    },
    {
      name: 'Diet plan',
      price: '₹1,500',
      note: 'Custom Indian home-food meal chart & protein targets',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 90-Day Roadmap                                                      */
/* ------------------------------------------------------------------ */

export const roadmap: RoadmapStep[] = [
  {
    title: 'Day 1 setup and body scan',
    timeframe: 'Day 1 · 30 minutes',
    description:
      'Claim your free one-day trial pass, complete your baseline body scan, check basic squat and shoulder mobility with a coach, and set your 90-day goal.',
  },
  {
    title: 'Weeks 1 to 2: Foundations',
    timeframe: 'Weeks 1 – 2',
    description:
      'Learn machine settings, barbell setup and breathing mechanics at manageable weights so your joints adapt and your weekly schedule locks in.',
  },
  {
    title: 'Weeks 3 to 6: Build',
    timeframe: 'Weeks 3 – 6',
    description:
      'Log every working set and add small weight or rep jumps each week across your main lifts, paired with steady protein and step habits.',
  },
  {
    title: 'Week 7: Deload',
    timeframe: 'Week 7',
    description:
      'Dial volume back by 30% for one planned recovery week so fatigue clears, joints feel fresh and form stays crisp before the final push.',
  },
  {
    title: 'Weeks 8 to 12: Push',
    timeframe: 'Weeks 8 – 12',
    description:
      'Build toward your strongest working sets of the block while tightening conditioning intervals and fortnightly coach check-ins.',
  },
  {
    title: 'Day 90 final test and photos',
    timeframe: 'Day 90',
    description:
      'Re-run your body scan, test your key lifts, compare Day 1 to Day 90 numbers side by side and plan your next block. Results vary. Every body is different.',
  },
]

/* ------------------------------------------------------------------ */
/* Trainers (4 Demo Coaches)                                           */
/* ------------------------------------------------------------------ */

export const trainers: Trainer[] = [
  {
    name: 'Gurpreet Singh',
    role: 'Head Coach',
    speciality: 'Barbell strength & 90-day programming',
    certification: 'NSCA-CSCS & K11 Master Trainer (demo)',
    bio: 'Gurpreet opened DAY ONE Fitness in Sector 20, Panchkula in 2019 after coaching athletes and everyday lifters across the Tricity. He oversees programme design, leads morning barbell sessions and ensures every beginner gets clear technique cues from Day 1.',
    photo: images.portraitGurpreet,
  },
  {
    name: 'Nisha Verma',
    role: 'Coach',
    speciality: "Women's batch & mobility",
    certification: 'ACE CPT & Functional Mobility Specialist (demo)',
    bio: "Nisha leads the Monday-to-Saturday 9:00 to 11:00 am women's batch, yoga and mobility classes. She helps first-time lifters build barbell confidence while helping desk professionals ease neck, hip and lower-back stiffness through steady strength progression.",
    photo: images.portraitNisha,
  },
  {
    name: 'Aman Rathore',
    role: 'Coach',
    speciality: 'Strength & hypertrophy',
    certification: 'REPS India Level 4 Strength Coach (demo)',
    bio: 'Aman programmes our Build Phase and Strength Foundations tracks, coaching squat, bench and deadlift mechanics on the Sector 20 platforms. He keeps rest timers honest, reviews weekly training logs and guides members safely through planned deload weeks.',
    photo: images.portraitAman,
  },
  {
    name: 'Kabir Sethi',
    role: 'Coach',
    speciality: 'Fat loss & nutrition',
    certification: 'Precision Nutrition L1 & HIIT Coach (demo)',
    bio: 'Kabir runs Lean Reset, HIIT conditioning circuits and practical Indian nutrition coaching. Instead of extreme crash diets, he helps members adapt everyday dal, paneer, curd, eggs and roti meals to hit sustainable fat-loss and energy goals.',
    photo: images.portraitKabir,
  },
]

/* ------------------------------------------------------------------ */
/* Facilities (10)                                                     */
/* ------------------------------------------------------------------ */

export const facilities: Facility[] = [
  {
    name: '6 Olympic Power Racks',
    zone: 'Strength floor',
    description: 'Competition-grade racks with safety spotter arms and calibrated steel plates.',
    photo: images.powerRacks,
  },
  {
    name: '2 Deadlift Platforms',
    zone: 'Strength floor',
    description: 'Shock-absorbing hardwood and rubber lifting platforms with bumper plates from 5 kg to 25 kg.',
    photo: images.deadliftBay,
  },
  {
    name: 'Free Weights & Dumbbells',
    zone: 'Main floor',
    description: 'Full pairs of rubber hex dumbbells from 2.5 kg up to 50 kg plus adjustable benches.',
    photo: images.dumbbellRack,
  },
  {
    name: '20-Metre Functional Turf',
    zone: 'Functional zone',
    description: 'Sled lane equipped with prowler sleds, kettlebells, battle ropes and plyo boxes.',
    photo: images.functionalTurf,
  },
  {
    name: 'Cardio & Ergometer Bay',
    zone: 'Cardio zone',
    description: 'Commercial treadmills, Concept2 rowers, ski-ergs and air bikes for steady or interval work.',
    photo: images.cardioRow,
  },
  {
    name: 'Plate-Loaded & Cable Line',
    zone: 'Machine zone',
    description: 'Dual cable crossovers, lat pulldowns, leg press and chest-supported row machines.',
    photo: images.cableTower,
  },
  {
    name: 'Group Class Studio',
    zone: 'Studio',
    description: 'Sprung-floor studio hosting daily Strength, HIIT, Yoga, Zumba and Mobility batches.',
    photo: images.groupStudio,
  },
  {
    name: 'Mobility & Recovery Corner',
    zone: 'Recovery zone',
    description: 'Dedicated mats, foam rollers, resistance bands and massage guns for warm-up and cool-down.',
    photo: images.mobilityMat,
  },
  {
    name: 'Body Scan & Coaching Desk',
    zone: 'Front desk',
    description: 'Private body-scan corner for Day 1, fortnightly and Day 90 progress check-ins.',
    photo: images.conditioningSession,
  },
  {
    name: 'Showers, Lockers & RO Water',
    zone: 'Changing rooms',
    description: 'Clean separate changing rooms, hot showers, day lockers and chilled RO drinking water.',
    photo: images.yogaStretch,
  },
]

/* ------------------------------------------------------------------ */
/* Weekly Timetable                                                    */
/* ------------------------------------------------------------------ */

export const timetable: TimetableSlot[] = [
  {
    time: '6:30 am',
    mon: 'Strength',
    tue: 'HIIT',
    wed: 'Strength',
    thu: 'Mobility',
    fri: 'Strength',
    sat: 'HIIT',
    sun: 'Open gym',
  },
  {
    time: '8:00 am',
    mon: 'Mobility',
    tue: 'Strength',
    wed: 'HIIT',
    thu: 'Strength',
    fri: 'Yoga',
    sat: 'Zumba',
    sun: 'Yoga',
  },
  {
    time: '9:30 am',
    mon: "Women's batch (Strength)",
    tue: "Women's batch (HIIT)",
    wed: "Women's batch (Strength)",
    thu: "Women's batch (Mobility)",
    fri: "Women's batch (Zumba)",
    sat: "Women's batch (Yoga)",
    sun: 'Open gym',
  },
  {
    time: '6:00 pm',
    mon: 'Strength',
    tue: 'Zumba',
    wed: 'HIIT',
    thu: 'Strength',
    fri: 'Mobility',
    sat: 'Strength',
    sun: 'Closed after 1:00 pm',
  },
  {
    time: '7:30 pm',
    mon: 'HIIT',
    tue: 'Strength',
    wed: 'Yoga',
    thu: 'HIIT',
    fri: 'Strength',
    sat: 'Mobility',
    sun: 'Closed after 1:00 pm',
  },
]

/* ------------------------------------------------------------------ */
/* Testimonials (5 Demo Reviews)                                       */
/* ------------------------------------------------------------------ */

export const heroQuote = {
  text: glowUps[0].quote,
  name: `${glowUps[0].name} (Demo)`,
  suburb: glowUps[0].suburb,
}

export const testimonials: Testimonial[] = [
  {
    name: 'Aarav S.',
    suburb: 'Sector 20, Panchkula',
    glowUpSlug: 'aarav-s-fat-loss-90-days',
    quote:
      'Demo review: Four 6:30 am sessions a week with Kabir helped me drop 7 kg in 90 days while still eating normal home-cooked dal, roti and paneer.',
    isDemo: true,
  },
  {
    name: 'Simran K.',
    suburb: 'Sector 11, Panchkula',
    glowUpSlug: 'simran-k-womens-batch-90-days',
    quote:
      "Demo review: Nisha's 9 to 11 am women's batch gave me the confidence to learn barbell deadlifts properly. I went from nervous to loading my own plates.",
    isDemo: true,
  },
  {
    name: 'Rohan M.',
    suburb: 'Sector 22, Chandigarh',
    glowUpSlug: 'rohan-m-muscle-gain-90-days',
    quote:
      "Demo review: Following Aman's Build Phase logbook stopped me from jumping between random machines. Adding 15 kg to my bench press by Day 90 felt huge.",
    isDemo: true,
  },
  {
    name: 'Harleen B.',
    suburb: 'Sector 8, Panchkula',
    glowUpSlug: 'harleen-b-beginners-90-days',
    quote:
      'Demo review: As a complete beginner at 34, I appreciated how patiently the coaches taught every squat and row without pushing me too fast.',
    isDemo: true,
  },
  {
    name: 'Karan T.',
    suburb: 'Phase 7, Mohali',
    glowUpSlug: 'karan-t-strength-90-days',
    quote:
      'Demo review: Worth the drive from Mohali. Fixing my deadlift brace in week one and taking the Week 7 deload unlocked a clean 135 kg pull.',
    isDemo: true,
  },
]

/* ------------------------------------------------------------------ */
/* FAQs (8, plain English, 40–60 words each)                           */
/* ------------------------------------------------------------------ */

export const faqs: Faq[] = [
  {
    question: 'What should I wear and bring for my workout?',
    answer:
      'Wear comfortable athletic clothing such as a t-shirt and track pants or shorts, along with clean indoor training shoes that you change into at the entrance. Please carry a small hand towel for benches and a refillable water bottle for our chilled RO water stations.',
  },
  {
    question: 'How does the free one-day trial pass work?',
    answer:
      'Your first day at DAY ONE Fitness is free. Book your one-day pass through our contact form or message us on WhatsApp with your preferred time slot. Show up with photo ID and clean shoes to tour the Sector 20 floor, try a workout and chat with a coach.',
  },
  {
    question: 'Can I freeze my membership when I travel?',
    answer:
      'Yes. Quarterly, half-yearly and annual memberships can be frozen for travel, exams or medical rest lasting 10 days or longer. Just message us on WhatsApp at least 48 hours before you leave, and we will extend your end date by the exact number of frozen days.',
  },
  {
    question: "How does the women's batch work?",
    answer:
      "Our women's batch runs Monday to Saturday from 9:00 am to 11:00 am on the main Sector 20 floor. During these two hours, the gym is reserved exclusively for women members and coached by Nisha Verma, covering strength, mobility, HIIT and Zumba at no extra membership fee.",
  },
  {
    question: 'I am a complete beginner. Will someone guide me?',
    answer:
      'Yes. Most members join with zero prior gym experience. On Day 1 a coach runs a basic movement check and sets you up on Strength Foundations, teaching machine adjustments, dumbbell form and barbell basics step by step so you always know what to do on the floor.',
  },
  {
    question: 'What qualifications do your trainers hold?',
    answer:
      'Our coaching team holds recognised strength, personal training and nutrition certifications (listed as demo placeholders on the Trainers page) alongside active first-aid training. Every floor coach is trained to scale exercises safely for beginners and desk workers. Check with your doctor before you start.',
  },
  {
    question: 'Is parking available near SCO 118, Sector 20?',
    answer:
      'Yes. SCO 118 sits right off the main Sector 20 market road in Panchkula with free two-wheeler and car parking bays directly in front of the building. Early morning 5:30 am to 8:30 am and evening slots always have plenty of open bays nearby.',
  },
  {
    question: 'What is your refund and cancellation policy?',
    answer:
      'Monthly plans are pay-as-you-go and simply stop at the end of your 30-day cycle with no cancellation penalty. For quarterly, half-yearly and annual plans, fees are non-refundable after 7 days of activation, though unused months can be frozen for medical reasons or transferred once to a family member.',
  },
]

/* ------------------------------------------------------------------ */
/* Areas (Panchkula, Chandigarh, Mohali, Zirakpur)                     */
/* ------------------------------------------------------------------ */

export const areas = [
  'Panchkula Sector 4',
  'Panchkula Sector 5',
  'Panchkula Sector 6',
  'Panchkula Sector 8',
  'Panchkula Sector 11',
  'Panchkula Sector 20',
  'Chandigarh Sector 15',
  'Chandigarh Sector 16',
  'Chandigarh Sector 17',
  'Chandigarh Sector 22',
  'Chandigarh Sector 34',
  'Chandigarh Sector 35',
  'Mohali Phase 3B2',
  'Mohali Phase 7',
  'Zirakpur',
] as const

/* ------------------------------------------------------------------ */
/* Navigation and footer                                               */
/* ------------------------------------------------------------------ */

export const trialHref = '/contact'
export const quoteHref = trialHref

export const mainNav: NavLink[] = [
  { label: 'Glow-ups', href: '/glow-ups' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Trainers', href: '/trainers' },
]

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Glow-ups',
    links: glowUpCategories.map((c) => ({
      label: c.label,
      href: `/glow-ups?category=${c.slug}`,
    })),
  },
  {
    heading: 'Programmes',
    links: programmes.map((p) => ({
      label: p.name,
      href: `/programmes#${p.slug}`,
    })),
  },
  {
    heading: 'The gym',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'Facilities', href: '/facilities' },
      { label: 'Trainers', href: '/trainers' },
      { label: 'Timetable', href: '/facilities#timetable' },
    ],
  },
]

export const footerAreas = areas.slice(0, 6)

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export const socialLinks: NavLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'WhatsApp', href: company.whatsappHref },
]

export const trustFacts = [
  'Mon–Sat 5:30 am – 10:30 pm',
  'Plans from ₹2,500 / month',
  "Women's batch 9:00 – 11:00 am",
  'Pehla din on us — 1-day trial',
]

/* ------------------------------------------------------------------ */
/* Programmes page                                                     */
/* ------------------------------------------------------------------ */

export const programmesPage = {
  title: 'Programmes',
  intro:
    'Six structured training tracks at DAY ONE Fitness in Sector 20, Panchkula. Transparent monthly prices in INR, real timings, and coaches on the floor every day. Check with your doctor before you start.',
  costTableHeading: 'Plans & timetable overview',
  costTableNote:
    'Monthly ₹2,500 · Quarterly ₹6,500 · Half-yearly ₹11,000 · Annual ₹18,000 (₹1,000 registration waived on Annual). Check with your doctor before you start.',
  onEveryJobHeading: 'Included with every plan',
  onEveryJob: [
    'Day 1 setup, movement screen and floor orientation with a coach.',
    'Access to 6 Olympic power racks, 2 deadlift platforms, dumbbells up to 50 kg and 20 m sled turf.',
    'Clean separate changing rooms, hot showers, lockers and chilled RO drinking water.',
    "Dedicated women's batch Monday to Saturday, 9:00 am to 11:00 am with Nisha Verma.",
    'Practical Indian home-food protein guidance with zero supplement sales pressure.',
    'Free membership freeze for travel or medical rest of 10 days or longer on multi-month plans.',
  ],
  faqHeading: 'Questions people ask',
}

/* ------------------------------------------------------------------ */
/* Trainers page                                                       */
/* ------------------------------------------------------------------ */

export const trainersPage = {
  title: 'Your coaches',
  introParagraphs: [
    `Gurpreet Singh opened DAY ONE Fitness at SCO 118, Sector 20, Panchkula in ${company.opened} after seeing beginners handed a generic chart and left alone on crowded gym floors.`,
    `Today our four lead coaches support ${company.membersLabel} members across Panchkula, Chandigarh, Mohali and Zirakpur with structured 90-day programmes, honest timings and floor coaching every day.`,
  ],
  timelineHeading: 'How DAY ONE grew',
  timeline: [
    {
      year: '2019',
      title: 'First floor opens in Sector 20',
      description:
        'Gurpreet Singh opened DAY ONE Fitness at SCO 118, Sector 20, Panchkula with Olympic power racks, deadlift platforms and a 20-metre turf lane.',
    },
    {
      year: '2021',
      title: "Women's batch launched",
      description:
        "Nisha Verma introduced the Monday-to-Saturday 9:00 to 11:00 am women's batch, giving first-time lifters a dedicated morning training floor.",
    },
    {
      year: '2023',
      title: 'Group studio & mobility zone added',
      description:
        'Expanded with a sprung-floor studio for Strength, HIIT, Yoga, Zumba and Mobility sessions alongside a dedicated recovery corner.',
    },
    {
      year: '2025',
      title: '1,200+ members coached',
      description:
        'Crossed 1,200 members across Panchkula, Chandigarh, Mohali and Zirakpur with a 4.8 demo rating across 312 reviews.',
    },
    {
      year: '2026',
      title: 'Open 7 days a week',
      description:
        'Open Mon–Sat 5:30 am to 10:30 pm and Sun 7:00 am to 1:00 pm, with a free one-day trial pass for every newcomer.',
    },
  ],
  principlesHeading: 'How we coach',
  principles: [
    {
      title: 'We check in every week',
      description:
        'Coaches review your training logbook, attendance and lift progression every week so you never drift through a 90-day block without feedback.',
    },
    {
      title: 'We teach form before weight',
      description:
        'You learn squat, hinge, press and row mechanics with manageable loads in Weeks 1 and 2 before adding heavier plates.',
    },
    {
      title: 'We never shame a Day 1',
      description:
        'Everyone starts somewhere. Whether you are lifting an empty barbell or restarting after a break, you get calm, respectful guidance on our floor.',
    },
  ],
  teamHeading: 'Meet the trainers',
  licencesHeading: 'Certifications & floor standards',
  licencesNote: 'All certifications and registration numbers below are demo placeholders for this showcase site.',
  licences: [
    {
      item: 'Coaching credentials',
      reference: 'NSCA / ACE / REPS / PN (demo)',
      detail: 'Lead coaches hold recognised strength, conditioning, mobility and nutrition certifications.',
    },
    {
      item: 'First aid & AED',
      reference: 'Active on-floor kit (demo)',
      detail: 'Automated external defibrillator and first-aid station maintained at the Sector 20 front desk.',
    },
    {
      item: 'Safety & hygiene',
      reference: 'Daily sanitisation log (demo)',
      detail: 'Racks, benches, mats and washrooms cleaned between morning, midday and evening peaks.',
    },
    {
      item: 'GST registration',
      reference: `GSTIN ${company.gstin}`,
      detail: 'Standard tax invoice issued on all memberships and personal training add-ons.',
    },
  ],
  workshop: {
    heading: 'Visit the Sector 20 floor',
    description:
      'Drop into SCO 118, Sector 20, Panchkula any day during open hours to tour the racks, meet a coach and claim your free one-day trial pass.',
    photo: {
      src: images.heroFloor.src,
      alt: 'Main gym floor at DAY ONE Fitness, SCO 118, Sector 20, Panchkula',
    },
    parkingNote:
      'Free two-wheeler and car parking is available directly outside SCO 118 on the Sector 20 market road.',
  },
}

/* ------------------------------------------------------------------ */
/* Contact / Free Trial Pass page                                      */
/* ------------------------------------------------------------------ */

export const contactPage = {
  title: 'Get a free trial pass',
  intro: 'Pehla din on us. Fill out the short form below or message us on WhatsApp to book your one-day pass.',
  ageRangeOptions: ['18–24', '25–30', '31–35', '36–40', '40+'] as const,
  goalOptions: ['Fat loss', 'Muscle gain', 'Strength', 'Just starting'] as const,
  batchOptions: [
    'Morning (5:30 am – 11:00 am)',
    'Evening (4:00 pm – 10:30 pm)',
    "Women's batch (9:00 – 11:00 am)",
  ] as const,
  experienceOptions: ['Beginner', 'Some', 'Regular'] as const,
  mapImage: {
    src: '/panchkula-map.svg',
    alt: 'Street map showing DAY ONE Fitness at SCO 118, Sector 20, Panchkula 134116 (demo)',
  },
  consentLabel: 'I agree to be contacted by phone or WhatsApp about my free trial pass',
  consentPrivacyLinkText: 'Read our privacy policy',
  submitLabel: 'Get a free trial pass',
  submittingLabel: 'Booking...',
  resetLabel: 'Book another trial pass',
  workLinkLabel: 'See the glow-ups',
}

/* ------------------------------------------------------------------ */
/* Legal & sitemap pages                                               */
/* ------------------------------------------------------------------ */

export const privacyPage = {
  title: 'Privacy policy',
  updated: 'Updated January 2026',
  sections: [
    {
      heading: 'What we collect through this website',
      body: 'When you request a free one-day trial pass through our contact form, we collect your name, +91 mobile number, age range, primary training goal, preferred batch timing, training experience level, and any optional health or injury note you choose to share. We do not use user login accounts, ad retargeting pixels, or third-party behavioural trackers on this website.',
    },
    {
      heading: 'How we use your details',
      body: 'Our coaching and front-desk team uses your contact details solely to confirm your free trial pass slot at SCO 118, Sector 20, Panchkula, prepare a safe Day 1 movement orientation, and answer membership or timetable questions. Any optional injury or health note is read only by the coach assigned to your Day 1 session so exercises can be scaled appropriately. We never sell, rent, or share member phone numbers with spam lists, lead brokers, or outside marketing agencies.',
    },
    {
      heading: 'Who else sees your information',
      body: 'Only authorised DAY ONE Fitness coaches and front-desk staff assigned to your trial pass or active membership can view your enquiry details. If you join a membership plan and request a GST tax invoice, billing records are handled solely for statutory accounting compliance in India.',
    },
    {
      heading: 'How long we keep enquiry records',
      body: 'Trial pass enquiries that do not convert into an active membership are deleted from our front-desk register after 12 months. Active member profiles, signed consent forms for any before-and-after photography, and GST billing records are retained only for as long as required under applicable Indian accounting and business rules.',
    },
    {
      heading: 'How to access, correct or delete your information',
      body: `You can ask to see a copy of the personal details we hold for you, request a correction, or ask us to delete an earlier enquiry at any time. Email ${company.email}, call ${company.phone}, or visit SCO 118, Sector 20, Panchkula during open hours, and we will complete your request within five working days.`,
    },
  ],
  demoNotice:
    'Demo template: DAY ONE Fitness is a fictional demonstration business. Replace this privacy policy with your business’s reviewed legal privacy policy before publishing to the public.',
}

export const termsPage = {
  title: 'Terms of service',
  updated: 'Updated January 2026',
  sections: [
    {
      heading: 'Website information and demo results',
      body: 'All member glow-ups, lift numbers, body scan figures, and Google review counts on this website are demonstration placeholders. Results vary. Every body is different. Real member photos are used only with written consent, and individual progress depends on attendance, training consistency, sleep, and nutrition.',
    },
    {
      heading: 'Health and medical clearance',
      body: 'Physical strength and conditioning training carries inherent risk. Check with your doctor before you start any exercise programme, especially if you have pre-existing heart, blood pressure, joint, spine, metabolic, or respiratory conditions. Please inform your floor coach before lifting if you feel dizzy, unwell, or experience sharp pain.',
    },
    {
      heading: 'Free trial pass and memberships',
      body: 'One free one-day trial pass is available per local resident with valid photo ID. Membership plans in this demo are priced in INR (₹): Monthly ₹2,500, Quarterly ₹6,500, Half-yearly ₹11,000, and Annual ₹18,000, plus a one-time ₹1,000 registration fee that is waived free on the Annual plan. Optional add-ons include Personal training (₹8,000 a month for 12 sessions), Body scan (₹500), and Diet plan (₹1,500).',
    },
    {
      heading: 'Freeze and refund rules',
      body: 'Quarterly, half-yearly, and annual plans can be frozen for up to 30 days per billing cycle for travel, work trips, exams, or medical rest. Freeze requests must cover at least 10 consecutive days and be sent on WhatsApp at least 48 hours before your break starts. Monthly plans stop at the end of the 30-day cycle with no cancellation fee. For demo purposes, multi-month plans are refundable within 7 days of activation (excluding the ₹1,000 registration fee); after 7 days, remaining months can be frozen or transferred once to a family member.',
    },
    {
      heading: 'Gym floor etiquette and safety',
      body: 'Members must wear clean indoor training shoes, use a towel on benches, re-rack weights after use, and follow coach safety instructions around Olympic power racks, deadlift platforms, and the 20-metre sled turf.',
    },
  ],
  demoNotice:
    'Demo template: DAY ONE Fitness is not a real business. Replace these terms with reviewed gym membership terms before launch.',
}

export const notFoundPage = {
  title: 'That page is not here.',
  body: 'This address does not match a page on our site, so choose one of our main sections below.',
  links: [
    { label: 'Get a free trial pass', href: '/contact' },
    { label: 'See the glow-ups', href: '/glow-ups' },
    { label: 'View programmes', href: '/programmes' },
  ],
}

export const sitemapPage = {
  title: 'Sitemap',
  intro: 'Every page, programme and demo member glow-up on the DAY ONE Fitness website.',
}
