export type Post = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  lede: string;
  body: string[];
  cover?: string;
};

// Sample articles — replace with studio-written posts (or wire to a CMS).
export const POSTS: Post[] = [
  {
    slug: 'materials-for-chennai-humidity', category: 'Materials', date: '12 Nov 2026', readTime: '5 min',
    title: 'Materials that survive a Chennai monsoon',
    lede: 'Humidity, salt air and heat decide which finishes last. This is what we specify for homes near the coast, and what we leave out.',
    body: [
      'Most interiors in Chennai fail at the edges first: the shutter that swells, the laminate that lifts at the sink, the brass that spots within a season. We plan for the climate before we plan for the look.',
      'Carcasses are BWP plywood, sealed on every face, including the backs nobody sees. Near the sea we move to marine ply and stainless hardware, and keep solid wood to pieces that sit away from wet walls.',
      'Fabrics are chosen to breathe: linen blends and performance weaves on sofas, loose covers where we can, and no heavy pile rugs in ground-floor rooms that see the monsoon.',
      'The result is a room that looks the same in year five as it did at handover, which is the only test that matters.',
    ],
  },
  {
    slug: 'plan-before-you-buy', category: 'Process', date: '28 Oct 2026', readTime: '4 min',
    title: 'Plan the room before you buy a single piece',
    lede: 'A measured furniture plan is the cheapest decision in any project. It is also the one most often skipped.',
    body: [
      'Every project starts with a survey to the millimetre: walls, windows, switch points, beams and the swing of every door. From that we draw the room at 1:50 and place furniture for the way the family actually moves.',
      'This is where most mistakes are caught. A sofa that blocks the balcony, a dining table that leaves no room to pull a chair, a wardrobe that cannot open past the bed.',
      'Only when the plan works do we move to renders, materials and quotes. Buying comes last, and nothing is bought twice.',
    ],
  },
  {
    slug: 'light-every-room-three-ways', category: 'Lighting', date: '9 Oct 2026', readTime: '4 min',
    title: 'Light every room three ways',
    lede: 'Daylight, task light and mood light. When a room feels flat at night, one of the three is usually missing.',
    body: [
      'We start with daylight: where the sun enters, how it moves, and what it falls on at four in the afternoon. Curtains and sheers are drawn into the plan, not added at the end.',
      'Task light comes next. Reading corners, kitchen counters and wardrobes each get their own source, placed so it never shines into anyone’s eyes.',
      'Mood light finishes the room: warm lamps at seated height, concealed strips in joinery and a dimmer on every circuit people actually use.',
    ],
  },
  {
    slug: 'storage-in-a-two-bedroom-flat', category: 'Apartments', date: '22 Sep 2026', readTime: '3 min',
    title: 'Storage that disappears in a two-bedroom flat',
    lede: 'The best storage is the kind nobody notices. Here is how we find a wardrobe’s worth of space without shrinking the rooms.',
    body: [
      'We map what the family owns before we draw a single shutter. Suitcases, festival décor, files and school projects all need a home, and each needs a different depth.',
      'Full-height units read as wall, not furniture. Bed bases lift, window seats open, and the space above doors becomes lofts with flush shutters.',
      'Handles stay minimal and finishes match the walls, so the room feels larger even though it now holds more.',
    ],
  },
  {
    slug: 'choosing-a-palette-together', category: 'Colour', date: '3 Sep 2026', readTime: '4 min',
    title: 'Choosing a palette the whole family agrees on',
    lede: 'Three materials, one accent and real samples in real light. A simple method for a decision that often stalls projects.',
    body: [
      'We never choose colour from a screen. Samples go on site, against the actual floor, in morning and evening light.',
      'Each room gets one main material, one supporting material and one accent: oak, linen and stone, or walnut, sage and brass. Fewer choices make rooms calmer and decisions faster.',
      'The same palette runs through the home with small shifts between rooms, so every door opens onto something that belongs.',
    ],
  },
  {
    slug: 'dining-rooms-that-feel-full', category: 'Hospitality', date: '18 Aug 2026', readTime: '5 min',
    title: 'What makes a dining room feel full at 7 pm',
    lede: 'Restaurant interiors are judged twice a day: at a quiet lunch and a packed dinner. We design for both.',
    body: [
      'Table layout comes before décor. We plan service paths first, then group tables so a half-full room still feels lively.',
      'Light is zoned so the room can shift from bright lunch to warm dinner with one switch, and every table gets its own pool of light.',
      'Materials are chosen for sound as much as looks. Soft ceilings, upholstered banquettes and timber keep conversation easy when every seat is taken.',
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
