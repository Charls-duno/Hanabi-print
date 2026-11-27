export const brand = {
  name: 'Hinabi Studio',
  owner: 'Jose Charls Busico',
  tagline: 'Custom printing, made to order.',
  blurb:
    'Tarpaulins, shirts, IDs, stickers and more. Clean design, sharp prints and fast turnaround for schools, businesses and events.',
  email: 'hello@hinabi.dev', // ← replace with your real email
  location: 'Negros Occidental, Philippines',
  availability: 'Accepting print orders',
};

export const specializations = [
  { icon: '🎨', title: 'Design included', text: 'Send your idea or logo. We prepare the layout and show you a proof before printing.' },
  { icon: '🖨️', title: 'Sharp, lasting prints', text: 'Quality inks and materials, checked on every batch before it leaves the shop.' },
  { icon: '⏱️', title: 'Fast turnaround', text: 'Most orders are ready in 2–5 days, with rush options for events and deadlines.' },
];

// "Side hustle" block on the About section
export const sideHustle = {
  name: "Hinabi Print-on-Demand",
  tag: "Side hustle",
  text: "Alongside custom orders, I run a small print-on-demand line: ready-made designs on shirts, mugs and tote bags, printed only when someone orders, so there is no minimum and nothing goes to waste.",
  points: ["Ready-to-order shirt, mug and tote designs", "Custom name and photo personalisation", "Sold online, pickup or delivery"],
};

// Prices are placeholders in PHP. Edit freely.
export const services = [
  {
    slug: 'tarpaulin',
    icon: '🪧',
    title: 'Tarpaulin & Banner Printing',
    offer: 'Large-format banners for events, shops, graduations and campaigns.',
    includes: ['Full-colour, weatherproof', 'Eyelets and edge finishing', 'Free layout and proof'],
    price: 18,
    unit: 'starts at · per sq ft',
  },
  {
    slug: 'tshirt',
    icon: '👕',
    title: 'T-shirt Printing',
    offer: 'Custom shirts for teams, schools, organisations and events.',
    includes: ['Screen print or heat transfer', 'All sizes, small batches', 'Design included'],
    price: 250,
    unit: 'starts at · per piece',
  },
  {
    slug: 'id-lanyard',
    icon: '🪪',
    title: 'ID Cards & Lanyards',
    offer: 'Printed PVC IDs with matching lanyards for schools and offices.',
    includes: ['PVC card, both sides', 'Custom lanyard print', 'Bulk pricing available'],
    price: 85,
    unit: 'starts at · per set',
  },
  {
    slug: 'stickers',
    icon: '🏷️',
    title: 'Stickers & Labels',
    offer: 'Die-cut stickers and product labels, in vinyl or paper.',
    includes: ['Waterproof vinyl option', 'Any shape, cut to size', 'Matte or glossy finish'],
    price: 120,
    unit: 'starts at · per 10 pcs',
  },
  {
    slug: 'mugs',
    icon: '☕',
    title: 'Mugs & Tumblers',
    offer: 'Personalised mugs and tumblers for gifts, giveaways and events.',
    includes: ['Photo or logo printing', 'Gift box available', 'Bulk discounts'],
    price: 180,
    unit: 'starts at · per piece',
  },
  {
    slug: 'cards-flyers',
    icon: '📄',
    title: 'Business Cards & Flyers',
    offer: 'Crisp business cards, flyers and posters on quality paper stock.',
    includes: ['Choice of paper and finish', 'Single or double sided', 'Layout included'],
    price: 350,
    unit: 'starts at · per 100 pcs',
  },
];

export const peso = (n) => '₱' + n.toLocaleString('en-PH');
