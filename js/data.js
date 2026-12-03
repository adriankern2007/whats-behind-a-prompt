/* =========================================================================
   What's Behind a Prompt? — content & data
   -------------------------------------------------------------------------
   Almost everything you'd want to edit lives in this file: numbers, the
   "who benefits / who pays" tokens, minerals, places, map pins, timeline,
   sources. Anything with `todo: true` or `pending: true` renders as a dashed
   "DRAFT · TO ADD" box on the page, so unfinished spots are easy to find.

   Icons are named by key; see ICONS at the top of js/main.js for the list.
   ========================================================================= */

window.PROMPT_DATA = {
  defaultPrompt: 'write a poem about my cat',

  samplePrompts: [
    'write a poem about my cat',
    'summarize this 20-page reading for me',
    'help me debug my python homework',
    'make an image of a castle at sunset',
    'draft an email to my landlord about the heat'
  ],

  stages: [
    { id: 'cloud',   short: 'Prompt'  },
    { id: 'machine', short: 'Machine' },
    { id: 'power',   short: 'Power'   },
    { id: 'water',   short: 'Water'   },
    { id: 'earth',   short: 'Earth'   },
    { id: 'people',  short: 'People'  },
    { id: 'ledger',  short: 'Ledger'  }
  ],

  /* ---------- The receipt that prints as you descend ---------- */
  receipt: {
    machine: { title: '— 01 MACHINE —', lines: [['COMPUTE', 'a few GPU-sec'], ['CHIP DRAW', 'up to 700 W'], ['LOCATION', 'undisclosed']] },
    power:   { title: '— 02 POWER —',   lines: [['ENERGY', '0.24–2.9 Wh'], ['CO2e', '0.03–1.2 g'], ['INDEP. AUDIT', 'none']] },
    water:   { title: '— 03 WATER —',   lines: [['WATER', '0.26–50 mL'], ['RETURNED', 'evaporated']] },
    earth:   { title: '— 04 EARTH —',   lines: [['ELEMENTS', 'dozens'], ['CONTINENTS', '4+'], ['HARDWARE LIFE', '~5 yrs']] },
    people:  { title: '— 05 PEOPLE —',  lines: [['WORKS USED', 'millions'], ['CONSENT ASKED', 'none'], ['ROYALTY/PROMPT', '$0.00']] }
  },

  /* ---------- "Who benefits? Who pays?" tokens for each layer ---------- */
  ledgers: {
    machine: {
      benefits: [
        { who: 'You', icon: 'user', what: 'An answer in two seconds, for free or $20 a month.' },
        { who: 'Cloud giants', icon: 'server', what: 'Rent on every GPU-hour, from every company building on AI.' },
        { who: 'Host counties', icon: 'civic', what: 'Tax revenue, though a giant site may employ only a few dozen people.' }
      ],
      pays: [
        { who: 'Neighbors', icon: 'users', what: '24/7 fan and generator noise; farmland paved over.' },
        { who: 'Taxpayers', icon: 'bill', what: 'Tax breaks that states hand out to win these projects.' }
      ]
    },
    power: {
      benefits: [
        { who: 'AI companies', icon: 'chart', what: 'Reliable power at industrial rates, locked in by long contracts.' },
        { who: 'Utilities', icon: 'tower', what: 'Regulated profits on every new plant and power line.' }
      ],
      pays: [
        { who: 'Ratepayers', icon: 'bill', what: 'Grid upgrades for data centers can be spread across everyone’s bills.' },
        { who: 'Fenceline towns', icon: 'factory', what: 'Gas turbines built beside people who already breathe the worst air.' },
        { who: 'The climate', icon: 'thermo', what: 'Coal and gas plants kept running longer to meet new demand.' }
      ]
    },
    water: {
      benefits: [
        { who: 'Operators', icon: 'server', what: 'Evaporating water is cheaper than running electric chillers.' },
        { who: 'Cities', icon: 'civic', what: 'Water fees, investment, and a tech-hub reputation.' }
      ],
      pays: [
        { who: 'Drought towns', icon: 'drop', what: 'Drawing from the same rivers and aquifers as their homes.' },
        { who: 'Farmers', icon: 'wheat', what: 'Water rights are finite. New industrial users compete with farms.' },
        { who: 'Future users', icon: 'hourglass', what: 'Groundwater pumped today can take centuries to refill.' }
      ]
    },
    earth: {
      benefits: [
        { who: 'Chipmakers', icon: 'chip', what: 'Nvidia became one of the most valuable companies on Earth.' },
        { who: 'Mining firms', icon: 'chart', what: 'Rising demand and prices for copper, lithium and rare earths.' }
      ],
      pays: [
        { who: 'Miners', icon: 'pick', what: 'Including children, digging cobalt and coltan by hand in the DR Congo.' },
        { who: 'Refinery towns', icon: 'factory', what: 'Toxic tailings and polluted water near processing sites.' },
        { who: 'E-waste workers', icon: 'trash', what: 'Burning cables and stripping boards by hand, far from where devices were used.' }
      ]
    },
    people: {
      benefits: [
        { who: 'AI companies', icon: 'chart', what: 'Training data at little or no cost.' },
        { who: 'Users', icon: 'user', what: 'Any style, any voice, on demand.' }
      ],
      pays: [
        { who: 'Writers & artists', icon: 'pen', what: 'Work used without consent, credit or pay, and now competing with what it trained.' },
        { who: 'Data labelers', icon: 'eye', what: 'Low wages to read and filter the worst content online.' },
        { who: 'Everyone online', icon: 'globe', what: 'Posts, photos and code turned into training data by default.' }
      ]
    }
  },

  /* ---------- 02 POWER: per-prompt estimates (Wh) ---------- */
  energy: { low: 0.24, high: 2.9, co2Low: 0.03, co2High: 1.16 },

  estimates: [
    { value: 0.24, who: 'Google · Gemini median, 2025', note: 'Google’s own measurement of its own product; includes idle chips and cooling.', side: 'up', h: 150 },
    { value: 0.3,  who: 'Epoch AI · GPT-4o estimate, 2025', note: 'Independent back-of-the-envelope estimate for a typical query.', side: 'up', h: 96 },
    { value: 0.34, who: 'Sam Altman (OpenAI) blog, 2025', note: 'One number in a blog post. No method published.', side: 'up', h: 42 },
    { value: 2.9,  who: 'EPRI · ChatGPT estimate, 2024', note: 'Widely cited; based on older hardware and assumptions.', side: 'up', h: 70 },
    { value: 0.3,  who: 'A Google search (Google, 2009)', note: 'For comparison.', side: 'down', h: 40, ref: true },
    { value: 0.17, who: 'A 10 W LED bulb for 1 minute', note: 'For comparison.', side: 'down', h: 96, ref: true }
  ],

  /* Slider stops. The pictogram shows `icon`s: solid = low estimate, outline = high.
     `per` converts Wh into the pictured unit; `each` is how many units one icon stands for. */
  scaleStops: [
    { label: 'Your prompt', sub: 'just this one', n: 1, icon: 'bulb', per: 1 / (10 / 60), each: 1, unit: 'minute of a 10 W LED bulb', unitPl: 'minutes of a 10 W LED bulb' },
    { label: 'You, all semester', sub: '~15 a day × 100 days', n: 1500, icon: 'phone', per: 1 / 15, each: 10, unit: 'phone charge', unitPl: 'phone charges' },
    { label: 'ChatGPT, one day', sub: '~2.5 billion prompts', n: 2.5e9, icon: 'house', per: 1 / 29000, each: 10000, unit: 'US home for a day', unitPl: 'US homes, for a day' },
    { label: 'ChatGPT, one year', sub: 'at that same rate', n: 2.5e9 * 365, icon: 'house', per: 1 / 10500000, each: 10000, unit: 'US home for a year', unitPl: 'US homes, for a whole year' }
  ],

  /* ---------- 03 WATER ---------- */
  water: {
    google: 0.26,      // mL per prompt. Google 2025: on-site cooling only, Gemini median text prompt
    li: 16.7           // mL per prompt. Li et al. 2023: 500 mL per ~10–50 responses (GPT-3); 30 = middle of range
  },

  places: [
    { name: 'The Dalles, Oregon', coords: '45.59° N · 121.18° W', icon: 'drop',
      text: 'Google used over a quarter of the whole city’s water in 2021.',
      pays: 'Residents & farmers' },
    { name: 'Canelones, Uruguay', coords: '34.52° S · 56.28° W', icon: 'drop',
      text: 'A Google data center was planned during the worst drought in 74 years, while taps ran salty.',
      pays: 'Households rationing water' },
    { name: 'Cerrillos, Chile', coords: '33.50° S · 70.71° W', icon: 'drop',
      text: 'Residents took a planned Google data center to court. Its permit was partly reversed in 2024.',
      pays: 'A drought-hit community' },
    { name: 'Phoenix area, Arizona', coords: '33.42° N · 111.83° W', icon: 'drop',
      text: 'A desert data-center boom on a shrinking Colorado River. Most sites don’t have to report their water use.',
      pays: 'Desert cities facing Colorado River cuts' }
  ],

  /* ---------- 04 EARTH: periodic table of a prompt ---------- */
  elements: [
    { z: 14, sym: 'Si', name: 'Silicon', role: 'the chip',
      use: 'The chip itself: etched silicon wafers.',
      from: 'Refined mostly in China; chips made mostly in Taiwan.',
      pays: 'Fabs drink ultrapure water. In 2021 Taiwan’s farms lost irrigation to them.',
      src: 'USGS Mineral Commodity Summaries; news coverage of Taiwan, 2021' },
    { z: 29, sym: 'Cu', name: 'Copper', role: 'power & wiring',
      use: 'Power cables, circuit traces, heat sinks.',
      from: 'Chile and Peru lead the world.', share: { who: 'Chile', pct: 24 },
      pays: 'Desert mines compete with Indigenous communities for water.',
      src: 'USGS Mineral Commodity Summaries' },
    { z: 31, sym: 'Ga', name: 'Gallium', role: 'power chips',
      use: 'Power chips and radio chips.',
      from: 'Almost all of it comes from China.', share: { who: 'China', pct: 98 },
      pays: 'One country can cut off supply. It did, in 2023.',
      src: 'USGS Mineral Commodity Summaries 2024' },
    { z: 32, sym: 'Ge', name: 'Germanium', role: 'fiber optics',
      use: 'Fiber-optic cables between data centers.',
      from: 'Mostly refined in China; export limits since 2023.',
      pays: 'A few refineries; every price shock travels downstream.',
      src: 'USGS Mineral Commodity Summaries' },
    { z: 73, sym: 'Ta', name: 'Tantalum', role: 'capacitors',
      use: 'Tiny capacitors on every GPU board.',
      from: 'Coltan ore from the DR Congo and Rwanda.',
      pays: 'A “conflict mineral” that has funded armed groups.',
      src: 'US Dodd-Frank Act §1502; OECD due-diligence guidance' },
    { z: 27, sym: 'Co', name: 'Cobalt', role: 'backup batteries',
      use: 'Batteries that keep servers up in a blackout.',
      from: 'Mostly the Democratic Republic of the Congo.', share: { who: 'DR Congo', pct: 74 },
      pays: 'Miners, including children, digging by hand.',
      src: 'USGS 2024; Amnesty International (2016); Siddharth Kara, Cobalt Red (2023)' },
    { z: 3, sym: 'Li', name: 'Lithium', role: 'batteries',
      use: 'Backup batteries and grid battery banks.',
      from: 'Australia, Chile, Argentina; refined in China.',
      pays: 'Brine mining drains desert groundwater.',
      src: 'USGS Mineral Commodity Summaries' },
    { z: 60, sym: 'Nd', name: 'Neodymium', role: 'magnets',
      use: 'Magnets in hard drives and fans.',
      from: 'Mined and refined mostly in China.', share: { who: 'China, refining', pct: 90 },
      pays: 'Toxic, sometimes radioactive refining waste.',
      src: 'USGS; IEA Critical Minerals reports' },
    { z: 79, sym: 'Au', name: 'Gold', role: 'connectors',
      use: 'Corrosion-proof contacts and connectors.',
      from: 'Worldwide; much from small artisanal mines.',
      pays: 'The largest source of man-made mercury pollution.',
      src: 'UN Environment Programme, Global Mercury Assessment' },
    { z: 50, sym: 'Sn', name: 'Tin', role: 'solder',
      use: 'Solder holding every part to every board.',
      from: 'China, Indonesia, Myanmar, Peru.',
      pays: 'Torn-up seabeds and reefs off Indonesia’s Bangka Island.',
      src: 'Indonesian Attorney General’s PT Timah case (2024): damage valued at Rp271 trillion (~$17B)' },
    { z: 74, sym: 'W', name: 'Tungsten', role: 'interconnects',
      use: 'Tiny tungsten plugs link a chip’s stacked layers of wiring.',
      from: 'Mostly China; some from Rwanda and the DR Congo.', share: { who: 'China', pct: 82 },
      pays: 'One of the four “conflict minerals,” alongside tin, tantalum and gold.',
      src: 'USGS Mineral Commodity Summaries 2025; US Dodd-Frank Act §1502' },
    { z: 2, sym: 'He', name: 'Helium', role: 'fab cooling',
      use: 'Cools wafers and flushes the air in chip factories.',
      from: 'Pulled from natural-gas wells, mostly in the US and Qatar.', share: { who: 'United States', pct: 45 },
      pays: 'It can’t be made, and leaked helium escapes to space. Hospitals’ MRI scanners need the same supply.',
      src: 'USGS Mineral Commodity Summaries 2025' }
  ],

  /* ---------- 05 PEOPLE ---------- */
  books: { spines: 197 }, // Books3: ~196,640 books → 1 spine per 1,000

  shelfGenres: ['novels', 'memoir', 'poetry', 'textbooks', 'romance', 'sci-fi', 'children’s', 'history', 'mystery', 'essays', 'cookbooks', 'fantasy', 'self-help', 'translations'],

  shelfStories: [
    'a debut novel that took nine years to write',
    'a memoir about a father’s last year',
    'a poetry collection with a print run of 800',
    'a textbook a professor revised five times',
    'a romance series that paid someone’s rent',
    'a translated novel, two people’s work in one book',
    'a cookbook built from a grandmother’s recipes',
    'a history drawn from a decade in the archives',
    'a children’s book, illustrated by hand',
    'a self-published thriller that sold 40 copies',
    'an essay collection written between night shifts',
    'a sci-fi trilogy, all three volumes'
  ],

  fragments: [
    'chapter one', 'a recipe my mom wrote down', 'untitled, oil on canvas, 2014',
    're: how do I fix this segfault', 'my first published short story', 'fan fiction, 41 chapters',
    'lecture notes, week 3', 'a poem about rain', 'portfolio: 12 years of illustration',
    'wedding toast, draft 4', 'a thread about grief', 'answer accepted ✓', 'newsletter #212',
    'a translator’s footnote', 'photograph, street at dusk', 'lyrics I wrote at sixteen',
    'dissertation, ch. 4', 'a picture book about a bear', 'restaurant review', 'obituary'
  ],

  timeline: [
    { date: 'Jan 2023', icon: 'law', text: 'Artists sue Stability AI and Midjourney' },
    { date: 'Jan 2023', icon: 'news', text: 'TIME: Kenyan labelers paid under $2/hr' },
    { date: 'Aug 2023', icon: 'news', text: 'The Atlantic exposes what’s inside Books3' },
    { date: 'Sep 2023', icon: 'law', text: 'Authors Guild and 17 authors sue OpenAI' },
    { date: 'Dec 2023', icon: 'law', text: 'The New York Times sues OpenAI and Microsoft' },
    { date: 'Jun 2025', icon: 'civic', text: 'Judge: training can be fair use; pirating books isn’t' },
    { date: 'Sep 2025', icon: 'dollar', text: 'Anthropic settles with authors: $1.5B, ~$3,000 a book' },
    { date: 'Jul 2026', icon: 'civic', text: 'Court gives the Anthropic settlement final approval' },
    { date: 'Now', icon: 'clock', text: 'Dozens of suits still open. No final word yet on whether training itself is legal.' }
  ],

  /* ---------- 06 LEDGER: the map ---------- */
  mapPins: [
    { name: 'Silicon Valley', lat: 37.4, lon: -122.1, layer: 'benefit', line: 'Where most of the profit pools: AI labs, chip designers, investors.' },
    { name: 'Northern Virginia', lat: 39.0, lon: -77.5, layer: 'machine', line: 'The largest data-center market on Earth.' },
    { name: 'South Memphis', lat: 35.1, lon: -90.0, layer: 'power', line: 'Gas turbines powering an AI supercomputer.' },
    { name: 'The Dalles, Oregon', lat: 45.6, lon: -121.2, layer: 'water', line: 'Google used ~29% of the city’s water.' },
    { name: 'Phoenix, Arizona', lat: 33.4, lon: -111.9, layer: 'water', line: 'Data centers boom as Colorado River water shrinks.' },
    { name: 'Canelones, Uruguay', lat: -34.5, lon: -56.3, layer: 'water', line: 'Data center planned during a historic drought.' },
    { name: 'Cerrillos, Chile', lat: -33.5, lon: -70.7, layer: 'water', line: 'Residents went to court over water.' },
    { name: 'Atacama Desert', lat: -23.5, lon: -68.5, layer: 'earth', line: 'Copper and lithium vs. scarce groundwater.' },
    { name: 'Katanga, DR Congo', lat: -10.7, lon: 25.5, layer: 'earth', line: 'Cobalt and coltan, often dug by hand.' },
    { name: 'Accra, Ghana', lat: 5.6, lon: -0.2, layer: 'earth', line: 'Informal e-waste recycling: cables burned for their copper.' },
    { name: 'Baotou, China', lat: 40.6, lon: 110.0, layer: 'earth', line: 'Rare-earth refining and its tailings lake.' },
    { name: 'Taiwan', lat: 24.0, lon: 121.0, layer: 'earth', line: 'Chips kept running; farms lost water (2021).' },
    { name: 'Bangka, Indonesia', lat: -2.1, lon: 106.1, layer: 'earth', line: 'Tin mining tears up the seabed.' },
    { name: 'Nairobi, Kenya', lat: -1.3, lon: 36.8, layer: 'people', line: 'Labelers paid under $2/hr to filter the worst content.' }
  ],

  /* ---------- 06 LEDGER: weigh it yourself ---------- */
  weigh: {
    benefits: [
      { who: 'You', icon: 'user', note: 'answers in seconds' },
      { who: 'AI companies', icon: 'chart', note: 'a product worth billions' },
      { who: 'Cloud giants', icon: 'server', note: 'rent on every GPU-hour' },
      { who: 'Chipmakers', icon: 'chip', note: 'record profits' },
      { who: 'Utilities', icon: 'tower', note: 'returns on new plants' },
      { who: 'Host counties', icon: 'civic', note: 'tax revenue' },
      { who: 'Investors', icon: 'dollar', note: 'the market’s biggest bet' }
    ],
    costs: [
      { who: 'Ratepayers', icon: 'bill', note: 'grid upgrades on their bills' },
      { who: 'Fenceline towns', icon: 'factory', note: 'turbines, noise, air' },
      { who: 'Drought towns', icon: 'drop', note: 'competing for water' },
      { who: 'Farmers', icon: 'wheat', note: 'irrigation cut for fabs' },
      { who: 'Miners', icon: 'pick', note: 'cobalt & coltan by hand' },
      { who: 'Writers & artists', icon: 'pen', note: 'work used without consent' },
      { who: 'Data labelers', icon: 'eye', note: '<$2/hr to filter the worst' }
    ]
  },

  decide: {
    yes: '<strong>Most of us will. I will.</strong> The point isn’t guilt. It’s seeing the cost, because a cost you can see is a cost you can argue about.',
    no: '<strong>One refusal won’t change the system.</strong> But every cost on this page became visible because someone refused to stay quiet about it.'
  },

  /* ---------- Sources ---------- */
  sources: [
    { stage: 'Machine', text: 'Shehabi et al., 2024 United States Data Center Energy Usage Report, Lawrence Berkeley National Laboratory (Dec 2024).', url: 'https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report' },
    { stage: 'Machine', text: 'International Energy Agency, Energy and AI (2025).', url: 'https://www.iea.org/reports/energy-and-ai' },
    { stage: 'Machine', text: 'U.S. EIA, “How much electricity does an American home use?”', url: 'https://www.eia.gov/tools/faqs/faq.php?id=97&t=3' },
    { stage: 'Power', text: 'Elsworth et al. (Google), Measuring the environmental impact of delivering AI at Google scale (2025).', url: 'https://arxiv.org/abs/2508.15734' },
    { stage: 'Power', text: 'Epoch AI, “How much energy does ChatGPT use?” (2025).', url: 'https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use' },
    { stage: 'Power', text: 'Sam Altman, “The Gentle Singularity” (June 2025).', url: 'https://blog.samaltman.com/the-gentle-singularity' },
    { stage: 'Power', text: 'EPRI, Powering Intelligence: Analyzing Artificial Intelligence and Data Center Energy Consumption (2024).', url: 'https://www.epri.com/research/products/3002028905' },
    { stage: 'Power', text: 'de Vries, “The growing energy footprint of artificial intelligence,” Joule (2023).', url: 'https://doi.org/10.1016/j.joule.2023.09.004' },
    { stage: 'Power', text: 'Patterson et al., Carbon Emissions and Large Neural Network Training (2021).', url: 'https://arxiv.org/abs/2104.10350' },
    { stage: 'Power', text: 'PJM, 2025/2026 Base Residual Auction Report (July 2024): capacity price up from $28.92 to $269.92 per MW-day.', url: 'https://pjm.com/-/media/markets-ops/rpm/rpm-auction-info/2025-2026/2025-2026-base-residual-auction-report.ashx' },
    { stage: 'Power', text: 'Inside Climate News, “In South Memphis, Elon Musk’s Colossus Operated Gas Turbines Without Appropriate Permits” (July 2025).', url: 'https://insideclimatenews.org/news/17072025/elon-musk-xai-data-center-gas-turbines-memphis/' },
    { stage: 'Power', text: 'Southern Environmental Law Center / Earthjustice, case page on xAI’s gas turbines.', url: 'https://earthjustice.org/case/xai-illegal-gas-power-plant-data-center-colossus' },
    { stage: 'Water', text: 'Li, Yang, Islam & Ren, Making AI Less “Thirsty” (2023).', url: 'https://arxiv.org/abs/2304.03271' },
    { stage: 'Water', text: 'Google, 2024 Environmental Report.', url: 'https://sustainability.google/reports/' },
    { stage: 'Water', text: 'The Oregonian, “Google’s water use is soaring in The Dalles” (Dec 2022), via WaterWatch of Oregon.', url: 'https://waterwatch.org/googles-water-use-is-soaring-in-the-dalles-records-show-with-two-more-data-centers-to-come-2/' },
    { stage: 'Water', text: 'The Guardian, “‘It’s pillage’: thirsty Uruguayans decry Google’s plan to exploit water supply” (July 2023).' },
    { stage: 'Water', text: 'Data Center Dynamics, “Chile partially reverses Google data center permit over water use concerns” (Feb 2024).', url: 'https://datacenterdynamics.com/en/news/chile-partially-reverses-google-data-center-permit-over-water-use-concerns' },
    { stage: 'Water', text: 'PBS NewsHour / AP, “Google to pause plans for big data center in Chile over water worries” (Sept 2024).', url: 'https://www.pbs.org/newshour/world/google-to-pause-plans-for-big-data-center-in-chile-over-water-worries' },
    { stage: 'Water', text: 'Cronkite News, data centers and the Colorado River (Sept 2026).', url: 'https://cronkitenews.azpbs.org/2026/09/11/data-centers-water-colorado-river/' },
    { stage: 'Earth', text: 'USGS, Mineral Commodity Summaries.', url: 'https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries' },
    { stage: 'Earth', text: 'Amnesty International, “This Is What We Die For” (2016).', url: 'https://www.amnesty.org/en/documents/afr62/3183/2016/en/' },
    { stage: 'Earth', text: 'Global E-waste Monitor 2024 (ITU / UNITAR).', url: 'https://ewastemonitor.info/' },
    { stage: 'Earth', text: 'Wang et al., “E-waste challenges of generative artificial intelligence,” Nature Computational Science (2024).', url: 'https://doi.org/10.1038/s43588-024-00712-6' },
    { stage: 'Earth', text: 'Siddharth Kara, Cobalt Red: How the Blood of the Congo Powers Our Lives (2023).' },
    { stage: 'Earth', text: 'USGS, Mineral Commodity Summaries 2025: Tungsten.', url: 'https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-tungsten.pdf' },
    { stage: 'Earth', text: 'USGS, Mineral Commodity Summaries 2025: Helium.', url: 'https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-helium.pdf' },
    { stage: 'Earth', text: 'The Jakarta Post, “Energy ministry to scrutinize tin mining firms amid Timah graft case” (Apr 2024).', url: 'https://www.thejakartapost.com/business/2024/04/09/energy-ministry-to-scrutinize-tin-mining-firms-amid-timah-graft-case' },
    { stage: 'Earth', text: 'The Register, “Amazon Q4 FY 2024”: server useful life cut from six to five years, citing AI (Feb 2025).', url: 'https://www.theregister.com/2025/02/07/amazon_q4_fy_2024/' },
    { stage: 'People', text: 'Perrigo, “OpenAI Used Kenyan Workers on Less Than $2 Per Hour,” TIME (Jan 2023).', url: 'https://time.com/6247678/openai-chatgpt-kenya-workers/' },
    { stage: 'People', text: 'Reisner, “Revealed: The Authors Whose Pirated Books Are Powering Generative AI,” The Atlantic (Aug 2023).', url: 'https://www.theatlantic.com/technology/archive/2023/08/books3-ai-meta-llama-pirated-books/675063/' },
    { stage: 'People', text: 'Schuhmann et al., LAION-5B: An open large-scale dataset for training next generation image-text models (2022).', url: 'https://arxiv.org/abs/2210.08402' },
    { stage: 'People', text: 'Statement on AI Training, organized by Ed Newton-Rex (Oct 2024).', url: 'https://www.aitrainingstatement.org/' },
    { stage: 'People', text: 'Bloomberg Law, “Anthropic, Authors’ $1.5 Billion Deal Earns Final Approval” (July 2026).', url: 'https://news.bgov.com/litigation/anthropic-authors-1-5-billion-deal-receives-final-approval' },
    { stage: 'People', text: 'Press Gazette, “Publishers versus AI: All the copyright legal rulings so far” (tracker).', url: 'https://pressgazette.co.uk/media_law/ai-legal-rulings/' },
    { stage: 'Ledger', text: 'Kate Crawford, Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence (Yale University Press, 2021).' }
  ]
};
