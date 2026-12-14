export type ScreenId = 'home' | 'menu' | 'product' | 'reorder'

export interface ScreenshotMeta {
  id: ScreenId
  src: string
  alt: string
  title: string
  subtitle: string
}

export type FeatureIcon = 'zap' | 'calendar' | 'repeat' | 'ops'

export interface Feature {
  icon: FeatureIcon
  title: string
  body: string
}

export interface ReviewReply {
  author: string
  date: string
  text: string
}

export interface Review {
  id: string
  name: string
  initials: string
  rating: number
  date: string
  text: string
  helpful: number
  device: string
  reply?: ReviewReply
}

export interface SimilarApp {
  name: string
  developer: string
  rating: number
  meta: string
  letter: string
  className: string
  markClass: string
}

export interface Release {
  version: string
  date: string
  notes: string[]
}

export interface PermissionGroup {
  title: string
  summary: string
  items: string[]
}

export const app = {
  name: 'Spryzo',
  developer: 'Spryzo Labs',
  verified: true,
  category: 'Food & Shopping',
  tagline: 'Groceries in minutes. Home-style meals, every day.',
  price: 'Free',
  purchases: 'Offers · Free delivery on orders above ₹199',
  rating: 4.8,
  reviewCount: 128431,
  downloads: 1_240_000,
  downloadsLabel: '1M+',
  size: '24.6 MB',
  version: '4.2.0',
  updated: 'Aug 12, 2026',
  released: 'Mar 2019',
  minAndroid: 'Android 9.0+',
  contentRating: 'Everyone',
  contentRatingBadge: '3+',
  packageName: 'app.spryzo.store',
  languages: 'English, Danish, German, Japanese, Spanish',
  description: [
    'Spryzo (Sprynt) is a quick-commerce and food-delivery startup concept focused on making everyday deliveries convenient, affordable, and efficient. Shop daily essentials in minutes — dairy, cold drinks, biscuits, chocolates, instant food and more — delivered to your chosen address.',
    'Alongside quick commerce, Spryzo offers a home-style meal subscription: subscribe to a plan, choose your meals, manage preferences, and skip or pause deliveries whenever you need. See today\'s lunch and dinner, your remaining plan days, and upcoming meals at a glance.',
    'Under the hood, Spryzo is one delivery-tech ecosystem: separate Flutter apps for customers and riders, Firebase / Firestore for backend data, a dedicated OTP backend using 2Factor, and an internal Ops Hub for managing orders, kitchens, riders, and operations.',
  ],
  features: [
    {
      icon: 'zap',
      title: 'Quick commerce in 10–20 minutes',
      body: 'Groceries and daily essentials from categories like Dairy & Milks, Cold Drinks, Biscuits, Ice Cream and Daily Needs — fresher, faster, closer to you.',
    },
    {
      icon: 'calendar',
      title: 'Home-style food subscriptions',
      body: 'Subscribe, pick lunch and dinner, set preferences, and skip or pause a day in seconds. Your plan days and today\'s meals stay front and centre.',
    },
    {
      icon: 'repeat',
      title: 'Reorder your regulars',
      body: 'Your favourites and past orders, ready to add back in one tap — so the things you buy every week never take more than a minute.',
    },
    {
      icon: 'ops',
      title: 'Built for riders & operations',
      body: 'A dedicated rider experience backed by an internal Ops Hub for orders, kitchens and riders, with secure OTP sign-in powered by 2Factor.',
    },
  ] satisfies Feature[],
  distribution: [
    { stars: 5, percent: 79, count: 102_402 },
    { stars: 4, percent: 13, count: 16_898 },
    { stars: 3, percent: 4, count: 4_822 },
    { stars: 2, percent: 2, count: 2_351 },
    { stars: 1, percent: 2, count: 1_958 },
  ],
  screenshots: [
    {
      id: 'home',
      src: '/screenshots/home.jpg',
      alt: 'Spryzo home screen with groceries-in-minutes banner, shop-by-category grid and best sellers',
      title: 'Home',
      subtitle: 'Groceries in minutes — shop by category or browse best sellers.',
    },
    {
      id: 'menu',
      src: '/screenshots/menu.jpg',
      alt: 'Spryzo Menu screen showing a Normal Plan with days remaining and today\'s lunch and dinner',
      title: 'Menu · My Plan',
      subtitle: 'Your subscription plan, remaining days, and today\'s lunch & dinner.',
    },
    {
      id: 'product',
      src: '/screenshots/product.jpg',
      alt: 'Spryzo product page for Amul Fruit N Nut Fantasy Ice Cream Tub with rating, price and Add to Cart',
      title: 'Product page',
      subtitle: 'Ratings, offers and one-tap Add to Cart — free delivery above ₹199.',
    },
    {
      id: 'reorder',
      src: '/screenshots/reorder.jpg',
      alt: 'Spryzo Reorder screen with favourites, buy-again list and regulars',
      title: 'Reorder',
      subtitle: 'Your favourites and regulars, ready to buy again in seconds.',
    },
  ] satisfies ScreenshotMeta[],
  reviews: [
    {
      id: 'r1',
      name: 'Mara Ellison',
      initials: 'ME',
      rating: 5,
      date: 'Aug 9, 2026',
      text: 'I have tried every planner app on this store and abandoned all of them within a week. Spryzo is the first one that made me close my laptop earlier instead of organising my tasks for the fourth time. The focus timer is genuinely lovely — it sounds like a quiet room, not an alarm.',
      helpful: 412,
      device: 'Pixel 9 Pro · Android 16',
      reply: {
        author: 'Spryzo Labs',
        date: 'Aug 10, 2026',
        text: 'This is exactly what we hoped for. Thank you for taking the time to write it down.',
      },
    },
    {
      id: 'r2',
      name: 'Daniel Okafor',
      initials: 'DO',
      rating: 4,
      date: 'Aug 3, 2026',
      text: 'Beautifully restrained design and the offline mode is flawless on the train. I would love a widget that shows the next time block on my home screen — right now I have to open the app to see it. Otherwise, easily the best planner I have used.',
      helpful: 208,
      device: 'Galaxy S25 · Android 16',
    },
    {
      id: 'r3',
      name: 'Sofie Brandt',
      initials: 'SB',
      rating: 5,
      date: 'Jul 28, 2026',
      text: 'The quiet hours feature alone is worth it. No badges, no guilt, no “you haven’t opened your planner in 3 days” nonsense. I plan on Sunday evening and the week just… works.',
      helpful: 331,
      device: 'Pixel 8 · Android 15',
    },
    {
      id: 'r4',
      name: 'Kenji Mori',
      initials: 'KM',
      rating: 5,
      date: 'Jul 21, 2026',
      text: 'Been using Spryzo since version 2. The 4.2 update made the week view so much faster — dragging a block between days no longer jumps around. Sync between my phone and tablet has been instant for months now.',
      helpful: 96,
      device: 'Xperia 1 VI · Android 15',
    },
    {
      id: 'r5',
      name: 'Priya Raman',
      initials: 'PR',
      rating: 3,
      date: 'Jul 14, 2026',
      text: 'Lovely app, but I miss recurring time blocks. I block the same two hours every weekday and have to recreate them on Monday. If that arrives, this is a five-star app for me.',
      helpful: 57,
      device: 'OnePlus 12 · Android 15',
      reply: {
        author: 'Spryzo Labs',
        date: 'Jul 16, 2026',
        text: 'Recurring blocks are in active development and land in 4.3. Thanks for the nudge — it helps us prioritise.',
      },
    },
    {
      id: 'r6',
      name: 'Lucas Meyer',
      initials: 'LM',
      rating: 5,
      date: 'Jul 6, 2026',
      text: 'Installed it on a Sunday, planned one week, and cancelled my subscription to another planning tool on Tuesday. The insights screen is honest without being judgemental — it shows the week, not a scolding.',
      helpful: 184,
      device: 'Pixel 8a · Android 15',
    },
    {
      id: 'r7',
      name: 'Anouk de Vries',
      initials: 'AV',
      rating: 4,
      date: 'Jun 30, 2026',
      text: 'Almost perfect. The typography and motion are on another level for an Android app. Exporting a week to my calendar would make it complete for me.',
      helpful: 73,
      device: 'Galaxy Z Flip 6 · Android 15',
    },
  ] satisfies Review[],
  releases: [
    {
      version: '4.2.0',
      date: 'Aug 12, 2026',
      notes: [
        'Rebuilt the weekly planner for smoother dragging and instant day switching.',
        'Focus sessions now support custom intervals between 12 and 90 minutes.',
        'Added quiet hours, with per-day schedules and a one-tap override.',
        'Calendar events now respect your time zone when you travel.',
        'Fixed 34 issues — including a sync conflict that could duplicate blocks.',
      ],
    },
    {
      version: '4.1.0',
      date: 'Jun 24, 2026',
      notes: [
        'Introduced Insights: a weekly view of focus time and completed blocks.',
        'New home screen widget with today’s next three blocks.',
        'Reduced cold-start time by roughly 40%.',
      ],
    },
    {
      version: '4.0.2',
      date: 'Apr 9, 2026',
      notes: [
        'Fixed an issue where reminders fired in the wrong time zone after travel.',
        'Improved contrast across the focus timer in bright sunlight.',
        'Added Japanese and Spanish translations.',
      ],
    },
  ] satisfies Release[],
  permissions: [
    {
      title: 'Calendar',
      summary: 'Read and add events so your plans stay in step with your schedule.',
      items: [
        'Read calendar events to show them beside your time blocks',
        'Create a calendar event when you turn a block into a commitment',
        'Never modify or delete events you created outside Spryzo',
      ],
    },
    {
      title: 'Notifications',
      summary: 'Send reminders you asked for — and nothing else.',
      items: [
        'Remind you when a focus session ends',
        'Notify you when a scheduled block is about to start',
        'Show quiet-hours status in the notification shade',
      ],
    },
    {
      title: 'Alarms & reminders',
      summary: 'Keep focus sessions accurate when your phone is idle.',
      items: [
        'Deliver session-end chimes at the exact scheduled time',
        'Restore timers after a device restart',
      ],
    },
    {
      title: 'Photos & media',
      summary: 'Optional. Only used when you attach a note to a task.',
      items: [
        'Attach a photo or file to a task you create',
        'Access is requested per attachment, not at install',
      ],
    },
  ] satisfies PermissionGroup[],
  similar: [
    {
      name: 'Halcyon',
      developer: 'North Studio',
      rating: 4.7,
      meta: '12 MB · Editors’ Choice',
      letter: 'H',
      className: 'text-[#f3ecdd]',
      markClass: 'bg-[#1c3b34]',
    },
    {
      name: 'Tempo',
      developer: 'Fieldwork',
      rating: 4.6,
      meta: '18 MB · Free',
      letter: 'T',
      className: 'text-[#231c14]',
      markClass: 'bg-[#e9b44c]',
    },
    {
      name: 'Notebook',
      developer: 'Plainly',
      rating: 4.5,
      meta: '31 MB · Free',
      letter: 'N',
      className: 'text-[#1c1d1a]',
      markClass: 'bg-[#e8e6de]',
    },
    {
      name: 'Flowstate',
      developer: 'Quiet Systems',
      rating: 4.8,
      meta: '22 MB · Free',
      letter: 'F',
      className: 'text-[#eaf1ff]',
      markClass: 'bg-[#2b4a7a]',
    },
    {
      name: 'Serene',
      developer: 'Lumen Works',
      rating: 4.4,
      meta: '16 MB · Free',
      letter: 'S',
      className: 'text-[#43241d]',
      markClass: 'bg-[#efc9bd]',
    },
  ] satisfies SimilarApp[],
  developerInfo: {
    name: 'Spryzo Labs',
    about:
      'A six-person studio in Copenhagen building quiet software for busy minds. We ship slowly, listen carefully, and never sell your data.',
    website: 'https://spryzo.app',
    email: 'hello@spryzo.app',
    privacy: 'https://spryzo.app/privacy',
    address: '42 Foundry Lane, 1057 Copenhagen, Denmark',
    since: '2019',
  },
}
