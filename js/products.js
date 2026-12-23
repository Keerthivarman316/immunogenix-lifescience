/* ==========================================================================
   Immunogenix Lifescience — Product catalogue
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, remove or update products.
   The product cards, category filters, search and the product details page
   (the popup) are all built automatically from the list below.

   PRODUCT PICTURES
     pack    A pack picture with a see-through background (a .webp or .png),
             shown floating on a coloured background. The IMMUNEL 100 and
             AD100 packs are rendered from:
             ~/marketing-plans/immunogenix-lifescience/website-packs/
     image   A normal photo (for example a photo of the real product). It
             fills the whole picture area. Used only when `pack` is empty.
     If both are empty (''), a simple pack with the product name is drawn.
     Put picture files in the folder  assets/images/products/  and use
     simple file names without spaces, e.g. 'liver-tonic.webp'.

   TITLES  Wrap words in *stars* to show them in the brand colours,
           e.g. 'Builds immunity on *two fronts*'.

   ICONS   Icon names come from the icon list at the top of index.html,
           e.g. 'i-shield', 'i-leaf', 'i-droplet', 'i-trend', 'i-clock'.

   FIELDS  (leave a list empty [] or text empty '' to hide that section)
     id           Unique short name, lowercase-with-dashes, e.g. 'liver-tonic'
     name         Product name. The last word is shown in colour in the popup
     category     Products with the same category are grouped in the filter
     form         'bottle' (liquids) or 'jar' (powders) — only for the drawn pack
     badge        Optional small label such as 'Bestseller' or 'New'
     pack, image  See PRODUCT PICTURES above
     gallery      Extra pictures shown as thumbnails in the popup
     type         Short product type, e.g. 'Poultry water supplement'
     tagline      One-line summary shown on the card and the popup
     description  Short paragraph shown in the popup
     company      Company line, e.g. 'Marketed by Immunogenix Lifescience'
     facts        Up to 4 quick facts: { icon, title, text }
     compositionBasis  Line above the composition, e.g. 'Each 100 g contains'
     composition  List of ingredients, e.g. ['Amoxicillin – 10 g', ...]
     howItWorks   { eyebrow, title, items: [{ icon, title, text, tag }], note }
     spotlight    { eyebrow, title, text, points: [...], note, art, caption }
                  art: 'antibodies' shows the animated antibodies-and-virus picture
     benefits     List of key benefits: { icon, text }
     onTheFarm    { title, items: [{ icon, title, text }], band: [...] }
     dosage       { title,
                    cards:  [{ label, amount, unit, per, fill }],
                    tables: [{ title, head: [...], rows: [[...], ...] }],
                    notes:  [...] }
     steps        How to use, in order: { icon, title, text }
     stepsTitle   Optional title above the steps, e.g. 'Four simple steps, *once a day*'
     labelImage   Optional picture of the printed pack label, shown full size
     packSizes    List of available pack sizes
     storage      Storage instructions
     warning      Caution line, e.g. 'For veterinary use only.'
   ========================================================================== */

