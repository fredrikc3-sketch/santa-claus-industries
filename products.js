/*
 * Products and routes. This file is the data behind products.html, drawn by product-page.js.
 *
 * Parts lists, routes and run times copy what is set up in Dynamics 365 (the seed files under evidence\ and a read-back
 * of the bills of materials, the formula, the route operations and the route versions). Change them only when the
 * system changes. Assembly guides are the workshop's own words and are not stored in Dynamics 365; every guide step names
 * the parts it uses from the list above it, and the quantities are read from that list.
 *
 * Pictures: files in art/products/ (hero-*, parts-*, step-*), written by art/prepare-products.js.
 *   product.hero      big photo, 3:2
 *   inside.image      the parts picture; inside.style 'scene' for a photo, otherwise a cut-out on a light panel
 *   stepArt           step photos by icon name, shared by every product. A guide's own art list (same shape) comes first,
 *                     and a single step can also carry its own art: 'step-name'. A step without a photo shows its drawn icon.
 */
window.SCI_PRODUCTS = {
  art: 'art/products/',
  stepArt: { box: 'step-box' },

  parts: {
    'BIRCH-BLOCK': { name: 'Turned birch body blank', from: 'Cedar Ridge Timber Cooperative' },
    'MAPLE-PANEL': { name: 'Maple panel', from: 'Cedar Ridge Timber Cooperative' },
    'BRASS-BELL': { name: 'Brass sleigh bell', note: 'Plated by a partner smith', from: 'Frost Hollow Smithy' },
    'MUSIC-MOVEMENT': { name: 'Clockwork music movement', from: 'Tinker Tock Movements' },
    'RED-PAINT': { name: 'Water-based red finish', from: 'Aurora Colourworks' },
    'COTTON-FILL': { name: 'Natural cotton fill', from: 'Nordic Fiber Supply' },
    'GIFT-BOX': { name: 'Retail gift carton', from: 'North Coast Packaging' },
    'WRAP-PAPER': { name: 'Printed wrapping paper', from: 'North Coast Packaging' },
    'RIBBON': { name: 'Red satin ribbon', from: 'North Coast Packaging' },
    'ROCKER': { name: 'Curved rocker pair', note: 'A sub-assembly with its own parts list', made: true },
    'COCOA-LIQUOR': { name: 'Cocoa liquor', from: 'Alpine Cocoa and Sugar', alt: 'Rio Verde Cocoa' },
    'CANE-SUGAR': { name: 'Cane sugar', from: 'Alpine Cocoa and Sugar', alt: 'Cape Harvest Ingredients' },
    'CREAM-POWDER': { name: 'Cream powder', from: 'Meadow Creamery Ingredients' },
    'COCOA-SHELLS': { name: 'Cocoa shells', note: 'Stable bedding' }
  },

  products: [
    {
      id: 'northstar-horse', code: 'NORTHSTAR-HORSE', name: 'Northstar rocking horse', kind: 'made',
      tag: 'Made in the toy workshop', place: 'North Pole, Toy Workshop',
      short: 'Birch, brass and cotton, finished in red or blue.',
      about: 'A rocking horse that is ready for years of Christmas mornings. The body is turned birch on a pair of curved rockers, with a brass bell at the girth and a soft cotton mane. It comes in red and blue.',
      facts: [['Item number', 'NORTHSTAR-HORSE'], ['Colours', 'Red and blue'], ['Made at', 'North Pole, Toy Workshop'], ['Parts list', 'Bill of materials 610002'], ['Route', '630001']],
      hero: 'hero-northstar-horse', heroAlt: 'A red and a blue Northstar rocking horse on a workbench, each with a cream mane, a brass bell and curved wooden rockers.',
      inside: {
        image: 'parts-northstar-horse', alt: 'The parts of a Northstar rocking horse laid out: the birch body, two curved rockers, a brass bell, a tin of red finish with a brush, cotton fill and a flat red gift carton.',
        title: 'Bill of materials 610002', per: 'for one rocking horse',
        lines: [
          { item: 'BIRCH-BLOCK', qty: 1, unit: 'ea' },
          { item: 'ROCKER', qty: 1, unit: 'ea', sub: { title: 'Bill of materials 610001', lines: [{ item: 'BIRCH-BLOCK', qty: 0.5, unit: 'ea' }, { item: 'RED-PAINT', qty: 0.01, unit: 'L' }] } },
          { item: 'BRASS-BELL', qty: 1, unit: 'ea' },
          { item: 'RED-PAINT', qty: 0.05, unit: 'L' },
          { item: 'COTTON-FILL', qty: 0.02, unit: 'kg' },
          { item: 'GIFT-BOX', qty: 1, unit: 'ea' }
        ],
        note: 'Both colours are made from this one parts list.'
      },
      route: {
        id: '630001', version: 'Season 2026', site: 'North Pole, Toy Workshop', per: 'per horse',
        ops: [
          { no: 10, op: 'CUTSHAPE', name: 'Cut and shape', res: 'WOODBENCH', resName: 'Woodroom shaping bench', hours: 0.05 },
          { no: 20, op: 'PAINT', name: 'Paint and cure', res: 'PAINTBOOTH', resName: 'Aurora paint booth', hours: 0.1 },
          { no: 30, op: 'ASSEMBLE', name: 'Assemble and tune', res: 'TOYBENCH', resName: 'Toy assembly bench', hours: 0.1 }
        ]
      },
      guide: {
        intro: 'About fifteen minutes at the bench for each horse. Check that a rocker pair is ready before you begin.',
        art: { rocker: 'step-horse-rocker', cut: 'step-horse-cut', paint: 'step-horse-paint', assemble: 'step-horse-assemble' },
        aside: { img: 'art/web/cast-elf-maker.webp', alt: 'Pip, the master elf maker', who: 'Pip, master elf maker', tip: 'Along the grain, along the grain! Then the finish goes on smooth as silk. Ooh, I love that bit!' },
        steps: [
          { title: 'Check the rocker pair', icon: 'rocker', text: 'Each pair is cut from half a birch block and finished with 0.01 L of finish. It has its own parts list above, so it waits ready on the shelf. Make sure there is a pair for this horse.', uses: [{ item: 'ROCKER', qty: 1, unit: 'ea' }] },
          { title: 'Cut and shape', icon: 'cut', route: 10, text: 'Take a turned birch body blank to the woodroom shaping bench. Shape the head, neck and legs, then sand the whole horse smooth along the grain. Keep the leg ends flat so the horse sits true on its rockers.', uses: ['BIRCH-BLOCK'] },
          { title: 'Paint and cure', icon: 'paint', route: 20, text: 'Brush on the water-based finish in thin, even coats and let the horse cure in the paint booth until it is dry to the touch.', uses: ['RED-PAINT'] },
          { title: 'Assemble and tune', icon: 'assemble', route: 30, text: 'At the toy assembly bench, fix the horse to the rockers, hang the brass bell at the girth and work the cotton fill into a soft mane and tail. Give it a gentle rock to check it swings smoothly.', uses: ['BRASS-BELL', 'COTTON-FILL'] },
          { title: 'Box it up', icon: 'box', text: 'Fold the retail gift carton, lay the horse inside and close the lid. The horse is now ready for the finished toys shelves.', uses: ['GIFT-BOX'] }
        ]
      },
      links: [['See the horses made and sold', 'production-and-sales.html'], ['How the recipes were set up', 'stock-and-production.html']]
    },

    {
      id: 'constellation-puzzle', code: 'CONSTELLATION-PUZZLE', name: 'Constellation maple puzzle', kind: 'made',
      tag: 'Made in the toy workshop', place: 'North Pole, Toy Workshop',
      short: 'Maple pieces marked with red constellations.',
      about: 'A maple puzzle with the winter sky drawn across it in red. Every piece carries a star or a line of a constellation, so the picture appears as the pieces click together. It arrives in a red gift carton.',
      facts: [['Item number', 'CONSTELLATION-PUZZLE'], ['Made at', 'North Pole, Toy Workshop'], ['Parts list', 'Bill of materials 610003']],
      hero: 'hero-constellation-puzzle', heroAlt: 'A maple puzzle marked with red constellations, one piece lifted out, with three loose pieces and an open red gift carton beside it.',
      inside: {
        image: 'parts-constellation-puzzle', style: 'scene', alt: 'The parts of a Constellation puzzle laid out: a plain maple panel, a tin of red finish with a brush and a flat red gift carton.',
        title: 'Bill of materials 610003', per: 'for one puzzle',
        lines: [
          { item: 'MAPLE-PANEL', qty: 1, unit: 'ea' },
          { item: 'RED-PAINT', qty: 0.03, unit: 'L' },
          { item: 'GIFT-BOX', qty: 1, unit: 'ea' }
        ]
      },
      guide: {
        intro: 'Four short steps from a maple panel to a boxed puzzle.',
        art: { cut: 'step-puzzle-cut', paint: 'step-puzzle-paint', assemble: 'step-puzzle-check' },
        aside: { img: 'art/web/cast-elf-maker.webp', alt: 'Pip, the master elf maker', who: 'Pip, master elf maker', tip: 'Sand those edges, gently now! No squeaks, no scratches, just click, click, click!' },
        steps: [
          { title: 'Cut the pieces', icon: 'cut', text: 'Cut the maple panel into interlocking pieces and sand every edge until the pieces slide together smoothly.', uses: ['MAPLE-PANEL'] },
          { title: 'Mark the stars', icon: 'paint', text: 'Paint the stars first and then the lines that join them, using the red finish. Leave the pieces to dry completely.', uses: ['RED-PAINT'] },
          { title: 'Check the picture', icon: 'assemble', text: 'Fit all the pieces together once to see the whole sky, then take them apart again.' },
          { title: 'Box it up', icon: 'box', text: 'Pack the pieces into the retail gift carton and close the lid.', uses: ['GIFT-BOX'] }
        ]
      },
      links: [['Where puzzles are planned', 'planning.html']]
    },

    {
      id: 'carol-music-box', code: 'CAROL-MUSIC-BOX', name: 'Carol music box', kind: 'made',
      tag: 'Made in the toy workshop', place: 'North Pole, Toy Workshop',
      short: 'A maple box with a clockwork carol inside.',
      about: 'A small maple box with red-trimmed corners that plays a carol when it is wound. A brass clockwork movement sits inside, and every box carries its own serial number.',
      facts: [['Item number', 'CAROL-MUSIC-BOX'], ['Made at', 'North Pole, Toy Workshop'], ['Parts list', 'Bill of materials 610004'], ['Tracked by', 'Serial number']],
      hero: 'hero-carol-music-box', heroAlt: 'An open maple music box with red-trimmed corners and a brass clockwork movement, beside a red gift box with a bow.',
      inside: {
        image: 'parts-carol-music-box', alt: 'The parts of a Carol music box: a maple lid, four sides and a base, a brass clockwork movement with its key, a tin of red finish with a brush and a red gift carton.',
        title: 'Bill of materials 610004', per: 'for one music box',
        lines: [
          { item: 'MAPLE-PANEL', qty: 1, unit: 'ea' },
          { item: 'MUSIC-MOVEMENT', qty: 1, unit: 'ea' },
          { item: 'RED-PAINT', qty: 0.02, unit: 'L' },
          { item: 'GIFT-BOX', qty: 1, unit: 'ea' }
        ]
      },
      guide: {
        intro: 'Five steps, and the last one is the best: listening to the first carol.',
        art: { cut: 'step-music-cut', paint: 'step-music-paint', assemble: 'step-music-assemble', movement: 'step-music-movement' },
        aside: { img: 'art/web/cast-elf-maker.webp', alt: 'Pip, the master elf maker', who: 'Pip, master elf maker', tip: 'Wind it up, gently, gently... and listen! Let the whole carol play before you pack it. Worth every note!' },
        steps: [
          { title: 'Cut and shape', icon: 'cut', text: 'Cut the maple panel into a lid, four sides and a base. Shape finger joints on the side edges so the corners lock together.', uses: ['MAPLE-PANEL'] },
          { title: 'Paint the trim', icon: 'paint', text: 'Brush the red finish onto the joint ends and the lid edge for a bright border, and let it dry.', uses: ['RED-PAINT'] },
          { title: 'Assemble the box', icon: 'assemble', text: 'Join the four sides, fit them to the base and set the lid on top. Check that the lid opens and closes cleanly.' },
          { title: 'Fit the music movement', icon: 'movement', text: 'Fix the clockwork movement to the base so the comb sits clear of the walls. Wind it and listen. The carol should play from the first note to the last.', uses: ['MUSIC-MOVEMENT'] },
          { title: 'Box it up', icon: 'box', text: 'Every music box has its own serial number, so note it down before you pack. Place the box in the retail gift carton and close the lid.', uses: ['GIFT-BOX'] }
        ]
      },
      links: [['Serial numbers in stock', 'stock-and-production.html']]
    },

    {
      id: 'sleigh-hamper', code: 'SLEIGH-HAMPER', name: 'Christmas Eve gift hamper', kind: 'made',
      tag: 'Made at the Wrapping Depot', place: 'North Pole, Depot',
      short: 'Wrapped, tied and ready for Christmas Eve.',
      about: 'The finishing touch for Christmas Eve. Each hamper is wrapped in printed paper and tied with red satin ribbon at the Wrapping Depot, then goes straight to the sleigh dock.',
      facts: [['Item number', 'SLEIGH-HAMPER'], ['Made at', 'North Pole, Depot'], ['Parts list', 'Bill of materials 610007']],
      hero: 'hero-sleigh-hamper', heroAlt: 'Gift parcels wrapped in patterned paper with wide red satin bows on a snowy wooden bench, with a lantern beside them.',
      inside: {
        image: 'parts-sleigh-hamper', alt: 'A roll of printed wrapping paper and a spool of red satin ribbon.',
        title: 'Bill of materials 610007', per: 'for one hamper',
        lines: [
          { item: 'WRAP-PAPER', qty: 1.5, unit: 'm' },
          { item: 'RIBBON', qty: 1, unit: 'm' }
        ],
        note: 'You will also need scissors. They are a tool at the wrapping table, not a part of the hamper.'
      },
      guide: {
        intro: 'Four quick steps at the wrapping table.',
        art: { ruler: 'step-hamper-measure', wrap: 'step-hamper-wrap', ribbon: 'step-hamper-ribbon', shelf: 'step-hamper-shelf' },
        aside: { img: 'art/web/village-wrapping-depot.webp', alt: 'The Wrapping Depot', who: 'From the Wrapping Depot', tip: 'Crease the folds sharply and the bow will sit proudly on top.' },
        steps: [
          { title: 'Measure the paper', icon: 'ruler', text: 'Roll out 1.5 m of printed wrapping paper on the wrapping table and cut it straight with scissors.', uses: ['WRAP-PAPER'] },
          { title: 'Wrap the hamper', icon: 'wrap', text: 'Set the hamper in the middle of the paper, bring the long edges together and fold the ends in neat triangles. Tuck them under so the wrapping sits smooth.' },
          { title: 'Tie the ribbon', icon: 'ribbon', text: 'Take 1 m of red satin ribbon, wrap it once around the hamper and finish with a full bow on top.', uses: ['RIBBON'] },
          { title: 'Send it to the dock', icon: 'shelf', text: 'Carry the finished hamper to the pack-out shelf at the sleigh dock, where the dock crew puts it away for loading.' }
        ]
      },
      links: [['Follow parcels through the dock', 'warehouse.html'], ['Planning the next Christmas', 'planning.html']]
    },

    {
      id: 'midnight-truffle', code: 'MIDNIGHT-TRUFFLE', name: 'Midnight Truffle', kind: 'made',
      tag: 'Made in the Confectionery Hall', place: 'North Pole, Confectionery',
      short: 'Dark cocoa truffles in 250 g boxes.',
      about: 'A dark cocoa assortment made from three ingredients. It is made by the batch, and the shells left from the cocoa go to the stable as bedding. A retail box holds 250 g and the truffles are at their best within 90 days.',
      facts: [['Item number', 'MIDNIGHT-TRUFFLE'], ['Made at', 'North Pole, Confectionery'], ['Formula', '620001, 100 kg batch'], ['Route', '630002'], ['Tracked by', 'Batch number']],
      hero: 'hero-midnight-truffle', heroAlt: 'An open red gift box of dark chocolate truffles with a copper bowl of melted chocolate in the Confectionery Hall.',
      inside: {
        image: 'parts-midnight-truffle', alt: 'A copper bowl of melted cocoa liquor beside bowls of cane sugar and cream powder.',
        title: 'Formula 620001', per: 'for a 100 kg batch',
        lines: [
          { item: 'COCOA-LIQUOR', qty: 55, unit: 'kg' },
          { item: 'CANE-SUGAR', qty: 20, unit: 'kg' },
          { item: 'CREAM-POWDER', qty: 25, unit: 'kg' }
        ],
        also: [{ label: 'Also made', item: 'COCOA-SHELLS', qty: 3, unit: 'kg', per: 'per 100 kg batch', image: 'parts-midnight-truffle-shells', alt: 'A heap of cocoa shells.', text: 'A by-product that goes back to stock as stable bedding.' }],
        result: { label: 'What you get', image: 'parts-midnight-truffle-truffles', alt: 'Six finished dark chocolate truffles with cocoa nib topping.', text: 'Finished truffles, packed in boxes of 250 g.' }
      },
      route: {
        id: '630002', version: 'Season 2026', site: 'North Pole, Confectionery', per: 'per 100 kg batch',
        ops: [
          { no: 10, op: 'COOK', name: 'Melt and blend', res: 'KETTLE1', resName: 'Copper kettle one', hours: 2 },
          { no: 20, op: 'TEMPER', name: 'Temper and mould', res: 'TEMPERER', resName: 'Tempering table', hours: 1.5 }
        ]
      },
      guide: {
        intro: 'Everything here is for one 100 kg batch. Each ingredient and each finished batch carries a batch number, so any box can be traced back to what went into it.',
        art: { scale: 'step-truffle-weigh', cook: 'step-truffle-cook', temper: 'step-truffle-temper', shells: 'step-truffle-shells', box: 'step-truffle-box' },
        aside: { img: 'art/web/village-confectionery.webp', alt: 'The Confectionery Hall', who: 'From the Confectionery Hall', tip: 'Keep the kettle moving and the chocolate stays glossy.' },
        steps: [
          { title: 'Weigh the batch', icon: 'scale', text: 'Weigh out the three ingredients for a 100 kg batch and note the batch number of each one.', uses: ['COCOA-LIQUOR', 'CANE-SUGAR', 'CREAM-POWDER'] },
          { title: 'Melt and blend', icon: 'cook', route: 10, text: 'Warm the cocoa liquor in the copper kettle, then stir in the sugar and the cream powder. Keep blending until the mixture is silky and smooth.' },
          { title: 'Temper and mould', icon: 'temper', route: 20, text: 'Bring the chocolate to temper on the tempering table until it shines, then mould it into truffles.' },
          { title: 'Set the shells aside', icon: 'shells', text: 'Every 100 kg batch gives 3 kg of cocoa shells. Bag them for the stable, where they make soft bedding.', uses: [{ item: 'COCOA-SHELLS', qty: 3, unit: 'kg', made: true }] },
          { title: 'Pack the boxes', icon: 'box', text: 'Fill the retail boxes with 250 g of truffles each and label them with the batch number. They are at their best within 90 days.' }
        ]
      },
      links: [['See a truffle batch made', 'production-and-sales.html'], ['Quality checks on ingredients', 'quality.html']]
    },

    {
      id: 'starlight-puzzle', code: 'STARLIGHT-PUZZLE', name: 'Starlight jigsaw puzzle', kind: 'bought',
      tag: 'Bought in', place: 'Sleigh loading dock',
      short: '500 pieces of a starry village night.',
      about: 'A 500 piece jigsaw of the village under the Milky Way, in a keepsake box. We buy it in ready to give, so it goes straight onto the dock shelves and into parcels.',
      facts: [['Item number', 'STARLIGHT-PUZZLE'], ['Bought from', 'North Coast Packaging'], ['Kept at', 'Sleigh loading dock'], ['Unit', 'Each']],
      hero: 'hero-starlight-puzzle', heroAlt: 'A boxed jigsaw puzzle of a starry snowy village, with the half-finished puzzle and loose pieces on a wooden table.',
      supply: { from: 'North Coast Packaging', where: 'Sleigh loading dock', use: 'Parcels for customers', text: 'Each order from the supplier is received at the sleigh dock, put away on the shelves and picked from the pick faces when a parcel needs one.' },
      links: [['See puzzles arrive at the dock', 'warehouse.html'], ['How the next order is planned', 'planning.html']]
    },

    {
      id: 'sleigh-runner', code: 'SLEIGH-RUNNER', name: 'Sleigh runner, steel shod', kind: 'bought',
      tag: 'Bought in', place: 'Sleigh spares and runners',
      short: 'Steel shod runners for the sleigh.',
      about: 'A curved wooden runner with a riveted steel shoe, made by the smithy at the North Pole. Spare runners wait at the stable so a repair never holds up a flight.',
      facts: [['Item number', 'SLEIGH-RUNNER'], ['Bought from', 'Frost Hollow Smithy'], ['Kept at', 'Sleigh spares and runners, North Pole, Stable'], ['Unit', 'Each']],
      hero: 'hero-sleigh-runner', heroAlt: 'A curved wooden sleigh runner with a riveted steel shoe on a smithy bench, with rivets, a hammer and a forge behind it.',
      supply: { from: 'Frost Hollow Smithy', where: 'Sleigh spares and runners', use: 'Sleigh upkeep', text: 'The smithy delivers runners by sleigh to the stable, where they are kept as spares for the sleigh.' },
      links: [['Sleigh upkeep and spares', 'assets.html']]
    }
  ]
};
