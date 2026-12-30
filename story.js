/*
 * The Santa Claus Industries storyline: acts, chapters, episodes, the worldwide
 * company picture, the capability map and the business presentation.
 * Pages load it with <script src="story.js"></script> and read window.SCI_STORY.
 *
 * Adding a finished video:
 *   1. Save the MP4 in website/videos/, for example videos/ch01-e1-blank-ledger.mp4.
 *   2. Find the episode by its id and set src to that path.
 *   3. Set status to "ready". Use "in-production" while it is being made.
 *   4. Optionally set poster to a still image in website/videos/.
 * Allowed status values: "planned", "in-production", "ready".
 * Keep episode ids unchanged, because presentation slides refer to them.
 */
window.SCI_STORY = {
  version: 1,
  title: "Behind the Magic",
  tagline: "A little magic. A lot of Dynamics.",
  premise: "On a January morning, Santa opens an office with an empty ledger and a very full mailbag. Over one year, Santa and a small crew build a worldwide holiday business step by step, from the toy workshop to supermarket shelves on distant continents. They reach Christmas Eve together and then sit down to learn for next year.",
  howVideosArrive: "Each episode appears here as soon as it is ready to watch, and until then you can read what it will show.",

  crew: [
    {
      id: "santa",
      name: "Santa",
      role: "Founder and keeper of the list",
      about: "Santa asks why before he asks how. He wants every promise made to a child to be one the company can keep.",
      art: "art/santa-laughing.png"
    },
    {
      id: "pip",
      name: "Pip",
      role: "Elf maker",
      about: "Pip sands every edge twice and wants drawings and recipes that any new elf can follow.",
      art: "art/cast-elf-maker.png"
    },
    {
      id: "nia",
      name: "Nia",
      role: "Reindeer operations",
      about: "Nia runs Reindeer Flight Operations with Rudolph at her side. She plans loads, routes and rest, and she knows which runner squeaks.",
      art: "art/cast-reindeer-operations.png"
    },
    {
      id: "agnes",
      name: "Agnes",
      role: "Operations manager",
      about: "Agnes keeps money, people and deliveries lined up with red glasses, a clipboard and a fondness for a tidy month end.",
      art: "art/cast-operations-manager.png"
    },
    {
      id: "tomas",
      name: "Tomas",
      role: "Consultant",
      about: "Tomas arrives with a laptop and a cup of cocoa. He asks the useful question early and writes down why each choice was made.",
      art: "art/cast-consultant.png"
    }
  ],

  acts: [
    {
      id: "act-first-day",
      number: 1,
      title: "An empty first morning",
      season: "January and February",
      summary: "The crew takes stock of what it has, agrees how the company is organized and hires the first elves."
    },
    {
      id: "act-village",
      number: 2,
      title: "Filling the village",
      season: "March to May",
      summary: "Toys and sweets get names, suppliers come to the gate and every batch learns to account for itself."
    },
    {
      id: "act-summer",
      number: 3,
      title: "The long, busy summer",
      season: "June to August",
      summary: "Santa reads the winter in midsummer, the workshops build early and supermarkets around the world join the order book."
    },
    {
      id: "act-autumn",
      number: 4,
      title: "Helpers, projects and sleighs",
      season: "September to November",
      summary: "The elves take on work for other holiday teams, Project Christmas gets its plan and the sleighs get ready to fly."
    },
    {
      id: "act-christmas",
      number: 5,
      title: "Christmas Eve and the year after",
      season: "December and January",
      summary: "The books close, the sleigh flies and a whole year turns into lessons for the next one."
    }
  ],

  chapters: [
    {
      id: "empty-workshop",
      number: 1,
      act: "act-first-day",
      title: "The empty workshop",
      season: "Early January",
      hook: "Santa opens the office on an empty first morning and asks where a company begins.",
      story: [
        "The lanterns work and the kettle is on, but the shelves are bare and the ledger is blank. Santa spreads the first bag of wish letters across the desk and wonders how a company turns each one into a present at the right door.",
        "Tomas suggests they look carefully before they change anything. He lists what the crew has to work with, writes down what is still missing and starts a journal so every later decision has its reason beside it.",
        "Pip pins a drawing to the wall: a wish arrives, a wooden horse takes shape, a box of truffles reaches a faraway shelf and a sleigh lands. By evening the drawing has become a map of the whole year, and the first real question is how to organize the company that runs it."
      ],
      host: "santa",
      cast: ["santa", "tomas", "pip"],
      art: "art/santa-walking.png",
      scene: "art/village-pine-cluster.png",
      processes: [
        { name: "Starting point review", detail: "Record what is available, what is switched on and what the team still needs before anything changes." },
        { name: "Storybook and cast", detail: "Give the company a website, a visual identity and characters that carry every story." },
        { name: "Operating model", detail: "Decide how toys, sweets, services, logistics and finance work together." },
        { name: "Wish-to-doorstep process map", detail: "Lay out each step from demand to delivery, with an owner for every handoff." },
        { name: "Decision journal", detail: "Write down each choice, the alternatives considered and how the result will be checked." }
      ],
      outcomes: [
        "Everyone sees the same route from wish to delivery.",
        "Each decision has a clear owner and a written reason.",
        "The team starts from facts about what it already has."
      ],
      phases: [0, 1, 2],
      videos: [
        { id: "ch01-e1-blank-ledger", title: "The morning the ledger was blank", synopsis: "Open the series in the snowy village with a blank ledger, then see what the year holds: the crew, a calendar across the four seasons, how it all fits together, what to expect from the films and how this website works. It ends on the first big question: how many companies, and how to configure the new system.", format: "Story", minutes: 9, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch01-e1-blank-ledger.mp4", poster: "videos/ch01-e1-blank-ledger.jpg" },
        { id: "ch01-e2-look-first", title: "Look before you build", synopsis: "Tomas walks through the starting point: which capabilities are available, which are switched on and where the team will need help.", format: "Walkthrough", minutes: 7, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch01-e2-look-first.mp4", poster: "videos/ch01-e2-look-first.jpg" },
        { id: "ch01-e3-wish-to-doorstep", title: "From a wish to a doorstep", synopsis: "Follow one letter along the whole process map and meet the teams that take turns with it.", format: "Story", minutes: 5, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch01-e3-wish-to-doorstep.mp4", poster: "videos/ch01-e3-wish-to-doorstep.jpg" }
      ]
    },
    {
      id: "one-company",
      number: 2,
      act: "act-first-day",
      title: "One company, five workshops",
      season: "Late January",
      hook: "With five buildings in the village, Santa assumes he needs five companies until Tomas asks who files separate books.",
      story: [
        "Toys, confectionery, logistics, consulting and the shared office all want their own results. Santa reaches for five sets of books. Tomas asks whether any of them has separate owners or separate statutory filings, and nobody can name one.",
        "They settle on one company and use financial dimensions to tell each line's story. Tomas adds that a new line of business can join later as another dimension value. Agnes drafts a chart of accounts she can read aloud and insists that every order carries a number she can trust.",
        "Then she looks at the keys on the wall. The elf who orders cocoa should not be the only one who pays for it, so roles and approvals go in early. The structure stands, and the desks behind it are still empty."
      ],
      host: "tomas",
      cast: ["santa", "tomas", "agnes"],
      art: "art/cast-consultant.png",
      scene: "art/village-elf-cottage.png",
      processes: [
        { name: "Organization and financial dimensions", detail: "One company with dimensions that report each line of business and cost center." },
        { name: "Chart of accounts and ledger", detail: "Accounts, account structures, currencies and a fiscal calendar that fit the business." },
        { name: "Number sequences and shared setup", detail: "Consistent numbering for orders, journals, projects and workers." },
        { name: "Security, duties and approvals", detail: "Role-based access, segregation of duties and workflows for sensitive steps." },
        { name: "Data and integration", detail: "Data entities, data management, OData, business events and batch jobs keep information moving." },
        { name: "Everyday workspaces", detail: "Role workspaces, personalization, document attachments and print settings for each team." }
      ],
      outcomes: [
        "Results can be read by line of business without extra companies to close.",
        "Money moves only through people with the right role.",
        "Records get reliable numbers from the first day."
      ],
      phases: [3, 4, 5],
      videos: [
        { id: "ch02-e1-how-many-companies", title: "How many companies does Christmas need?", synopsis: "Santa argues for five sets of books while the crew weighs owners, filings and reporting.", format: "Story", minutes: 6, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch02-e1-how-many-companies.mp4", poster: "videos/ch02-e1-how-many-companies.jpg" },
        { id: "ch02-e2-ledger", title: "Laying the ledger", synopsis: "Build the chart of accounts, dimensions, currency and calendar that later transactions post against.", format: "Walkthrough", minutes: 17, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch02-e2-ledger.mp4", poster: "videos/ch02-e2-ledger.jpg" },
        { id: "ch02-e3-keys", title: "Who holds which key", synopsis: "Give every worker a user, hand out roles that fit each job, add a segregation of duties rule and resolve its conflicts with a reason, lend a role for a set time, send requisitions through an approval workflow, print and file a purchase order, then see who can open a page and how numbers are handed out.", format: "Deep dive", minutes: 25, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch02-e3-keys.mp4", poster: "videos/ch02-e3-keys.jpg" },
        { id: "ch02-e4-data", title: "Moving information safely", synopsis: "See how data entities, data packages, APIs and business events bring information in and out, and how batch jobs run on schedule.", format: "Deep dive", minutes: 12, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch02-e4-data.mp4", poster: "videos/ch02-e4-data.jpg" }
      ]
    },
    {
      id: "calling-all-elves",
      number: 3,
      act: "act-first-day",
      title: "Calling all elves",
      season: "February",
      hook: "The desks are empty, the season is long and Agnes starts hiring before the snow melts.",
      story: [
        "Agnes draws the departments on a whiteboard and adds a job for every corner of the village. Permanent makers come first, followed by a plan for the seasonal elves who arrive when the letters pile up.",
        "Nia claims a room for Reindeer Flight Operations. The reindeer join the story as team members with names and personalities, and in planning they appear as resources with working hours and rest.",
        "Pip runs onboarding and hands each newcomer a sanding block and a training plan. By the end of the first week one new elf raises a hand and asks the question that opens spring: what exactly are we making?"
      ],
      host: "agnes",
      cast: ["agnes", "nia", "pip"],
      art: "art/cast-operations-manager.png",
      scene: "art/village-reindeer-stable.png",
      processes: [
        { name: "Departments, jobs and positions", detail: "An organization hierarchy that shows who reports to whom and which roles are open." },
        { name: "Hiring and onboarding", detail: "Plan the seasonal workforce, create worker and employment records and give new elves a clear first week." },
        { name: "Skills and certifications", detail: "Track competencies, training and certificates such as food handling and sleigh safety." },
        { name: "Pay, benefits and leave", detail: "Compensation plans, benefits and absence that elves can check for themselves." },
        { name: "Self-service and performance", detail: "Employees and managers update details, request leave and hold performance conversations." },
        { name: "Reindeer Flight Operations", detail: "A flight team with its own roster, certifications and rest planning." }
      ],
      outcomes: [
        "Seasonal hiring starts early enough to train everyone properly.",
        "Managers see skills and certificates before they assign work.",
        "Elves handle everyday requests without queuing at Agnes's desk."
      ],
      phases: [6],
      videos: [
        { id: "ch03-e1-help-wanted", title: "Help wanted in the village", synopsis: "Agnes plans the seasonal hiring wave while Nia recruits for a team that pulls a sleigh, and a new seasonal position takes shape in the toy workshop.", format: "Walkthrough", minutes: 6, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch03-e1-help-wanted.mp4", poster: "videos/ch03-e1-help-wanted.jpg" },
        { id: "ch03-e2-first-week", title: "A new elf's first week", synopsis: "Follow a hire from the open seat to the employment record and the first week checklist, add a skill, and take the new elf through the first clock-in, break and clock-out on Production floor execution.", format: "Deep dive", minutes: 11, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch03-e2-first-week.mp4", poster: "videos/ch03-e2-first-week.jpg" },
        { id: "ch03-e3-certified", title: "Cleared for flight", synopsis: "Nia records skills and certificates and checks that every flight role is covered by someone qualified.", format: "Walkthrough", minutes: 7, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch03-e3-certified.mp4", poster: "videos/ch03-e3-certified.jpg" }
      ]
    },
    {
      id: "every-toy-a-name",
      number: 4,
      act: "act-village",
      title: "Every toy gets a name",
      season: "March",
      hook: "Pip places a red rocking horse beside a blue one and asks whether they are the same toy.",
      story: [
        "The Northstar Horse, the Constellation Puzzle and the Midnight Truffle become the first stars of the catalog. Each gets the units, variants and tracking it needs, so cocoa carries a batch number and a music box can carry a serial number.",
        "Then Pip redraws the horse's mane to make it sturdier. The crew treats it as an engineering change, so old and new versions stay distinct and nobody builds from last week's drawing.",
        "With products named, Agnes marks the workshops and storerooms on the village map. The shelves are labeled and waiting, and Pip has no timber to put on them."
      ],
      host: "pip",
      cast: ["pip", "agnes"],
      art: "art/cast-elf-maker.png",
      scene: "art/village-toy-workshop.png",
      processes: [
        { name: "Product masters and variants", detail: "Colors and sizes share one design while each variant is planned and tracked in its own right." },
        { name: "Released products and units", detail: "Item groups, units and default settings that make each product ready for use." },
        { name: "Batch and serial tracking", detail: "Tracking dimensions that follow items wherever it matters." },
        { name: "Engineering change management", detail: "Versioned products and BOMs with change requests and change orders." },
        { name: "Sites and warehouses", detail: "Two places, the North Pole and the Demre depot, with each storeroom's own inventory policies." }
      ],
      outcomes: [
        "Every team talks about the same product in the same way.",
        "Design changes reach the workbench in a controlled way.",
        "Each storeroom knows what it holds and how to track it."
      ],
      phases: [7, 8],
      videos: [
        { id: "ch04-e1-two-horses", title: "Red horse, blue horse", synopsis: "Pip sorts out variants, units and tracking for the first products in the catalog.", format: "Story", minutes: 4, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch04-e1-two-horses.mp4", poster: "videos/ch04-e1-two-horses.jpg" },
        { id: "ch04-e2-release", title: "A product family is born", synopsis: "Create a product master, add variants and release them with the settings each workshop needs.", format: "Walkthrough", minutes: 11, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch04-e2-release.mp4", poster: "videos/ch04-e2-release.jpg" },
        { id: "ch04-e3-new-mane", title: "A sturdier mane", synopsis: "Follow an engineering change from Pip's sketch to a new version that production can use.", format: "Deep dive", minutes: 15, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch04-e3-new-mane.mp4", poster: "videos/ch04-e3-new-mane.jpg" },
        { id: "ch04-e4-village-map", title: "Mapping the storerooms", synopsis: "Set up sites, warehouses and inventory dimensions so stock always has an address.", format: "Walkthrough", minutes: 9, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos/videos/ch04-e4-village-map.mp4", poster: "videos/ch04-e4-village-map.jpg" }
      ]
    },
    {
      id: "friends-at-the-gate",
      number: 5,
      act: "act-village",
      title: "Friends at the gate",
      season: "April",
      hook: "The first customers sign up, and the cocoa supplier writes that its shipment will be late.",
      story: [
        "Cedar Ridge Timber Cooperative arrives with its first planks and Aurora Colourworks with tins of red paint. Winter Market Group, North Star Toy Cooperative and Harbor Hearth Grocers ask for terms they can plan around.",
        "Then Alpine Cocoa and Sugar reports a delayed harvest. Agnes refuses to let every truffle depend on one ship, so she asks other suppliers for quotations, compares price and lead time and qualifies a second source.",
        "The new agreement brings the cocoa in, along with freight and duties that change what each kilo costs. Deliveries stack up at the door, and Pip opens his notebook of recipes."
      ],
      host: "agnes",
      cast: ["agnes", "tomas", "pip"],
      art: "art/cast-operations-manager.png",
      scene: "art/village-post-office.png",
      processes: [
        { name: "Customers and commercial terms", detail: "Customer accounts, price groups and agreements that set expectations early." },
        { name: "Supplier qualification", detail: "Vendor records, procurement categories and approved suppliers for each item." },
        { name: "Sourcing and agreements", detail: "Requests for quotation, bid comparison, multiple sources, purchase agreements and trade agreement prices." },
        { name: "Requisitions to invoices", detail: "Requisitions, approval workflows, purchase orders, receipts and invoice matching." },
        { name: "Vendor collaboration and returns", detail: "Suppliers confirm orders online, and returned goods are tracked back to them." },
        { name: "Landed cost, rebates and performance", detail: "Freight and duties flow into item cost, and supplier delivery and quality are measured." }
      ],
      outcomes: [
        "A late supplier no longer stops the truffle line.",
        "Invoices are paid for what was ordered and received.",
        "Buyers see the full cost of each material, including its journey."
      ],
      phases: [9, 10],
      videos: [
        { id: "ch05-e1-late-ship", title: "The cocoa ship is late", synopsis: "Agnes has a promise to keep and a single supplier who cannot meet it.", format: "Story", minutes: 2, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch05-e1-late-ship.mp4", poster: "videos/ch05-e1-late-ship.jpg" },
        { id: "ch05-e2-second-source", title: "Choosing a second source", synopsis: "Qualify a supplier, run a request for quotation and turn the best reply into a purchase agreement.", format: "Walkthrough", minutes: 18, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch05-e2-second-source.mp4", poster: "videos/ch05-e2-second-source.jpg" },
        { id: "ch05-e3-req-to-invoice", title: "From request to paid invoice", synopsis: "An elf asks for paint, the purchase order goes out and the invoice is matched before payment.", format: "Walkthrough", minutes: 9, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch05-e3-req-to-invoice.mp4", poster: "videos/ch05-e3-req-to-invoice.jpg" },
        { id: "ch05-e4-true-cost", title: "What the cocoa really costs", synopsis: "Bring freight, duties and rebates into the picture and review how each supplier performs.", format: "Deep dive", minutes: 12, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch05-e4-true-cost.mp4", poster: "videos/ch05-e4-true-cost.jpg" }
      ]
    },
    {
      id: "recipe-book",
      number: 6,
      act: "act-village",
      title: "The recipe book",
      season: "Late April",
      hook: "Pip knows how to build a rocking horse by heart, and now the whole company needs to know it too.",
      story: [
        "Pip writes down the birch, paint and cotton that go into a horse, then the order of work from the cutting saw to the sanding bench. The rocker is built as its own part, so the BOM has layers, and a neighboring smith finishes the brass bell.",
        "In the Confectionery Hall the truffle becomes a formula. A new lot of cocoa liquor arrives stronger than the last, and batch balancing adjusts the quantities so every box tastes the same. The cocoa shells go to the reindeer stable as bedding.",
        "Agnes asks what one horse costs, and Pip answers with a shrug. Costing brings materials, labor and machine time together, and the answer sends everyone to a new worry: how do they know every batch is good?"
      ],
      host: "pip",
      cast: ["pip", "agnes", "nia"],
      art: "art/cast-elf-maker.png",
      scene: "art/village-confectionery.png",
      processes: [
        { name: "Resources and calendars", detail: "Machines, benches, tools and teams grouped with the hours they can work." },
        { name: "BOMs and routes", detail: "Multilevel BOMs and operation routes, with subcontracted steps where a neighbor does the work." },
        { name: "Formulas and co-products", detail: "Batch formulas that record co-products and by-products alongside the main output." },
        { name: "Potency and batch balancing", detail: "Ingredient quantities adjust to the measured strength of each lot." },
        { name: "Product costing", detail: "Cost versions and calculations roll materials, labor and overhead into each product." },
        { name: "Production accounting", detail: "Posting rules move cost into work in progress and finished goods." }
      ],
      outcomes: [
        "New elves build from the same instructions Pip uses.",
        "Recipes stay consistent when ingredient strength changes.",
        "Each product has a cost the finance team can explain."
      ],
      phases: [11, 12],
      videos: [
        { id: "ch06-e1-inside-a-horse", title: "What goes into a rocking horse", synopsis: "Pip takes one horse apart and puts it back together as a BOM and a route.", format: "Story", minutes: 5, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch06-e1-inside-a-horse.mp4", poster: "videos/ch06-e1-inside-a-horse.jpg" },
        { id: "ch06-e2-bom-route", title: "Saw, paint, sand", synopsis: "Set up resources, a multilevel BOM and a route, including the brass bell the neighboring smith finishes.", format: "Walkthrough", minutes: 16, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch06-e2-bom-route.mp4", poster: "videos/ch06-e2-bom-route.jpg" },
        { id: "ch06-e3-cocoa-balance", title: "Balancing the cocoa", synopsis: "See how potency changes the quantities in a formula and how co-products and by-products are recorded.", format: "Deep dive", minutes: 13, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch06-e3-cocoa-balance.mp4", poster: "videos/ch06-e3-cocoa-balance.jpg" },
        { id: "ch06-e4-cost", title: "The cost of one horse", synopsis: "Calculate a standard cost and follow how material and labor post during production.", format: "Walkthrough", minutes: 3, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch06-e4-cost.mp4", poster: "videos/ch06-e4-cost.jpg" }
      ]
    },
    {
      id: "cream-that-did-not-pass",
      number: 7,
      act: "act-village",
      title: "The cream powder that did not pass",
      season: "May",
      hook: "Cream powder, the dried cream behind Santa's smooth truffles, is checked at the loading door and one delivery does not pass.",
      story: [
        "Cream powder is cream dried into a fine powder, and it gives Santa's truffles their smooth taste. It has to stay dry, so it arrives in sealed paper bags with a plastic liner. Pip scans a pallet from Meadow Creamery on a handheld, prints a license plate and lets the system suggest where it goes. A quality order appears for the new lot and asks four questions: moisture, milk fat, flavour and whether the bags and liners are intact.",
        "Moisture reads too high and one liner is torn, which explains the damp powder. Milk fat and flavour are fine, yet the lot is blocked and moved to quarantine while Agnes records a nonconformance and asks the creamery for a corrective action. The batch history shows whether any cream powder from that delivery reached a truffle.",
        "None of it did, because the hold caught it at the door. The shelves are now clean and searchable, and Santa wants to know how much of everything he will need by December."
      ],
      host: "pip",
      cast: ["pip", "agnes", "nia"],
      art: "art/cast-elf-maker.png",
      scene: "art/village-wrapping-depot.png",
      processes: [
        { name: "Mobile receiving and put-away", detail: "Barcode scanning in the Warehouse Management mobile app, with license plates, location directives and work templates." },
        { name: "Quality at every stage", detail: "Quality associations, quality orders, item sampling and inspection groups for incoming, in-process and finished goods." },
        { name: "Holds and corrective action", detail: "Inventory blocking, quarantine, nonconformance, corrective actions and batch disposition." },
        { name: "Batch attributes and traceability", detail: "Forward and backward tracing through product genealogy, ready for a recall investigation." },
        { name: "Replenishment and counting", detail: "Warehouse work that refills picking locations, supports cross-docking and keeps cycle counts current." }
      ],
      outcomes: [
        "Problem lots stop at the door before they reach a recipe.",
        "Any batch can be traced to its suppliers and customers.",
        "Warehouse elves follow clear work on a handheld."
      ],
      phases: [13, 14],
      videos: [
        { id: "ch07-e1-high-reading", title: "A high reading at the loading door", synopsis: "One pallet of cream powder, dried cream in sealed paper bags, starts an investigation that the whole village follows.", format: "Story", minutes: 7, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch07-e1-high-reading.mp4", poster: "videos/ch07-e1-high-reading.jpg" },
        { id: "ch07-e2-scan-and-store", title: "Scan, label, shelve", synopsis: "Shelve a finished pallet, then pick an order and load it at the door, all on the handheld.", format: "Walkthrough", minutes: 14, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch07-e2-scan-and-store.mp4", poster: "videos/ch07-e2-scan-and-store.jpg" },
        { id: "ch07-e3-hold-decide", title: "Hold, investigate, decide", synopsis: "Run the quality order for the cream powder, raise a nonconformance and choose what happens to the lot.", format: "Walkthrough", minutes: 11, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch07-e3-hold-decide.mp4", poster: "videos/ch07-e3-hold-decide.jpg" },
        { id: "ch07-e4-trace", title: "Where did this truffle come from?", synopsis: "Trace a batch back to its ingredients and forward to every box that left the village.", format: "Deep dive", minutes: 13, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch07-e4-trace.mp4", poster: "videos/ch07-e4-trace.jpg" }
      ]
    },
    {
      id: "winter-in-june",
      number: 8,
      act: "act-summer",
      title: "Winter plans in June",
      season: "June",
      hook: "The first summer wish letters arrive, and Santa reads December in them.",
      story: [
        "Santa unrolls years of handwritten delivery lists beside this summer's letters. Rocking horses are rising fast while puzzles hold steady until autumn. The forecast turns into planned purchase, production and transfer orders.",
        "The plan finds trouble early. The sanding bench is booked far beyond its hours in October, and the cocoa order needs to move forward by weeks. Action messages point to what should move, and safety stock protects materials with long lead times.",
        "Santa decides to start the horses in July. Pip looks at the calendar, looks at the sanding bench and puts the kettle on."
      ],
      host: "santa",
      cast: ["santa", "agnes", "pip"],
      art: "art/santa-reading.png",
      scene: "art/village-post-office.png",
      processes: [
        { name: "Seasonal demand forecasting", detail: "Demand history and new letters shape a forecast by product, region and season." },
        { name: "Supply planning", detail: "Planning Optimization runs material requirements planning and proposes purchase, production and transfer orders." },
        { name: "Safety stock and coverage", detail: "Coverage rules keep long-lead materials available while inventory stays at sensible levels." },
        { name: "Capacity planning", detail: "Finite capacity shows overloaded benches early enough to move the work." },
        { name: "Action messages and exceptions", detail: "Suggested changes to dates and quantities help planners respond to shortages." },
        { name: "Order promising and allocation", detail: "Promise dates reflect real stock and capacity, and scarce items go where they matter most." }
      ],
      outcomes: [
        "Busy weeks show up months ahead.",
        "Materials are ordered in time for the workshops.",
        "Promises to customers reflect real stock and capacity."
      ],
      phases: [15],
      videos: [
        { id: "ch08-e1-wish-letters", title: "Letters in June", synopsis: "Santa turns old delivery lists and new wish letters into a view of the winter ahead.", format: "Story", minutes: 2, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch08-e1-wish-letters.mp4", poster: "videos/ch08-e1-wish-letters.jpg" },
        { id: "ch08-e2-forecast-to-plan", title: "From forecast to planned orders", synopsis: "Run Planning Optimization, read the planned orders and see the coverage rules behind them.", format: "Walkthrough", minutes: 10, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch08-e2-forecast-to-plan.mp4", poster: "videos/ch08-e2-forecast-to-plan.jpg" },
        { id: "ch08-e3-sanding-bottleneck", title: "The overbooked sanding bench", synopsis: "Use finite capacity and action messages to spread the work and keep the promised dates.", format: "Deep dive", minutes: 12, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-3/videos/ch08-e3-sanding-bottleneck.mp4", poster: "videos/ch08-e3-sanding-bottleneck.jpg" }
      ]
    },
    {
      id: "three-kinds-of-busy",
      number: 9,
      act: "act-summer",
      title: "Three kinds of busy",
      season: "July",
      hook: "July arrives and three workshops discover that each of them builds in its own way.",
      story: [
        "Toy makers work from production orders, one horse at a time or in careful runs. The confectioners cook batches and ship the oldest truffles first while they are still at their best. The wrapping depot keeps ribbon and boxes flowing with kanban signals.",
        "Pip starts jobs on the production floor screen and reports finished horses there as he goes. Then a toy museum asks for a sled with its own carvings, which sends the request through configuration and a new design before anyone cuts wood.",
        "Shifts grow longer and the shelves fill. By late July there is finished stock in the warehouse and a rising stack of orders asking for it."
      ],
      host: "pip",
      cast: ["pip", "agnes", "tomas"],
      art: "art/cast-elf-maker.png",
      scene: "art/village-toy-workshop.png",
      processes: [
        { name: "Discrete manufacturing", detail: "Production orders for make-to-stock and make-to-order toys, with materials staged at the workbench." },
        { name: "Process manufacturing", detail: "Batch orders with shelf life, FEFO picking and catch weight for goods sold by their real weight." },
        { name: "Lean manufacturing", detail: "Production flows and kanban signals keep packaging supplies moving." },
        { name: "Configure and engineer to order", detail: "Customer choices and new designs become buildable products." },
        { name: "Production floor execution", detail: "Elves clock in, start jobs, report quantities and register shifts and overtime." },
        { name: "Connected equipment and variances", detail: "Machine messages arrive through the manufacturing execution interface, and variances are reviewed after each run." }
      ],
      outcomes: [
        "Each workshop uses the manufacturing style that suits its goods.",
        "Progress is visible while the work is still on the bench.",
        "Fresh sweets leave in the right order."
      ],
      phases: [16],
      videos: [
        { id: "ch09-e1-three-busy", title: "Same village, different rhythms", synopsis: "Look around the toy workshop, the confectionery and the wrapping depot in their busiest week so far.", format: "Story", minutes: 2, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch09-e1-three-busy.mp4", poster: "videos/ch09-e1-three-busy.jpg" },
        { id: "ch09-e2-pip-on-floor", title: "Pip on the production floor", synopsis: "Follow three horses through every bench on the production floor terminal and put them away on the handheld, then read the results and trace them in the office.", format: "Walkthrough", minutes: 22, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch09-e2-pip-on-floor.mp4", poster: "videos/ch09-e2-pip-on-floor.jpg" },
        { id: "ch09-e3-truffle-batch", title: "A batch of Midnight Truffles", synopsis: "Follow a batch order through weighing, cooking, quality checks and dated stock.", format: "Walkthrough", minutes: 3, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch09-e3-truffle-batch.mp4", poster: "videos/ch09-e3-truffle-batch.jpg" },
        { id: "ch09-e4-signals-and-sleds", title: "Ribbon on signal, sleds to order", synopsis: "Compare kanban replenishment with a configured and engineered sled built for one museum.", format: "Deep dive", minutes: 21, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch09-e4-signals-and-sleds.mp4", poster: "videos/ch09-e4-signals-and-sleds.jpg" }
      ]
    },
    {
      id: "orders-from-everywhere",
      number: 10,
      act: "act-summer",
      title: "Orders from everywhere",
      season: "Early August",
      hook: "Winter Market wants rocking horses, Harbor Hearth wants truffles and Santa keeps adding names to the list.",
      story: [
        "Quotations turn into agreements, and agreements turn into orders with prices and discounts everyone can see. Before Agnes promises a date she checks what is free to reserve and what is still on the bench.",
        "The warehouse releases waves. Elves pick with handhelds, pack parcels into the right containers and build loads that Nia can fit on a sleigh. Santa keeps a gentle Naughty or Nice segment to plan his surprises, and he insists everyone on it is nice enough.",
        "A puzzle comes back missing a star and one invoice runs late, and Agnes handles both kindly. Then Harbor Hearth mentions Santa's truffles to a friend who runs supermarkets across the ocean."
      ],
      host: "agnes",
      cast: ["agnes", "santa", "nia"],
      art: "art/cast-operations-manager.png",
      scene: "art/village-wrapping-depot.png",
      processes: [
        { name: "Quotations, agreements and pricing", detail: "Sales quotations and agreements with trade agreement prices and discounts." },
        { name: "Availability and reservations", detail: "Check stock, reserve it and confirm dates that customers can rely on." },
        { name: "Waves, picking and packing", detail: "Wave processing, warehouse work, containers, consolidation and loading with batch, serial and FEFO control." },
        { name: "Invoicing and returns", detail: "Invoices from shipments and return orders that bring goods and credit back cleanly." },
        { name: "Credit and collections", detail: "Credit limits, aging views and follow-up for overdue invoices." },
        { name: "Segments and profitability", detail: "Customer groups, the Naughty or Nice demand classification and margin by customer, including holiday services." }
      ],
      outcomes: [
        "Customers get clear prices and believable dates.",
        "Orders leave the village complete and in the right order.",
        "Agnes sees which customers and services earn their keep."
      ],
      phases: [17],
      videos: [
        { id: "ch10-e1-letter-to-order", title: "A letter becomes an order", synopsis: "Winter Market, North Star Toy Cooperative and Harbor Hearth each ask for something different.", format: "Story", minutes: 9, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch10-e1-letter-to-order.mp4", poster: "videos/ch10-e1-letter-to-order.jpg" },
        { id: "ch10-e2-quote-promise", title: "Quote, agree, promise", synopsis: "Build a quotation, apply pricing and discounts and confirm a date from available stock.", format: "Walkthrough", minutes: 10, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch10-e2-quote-promise.mp4", poster: "videos/ch10-e2-quote-promise.jpg" },
        { id: "ch10-e3-wave-pick-pack", title: "Wave, pick, pack", synopsis: "Set up waves, release three orders, follow the picking work, then ship, slip and invoice a load.", format: "Walkthrough", minutes: 14, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch10-e3-wave-pick-pack.mp4", poster: "videos/ch10-e3-wave-pick-pack.jpg" },
        { id: "ch10-e4-missing-star", title: "The puzzle with a missing star", synopsis: "Process a return, issue the credit and follow up an overdue invoice with care.", format: "Walkthrough", minutes: 9, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch10-e4-missing-star.mp4", poster: "videos/ch10-e4-missing-star.jpg" }
      ]
    },
    {
      id: "supermarket-aisles",
      number: 11,
      act: "act-summer",
      title: "Aisles around the world",
      season: "Late August",
      hook: "Supermarket chains on other continents want Santa's sweets and toys on their shelves.",
      story: [
        "Harbor Hearth's friend runs Southern Lantern Markets, where Christmas arrives in summer, and word soon reaches Blue Fjord Foods in the far north. Each chain wants its own prices, a rebate when it reaches agreed volumes and sweets with plenty of shelf life left on arrival.",
        "Agnes adds supermarket supply as a new line in the dimensions she set up in January, with no new company to open. Promotion weeks go into the forecast, the warehouse releases waves by chain and region, and Nia books sea freight long before the sleigh season.",
        "Invoices go out in each market's currency with its taxes, rebates and returns are settled and a late payment gets a friendly call. Santa wonders aloud about shops of his own, and Tomas notes Dynamics 365 Commerce as a connected application to consider. Then one chain asks whether the elves could plan its festive aisle events."
      ],
      host: "agnes",
      cast: ["agnes", "santa", "nia", "tomas"],
      art: "art/cast-operations-manager.png",
      scene: "art/scene-supermarket.png",
      processes: [
        { name: "Chain agreements and pricing", detail: "Sales agreements, trade agreements, price groups and discounts for each chain and region." },
        { name: "Demand from the aisles", detail: "Forecasts by chain and region, including promotion weeks, feed the supply plan." },
        { name: "Rebate management", detail: "Rebate agreements accrue as sales post and settle with each chain." },
        { name: "Shelf life to the shelf", detail: "Batch expiry, customer sellable days and FEFO picking so sweets arrive with time to spare." },
        { name: "Waves and global freight", detail: "Waves by chain and region, consolidated loads and international freight planned in Transportation management." },
        { name: "Currencies, tax and cash", detail: "Multicurrency invoices, tax for each market, return orders, credit limits and collections." }
      ],
      outcomes: [
        "Santa reaches shoppers on several continents through one set of processes.",
        "Sweets arrive with the shelf life each chain asks for.",
        "Invoices follow the agreed prices and rebate terms.",
        "Cash from every market is followed until it arrives."
      ],
      phases: [9, 17, 20],
      videos: [
        { id: "ch11-e1-shelves-abroad", title: "Truffles on distant shelves", synopsis: "The first chains write in. See a chain's currency, delivery terms and sellable days on its customer record, then a truffle order in Australian dollars with fresh batches reserved.", format: "Story", minutes: 10, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch11-e1-shelves-abroad.mp4", poster: "videos/ch11-e1-shelves-abroad.jpg" },
        { id: "ch11-e2-chain-terms", title: "Terms each chain can trust", synopsis: "Set up sales agreements, prices, discounts and a rebate, then enter the seasonal order in the chain's currency.", format: "Walkthrough", minutes: 12, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch11-e2-chain-terms.mp4", poster: "videos/ch11-e2-chain-terms.jpg" },
        { id: "ch11-e3-fresh-waves", title: "Fresh on arrival", synopsis: "Plan demand, reserve batches that meet each customer's sellable days, release waves and book international freight.", format: "Deep dive", minutes: 13, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch11-e3-fresh-waves.mp4", poster: "videos/ch11-e3-fresh-waves.jpg" },
        { id: "ch11-e4-after-delivery", title: "After the delivery", synopsis: "Keep rebate agreements in view, check invoices and their tax, track a return and follow up a late payment.", format: "Walkthrough", minutes: 9, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch11-e4-after-delivery.mp4", poster: "videos/ch11-e4-after-delivery.jpg" }
      ]
    },
    {
      id: "little-helpers",
      number: 12,
      act: "act-autumn",
      title: "Santa's Little Helpers",
      season: "September",
      hook: "A supermarket chain wants festive aisle events, and Tomas writes the village's first proposal.",
      story: [
        "Santa's Little Helpers becomes the village's consulting team. A lantern festival asks for a fixed-price delivery plan, a family of toy museums books Elf on the Shelf visits by the hour and the supermarket chain wants its aisle events planned.",
        "Tomas breaks each engagement into tasks and staffs it from the skills Agnes recorded in February. Elves log hours and expenses as they go, and each client receives an invoice that matches the agreement.",
        "Revenue and cost are followed project by project, so the crew knows which engagements to repeat. Just as the helpers find their stride, Santa calls everyone to the big table. The largest project of the year is their own."
      ],
      host: "tomas",
      cast: ["tomas", "pip", "agnes"],
      art: "art/cast-consultant.png",
      scene: "art/village-elf-cottage.png",
      processes: [
        { name: "Quotations and contracts", detail: "Project quotations and contracts for time-and-material and fixed-price work." },
        { name: "Planning and staffing", detail: "Work breakdown structures, resource requests and assignments matched to skills." },
        { name: "Budgets and forecasts", detail: "Project budgets and forecasts that show the remaining effort and cost." },
        { name: "Time, expenses and purchases", detail: "Timesheets, expense reports and project purchase orders." },
        { name: "Invoicing and revenue", detail: "Milestone and time-based invoicing with revenue recognition that follows the contract." },
        { name: "Profitability and closure", detail: "Review margin, complete the work and close the project." }
      ],
      outcomes: [
        "Elves are booked on work that matches their skills.",
        "Clients get invoices that follow what was agreed.",
        "Each engagement shows its margin before it closes."
      ],
      phases: [18],
      videos: [
        { id: "ch12-e1-helpers-for-hire", title: "Helpers for hire", synopsis: "The elves take their know-how to other holiday teams.", format: "Story", minutes: 2, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch12-e1-helpers-for-hire.mp4", poster: "videos/ch12-e1-helpers-for-hire.jpg" },
        { id: "ch12-e2-lantern-quote", title: "Quoting the Lantern Festival", synopsis: "Turn a quotation into a fixed-price contract with a work breakdown and a named team.", format: "Walkthrough", minutes: 10, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch12-e2-lantern-quote.mp4", poster: "videos/ch12-e2-lantern-quote.jpg" },
        { id: "ch12-e3-shelf-hours", title: "Elf on the Shelf, hour by hour", synopsis: "Capture time and expenses on a time-and-material engagement and raise the invoice.", format: "Walkthrough", minutes: 8, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch12-e3-shelf-hours.mp4", poster: "videos/ch12-e3-shelf-hours.jpg" },
        { id: "ch12-e4-revenue", title: "When the work counts as earned", synopsis: "Follow revenue recognition, forecasts and margin through to project closure.", format: "Deep dive", minutes: 3, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch12-e4-revenue.mp4", poster: "videos/ch12-e4-revenue.jpg" },
        { id: "ch12-e5-quick-yes", title: "Hours, receipts and a quick yes", synopsis: "Pip logs a week on his phone and calendar and claims four receipts with the Expense Agent, and Agnes decides with the Approvals Agent's check beside each entry (production-ready preview features).", format: "Walkthrough", minutes: 24, host: "pip", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-2/videos/ch12-e5-quick-yes.mp4", poster: "videos/ch12-e5-quick-yes.jpg" }
      ]
    },
    {
      id: "project-christmas",
      number: 13,
      act: "act-autumn",
      title: "Project Christmas",
      season: "October",
      hook: "This project has no customer to bill, and Santa pays for it himself.",
      story: [
        "Project Christmas gets a budget, a task plan and a date that cannot move. Wrapping, loading, flying and coming home each become work with an owner.",
        "Some things are built just for the night, such as a giant star lantern for the village square. Most gifts already sit in stock from the summer, so the project draws them from the shelves and takes on their cost once.",
        "The budget keeps the crew honest when reindeer feed prices climb. Agnes places the last purchase, and Nia starts counting how many sleighs it will take to carry everything."
      ],
      host: "santa",
      cast: ["santa", "agnes", "nia"],
      art: "art/santa-presenting.png",
      scene: "art/village-christmas-tree.png",
      processes: [
        { name: "Internal project and budget control", detail: "A company-funded project with budget checks as purchases and costs arrive." },
        { name: "Milestones for the big night", detail: "A work breakdown with dates, owners and dependencies." },
        { name: "Project manufacturing", detail: "Special builds produced for the project." },
        { name: "Item consumption from stock", detail: "Toys made for stock move to the project at their inventory cost." },
        { name: "Investment work", detail: "A new tempering kettle is tracked as an investment before it becomes an asset." },
        { name: "Project accounting", detail: "Each cost posts once, and the full price of Christmas stays visible." }
      ],
      outcomes: [
        "Santa sees what Christmas costs while there is still time to adjust.",
        "Stock used by the project is counted one time only.",
        "Every task has an owner before December."
      ],
      phases: [19],
      videos: [
        { id: "ch13-e1-own-project", title: "The project Santa pays for", synopsis: "Santa explains why the biggest night of the year deserves a plan of its own.", format: "Story", minutes: 4, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch13-e1-own-project.mp4", poster: "videos/ch13-e1-own-project.jpg" },
        { id: "ch13-e2-plan-night", title: "Planning the big night", synopsis: "Build the work breakdown, set the budget and see budget control respond to a rising feed price.", format: "Walkthrough", minutes: 3, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch13-e2-plan-night.mp4", poster: "videos/ch13-e2-plan-night.jpg" },
        { id: "ch13-e3-count-once", title: "Counting each horse once", synopsis: "Move stocked toys into the project and follow the accounting from inventory to project cost.", format: "Deep dive", minutes: 3, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch13-e3-count-once.mp4", poster: "videos/ch13-e3-count-once.jpg" }
      ]
    },
    {
      id: "sleighs-and-runners",
      number: 14,
      act: "act-autumn",
      title: "Sleighs, routes and spare runners",
      season: "November",
      hook: "Nia finds a hairline crack in a sleigh runner five weeks before take-off.",
      story: [
        "Gifts and supermarket orders are bound for many regions, so Nia plans loads by destination, weight and delivery time. Partner carriers take freight by sea and road, sleigh teams take the flight routes and freight charges are checked against what was agreed.",
        "During an inspection she spots the crack. A maintenance request becomes a work order, the spare part comes out of stock and the downtime is recorded. The crew books the repair before the weather closes in.",
        "Agnes adds a new sled to the asset register and retires a tired one to the village museum. Every invoice for freight, parts and repairs now lands on her desk."
      ],
      host: "nia",
      cast: ["nia", "agnes", "pip"],
      art: "art/cast-reindeer-operations.png",
      scene: "art/village-reindeer-stable.png",
      processes: [
        { name: "Load planning and routes", detail: "Shipments consolidate into loads and routes across the global sleigh network." },
        { name: "Carriers and freight", detail: "Modes, carrier rates, capacity, appointments and freight reconciliation." },
        { name: "Tracking and exceptions", detail: "Delivery status and a response plan for storms and missed handoffs." },
        { name: "Maintenance plans and work orders", detail: "Functional locations, asset hierarchies, preventive schedules, requests and corrective work." },
        { name: "Spare parts and downtime", detail: "Parts, labor and lost hours recorded against each asset." },
        { name: "Fixed assets and leasing", detail: "Acquisition, capitalization, depreciation, leases and retirement." }
      ],
      outcomes: [
        "Sleighs leave with full, well-balanced loads.",
        "Repairs happen before flight night.",
        "Finance sees the value and cost of every major asset."
      ],
      phases: [20, 21],
      videos: [
        { id: "ch14-e1-cracked-runner", title: "A crack in the runner", synopsis: "Nia's morning inspection finds a crack in a sleigh runner, and the request that starts the repair is raised on the sleigh's own record.", format: "Walkthrough", minutes: 5, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch14-e1-cracked-runner.mp4", poster: "videos/ch14-e1-cracked-runner.jpg" },
        { id: "ch14-e2-sleigh-loads", title: "Building the sleigh loads", synopsis: "Plan carriers and routes, build a sleigh load in the workbench, release it and confirm a shipment.", format: "Walkthrough", minutes: 14, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch14-e2-sleigh-loads.mp4", poster: "videos/ch14-e2-sleigh-loads.jpg" },
        { id: "ch14-e3-fix-it", title: "Fix it before it flies", synopsis: "Take a maintenance request to a work order and move it through scheduling and repair to finished, then read what the sleigh remembers and book its pre-flight stop.", format: "Deep dive", minutes: 10, host: "nia", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch14-e3-fix-it.mp4", poster: "videos/ch14-e3-fix-it.jpg" },
        { id: "ch14-e4-new-sled", title: "New sled in, old sled out", synopsis: "Follow a sled through acquisition and monthly depreciation, record its insurance and place, lend the spare sled to the flight crew and retire the old one, then trace every posting to the ledger.", format: "Deep dive", minutes: 15, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch14-e4-new-sled.mp4", poster: "videos/ch14-e4-new-sled.jpg" }
      ]
    },
    {
      id: "books-before-bells",
      number: 15,
      act: "act-christmas",
      title: "The books before the bells",
      season: "Early December",
      hook: "Agnes wants November closed cleanly so December can belong to the sleigh.",
      story: [
        "Payables, receivables and the bank line up, including supermarket payments in several currencies. Expense claims from festival visits come in with receipts, cocoa club subscriptions spread their revenue over the months and tax is checked before anything is filed.",
        "With orders across the sea growing, Santa mentions that a sister company over there may make sense next year. Agnes asks finance to walk through intercompany trade and consolidation now, while there is time to learn it.",
        "When the month closes, the statements agree with the storerooms and the project ledger. Agnes puts down her clipboard, and the village turns toward Christmas Eve."
      ],
      host: "agnes",
      cast: ["agnes", "santa", "tomas"],
      art: "art/cast-operations-manager.png",
      scene: "art/village-confectionery.png",
      processes: [
        { name: "Payables, receivables and cash", detail: "Supplier payments, customer receipts and bank reconciliation." },
        { name: "Budgets and performance", detail: "Budget planning, budget control and business performance planning and analytics." },
        { name: "Cost accounting and expenses", detail: "Expense claims, cost centers and allocations that explain where money goes." },
        { name: "Subscriptions, deferrals and tax", detail: "Subscription billing, revenue and expense deferrals, tax, localization and electronic reporting." },
        { name: "Intercompany and consolidation", detail: "Trade between sister companies and a combined view of results." },
        { name: "Period close and reporting", detail: "Close tasks, inventory and manufacturing accounting, audit trails and financial statements." }
      ],
      outcomes: [
        "The month closes on a known checklist.",
        "Budgets warn early enough to act.",
        "Leaders read results they can trace back to each transaction."
      ],
      phases: [22],
      videos: [
        { id: "ch15-e1-close-november", title: "Close November, enjoy December", synopsis: "Agnes lays out what has to agree before the village can relax.", format: "Story", minutes: 7, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch15-e1-close-november.mp4", poster: "videos/ch15-e1-close-november.jpg" },
        { id: "ch15-e2-cash", title: "Payments, receipts and the bank", synopsis: "Settle supplier and customer balances and reconcile the bank account.", format: "Walkthrough", minutes: 21, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch15-e2-cash.mp4", poster: "videos/ch15-e2-cash.jpg" },
        { id: "ch15-e3-month-end", title: "A calm month end", synopsis: "Work through the close tasks, check inventory and project postings and produce the statements.", format: "Deep dive", minutes: 17, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch15-e3-month-end.mp4", poster: "videos/ch15-e3-month-end.jpg" },
        { id: "ch15-e4-sister-company", title: "A sister company across the sea", synopsis: "Santa Claus Industries welcomes Fjøsnissen AS, a Norwegian barn nisse company: a new legal entity with its Norwegian organization and VAT numbers, intercompany trade, the NS 4102 chart of accounts mapped to the group chart, KID payment references and one consolidated view in dollars with the trade between the companies eliminated, the Norwegian standard audit file (SAF-T) built from the books, the sales tax settled for the period and the Norwegian VAT return generated and opened in Excel.", format: "Deep dive", minutes: 22, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch15-e4-sister-company.mp4", poster: "videos/ch15-e4-sister-company.jpg" }
      ]
    },
    {
      id: "christmas-eve",
      number: 16,
      act: "act-christmas",
      title: "Christmas Eve",
      season: "December 24",
      hook: "Everything the crew has built meets on one long, bright night.",
      story: [
        "Santa unrolls a year of activity: the late cocoa ship, the cream powder held at the door, the sanding bench that was booked solid and the supermarket waves that left in good time. Each one left a trail the crew can follow.",
        "Before take-off, Agnes and Tomas check that stock, ledger, orders and project costs agree. Nia loads the sleigh so the first stops sit on top, and Santa reads the list one last time.",
        "A blizzard rolls over one region at dusk, so Nia reroutes and sends word ahead. Then the runway lights come on, Rudolph's nose glows and the sleigh lifts into the dark. The village waits up with cocoa in hand."
      ],
      host: "santa",
      cast: ["santa", "nia", "agnes", "tomas", "pip"],
      art: "art/santa-walking.png",
      scene: "art/village-christmas-tree.png",
      processes: [
        { name: "A year of business activity", detail: "Past, current and open orders across every line, including ordinary weeks and the hard ones." },
        { name: "Exceptions in action", detail: "Supplier delays, quality holds, capacity gaps and weather handled through standard processes." },
        { name: "End-to-end traceability", detail: "Follow any gift from its materials to its doorstep." },
        { name: "Checking and reconciliation", detail: "Inventory, ledger, project and subledger balances agree before the sleigh leaves." },
        { name: "Flight night", detail: "Final loads, routes and delivery confirmations." }
      ],
      outcomes: [
        "The crew can explain every gift from start to finish.",
        "Surprises on the night have a clear response.",
        "Numbers agree across stock, orders and the books."
      ],
      phases: [23, 24, 25],
      videos: [
        { id: "ch16-e1-night-everything-meets", title: "One night, every team", synopsis: "The whole village counts down to take-off.", format: "Story", minutes: 13, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch16-e1-night-everything-meets.mp4", poster: "videos/ch16-e1-night-everything-meets.jpg" },
        { id: "ch16-e2-year-in-view", title: "Twelve months at a glance", synopsis: "Look back across the year's orders, delays and holds and see how each one was resolved.", format: "Walkthrough", minutes: 10, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch16-e2-year-in-view.mp4", poster: "videos/ch16-e2-year-in-view.jpg" },
        { id: "ch16-e3-all-agree", title: "Stock, books and sleigh agree", synopsis: "Reconcile inventory with the ledger, check project costs and confirm every parcel on the load.", format: "Deep dive", minutes: 12, host: "agnes", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch16-e3-all-agree.mp4", poster: "videos/ch16-e3-all-agree.jpg" }
      ]
    },
    {
      id: "next-year",
      number: 17,
      act: "act-christmas",
      title: "Next year starts today",
      season: "Late December and January",
      hook: "The morning after Christmas Eve, the crew sits down with cocoa and asks what to do better.",
      story: [
        "Reports show which horse sold out and where the waiting started. Santa asks Copilot for help reading the year, and the crew weighs which agents and connected applications would save the most time next season.",
        "Seasonal elves are thanked, performance conversations are recorded and offboarding is handled with care. Agnes closes the year while Tomas turns the decision journal into a playbook and gets the cameras ready to film how each job is done.",
        "Then Pip pins a new drawing on the wall and writes January across the top. This time the ledger already has a history, and next year's first wish letter is waiting by the door."
      ],
      host: "tomas",
      cast: ["santa", "tomas", "agnes", "pip", "nia"],
      art: "art/cast-consultant.png",
      scene: "art/village-pine-cluster.png",
      processes: [
        { name: "Analytics and reporting", detail: "Power BI and Microsoft Fabric views of demand, supply, cost and delivery." },
        { name: "Copilot and business agents", detail: "Help with summaries, questions and routine follow-up where those capabilities are available." },
        { name: "Connected applications", detail: "Power Platform, Dataverse and Dynamics 365 applications such as Sales, Customer Service and Commerce extend the core where a need calls for them." },
        { name: "Year-end close and farewells", detail: "Close the financial year, hold performance conversations and offboard seasonal elves." },
        { name: "Documentation and video series", detail: "Complete the website, check that each scene is ready and film the series for next year's elves." },
        { name: "Reusable playbook", detail: "Validate the whole journey and package what another company can use." }
      ],
      outcomes: [
        "Next season begins from evidence gathered this year.",
        "New elves learn the work from a playbook and videos.",
        "Each connected application earns its place against a real need."
      ],
      phases: [26, 27, 28, 29, 30],
      videos: [
        { id: "ch17-e1-cocoa-lessons", title: "Cocoa and lessons learned", synopsis: "The crew compares what it planned with what happened and picks its improvements.", format: "Story", minutes: 8, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch17-e1-cocoa-lessons.mp4", poster: "videos/ch17-e1-cocoa-lessons.jpg" },
        { id: "ch17-e2-ask-the-year", title: "Asking about the year", synopsis: "Explore analytics and Copilot questions on sales, stock and delivery.", format: "Walkthrough", minutes: 15, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch17-e2-ask-the-year.mp4", poster: "videos/ch17-e2-ask-the-year.jpg" },
        { id: "ch17-e3-around-core", title: "Apps around the core", synopsis: "Connect Power Platform and neighboring Dynamics 365 applications to the processes that need them.", format: "Deep dive", minutes: 3, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch17-e3-around-core.mp4", poster: "videos/ch17-e3-around-core.jpg" },
        { id: "ch17-e4-playbook", title: "The playbook for next January", synopsis: "Tomas hands over the documentation, the reusable setup and the lessons so the next year can begin.", format: "Story", minutes: 5, host: "tomas", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/ch17-e4-playbook.mp4", poster: "videos/ch17-e4-playbook.jpg" },
        { id: "series-finale-erx", title: "One brief, one village: Santa on ERX", synopsis: "Santa looks back at the one brief that seeded the whole platform and the agents that carried it out, and explains why its core, its decades of logic and the platform around it line up with the ERX idea Gartner introduced.", format: "Closing film", minutes: 7, host: "santa", status: "ready", src: "https://fredrikc3-sketch.github.io/santa-claus-industries-videos-4/videos/series-finale-erx.mp4", poster: "videos/series-finale-erx.jpg" }
      ]
    }
  ],

  phases: [
    { number: 0, title: "Discovery and baseline assessment", chapter: "empty-workshop" },
    { number: 1, title: "Website foundation and character design", chapter: "empty-workshop" },
    { number: 2, title: "Enterprise architecture and process design", chapter: "empty-workshop" },
    { number: 3, title: "Legal entities and organization", chapter: "one-company" },
    { number: 4, title: "General ledger, currencies and financial foundations", chapter: "one-company" },
    { number: 5, title: "Number sequences and common setup", chapter: "one-company" },
    { number: 6, title: "Human resources and organization assignments", chapter: "calling-all-elves" },
    { number: 7, title: "Product information management", chapter: "every-toy-a-name" },
    { number: 8, title: "Sites, warehouses and inventory setup", chapter: "every-toy-a-name" },
    { number: 9, title: "Customers, vendors and commercial agreements", chapter: "friends-at-the-gate" },
    { number: 10, title: "Procurement and strategic sourcing", chapter: "friends-at-the-gate" },
    { number: 11, title: "Manufacturing resources, BOMs, formulas and routes", chapter: "recipe-book" },
    { number: 12, title: "Product costing and production accounting", chapter: "recipe-book" },
    { number: 13, title: "Quality management and traceability", chapter: "cream-that-did-not-pass" },
    { number: 14, title: "Warehouse management and mobile app", chapter: "cream-that-did-not-pass" },
    { number: 15, title: "Demand planning and Planning Optimization", chapter: "winter-in-june" },
    { number: 16, title: "Discrete, process and lean manufacturing", chapter: "three-kinds-of-busy" },
    { number: 17, title: "Sales and commercial fulfillment", chapter: "orders-from-everywhere" },
    { number: 18, title: "Project management and consulting services", chapter: "little-helpers" },
    { number: 19, title: "Project Christmas", chapter: "project-christmas" },
    { number: 20, title: "Transportation management", chapter: "sleighs-and-runners" },
    { number: 21, title: "Asset management and fixed assets", chapter: "sleighs-and-runners" },
    { number: 22, title: "Advanced financial processes", chapter: "books-before-bells" },
    { number: 23, title: "Historical and operational data", chapter: "christmas-eve" },
    { number: 24, title: "Complete annual business simulation", chapter: "christmas-eve" },
    { number: 25, title: "End-to-end checking and reconciliation", chapter: "christmas-eve" },
    { number: 26, title: "Analytics, Copilot and business agents", chapter: "next-year" },
    { number: 27, title: "Website and documentation completion", chapter: "next-year" },
    { number: 28, title: "Video production readiness", chapter: "next-year" },
    { number: 29, title: "Full video production", chapter: "next-year" },
    { number: 30, title: "Final validation and reusable implementation package", chapter: "next-year" }
  ],

  world: {
    summary: "Santa Claus Industries makes toys and sweets in a snowy village at the North Pole, keeps a small depot in Demre, Turkey, supplies supermarket chains on several continents, lends its elves to other holiday teams and flies its own sleigh network. One company and one set of connected processes keep all of it on schedule.",
    businessLines: [
      { id: "toys", name: "Toy manufacturing", summary: "Wooden toys and puzzles made for stock, to order and to a customer's own design.", art: "art/village-toy-workshop.png", chapters: ["every-toy-a-name", "recipe-book", "three-kinds-of-busy", "orders-from-everywhere"] },
      { id: "confectionery", name: "Confectionery", summary: "Truffles and sweets made in batches, with balanced recipes, shelf life and full traceability.", art: "art/village-confectionery.png", chapters: ["recipe-book", "cream-that-did-not-pass", "three-kinds-of-busy"] },
      { id: "supermarket-supply", name: "Supermarket supply", summary: "Santa's sweets and toys on supermarket shelves around the world, with agreements, rebates and fresh deliveries.", art: "art/scene-supermarket.png", chapters: ["supermarket-aisles", "orders-from-everywhere", "books-before-bells"] },
      { id: "logistics", name: "Logistics and flight operations", summary: "Warehouses, freight partners and the sleigh network that carries every parcel.", art: "art/village-reindeer-stable.png", chapters: ["cream-that-did-not-pass", "sleighs-and-runners", "christmas-eve"] },
      { id: "consulting", name: "Consulting services", summary: "Santa's Little Helpers and Elf on the Shelf support other holiday organizations.", art: "art/village-elf-cottage.png", chapters: ["little-helpers"] },
      { id: "project-christmas", name: "Project Christmas", summary: "The company-funded flagship project that brings every line together for one night.", art: "art/village-christmas-tree.png", chapters: ["project-christmas", "christmas-eve"] },
      { id: "shared-services", name: "Shared services", summary: "Finance, people and administration that serve every line of business.", art: "art/village-post-office.png", chapters: ["one-company", "calling-all-elves", "books-before-bells", "next-year"] }
    ],
    regions: [
      { name: "North Pole", role: "Headquarters, workshops, confectionery, warehouses and the sleigh runway." },
      { name: "Demre, Turkey", role: "A depot for finished toys in ancient Myra, where Saint Nicholas was bishop." },
      { name: "North America", role: "Toy retailers and supermarket chains, served by sea and road before the sleigh rounds." },
      { name: "South America", role: "Cocoa sourcing and summer Christmas celebrations." },
      { name: "Europe", role: "Grocery partners and festival clients who book Santa's Little Helpers." },
      { name: "Africa", role: "Ingredient suppliers and growing retail partnerships." },
      { name: "Asia", role: "Supermarket chains on long sea lanes, planned months ahead." },
      { name: "Oceania", role: "Christmas in summer, with sweets packed to travel in warm weather." }
    ]
  },

  capabilities: [
    {
      id: "manufacturing",
      name: "Manufacturing",
      summary: "Toys, sweets and packaging each use the manufacturing style that suits them.",
      kind: "core",
      items: [
        { name: "Discrete manufacturing", chapter: "three-kinds-of-busy" },
        { name: "Process manufacturing", chapter: "three-kinds-of-busy" },
        { name: "Lean manufacturing", chapter: "three-kinds-of-busy" },
        { name: "Make-to-stock", chapter: "three-kinds-of-busy" },
        { name: "Make-to-order", chapter: "three-kinds-of-busy" },
        { name: "Configure-to-order", chapter: "three-kinds-of-busy" },
        { name: "Engineer-to-order", chapter: "three-kinds-of-busy" },
        { name: "Project-related manufacturing", chapter: "project-christmas" },
        { name: "Engineering change management", chapter: "every-toy-a-name" },
        { name: "Production scheduling", chapter: "winter-in-june" },
        { name: "Finite capacity planning", chapter: "winter-in-june" },
        { name: "Production floor execution", chapter: "three-kinds-of-busy" },
        { name: "Manufacturing costing", chapter: "recipe-book" },
        { name: "Subcontracting", chapter: "recipe-book" },
        { name: "Multilevel BOMs", chapter: "recipe-book" },
        { name: "Formulas and batch orders", chapter: "recipe-book" },
        { name: "Co-products and by-products", chapter: "recipe-book" },
        { name: "Potency and batch balancing", chapter: "recipe-book" },
        { name: "Catch weight", chapter: "three-kinds-of-busy" },
        { name: "Shelf-life management", chapter: "three-kinds-of-busy" },
        { name: "FEFO execution", chapter: "supermarket-aisles" },
        { name: "Production variances", chapter: "three-kinds-of-busy" }
      ]
    },
    {
      id: "planning",
      name: "Supply chain planning",
      summary: "Forecasts and supply plans show the busy season months before it arrives.",
      kind: "core",
      items: [
        { name: "Demand planning", chapter: "winter-in-june" },
        { name: "Seasonal forecasting", chapter: "winter-in-june" },
        { name: "Supply planning", chapter: "winter-in-june" },
        { name: "Planning Optimization", chapter: "winter-in-june" },
        { name: "Material requirements planning", chapter: "winter-in-june" },
        { name: "Capacity planning", chapter: "winter-in-june" },
        { name: "Safety stock", chapter: "winter-in-june" },
        { name: "Planned purchase orders", chapter: "winter-in-june" },
        { name: "Planned production orders", chapter: "winter-in-june" },
        { name: "Planned transfer orders", chapter: "winter-in-june" },
        { name: "Action messages", chapter: "winter-in-june" },
        { name: "Supply exceptions", chapter: "winter-in-june" },
        { name: "Inventory allocation", chapter: "winter-in-june" },
        { name: "Order promising", chapter: "winter-in-june" },
        { name: "Inventory optimization", chapter: "winter-in-june" }
      ]
    },
    {
      id: "procurement",
      name: "Procurement and sourcing",
      summary: "Qualified suppliers, clear agreements and matched invoices keep the workshops supplied.",
      kind: "core",
      items: [
        { name: "Vendor management", chapter: "friends-at-the-gate" },
        { name: "Vendor qualification", chapter: "friends-at-the-gate" },
        { name: "Approved vendor lists", chapter: "friends-at-the-gate" },
        { name: "Procurement categories", chapter: "friends-at-the-gate" },
        { name: "Strategic sourcing", chapter: "friends-at-the-gate" },
        { name: "Multi-sourcing", chapter: "friends-at-the-gate" },
        { name: "Requests for quotation", chapter: "friends-at-the-gate" },
        { name: "Purchase agreements", chapter: "friends-at-the-gate" },
        { name: "Trade agreements", chapter: "friends-at-the-gate" },
        { name: "Purchase requisitions", chapter: "friends-at-the-gate" },
        { name: "Purchase orders", chapter: "friends-at-the-gate" },
        { name: "Vendor collaboration", chapter: "friends-at-the-gate" },
        { name: "Supplier performance", chapter: "friends-at-the-gate" },
        { name: "Procurement workflows", chapter: "friends-at-the-gate" },
        { name: "Vendor returns", chapter: "friends-at-the-gate" },
        { name: "Invoice matching", chapter: "friends-at-the-gate" },
        { name: "Supplier rebates", chapter: "friends-at-the-gate" },
        { name: "Landed cost", chapter: "friends-at-the-gate" }
      ]
    },
    {
      id: "warehouse",
      name: "Warehouse management",
      summary: "Guided work on handheld devices moves goods from the loading door to the sleigh.",
      kind: "core",
      items: [
        { name: "Advanced warehouse management", chapter: "cream-that-did-not-pass" },
        { name: "Warehouse Management mobile app", chapter: "cream-that-did-not-pass" },
        { name: "Receiving", chapter: "cream-that-did-not-pass" },
        { name: "Put-away", chapter: "cream-that-did-not-pass" },
        { name: "License plates", chapter: "cream-that-did-not-pass" },
        { name: "Location directives", chapter: "cream-that-did-not-pass" },
        { name: "Work templates", chapter: "cream-that-did-not-pass" },
        { name: "Production material staging", chapter: "three-kinds-of-busy" },
        { name: "Replenishment", chapter: "cream-that-did-not-pass" },
        { name: "Cycle counting", chapter: "cream-that-did-not-pass" },
        { name: "Warehouse work", chapter: "cream-that-did-not-pass" },
        { name: "Wave processing", chapter: "orders-from-everywhere" },
        { name: "Picking", chapter: "orders-from-everywhere" },
        { name: "Packing", chapter: "orders-from-everywhere" },
        { name: "Containerization", chapter: "orders-from-everywhere" },
        { name: "Shipment consolidation", chapter: "orders-from-everywhere" },
        { name: "Loading", chapter: "orders-from-everywhere" },
        { name: "Cross-docking", chapter: "cream-that-did-not-pass" },
        { name: "Barcode scanning", chapter: "cream-that-did-not-pass" },
        { name: "Batch-controlled execution", chapter: "orders-from-everywhere" },
        { name: "Serial-controlled execution", chapter: "orders-from-everywhere" },
        { name: "FEFO picking", chapter: "supermarket-aisles" }
      ]
    },
    {
      id: "quality",
      name: "Quality and traceability",
      summary: "Inspections, holds and batch history protect every recipe and every customer.",
      kind: "core",
      items: [
        { name: "Quality associations", chapter: "cream-that-did-not-pass" },
        { name: "Quality orders", chapter: "cream-that-did-not-pass" },
        { name: "Item sampling plans", chapter: "cream-that-did-not-pass" },
        { name: "Quality specifications", chapter: "cream-that-did-not-pass" },
        { name: "Test groups", chapter: "cream-that-did-not-pass" },
        { name: "Incoming inspection", chapter: "cream-that-did-not-pass" },
        { name: "In-process inspection", chapter: "cream-that-did-not-pass" },
        { name: "Finished goods inspection", chapter: "cream-that-did-not-pass" },
        { name: "Inventory blocking", chapter: "cream-that-did-not-pass" },
        { name: "Quarantine", chapter: "cream-that-did-not-pass" },
        { name: "Nonconformance", chapter: "cream-that-did-not-pass" },
        { name: "Corrective actions", chapter: "cream-that-did-not-pass" },
        { name: "Batch disposition", chapter: "cream-that-did-not-pass" },
        { name: "Batch attributes", chapter: "cream-that-did-not-pass" },
        { name: "Forward traceability", chapter: "cream-that-did-not-pass" },
        { name: "Backward traceability", chapter: "cream-that-did-not-pass" },
        { name: "Product genealogy", chapter: "cream-that-did-not-pass" },
        { name: "Recall investigation", chapter: "cream-that-did-not-pass" }
      ]
    },
    {
      id: "sales",
      name: "Sales and commercial operations",
      summary: "From a village toy order to a supermarket program, prices, promises and payments stay connected.",
      kind: "core",
      items: [
        { name: "Customer management", chapter: "friends-at-the-gate" },
        { name: "Customer segmentation", chapter: "orders-from-everywhere" },
        { name: "Naughty or Nice demand classification", chapter: "orders-from-everywhere" },
        { name: "Sales quotations", chapter: "orders-from-everywhere" },
        { name: "Sales agreements", chapter: "supermarket-aisles" },
        { name: "Pricing", chapter: "supermarket-aisles" },
        { name: "Discounts", chapter: "orders-from-everywhere" },
        { name: "Rebate management", chapter: "supermarket-aisles" },
        { name: "Sales orders", chapter: "orders-from-everywhere" },
        { name: "Availability checks", chapter: "orders-from-everywhere" },
        { name: "Inventory reservations", chapter: "orders-from-everywhere" },
        { name: "Customer sellable days", chapter: "supermarket-aisles" },
        { name: "Sales fulfillment", chapter: "orders-from-everywhere" },
        { name: "Customer invoicing", chapter: "orders-from-everywhere" },
        { name: "Sales returns", chapter: "orders-from-everywhere" },
        { name: "Credit management", chapter: "orders-from-everywhere" },
        { name: "Collections", chapter: "supermarket-aisles" },
        { name: "Customer profitability", chapter: "orders-from-everywhere" },
        { name: "Commercial holiday services", chapter: "little-helpers" }
      ]
    },
    {
      id: "projects",
      name: "Project management",
      summary: "Consulting engagements and Project Christmas run with budgets, staff and clear margins.",
      kind: "core",
      items: [
        { name: "Santa's Little Helpers engagements", chapter: "little-helpers" },
        { name: "Elf on the Shelf engagements", chapter: "little-helpers" },
        { name: "Holiday consulting for other organizations", chapter: "little-helpers" },
        { name: "Project Christmas", chapter: "project-christmas" },
        { name: "Project quotations", chapter: "little-helpers" },
        { name: "Project contracts", chapter: "little-helpers" },
        { name: "Time-and-material projects", chapter: "little-helpers" },
        { name: "Fixed-price projects", chapter: "little-helpers" },
        { name: "Internal projects", chapter: "project-christmas" },
        { name: "Investment projects", chapter: "project-christmas" },
        { name: "Work breakdown structures", chapter: "project-christmas" },
        { name: "Project planning", chapter: "little-helpers" },
        { name: "Resource management", chapter: "little-helpers" },
        { name: "Project staffing", chapter: "little-helpers" },
        { name: "Project budgets", chapter: "project-christmas" },
        { name: "Project forecasts", chapter: "little-helpers" },
        { name: "Timesheets", chapter: "little-helpers" },
        { name: "Expenses", chapter: "little-helpers" },
        { name: "Project procurement", chapter: "project-christmas" },
        { name: "Project manufacturing", chapter: "project-christmas" },
        { name: "Project item consumption", chapter: "project-christmas" },
        { name: "Project accounting", chapter: "project-christmas" },
        { name: "Project invoicing", chapter: "little-helpers" },
        { name: "Revenue recognition", chapter: "little-helpers" },
        { name: "Project profitability", chapter: "little-helpers" },
        { name: "Project completion", chapter: "little-helpers" },
        { name: "Project closure", chapter: "little-helpers" }
      ]
    },
    {
      id: "people",
      name: "Human resources",
      summary: "Permanent and seasonal elves, plus a reindeer flight team, are hired, trained and scheduled.",
      kind: "core",
      items: [
        { name: "Organization hierarchies", chapter: "calling-all-elves" },
        { name: "Departments", chapter: "calling-all-elves" },
        { name: "Jobs", chapter: "calling-all-elves" },
        { name: "Positions", chapter: "calling-all-elves" },
        { name: "Worker records", chapter: "calling-all-elves" },
        { name: "Employment", chapter: "calling-all-elves" },
        { name: "Seasonal recruitment", chapter: "calling-all-elves" },
        { name: "Onboarding", chapter: "calling-all-elves" },
        { name: "Skills and competencies", chapter: "calling-all-elves" },
        { name: "Certifications", chapter: "calling-all-elves" },
        { name: "Training", chapter: "calling-all-elves" },
        { name: "Compensation", chapter: "calling-all-elves" },
        { name: "Benefits", chapter: "calling-all-elves" },
        { name: "Leave and absence", chapter: "calling-all-elves" },
        { name: "Performance management", chapter: "next-year" },
        { name: "Employee self-service", chapter: "calling-all-elves" },
        { name: "Manager self-service", chapter: "calling-all-elves" },
        { name: "Workforce planning", chapter: "calling-all-elves" },
        { name: "Time and attendance", chapter: "three-kinds-of-busy" },
        { name: "Shift management", chapter: "three-kinds-of-busy" },
        { name: "Overtime", chapter: "three-kinds-of-busy" },
        { name: "Project resource assignments", chapter: "little-helpers" },
        { name: "Offboarding", chapter: "next-year" },
        { name: "Reindeer Flight Operations", chapter: "calling-all-elves" }
      ]
    },
    {
      id: "transportation",
      name: "Transportation management",
      summary: "Freight partners and sleigh teams deliver across regions with rates and routes under control.",
      kind: "core",
      items: [
        { name: "Transportation planning", chapter: "sleighs-and-runners" },
        { name: "Shipment consolidation", chapter: "sleighs-and-runners" },
        { name: "Load planning", chapter: "sleighs-and-runners" },
        { name: "Carriers", chapter: "sleighs-and-runners" },
        { name: "Transportation modes", chapter: "sleighs-and-runners" },
        { name: "Freight rating", chapter: "sleighs-and-runners" },
        { name: "Route planning", chapter: "sleighs-and-runners" },
        { name: "Capacity management", chapter: "sleighs-and-runners" },
        { name: "Transportation scheduling", chapter: "sleighs-and-runners" },
        { name: "Regional distribution", chapter: "supermarket-aisles" },
        { name: "Freight charges", chapter: "sleighs-and-runners" },
        { name: "Freight reconciliation", chapter: "sleighs-and-runners" },
        { name: "Transportation exceptions", chapter: "christmas-eve" },
        { name: "Delivery tracking", chapter: "christmas-eve" },
        { name: "Global sleigh network", chapter: "sleighs-and-runners" }
      ]
    },
    {
      id: "assets",
      name: "Asset management",
      summary: "Sleighs, kettles and workshop machines are maintained and accounted for over their whole life.",
      kind: "core",
      items: [
        { name: "Asset hierarchies", chapter: "sleighs-and-runners" },
        { name: "Functional locations", chapter: "sleighs-and-runners" },
        { name: "Preventive maintenance", chapter: "sleighs-and-runners" },
        { name: "Corrective maintenance", chapter: "sleighs-and-runners" },
        { name: "Maintenance requests", chapter: "sleighs-and-runners" },
        { name: "Maintenance work orders", chapter: "sleighs-and-runners" },
        { name: "Maintenance scheduling", chapter: "sleighs-and-runners" },
        { name: "Spare parts", chapter: "sleighs-and-runners" },
        { name: "Equipment downtime", chapter: "sleighs-and-runners" },
        { name: "Maintenance costs", chapter: "sleighs-and-runners" },
        { name: "Asset acquisition", chapter: "sleighs-and-runners" },
        { name: "Fixed asset capitalization", chapter: "sleighs-and-runners" },
        { name: "Depreciation", chapter: "sleighs-and-runners" },
        { name: "Asset leasing", chapter: "sleighs-and-runners" },
        { name: "Asset retirement", chapter: "sleighs-and-runners" }
      ]
    },
    {
      id: "finance",
      name: "Finance",
      summary: "One ledger follows money from the first purchase to the year-end close.",
      kind: "core",
      items: [
        { name: "General ledger", chapter: "one-company" },
        { name: "Chart of accounts", chapter: "one-company" },
        { name: "Financial dimensions", chapter: "one-company" },
        { name: "Accounts payable", chapter: "books-before-bells" },
        { name: "Accounts receivable", chapter: "books-before-bells" },
        { name: "Cash and bank management", chapter: "books-before-bells" },
        { name: "Budget planning", chapter: "books-before-bells" },
        { name: "Budget control", chapter: "project-christmas" },
        { name: "Expense management", chapter: "books-before-bells" },
        { name: "Fixed assets", chapter: "sleighs-and-runners" },
        { name: "Asset leasing accounting", chapter: "sleighs-and-runners" },
        { name: "Inventory accounting", chapter: "books-before-bells" },
        { name: "Manufacturing accounting", chapter: "recipe-book" },
        { name: "Project accounting", chapter: "project-christmas" },
        { name: "Cost accounting", chapter: "books-before-bells" },
        { name: "Credit and collections", chapter: "orders-from-everywhere" },
        { name: "Subscription billing", chapter: "books-before-bells" },
        { name: "Revenue and expense deferrals", chapter: "books-before-bells" },
        { name: "Tax management", chapter: "supermarket-aisles" },
        { name: "Intercompany accounting", chapter: "books-before-bells" },
        { name: "Financial consolidation", chapter: "books-before-bells" },
        { name: "Financial reporting", chapter: "books-before-bells" },
        { name: "Period-end close", chapter: "books-before-bells" },
        { name: "Year-end close", chapter: "next-year" },
        { name: "Electronic reporting", chapter: "books-before-bells" },
        { name: "Audit and reconciliation", chapter: "christmas-eve" },
        { name: "Business performance planning", chapter: "books-before-bells" },
        { name: "Business performance analytics", chapter: "books-before-bells" }
      ]
    },
    {
      id: "administration",
      name: "Administration and integration",
      summary: "Security, workflows and open integration keep the company safe and connected.",
      kind: "core",
      items: [
        { name: "Security roles", chapter: "one-company" },
        { name: "Segregation of duties", chapter: "one-company" },
        { name: "Workflows", chapter: "one-company" },
        { name: "Data management", chapter: "one-company" },
        { name: "Batch processing", chapter: "one-company" },
        { name: "Business events", chapter: "one-company" },
        { name: "APIs", chapter: "one-company" },
        { name: "OData", chapter: "one-company" },
        { name: "Data entities", chapter: "one-company" },
        { name: "Dataverse integration", chapter: "next-year" },
        { name: "Dual-write", chapter: "next-year" },
        { name: "Print management", chapter: "one-company" },
        { name: "Document management", chapter: "one-company" },
        { name: "Personalization", chapter: "one-company" },
        { name: "Role-based workspaces", chapter: "one-company" },
        { name: "Mobile applications", chapter: "cream-that-did-not-pass" },
        { name: "Localization", chapter: "books-before-bells" },
        { name: "Environment administration", chapter: "one-company" }
      ]
    },
    {
      id: "ai",
      name: "Copilot and agents",
      summary: "AI assistance helps people read, ask and follow up, subject to availability and licensing.",
      kind: "connected",
      items: [
        { name: "Dynamics 365 Copilot", chapter: "next-year" },
        { name: "Business agents", chapter: "next-year" },
        { name: "Copilot Studio", chapter: "next-year" }
      ]
    },
    {
      id: "connected-apps",
      name: "Connected applications",
      summary: "Neighboring Microsoft applications extend the core where the business needs them and licensing allows.",
      kind: "connected",
      items: [
        { name: "Power Apps", chapter: "next-year" },
        { name: "Power Automate", chapter: "next-year" },
        { name: "Power Pages", chapter: "next-year" },
        { name: "Power BI", chapter: "next-year" },
        { name: "Microsoft Fabric", chapter: "next-year" },
        { name: "Dynamics 365 Sales", chapter: "next-year" },
        { name: "Dynamics 365 Customer Service", chapter: "next-year" },
        { name: "Dynamics 365 Field Service", chapter: "next-year" },
        { name: "Dynamics 365 Project Operations", chapter: "next-year" },
        { name: "Dynamics 365 Commerce", chapter: "supermarket-aisles" },
        { name: "Microsoft Sustainability Manager", chapter: "next-year" }
      ]
    }
  ],

  presentation: {
    title: "Behind the Magic: a year in a worldwide holiday business",
    slides: [
      {
        id: "s01-title", kind: "title", title: "Behind the Magic",
        lead: "One year inside Santa Claus Industries, a holiday business that serves the whole world.",
        points: [], chapter: "", videoId: "", art: "art/santa-presenting.png",
        notes: "Welcome. Santa runs a busier company than you might expect. He makes toys and sweets, supplies supermarkets, lends out his elves and flies a sleigh network to a deadline that never moves. We follow one year, from an empty ledger in January to Christmas Eve, and see how Dynamics 365 finance and operations apps support each step."
      },
      {
        id: "s02-world", kind: "world", title: "A company that spans the globe",
        lead: "A village in the snow ships to shelves on distant continents.",
        points: ["Toys and sweets made in the village", "Supermarket chains as customers around the world", "Consulting and sleigh delivery alongside"],
        chapter: "", videoId: "", art: "art/scene-world.png",
        notes: "Start with the shape of the business. Manufacturing sits in the village, suppliers and customers sit all over the map, and Christmas Eve is the one date everything serves. That mix is why it helps to run the whole company on connected processes."
      },
      {
        id: "s03-lines", kind: "chapter", title: "One company, many lines of business",
        lead: "Each line reports its own results inside one shared company.",
        points: ["Financial dimensions show results by line", "Products, people and ledger are shared", "A new line can join as a dimension value"],
        chapter: "one-company", videoId: "", art: "art/village-toy-workshop.png",
        notes: "Santa first wants a company for every building. The crew weighs owners and statutory filings and settles on one company with financial dimensions. When supermarket supply arrives in the summer, that choice lets it join without a new set of books."
      },
      {
        id: "s04-foundations", kind: "chapter", title: "Foundations before the first order",
        lead: "Ledger, numbering and approvals go in early so later work has solid ground.",
        points: ["Roles separate ordering from paying", "Workflows for sensitive steps", "Data entities and APIs for integration"],
        chapter: "one-company", videoId: "", art: "art/cast-consultant.png",
        notes: "These settings are quiet work that pays off all year. Security roles and segregation of duties protect the money, and open data entities make it easy to bring information in from other systems."
      },
      {
        id: "s05-people", kind: "chapter", title: "People ready before the rush",
        lead: "Seasonal elves are hired, onboarded and trained while there is still time.",
        points: ["Positions and seasonal hiring", "Skills and certificates checked before assignment", "A reindeer team with planned rest"],
        chapter: "calling-all-elves", videoId: "", art: "art/cast-operations-manager.png",
        notes: "In a seasonal business, people are the capacity. Agnes plans positions and hiring early, managers see skills before assigning work and elves handle their own leave and details. Even the reindeer have a roster."
      },
      {
        id: "s06-products", kind: "chapter", title: "Products, recipes and what they cost",
        lead: "A rocking horse and a truffle are described precisely enough for anyone to make them.",
        points: ["Variants and controlled design changes", "BOMs, routes and formulas with potency", "A cost for each product that finance can explain"],
        chapter: "recipe-book", videoId: "", art: "art/cast-elf-maker.png",
        notes: "Here the craft knowledge in Pip's head becomes shared knowledge. Toys use BOMs and routes, sweets use formulas that adjust to ingredient strength, and costing shows what each product takes to make."
      },
      {
        id: "s07-supply", kind: "chapter", title: "Supply that handles surprises",
        lead: "A late cocoa ship leads Agnes to qualify a second source.",
        points: ["Quotations and qualified suppliers", "Agreements, approvals and invoice matching", "Landed cost and supplier performance"],
        chapter: "friends-at-the-gate", videoId: "", art: "art/cast-operations-manager.png",
        notes: "Global sourcing brings delays now and then. With several approved suppliers, clear agreements and landed cost, buyers choose with the full picture and pay only for what arrives."
      },
      {
        id: "s08-planning", kind: "chapter", title: "Seeing December in June",
        lead: "The plan shows bottlenecks while there is still time to move work.",
        points: ["Seasonal forecasts and Planning Optimization", "Finite capacity for busy benches", "Promises based on real stock and capacity"],
        chapter: "winter-in-june", videoId: "", art: "art/santa-reading.png",
        notes: "Santa's demand peaks once a year, so planning carries a lot of weight. Forecasts turn into planned orders, action messages show what to move, and the sanding bench problem appears months before it can hurt."
      },
      {
        id: "s09-making", kind: "chapter", title: "Three ways of making",
        lead: "Toys, sweets and packaging each use the manufacturing style that suits them.",
        points: ["Discrete, process and lean side by side", "Make to stock, to order or to a new design", "Progress reported from the production floor"],
        chapter: "three-kinds-of-busy", videoId: "", art: "art/cast-elf-maker.png",
        notes: "This is the heart of the workshop. Horses run on production orders, truffles on batch orders with shelf life, and ribbon on kanban. Elves report from the floor, so planners see progress as it happens."
      },
      {
        id: "s10-quality", kind: "chapter", title: "Quality starts at the loading door",
        lead: "A wet lot of cream powder is held before it reaches a recipe.",
        points: ["Handheld receiving with license plates", "Quality orders, holds and corrective actions", "Batch tracing forward and backward"],
        chapter: "cream-that-did-not-pass", videoId: "", art: "art/cast-elf-maker.png",
        notes: "For food and children's toys, traceability matters. The warehouse app receives the pallet, quality checks catch the problem and the batch history shows exactly where every ingredient went."
      },
      {
        id: "s11-supermarkets", kind: "chapter", title: "Santa on supermarket shelves",
        lead: "Chains around the world order sweets and toys on their own terms.",
        points: ["Prices, agreements and rebates per chain", "Shelf life respected at picking", "Local currency, tax and collections"],
        chapter: "supermarket-aisles", videoId: "", art: "art/scene-supermarket.png",
        notes: "Retail supply raises the bar. Each chain has its own prices and rebate, wants fresh stock on arrival and pays in its own currency. Santa serves them with the same products, warehouses and ledger he already uses."
      },
      {
        id: "s12-shelves-video", kind: "video", title: "Truffles on distant shelves",
        lead: "Follow the first supermarket chains as they write in.",
        points: [], chapter: "supermarket-aisles", videoId: "ch11-e1-shelves-abroad", art: "art/scene-supermarket.png",
        notes: "Here is where the supermarket story begins. Listen for what each chain asks for, and think about how that compares with your own customer programs."
      },
      {
        id: "s13-fulfillment", kind: "chapter", title: "From letter to parcel",
        lead: "Orders move from quotation to packed load with every promise in view.",
        points: ["Pricing, availability and reservations", "Waves, picking, packing and loading", "Returns, credit and collections"],
        chapter: "orders-from-everywhere", videoId: "", art: "art/cast-operations-manager.png",
        notes: "Winter Market and Harbor Hearth want different things, and both get believable dates. The warehouse releases waves and packs on handhelds, and returns or late payments are handled in the same flow."
      },
      {
        id: "s14-services", kind: "chapter", title: "Services alongside products",
        lead: "Santa's Little Helpers and Elf on the Shelf run as projects with their own margins.",
        points: ["Fixed-price and time-and-material contracts", "Staffing from recorded skills", "Invoicing and revenue recognition"],
        chapter: "little-helpers", videoId: "", art: "art/cast-consultant.png",
        notes: "Santa sells know-how too. Projects keep time, expenses and revenue together, so the crew can see which engagements are worth repeating."
      },
      {
        id: "s15-project-christmas", kind: "chapter", title: "The biggest project of the year",
        lead: "Santa funds Project Christmas and watches its budget closely.",
        points: ["Milestones and budget control", "Special builds made for the project", "Stocked toys costed once"],
        chapter: "project-christmas", videoId: "", art: "art/santa-presenting.png",
        notes: "Internal projects deserve the same care as billable ones. Toys built for stock move into the project at their inventory cost, so the total price of Christmas is right and nothing is counted twice."
      },
      {
        id: "s16-delivery", kind: "chapter", title: "Delivery and the equipment behind it",
        lead: "A crack found in November is repaired long before flight night.",
        points: ["Loads, carriers and freight checks", "Preventive and corrective maintenance", "Assets from purchase to retirement"],
        chapter: "sleighs-and-runners", videoId: "", art: "art/cast-reindeer-operations.png",
        notes: "Transportation and asset management travel together. Nia plans loads and freight across regions and keeps the sleighs maintained, while finance follows each asset through its life."
      },
      {
        id: "s17-finance", kind: "chapter", title: "Books that agree with the storerooms",
        lead: "Finance closes November cleanly, so December belongs to delivery.",
        points: ["Payables, receivables and bank", "Budgets, subscriptions, deferrals and tax", "Intercompany and consolidation for growth"],
        chapter: "books-before-bells", videoId: "", art: "art/cast-operations-manager.png",
        notes: "Every movement in the workshop reaches the ledger. That gives Agnes a close she can trust and prepares the company for a sister company abroad if growth calls for one."
      },
      {
        id: "s18-capabilities", kind: "capabilities", title: "The breadth in one view",
        lead: "From the workshop floor to the year-end close, every area serves the same company.",
        points: ["Core finance and operations capabilities", "Connected applications where a need calls for them", "A village story behind each area"],
        chapter: "", videoId: "", art: "art/santa-reading.png",
        notes: "Here is the breadth in one place. Each area links back to a chapter of the year, so pick the one closest to your own business and we can go straight there."
      },
      {
        id: "s19-christmas-video", kind: "video", title: "Christmas Eve",
        lead: "One night brings every team together.",
        points: [], chapter: "christmas-eve", videoId: "ch16-e1-night-everything-meets", art: "art/santa-walking.png",
        notes: "This is the payoff. Orders, stock, projects and loads meet on one night, a blizzard forces a change of route and the sleigh lifts off with numbers the whole crew can trust."
      },
      {
        id: "s20-close", kind: "close", title: "Ready for next January",
        lead: "The year ends with lessons the crew can act on.",
        points: ["Analytics and Copilot to review the season", "A playbook for new elves", "Room to grow into new markets"],
        chapter: "next-year", videoId: "", art: "art/santa-laughing.png",
        notes: "Under all the snow, Santa's business runs on familiar work: making things, moving them, selling them and closing the books. Which of those keeps your team busiest before Christmas? Let's start the conversation there."
      }
    ]
  }
};

