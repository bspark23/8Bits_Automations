import type { Post } from '@/models/post';

const SEED_AUTHOR = {
  id: 'seed-author-8bits',
  name: '8Bits Automations',
} as const;

const SEED_CATEGORY = {
  id: 'seed-category-insights',
  name: 'Insight',
  slug: 'insight',
} as const;

function seedPost(
  overrides: Pick<
    Post,
    'id' | 'slug' | 'title' | 'excerpt' | 'content' | 'category' | 'featuredMedia'
  >,
): Post {
  const publishedAt = '2026-11-18T09:00:00.000Z';

  return {
    ...overrides,
    subtitle: overrides.excerpt,
    author: { ...SEED_AUTHOR },
    tags: [],
    meta: {
      title: overrides.title,
      description: overrides.excerpt,
      keywords: [],
      ogImage: overrides.featuredMedia.url,
    },
    stats: {
      views: 0,
      likes: 0,
      shares: 0,
      readingTime: 4,
      commentCount: 0,
    },
    status: 'published',
    visibility: 'public',
    createdAt: publishedAt,
    updatedAt: publishedAt,
    publishedAt,
    isPromoted: false,
    isFeatured: false,
    isPremium: false,
    allowComments: false,
    version: 1,
    lastModifiedBy: '8Bits Automations',
  };
}

export const SEED_POSTS: Post[] = [
  seedPost({
    id: 'seed-smart-home-basics',
    slug: 'a-smarter-home-is-not-about-more-gadgets',
    title: 'A smarter home is not about more gadgets',
    excerpt:
      'The best automation disappears into daily life. Here is how we design around people, routines and real needs instead of stacking devices.',
    category: { ...SEED_CATEGORY, name: 'Smart living', slug: 'smart-living' },
    featuredMedia: {
      url: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80',
      alt: 'Smart home lighting and controls',
      width: 1600,
      height: 900,
      type: 'image',
    },
    content: `<p>Automation only earns its place when it removes friction. A switch that still works when the app is down. Lights that follow a routine instead of a manual. Curtains that open with the morning without anyone reaching for a remote.</p>
<h2>Start with the routine, not the device</h2>
<p>Before we specify a single product, we walk through a normal day in the home: when people wake, leave, return and wind down. The system is then mapped to those moments — not the other way around.</p>
<ul>
<li><strong>Morning:</strong> curtains and lights ease in before the alarm.</li>
<li><strong>Leaving:</strong> one scene arms security, drops non-essential power and locks doors.</li>
<li><strong>Evening:</strong> lighting warms and entertainment comes online without hunting for switches.</li>
</ul>
<h2>Keep a manual layer</h2>
<p>Every automated circuit keeps a physical switch. Guests, housekeepers and power cuts should never leave a room unusable. Good design is invisible until you need it — then it is obvious.</p>
<p>If you are planning a build or renovation, bring automation in at the wiring stage. It costs less, hides better and scales further than retrofitting later.</p>`,
  }),
  seedPost({
    id: 'seed-surveillance-online',
    slug: 'building-surveillance-that-stays-online',
    title: 'Building surveillance that stays online',
    excerpt:
      'Power cuts and weak connectivity should not create blind spots. Solar-backed cameras and resilient networks change the equation.',
    category: { ...SEED_CATEGORY, name: 'Security', slug: 'security' },
    featuredMedia: {
      url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=80',
      alt: 'Security camera overlooking a property',
      width: 1600,
      height: 900,
      type: 'image',
    },
    content: `<p>A camera is only useful if it is recording when something happens. In many installations the weakest link is not the lens — it is power and connectivity.</p>
<h2>Design for the outage</h2>
<p>We size the backup supply around the cameras, the recorder and the network, not just the lights. A surveillance system that dies with the grid gives intruders a predictable window.</p>
<h2>Cover the approach, not just the door</h2>
<p>The most valuable view is usually the route in: the gate, the driveway, the perimeter. A mix of wide and tight lenses captures both context and detail, while proper placement avoids glare and blind spots.</p>
<ul>
<li>Record locally, with remote viewing as a convenience — not a dependency.</li>
<li>Keep the recorder and network on protected power.</li>
<li>Test motion alerts at night, when they matter most.</li>
</ul>
<p>Done properly, surveillance becomes quiet infrastructure: recorded, resilient and reviewed only when needed.</p>`,
  }),
  seedPost({
    id: 'seed-network-foundation',
    slug: 'every-smart-building-starts-with-a-strong-network',
    title: 'Why every smart building starts with a strong network',
    excerpt:
      'From proper cable planning to Starlink alignment, reliable connectivity is the foundation every connected device depends on.',
    category: { ...SEED_CATEGORY, name: 'Connectivity', slug: 'connectivity' },
    featuredMedia: {
      url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80',
      alt: 'Structured network cabling and equipment',
      width: 1600,
      height: 900,
      type: 'image',
    },
    content: `<p>Cameras, locks, speakers, TVs and solar monitoring all share one dependency: the network. When it is an afterthought, every device feels unreliable.</p>
<h2>Cable with intent</h2>
<p>We plan runs to the rooms that will actually need them — desks, TV walls, access points, camera corners — and label everything at the rack. A tidy patch panel is not cosmetic; it is what makes future changes painless.</p>
<h2>Wi-Fi is a design problem</h2>
<p>Coverage is not a single router in a corridor. Access points are placed for density and interference, with wired backhaul wherever possible so speed does not collapse under load.</p>
<ul>
<li>Separate networks for devices, guests and staff.</li>
<li>UPS protection for the router, switch and internet gateway.</li>
<li>Starlink and fibre treated as complementary, not competing.</li>
</ul>
<p>Build the network first and everything above it — automation, security, entertainment — behaves the way it was sold to you.</p>`,
  }),
];

export function findSeedPost(slug: string): Post | undefined {
  return SEED_POSTS.find((post) => post.slug === slug);
}