window.PRODUCTS = [
  {
    id: 'immunel-100',
    name: 'IMMUNEL 100',
    category: 'Immunity Boosters',
    form: 'bottle',
    badge: '',
    pack: 'assets/images/products/immunel-100-pack.webp',
    image: '',
    gallery: [],
    type: 'Poultry water supplement',
    tagline: 'Phytogenic immune booster and viral care against avian infection',
    description:
      'A phytogenic immune booster that gives poultry viral care against avian infection, given simply through drinking water. It supports cellular and humoral immunity, helps the flock respond to vaccination and supports overall performance.',
    company: 'Marketed by Immunogenix Lifescience',
    facts: [
      { icon: 'i-leaf', title: 'Phytogenic', text: 'Plant-based immune support' },
      { icon: 'i-droplet', title: 'In drinking water', text: 'Easy to give to the whole flock' },
      { icon: 'i-sun', title: 'Once a day', text: 'Preferably in the morning' },
      { icon: 'i-package', title: '1 Ltr pack', text: 'Poultry water supplement' },
    ],
    compositionBasis: '',
    composition: [],
    howItWorks: {
      eyebrow: 'How it works',
      title: 'Builds immunity on *two fronts*',
      items: [
        { icon: 'i-cells', title: 'Cellular immunity', text: 'Immune cells that find and clear virus-infected cells.', tag: 'Supported by IMMUNEL 100' },
        { icon: 'i-antibody', title: 'Humoral immunity', text: 'Antibodies in the blood that recognise and neutralise viruses.', tag: 'Supported by IMMUNEL 100' },
      ],
      note: 'Together, they help birds stand up to avian viral infection.',
    },
    spotlight: {
      eyebrow: 'Vaccination support',
      title: 'Get more from every *vaccination*',
      text: 'IMMUNEL 100 helps increase blood titre values, the antibody levels that show how strongly a flock has responded to its vaccine.',
      points: ['Higher blood titre values', 'Supports your vaccination programme', 'Stronger antibody defence for the flock'],
      note: 'Ask your veterinarian how best to time IMMUNEL 100 with your vaccination schedule.',
      art: 'antibodies',
      caption: 'Illustration · antibodies neutralising a virus',
    },
    benefits: [
      { icon: 'i-shield', text: 'Helps birds overcome avian viral infections' },
      { icon: 'i-cells', text: 'Supports cellular and humoral immunity' },
      { icon: 'i-syringe', text: 'Raises blood titre values and supports vaccination' },
      { icon: 'i-virus-off', text: 'Helps reduce viral outbreaks' },
      { icon: 'i-target', text: 'Builds immune competence against pathogens' },
      { icon: 'i-trend', text: 'Helps reduce mortality and lifts performance, growth and productivity' },
    ],
    onTheFarm: {
      title: 'From stronger immunity to a *stronger flock*',
      items: [
        { icon: 'i-shield', title: 'Stronger immunity', text: 'Cellular & humoral support' },
        { icon: 'i-virus-off', title: 'Fewer viral outbreaks', text: 'Less disease in the shed' },
        { icon: 'i-heart-pulse', title: 'Lower mortality', text: 'Fewer birds lost' },
        { icon: 'i-trend', title: 'Better performance', text: 'Growth and productivity' },
      ],
      band: ['Healthier birds', 'Fewer losses', 'More output'],
    },
    dosage: {
      title: '*20–30 ml* per 100 birds per day',
      cards: [
        { label: 'Prevention', amount: '20', unit: 'ml', per: 'per 100 birds / day', fill: 40 },
        { label: 'Treatment', amount: '30', unit: 'ml', per: 'per 100 birds / day', fill: 60 },
      ],
      tables: [
        {
          title: 'Quick dose guide',
          head: ['Flock size', 'Prevention', 'Treatment'],
          rows: [
            ['100 birds', '20 ml', '30 ml'],
            ['1,000 birds', '200 ml', '300 ml'],
            ['5,000 birds', '1 L', '1.5 L'],
            ['10,000 birds', '2 L', '3 L'],
          ],
        },
      ],
      notes: [
        'Given orally, mixed with drinking water, preferably in the morning once daily.',
        'The water inclusion rate may be altered as per the advice of a veterinarian or nutritionist.',
      ],
    },
    stepsTitle: 'Four simple steps, *once a day*',
    steps: [
      { icon: 'i-shake', title: 'Shake well', text: 'Shake the bottle well before use.' },
      { icon: 'i-cup', title: 'Measure', text: '20 ml (prevention) or 30 ml (treatment) for every 100 birds.' },
      { icon: 'i-mix', title: 'Mix in water', text: "Mix into the birds' drinking water." },
      { icon: 'i-sun', title: 'Give in the morning', text: 'Once daily, preferably in the morning.' },
    ],
    packSizes: ['1 Ltr'],
    storage: 'Shake well before use. Store in a cool, dry place, away from direct sunlight.',
    warning: 'Not for human / medicinal use.',
  },
  {
    id: 'ad100',
    name: 'AD100',
    category: 'Antibacterials',
    form: 'jar',
    badge: '',
    pack: 'assets/images/products/ad100-pack.webp',
    image: '',
    gallery: [],
    type: 'Poultry oral powder',
    tagline: 'Poultry oral powder for flock health & recovery support',
    description:
      'For the management of susceptible bacterial infections in poultry, helping maintain flock health and supporting recovery during bacterial disease challenges. Give it through drinking water or feed, as directed by your veterinarian.',
    company: 'An Immunogenix Lifescience product',
    facts: [
      { icon: 'i-package', title: 'Oral powder', text: 'Two antibacterials in one pack' },
      { icon: 'i-droplet', title: 'Water or feed', text: 'Two easy ways to give it' },
      { icon: 'i-clock', title: '6-hour course', text: 'In medicated drinking water' },
      { icon: 'i-stethoscope', title: 'Veterinary use', text: 'As directed by your vet' },
    ],
    compositionBasis: 'Each 100 g contains',
    composition: ['Amoxicillin – 10 g', 'Dicloxacillin – 10 g', 'Excipients – q.s. to 100 g'],
    howItWorks: {
      eyebrow: "What's inside",
      title: 'Two antibacterials in *one powder*',
      items: [
        { icon: 'i-flask', title: 'Amoxicillin', text: 'A broad-spectrum antibacterial from the penicillin family.', tag: '10 g in every 100 g' },
        { icon: 'i-shield', title: 'Dicloxacillin', text: 'A penicillin made to resist penicillinase, an enzyme some bacteria use to break penicillins down.', tag: '10 g in every 100 g' },
      ],
      note: 'Both work by stopping susceptible bacteria from building their cell walls.',
    },
    spotlight: null,
    benefits: [
      { icon: 'i-shield', text: 'Helps manage bacterial challenges' },
      { icon: 'i-heart-pulse', text: 'Supports flock health & recovery' },
      { icon: 'i-trend', text: 'Aids in maintaining production performance' },
      { icon: 'i-alert', text: 'Useful during periods of increased disease risk' },
    ],
    onTheFarm: null,
    dosage: {
      title: 'Two ways to give *AD100*',
      cards: [
        { label: 'Through drinking water', amount: '1', unit: 'g', per: 'per litre of drinking water, given continuously for 6 hours' },
        { label: 'Through feed', amount: '500', unit: 'g', per: 'per metric tonne (1,000 kg) of feed' },
      ],
      tables: [
        {
          title: 'In drinking water',
          head: ['Drinking water', 'AD100'],
          rows: [
            ['10 litres', '10 g'],
            ['100 litres', '100 g'],
            ['500 litres', '500 g'],
            ['1,000 litres', '1 kg'],
          ],
        },
        {
          title: 'In feed',
          head: ['Feed', 'AD100'],
          rows: [
            ['100 kg', '50 g'],
            ['250 kg', '125 g'],
            ['500 kg', '250 g'],
            ['1 tonne', '500 g'],
          ],
        },
      ],
      notes: [
        'Use as directed by a registered veterinarian.',
        'Follow your veterinarian’s advice on the withdrawal time before birds or eggs go for food.',
      ],
    },
    steps: [
      { icon: 'i-stethoscope', title: 'Ask your vet', text: 'Use AD100 as directed by a registered veterinarian.' },
      { icon: 'i-scale', title: 'Weigh the dose', text: '1 g per litre of drinking water, or 500 g per tonne of feed.' },
      { icon: 'i-mix', title: 'Mix well', text: 'Mix into the drinking water, or evenly through the feed.' },
      { icon: 'i-clock', title: 'Give for 6 hours', text: 'Provide the medicated water continuously for 6 hours.' },
    ],
    packSizes: [],
    storage: 'Store in a cool, dry place, away from direct sunlight and moisture.',
    warning: 'For veterinary use only.',
  },
  {
    id: 'k-cid-plus',
    name: 'K-CID PLUS',
    category: 'Feed Additives',
    form: 'jar',
    badge: '',
    pack: 'assets/images/products/k-cid-plus-pack.webp',
    image: '',
    gallery: [],
    labelImage: 'assets/images/products/k-cid-plus-label.webp',
    type: 'Feed acidifier',
    tagline: 'Feed acidifier for effective feed acidification and gut health',
    description:
      'K-CID PLUS is a synergistic blend of buffered organic acids, their salts, prebiotics and essential oils for effective feed acidification and gut health. Mixed into feed at 1 kg per tonne, it supports digestion, nutrient absorption and better feed utilization.',
    company: 'Marketed by Immunogenix Lifescience',
    facts: [
      { icon: 'i-wheat', title: 'Mixed in feed', text: '1 kg per tonne of feed' },
      { icon: 'i-flask', title: 'Buffered blend', text: 'Acids, salts, prebiotics & essential oils' },
      { icon: 'i-clock', title: '18-month shelf life', text: 'Best before 18 months from mfg.' },
      { icon: 'i-package', title: '20 kg pack', text: 'Enough for 20 tonnes of feed' },
    ],
    compositionBasis: 'A synergistic blend of',
    composition: ['Buffered organic acids', 'Salts of organic acids', 'Prebiotics', 'Essential oils'],
    howItWorks: {
      eyebrow: 'How it works',
      title: 'One blend, *three jobs* in the gut',
      items: [
        { icon: 'i-flask', title: 'Organic acids & their salts', text: 'Acidify the feed, help maintain an optimum gut pH and protect the feed against microbial damage.' },
        { icon: 'i-cells', title: 'Prebiotics', text: 'Support the beneficial microflora in the gut.' },
        { icon: 'i-leaf', title: 'Essential oils', text: 'Support digestion and nutrient absorption.' },
      ],
      note: 'Together, they help birds get more out of every kilo of feed.',
    },
    spotlight: null,
    benefits: [
      { icon: 'i-shield', text: 'Improves gut health & maintains optimum gut pH' },
      { icon: 'i-sprout', text: 'Improves digestion and nutrient absorption' },
      { icon: 'i-cells', text: 'Supports beneficial gut microflora' },
      { icon: 'i-trend', text: 'Improves weight gain and livability' },
      { icon: 'i-virus-off', text: 'Preserves feed against microbial damage' },
      { icon: 'i-target', text: 'Helps improve feed utilization and achieve optimum FCR' },
      { icon: 'i-droplet', text: 'Helps improve litter quality and dropping consistency' },
    ],
    onTheFarm: {
      title: 'From a healthier gut to *better FCR*',
      items: [
        { icon: 'i-shield', title: 'Healthier gut', text: 'Optimum pH & good microflora' },
        { icon: 'i-sprout', title: 'Better digestion', text: 'More nutrients absorbed' },
        { icon: 'i-target', title: 'Better FCR', text: 'More from every kilo of feed' },
        { icon: 'i-trend', title: 'Better performance', text: 'Weight gain & livability' },
      ],
      band: ['Healthier gut', 'Cleaner litter', 'Better FCR'],
    },
    dosage: {
      title: '*1 kg* per tonne of feed',
      cards: [
        { label: 'In feed', amount: '1', unit: 'kg', per: 'per tonne (1,000 kg) of feed' },
      ],
      tables: [
        {
          title: 'Quick mixing guide',
          head: ['Feed', 'K-CID PLUS'],
          rows: [
            ['100 kg', '100 g'],
            ['500 kg', '500 g'],
            ['1 tonne', '1 kg'],
            ['20 tonnes', '20 kg (1 bag)'],
          ],
        },
      ],
      notes: [
        'Mix evenly through the feed at 1 kg per tonne.',
        'One 20 kg pack is enough for 20 tonnes of feed.',
      ],
    },
    stepsTitle: 'Three simple *steps*',
    steps: [
      { icon: 'i-scale', title: 'Weigh', text: '1 kg of K-CID PLUS for every tonne of feed.' },
      { icon: 'i-mix', title: 'Mix evenly', text: 'Mix it evenly through the feed.' },
      { icon: 'i-wheat', title: 'Feed as usual', text: 'Give the treated feed to your birds as usual.' },
    ],
    packSizes: ['20 kg'],
    storage: '',
    warning: '',
  },
];
