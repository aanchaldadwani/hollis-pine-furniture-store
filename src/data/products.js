// Sample catalogue for the demo store. Photos: Unsplash.
// Each colour option has its own real photo, so the picture changes when you pick a colour.

export const CATEGORIES = [
  { slug: 'sofas', name: 'Sofas', blurb: 'Deep seats, removable covers', photo: '1555041469-a586c61ea9bc' },
  { slug: 'chairs', name: 'Chairs', blurb: 'Armchairs, loungers, dining', photo: '1684165610413-2401399e0e59' },
  { slug: 'tables', name: 'Tables & storage', blurb: 'Solid oak, walnut and stone', photo: '1758565811033-84d1365000c6' },
  { slug: 'lighting', name: 'Lighting', blurb: 'Floor, table and desk lamps', photo: '1673939859210-23d8444237ff' },
  { slug: 'bedroom', name: 'Bedroom', blurb: 'Beds and washed linen', photo: '1560185128-e173042f79dd' },
  { slug: 'decor', name: 'Decor', blurb: 'Vases, cushions, rugs', photo: '1597696929736-6d13bed8e6a8' },
]

const p = (o) => ({ rating: 4.7, reviews: 24, stock: 12, lead: 5, gallery: [], badge: null, was: null, ...o })

export const PRODUCTS = [
  // ---------- Sofas ----------
  p({
    id: 1, slug: 'wren-three-seat-sofa', name: 'Wren 3-seat sofa', cat: 'sofas', price: 1290, was: 1490, badge: 'Sale',
    rating: 4.8, reviews: 212, material: 'Kiln-dried beech frame, recycled velvet', dims: { w: 214, d: 92, h: 82 }, lead: 7,
    variants: [
      { name: 'Moss velvet', hex: '#2f5a4c', photo: '1555041469-a586c61ea9bc' },
      { name: 'Stone weave', hex: '#9a9a98', photo: '1698936061086-2bf99c7b9fc5' },
      { name: 'Rust velvet', hex: '#c2502a', photo: '1567016432779-094069958ea5' },
    ],
    gallery: ['1618221195710-dd6b41faaea6', '1519961655809-34fa156820ff'],
    desc: 'Our best-selling sofa, with a low back, plump feather-wrapped cushions and tapered oak legs. The covers zip off and go in the wash, which matters more than you think once you have kids or a dog.',
    points: ['Seat depth 58 cm – room to curl up', 'Zip-off covers, washable at 30°', 'Arrives in two boxes, legs screw on in minutes'],
  }),
  p({
    id: 2, slug: 'hale-leather-sofa', name: 'Hale leather sofa', cat: 'sofas', price: 1890, rating: 4.9, reviews: 87,
    material: 'Vegetable-tanned leather, solid ash', dims: { w: 206, d: 88, h: 78 }, lead: 14, badge: 'Bestseller',
    variants: [{ name: 'Cognac', hex: '#a0612f', photo: '1691480152351-4b3f2c89ccff' }],
    gallery: ['1554995207-c18c203602cb'],
    desc: 'Full-grain leather that darkens and softens the more you use it. Button-tufted back, rolled arms and a frame we guarantee for ten years.',
    points: ['Full-grain leather, ages beautifully', 'Hand-tufted back cushions', 'Frame guaranteed for 10 years'],
  }),
  p({
    id: 3, slug: 'ashby-chesterfield', name: 'Ashby Chesterfield', cat: 'sofas', price: 2350, rating: 4.6, reviews: 41,
    material: 'Aniline leather, hardwood frame', dims: { w: 198, d: 90, h: 74 }, lead: 21, stock: 3,
    variants: [{ name: 'Espresso', hex: '#3c2a22', photo: '1573866926487-a1865558a9cf' }],
    desc: 'A proper Chesterfield: deep buttoning, rolled arms the same height as the back, and coil-sprung seats. Made to order in our partner workshop.',
    points: ['Coil-sprung seat', 'Deep hand buttoning', 'Made to order in 3 weeks'],
  }),
  p({
    id: 4, slug: 'linnea-linen-sofa', name: 'Linnea linen sofa', cat: 'sofas', price: 1540, rating: 4.7, reviews: 63, badge: 'New',
    material: 'Stonewashed linen, FSC pine frame', dims: { w: 220, d: 96, h: 80 }, lead: 10,
    variants: [{ name: 'Oat linen', hex: '#d9cfbd', photo: '1775029676739-86443af4010d' }],
    gallery: ['1583847268964-b28dc8f51f92'],
    desc: 'Loose, slouchy linen covers over a firm, supportive seat. It looks relaxed in the room and still holds you up properly after a long day.',
    points: ['Relaxed loose-fit covers', 'Firm foam core, feather top', 'Covers dry-clean or cold wash'],
  }),

  // ---------- Chairs ----------
  p({
    id: 5, slug: 'pell-boucle-swivel-chair', name: 'Pell bouclé swivel chair', cat: 'chairs', price: 690, rating: 4.9, reviews: 154, badge: 'Bestseller',
    material: 'Bouclé wool blend, steel swivel base', dims: { w: 82, d: 78, h: 70 }, lead: 5,
    variants: [{ name: 'Ivory bouclé', hex: '#eee8dd', photo: '1684165610413-2401399e0e59' }],
    desc: 'A rounded, low chair that turns a full 360°. The bouclé is a soft wool blend that hides marks better than it looks like it would.',
    points: ['Full 360° swivel', 'Wool-blend bouclé', 'Fits in tight corners'],
  }),
  p({
    id: 6, slug: 'otto-lounge-chair', name: 'Otto lounge chair', cat: 'chairs', price: 540, rating: 4.5, reviews: 38,
    material: 'Woven fabric, chrome swivel foot', dims: { w: 70, d: 74, h: 88 }, lead: 5,
    variants: [{ name: 'Sand', hex: '#cbbfae', photo: '1580480055273-228ff5388ef8' }],
    desc: 'A one-piece shell seat on a slim swivel foot. Good for reading corners and home offices where a big armchair would feel too much.',
    points: ['Light enough to move with one hand', 'Swivel foot with felt pad', 'Seat height 44 cm'],
  }),
  p({
    id: 7, slug: 'margo-armchair', name: 'Margo armchair', cat: 'chairs', price: 620, rating: 4.7, reviews: 96,
    material: 'Textured weave, solid beech legs', dims: { w: 76, d: 80, h: 84 }, lead: 7,
    variants: [
      { name: 'Sky', hex: '#9fb8d6', photo: '1634712282287-14ed57b9cc89' },
      { name: 'Marigold', hex: '#e2a92b', photo: '1586023492125-27b2c045efd7' },
    ],
    desc: 'Mid-century lines with a slightly wider seat than the originals. Comes in two colours we keep in stock, and a dozen more made to order.',
    points: ['Pocket-sprung seat', 'Beech legs in natural oil', 'Ships fully assembled'],
  }),
  p({
    id: 8, slug: 'bram-armchair', name: 'Bram armchair', cat: 'chairs', price: 580, was: 680, badge: 'Sale', rating: 4.6, reviews: 52,
    material: 'Recycled poly-wool, oak legs', dims: { w: 78, d: 82, h: 86 }, lead: 5,
    variants: [{ name: 'Pebble grey', hex: '#8f8e8a', photo: '1759722667490-e5fd31b8dbd5' }],
    desc: 'Square arms, a tight back and a seat that sits a little higher – easy to get in and out of. A favourite with people buying for their parents.',
    points: ['Higher seat, easier to stand up', 'Recycled poly-wool cover', 'Oak legs'],
  }),
  p({
    id: 9, slug: 'hugo-oak-armchair', name: 'Hugo oak armchair', cat: 'chairs', price: 760, rating: 4.8, reviews: 29, badge: 'New',
    material: 'Solid white oak, linen cushions', dims: { w: 66, d: 78, h: 92 }, lead: 12,
    variants: [{ name: 'Natural oak', hex: '#c8a77c', photo: '1763279934323-edb3735f6a6e' }],
    desc: 'An open oak frame with loose cushions, inspired by Danish chairs from the fifties. Joints are mortise-and-tenon, not screws.',
    points: ['Solid white oak', 'Mortise-and-tenon joints', 'Cushion covers come off'],
  }),
  p({
    id: 10, slug: 'elm-bentwood-lounger', name: 'Elm bentwood lounger', cat: 'chairs', price: 340, rating: 4.4, reviews: 71,
    material: 'Bent birch, cotton cushion', dims: { w: 68, d: 82, h: 100 }, lead: 4,
    variants: [{ name: 'Charcoal', hex: '#3a3c3d', photo: '1617364852223-75f57e78dc96' }],
    desc: 'A springy bentwood frame that gives a little as you lean back. Lighter on your budget, and on the floor.',
    points: ['Gentle bounce in the frame', 'Removable cushion', 'Flat-packed, 10 minutes to build'],
  }),
  p({
    id: 11, slug: 'fenn-dining-chair', name: 'Fenn dining chair', cat: 'chairs', price: 185, rating: 4.7, reviews: 133,
    material: 'Birch plywood, beech frame', dims: { w: 48, d: 52, h: 79 }, lead: 4,
    variants: [{ name: 'Natural birch', hex: '#dbc39a', photo: '1699588772787-1eed3b726e0a' }],
    gallery: ['1640938776314-4d303f8a1380'],
    desc: 'A simple dining chair with a curved plywood seat and back. Stacks two high. Sold individually, but you get 10% off when you buy four.',
    points: ['10% off when you buy 4', 'Stacks two high', 'Matt lacquer, wipes clean'],
  }),
  p({
    id: 12, slug: 'windsor-spindle-chair', name: 'Windsor spindle chair', cat: 'chairs', price: 210, rating: 4.6, reviews: 48,
    material: 'Solid elm', dims: { w: 50, d: 48, h: 92 }, lead: 10,
    variants: [{ name: 'Honey elm', hex: '#b48a5c', photo: '1650476524564-f94dc9669067' }],
    desc: 'A hand-turned Windsor with a saddle seat carved from one piece of elm. It will outlive the table you put it at.',
    points: ['Hand-turned spindles', 'Carved saddle seat', 'Wax finish'],
  }),
  p({
    id: 13, slug: 'cora-dining-chair', name: 'Cora upholstered dining chair', cat: 'chairs', price: 260, rating: 4.5, reviews: 22,
    material: 'Performance weave, ash legs', dims: { w: 52, d: 56, h: 86 }, lead: 6,
    variants: [{ name: 'Fog', hex: '#a8a9a7', photo: '1598300042247-d088f8ab3a91' }],
    desc: 'A softly winged back that hugs you through long dinners. The fabric is treated against spills, so red wine is not a crisis.',
    points: ['Stain-resistant fabric', 'Winged back', 'Solid ash legs'],
  }),
  p({
    id: 14, slug: 'rook-bar-stool', name: 'Rook bar stool', cat: 'chairs', price: 150, rating: 4.3, reviews: 64, stock: 4,
    material: 'Moulded shell, beech legs, steel ring', dims: { w: 46, d: 48, h: 102 }, lead: 3,
    variants: [{ name: 'Black', hex: '#1f1f1f', photo: '1581539250439-c96689b516dd' }],
    desc: 'Counter-height stool with a footrest ring. Seat height 75 cm – right for kitchen islands.',
    points: ['Seat height 75 cm', 'Steel footrest', 'Felt floor protectors included'],
  }),

  // ---------- Tables & storage ----------
  p({
    id: 15, slug: 'tide-oval-coffee-table', name: 'Tide oval coffee table', cat: 'tables', price: 640, rating: 4.8, reviews: 58, badge: 'New',
    material: 'Oak veneer top, powder-coated steel', dims: { w: 130, d: 62, h: 36 }, lead: 6,
    variants: [{ name: 'Light oak', hex: '#c9a678', photo: '1758565811033-84d1365000c6' }],
    desc: 'A soft oval with no corners to walk into. The top is oak veneer over a stable core, so it will not warp next to a radiator.',
    points: ['No sharp corners', 'Warp-resistant core', 'Steel base in matt black'],
  }),
  p({
    id: 16, slug: 'kobe-low-coffee-table', name: 'Kobe low coffee table', cat: 'tables', price: 520, rating: 4.7, reviews: 31,
    material: 'Solid walnut', dims: { w: 110, d: 55, h: 32 }, lead: 9,
    variants: [{ name: 'Walnut', hex: '#7b5135', photo: '1777513538143-8525eb3943f6' }],
    desc: 'A low table with a shelf underneath for books and the remote. Solid walnut, finished with hard wax oil.',
    points: ['Lower shelf for storage', 'Solid walnut', 'Hard wax oil finish'],
  }),
  p({
    id: 17, slug: 'rift-live-edge-coffee-table', name: 'Rift live-edge coffee table', cat: 'tables', price: 890, rating: 4.9, reviews: 19, stock: 2,
    material: 'Reclaimed elm slab, steel hairpin legs', dims: { w: 120, d: 60, h: 40 }, lead: 14,
    variants: [{ name: 'Reclaimed elm', hex: '#a37a4f', photo: '1581428982868-e410dd047a90' }],
    desc: 'Each top is cut from a single reclaimed elm slab, so no two are the same. Knots, cracks and all – we only stabilise them.',
    points: ['One-of-a-kind slab', 'Reclaimed timber', 'Only 2 left this month'],
  }),
  p({
    id: 18, slug: 'drum-side-table', name: 'Drum side table', cat: 'tables', price: 280, rating: 4.6, reviews: 44,
    material: 'Solid mango wood', dims: { w: 50, d: 50, h: 42 }, lead: 5,
    variants: [{ name: 'Natural mango', hex: '#b97d4b', photo: '1619911013257-8f1fbc919fc9' }],
    desc: 'Carved from blocks of mango wood with a chunky, hand-cut pattern. Works as a side table or a low stool.',
    points: ['Hand-carved', 'Doubles as a stool', 'Sustainably grown mango'],
  }),
  p({
    id: 19, slug: 'marlow-marble-side-table', name: 'Marlow marble side table', cat: 'tables', price: 340, was: 420, badge: 'Sale', rating: 4.5, reviews: 27,
    material: 'Carrara marble, oak base', dims: { w: 55, d: 55, h: 48 }, lead: 7,
    variants: [{ name: 'White marble', hex: '#e8e6e1', photo: '1534201569625-ed4662d8be97' }],
    desc: 'A honed Carrara top on a turned oak base. Sealed against rings, though we would still use a coaster.',
    points: ['Honed, sealed marble', 'Turned oak base', 'Top lifts off for moving'],
  }),
  p({
    id: 20, slug: 'reed-fluted-sideboard', name: 'Reed fluted sideboard', cat: 'tables', price: 1180, rating: 4.9, reviews: 36, badge: 'Bestseller',
    material: 'Oak, soft-close hinges', dims: { w: 180, d: 45, h: 75 }, lead: 12,
    variants: [{ name: 'Natural oak', hex: '#c7a273', photo: '1767963758785-b9def36c13e3' }],
    desc: 'Three cupboards behind fluted oak doors, with adjustable shelves and cable holes at the back for a record player or router.',
    points: ['Adjustable shelves', 'Cable holes at the back', 'Soft-close doors'],
  }),
  p({
    id: 21, slug: 'ash-media-console', name: 'Ash media console', cat: 'tables', price: 940, rating: 4.6, reviews: 21,
    material: 'Ash and ash veneer', dims: { w: 160, d: 42, h: 55 }, lead: 10,
    variants: [{ name: 'Smoked ash', hex: '#8a6a4c', photo: '1778936317432-fead3b62c53b' }],
    desc: 'A long, low console for TVs up to 70". Sliding doors keep consoles and cables out of sight.',
    points: ['Fits TVs up to 70"', 'Sliding doors', 'Holds up to 60 kg'],
  }),

  // ---------- Lighting ----------
  p({
    id: 22, slug: 'pleat-floor-lamp', name: 'Pleat floor lamp', cat: 'lighting', price: 310, rating: 4.8, reviews: 77, badge: 'Bestseller',
    material: 'Pleated cotton shade, steel base', dims: { w: 30, d: 30, h: 150 }, lead: 3,
    variants: [{ name: 'Natural cotton', hex: '#efe7d8', photo: '1673939859210-23d8444237ff' }],
    desc: 'A tall column of pleated cotton that gives a soft, even glow – the kind of light you want in the evening, not the office kind.',
    points: ['Warm, diffused light', 'Foot switch', 'E27 bulb included'],
  }),
  p({
    id: 23, slug: 'dome-table-lamp', name: 'Dome table lamp', cat: 'lighting', price: 180, rating: 4.7, reviews: 102,
    material: 'Glass shade, brass stem', dims: { w: 38, d: 38, h: 46 }, lead: 3,
    variants: [{ name: 'Tangerine', hex: '#e2662d', photo: '1621177555452-bedbe4c28879' }],
    desc: 'A seventies-style glass dome that throws a warm pool of light onto the table. Looks just as good switched off.',
    points: ['Mouth-blown glass', 'Dimmable', 'Brass stem'],
  }),
  p({
    id: 24, slug: 'tripod-table-lamp', name: 'Tripod table lamp', cat: 'lighting', price: 160, rating: 4.6, reviews: 58,
    material: 'Oak legs, linen shade', dims: { w: 32, d: 32, h: 52 }, lead: 3,
    variants: [{ name: 'Oak & linen', hex: '#d6c3a2', photo: '1517991104123-1d56a6e81ed9' }],
    desc: 'Three oak legs and a linen drum shade. Small enough for a bedside, big enough for a sideboard.',
    points: ['Solid oak legs', 'Linen drum shade', 'Inline switch'],
  }),
  p({
    id: 25, slug: 'opal-globe-lamp', name: 'Opal globe lamp', cat: 'lighting', price: 120, rating: 4.5, reviews: 89, badge: 'New',
    material: 'Opal glass, walnut base', dims: { w: 25, d: 25, h: 28 }, lead: 2,
    variants: [{ name: 'Opal', hex: '#f4f1ea', photo: '1585128719715-46776b56a0d1' }],
    desc: 'A frosted glass globe on a small walnut block. Like a little moon on your nightstand.',
    points: ['Touch dimmer, 3 levels', 'Walnut base', 'Bulb included'],
  }),
  p({
    id: 26, slug: 'clay-texture-table-lamp', name: 'Clay texture table lamp', cat: 'lighting', price: 210, rating: 4.7, reviews: 33,
    material: 'Stoneware base, linen shade', dims: { w: 34, d: 34, h: 58 }, lead: 5,
    variants: [{ name: 'Chalk', hex: '#ebe6dc', photo: '1580130281320-0ef0754f2bf7' }],
    desc: 'A heavy, hand-thrown stoneware base with a raised texture you will want to touch, under a tapered linen shade.',
    points: ['Hand-thrown stoneware', 'Each one slightly different', 'Linen shade'],
  }),
  p({
    id: 27, slug: 'copper-task-lamp', name: 'Copper task lamp', cat: 'lighting', price: 140, was: 175, badge: 'Sale', rating: 4.4, reviews: 46,
    material: 'Spun copper, steel arm', dims: { w: 20, d: 40, h: 120 }, lead: 2,
    variants: [{ name: 'Copper', hex: '#c27a4a', photo: '1542728928-1413d1894ed1' }],
    desc: 'An adjustable reading lamp with a spun copper shade. Point it at the page, not your eyes.',
    points: ['Adjustable arm and head', 'Spun copper shade', 'Fits LED or filament bulbs'],
  }),

  // ---------- Bedroom ----------
  p({
    id: 28, slug: 'harbor-upholstered-bed', name: 'Harbor upholstered bed', cat: 'bedroom', price: 1450, rating: 4.8, reviews: 118, badge: 'Bestseller',
    material: 'Cotton-linen weave, solid pine slats', dims: { w: 170, d: 220, h: 120 }, lead: 10,
    variants: [{ name: 'Putty', hex: '#d8cbb6', photo: '1560185128-e173042f79dd' }],
    gallery: ['1556020685-ae41abfc9365'],
    desc: 'A tall, buttoned headboard you can lean against to read. Sprung slats underneath, and 30 cm of clearance for storage boxes.',
    points: ['Queen size (160 × 200 mattress)', '30 cm under-bed clearance', 'No tools needed for the headboard'],
  }),
  p({
    id: 29, slug: 'stonewashed-linen-bedding', name: 'Stonewashed linen bedding set', cat: 'bedroom', price: 230, rating: 4.9, reviews: 241,
    material: '100% European flax linen', dims: { w: 220, d: 240, h: 0 }, lead: 2,
    variants: [
      { name: 'Natural', hex: '#e9e4da', photo: '1552558636-f6a8f071c2b3' },
      { name: 'Terracotta', hex: '#b7593b', photo: '1714175247782-64c19c77c705' },
    ],
    desc: 'Duvet cover and two pillowcases in washed linen. Cool in summer, warm in winter, and softer every time it goes through the wash.',
    points: ['Duvet cover + 2 pillowcases', 'Pre-washed, no shrinking', 'OEKO-TEX certified'],
  }),

  // ---------- Decor ----------
  p({
    id: 30, slug: 'loop-ceramic-vase', name: 'Loop ceramic vase', cat: 'decor', price: 58, rating: 4.7, reviews: 67,
    material: 'Matt stoneware', dims: { w: 24, d: 8, h: 25 }, lead: 2,
    variants: [{ name: 'Sand', hex: '#d2bb9b', photo: '1643569556871-91ec60671ed7' }],
    desc: 'A ring-shaped vase with a narrow opening for one or two dried stems.',
    points: ['Matt glaze', 'For dried flowers', 'Gift-wrapped free'],
  }),
  p({
    id: 31, slug: 'raw-paper-vase-set', name: 'Raw paper vase set', cat: 'decor', price: 72, rating: 4.6, reviews: 28, badge: 'New',
    material: 'Papier-mâché over glass liner', dims: { w: 18, d: 18, h: 30 }, lead: 3,
    variants: [{ name: 'Off-white', hex: '#efebe3', photo: '1631125915973-e0d155a14e4e' }],
    desc: 'Three vases with a rough, hand-pressed paper surface. A glass liner inside means you can use fresh flowers too.',
    points: ['Set of 3 sizes', 'Glass liner inside', 'Handmade, so each varies'],
  }),
  p({
    id: 32, slug: 'bud-vase', name: 'Glazed bud vase', cat: 'decor', price: 34, rating: 4.8, reviews: 95,
    material: 'Reactive-glaze porcelain', dims: { w: 9, d: 9, h: 26 }, lead: 2,
    variants: [
      { name: 'Teal', hex: '#1f5f6b', photo: '1526198049595-f32cde2a219d' },
      { name: 'Oxblood', hex: '#7c1f24', photo: '1526198330131-9b0bc79625e4' },
    ],
    desc: 'A tall, slim bud vase with a reactive glaze – the colour pools and shifts in the kiln, so every piece is a little different.',
    points: ['Reactive glaze', 'Watertight', 'Holds one or two stems'],
  }),
  p({
    id: 33, slug: 'stoneware-jar-vase', name: 'Stoneware jar vase', cat: 'decor', price: 64, rating: 4.5, reviews: 18,
    material: 'Stoneware', dims: { w: 22, d: 22, h: 30 }, lead: 2,
    variants: [{ name: 'Bone', hex: '#ece5d8', photo: '1612196808214-b8e1d6145a8c' }],
    desc: 'A round-shouldered jar that looks best with one big branch in it. Watertight inside.',
    points: ['Watertight glaze inside', 'Heavy, stable base', 'Hand-finished'],
  }),
  p({
    id: 34, slug: 'striped-cushion-cover', name: 'Striped cotton cushion cover', cat: 'decor', price: 45, rating: 4.4, reviews: 39,
    material: 'Woven cotton', dims: { w: 50, d: 50, h: 0 }, lead: 2,
    variants: [{ name: 'Indigo stripe', hex: '#284a77', photo: '1759517857499-7f27b61aad5d' }],
    desc: 'A heavy woven cotton cover in indigo and cream with a hidden zip. Insert sold separately.',
    points: ['50 × 50 cm', 'Hidden zip', 'Machine washable'],
  }),
  p({
    id: 35, slug: 'atlas-kilim-rug', name: 'Atlas kilim rug', cat: 'decor', price: 480, rating: 4.7, reviews: 26, stock: 5,
    material: 'Hand-woven wool', dims: { w: 160, d: 230, h: 1 }, lead: 7,
    variants: [{ name: 'Red & cream', hex: '#b2443a', photo: '1603913996638-c01100417b4a' }],
    desc: 'A flat-woven wool kilim with a geometric pattern, made by hand on a loom. Reversible, so it wears evenly.',
    points: ['160 × 230 cm', 'Hand-woven wool', 'Reversible'],
  }),
  p({
    id: 36, slug: 'terracotta-planter-pair', name: 'Planter pair with stand', cat: 'decor', price: 38, rating: 4.3, reviews: 52,
    material: 'Glazed ceramic, cork saucer', dims: { w: 14, d: 14, h: 14 }, lead: 2,
    variants: [{ name: 'White & natural', hex: '#f0ece5', photo: '1592178036823-ccb0e0e67562' }],
    desc: 'Two small planters for succulents and cuttings, with drainage holes and cork saucers to protect your shelves.',
    points: ['Drainage holes', 'Cork saucers', 'Set of 2'],
  }),
]

export const bySlug = (slug) => PRODUCTS.find((x) => x.slug === slug)
export const byId = (id) => PRODUCTS.find((x) => x.id === id)
export const catName = (slug) => CATEGORIES.find((c) => c.slug === slug)?.name || slug

// "Shop the room" scenes – dots placed over the photo, each linked to a product
export const ROOMS = [
  {
    slug: 'living', name: 'The grey living room', tag: 'Living room', photo: '1618221195710-dd6b41faaea6',
    text: 'A low sofa in stone weave, a chunky wood table and a lamp that reaches right over the seat.',
    spots: [ { id: 1, v: 1, x: 56, y: 63 }, { id: 16, x: 37, y: 75 }, { id: 22, x: 66, y: 43 }, { id: 9, x: 12, y: 72 } ],
  },
  {
    slug: 'golden', name: 'Golden hour corner', tag: 'Living room', photo: '1618220179428-22790b461013',
    text: 'One deep armchair, a woven sideboard and a lamp you can actually read by.',
    spots: [ { id: 7, v: 1, x: 70, y: 84 }, { id: 20, x: 52, y: 79 }, { id: 26, x: 33, y: 50 }, { id: 33, x: 65, y: 61 } ],
  },
  {
    slug: 'bedroom', name: 'Quiet bedroom', tag: 'Bedroom', photo: '1556020685-ae41abfc9365',
    text: 'Washed linen, a long low sideboard for clothes and a mirror that bounces the light around.',
    spots: [ { id: 29, x: 24, y: 84 }, { id: 20, x: 46, y: 64 }, { id: 36, x: 48, y: 44 } ],
  },
  {
    slug: 'dining', name: 'Long dinners', tag: 'Dining room', photo: '1617806118233-18e1de247200',
    text: 'Velvet chairs around a big table, a tall lamp in the corner and something green on every surface.',
    spots: [ { id: 13, x: 50, y: 72 }, { id: 22, x: 22, y: 33 }, { id: 32, x: 34, y: 47 } ],
  },
]

export const SAMPLE_REVIEWS = [
  { name: 'Priya R.', city: 'Oakland', stars: 5, date: 'Nov 2026', title: 'Worth the wait', text: 'Took nine days to arrive, the delivery team carried it up three flights and took all the packaging away. The colour is exactly like the photos.' },
  { name: 'Tom W.', city: 'Portland', stars: 5, date: 'Oct 2026', title: 'Solid and comfortable', text: 'We sat on a lot of sofas before ordering this one. The seat is deep without swallowing you and the covers really do come off.' },
  { name: 'Hannah K.', city: 'Seattle', stars: 4, date: 'Oct 2026', title: 'Lovely, check the size', text: 'Beautiful piece. It is a bit bigger in real life than I expected, so measure your doorways first – they have a guide on the help page.' },
  { name: 'Marcus L.', city: 'Denver', stars: 5, date: 'Sep 2026', title: 'Good service', text: 'One leg arrived scratched. I sent a photo and a new one was here two days later, no questions asked.' },
]
