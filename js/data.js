/* MODERA Seed Data — Independent UK Fashion Ecosystem */
window.MODERA_SEED = (function () {
  var h = window.ModeraUtils.simpleHash;

  var cities = [
    { name: 'Sheffield', status: 'Live Hub', region: 'South Yorkshire', tagline: 'Kelham Island ateliers, steel-city tailoring & emerging streetwear.' },
    { name: 'Birmingham', status: 'Live Hub', region: 'West Midlands', tagline: 'Jewellery Quarter craftsmanship, Digbeth studios & luxury occasionwear.' },
    { name: 'Manchester', status: 'Expanding', region: 'Greater Manchester', tagline: 'Northern Quarter textile heritage & contemporary unisex labels.' },
    { name: 'London', status: 'Expanding', region: 'Greater London', tagline: 'East London concept stores, editorial stylists & runway casting.' },
    { name: 'Leeds', status: 'Expanding', region: 'West Yorkshire', tagline: 'Woollen mill collaborations & refined modern menswear.' },
    { name: 'Nottingham', status: 'Planned', region: 'East Midlands', tagline: 'Lace-archive reimagined & graduate fashion talent.' },
    { name: 'Liverpool', status: 'Planned', region: 'Merseyside', tagline: 'Bold silhouette design & creative photography collectives.' },
    { name: 'Bristol', status: 'Planned', region: 'South West', tagline: 'Sustainable circular fashion & artisanal accessories.' }
  ];

  var productCategories = [
    "Women's fashion",
    "Men's fashion",
    'Unisex clothing',
    'Footwear',
    'Accessories',
    'Bags',
    'Jewellery',
    'Occasion wear',
    'Streetwear',
    'Sustainable fashion'
  ];

  var stylingCategories = [
    'Personal styling',
    'Wardrobe consultation',
    'Corporate styling',
    'Event styling',
    'Wedding styling',
    'Celebrity and editorial styling',
    'Virtual styling',
    'Personal shopping assistance'
  ];

  var modellingCategories = [
    'Commercial modelling',
    'Editorial modelling',
    'Runway modelling',
    'Fashion modelling',
    'Lifestyle modelling',
    'Promotional modelling',
    'E-commerce modelling'
  ];

  var users = [
    {
      id: 'u_admin',
      name: 'Eleanor Finch',
      email: 'admin@modera.co.uk',
      passwordHash: h('ModeraAdmin2026!'),
      roles: ['admin'],
      activeRole: 'admin',
      city: 'Sheffield',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: '',
      bio: 'Platform Director at MODERA UK overseeing verification, curation, runway events and trust & safety.',
      createdAt: '2026-01-10T09:00:00Z',
      blockedUserIds: []
    },
    {
      id: 'u_customer',
      name: 'Hannah Osei',
      email: 'hannah@example.co.uk',
      passwordHash: h('Customer2026!'),
      roles: ['customer'],
      activeRole: 'customer',
      city: 'Sheffield',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: '',
      bio: 'Independent fashion collector based in Sheffield supporting sustainable British makers.',
      shippingAddresses: [
        { id: 'addr_1', label: 'Home (Sheffield)', name: 'Hannah Osei', line1: '42 Abbeydale Road', city: 'Sheffield', postcode: 'S7 1FS', phone: '07700 900142', isDefault: true }
      ],
      createdAt: '2026-03-14T11:20:00Z',
      blockedUserIds: []
    },
    {
      id: 'u_designer',
      name: 'Clara Voss',
      email: 'clara@ateliervoss.co.uk',
      passwordHash: h('Designer2026!'),
      roles: ['designer'],
      activeRole: 'designer',
      city: 'Sheffield',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: 'assets/images/cat-designers.jpg',
      bio: 'Founder & Creative Director of Atelier Voss, producing architectural wool tailoring in Kelham Island.',
      designerId: 'd_voss',
      createdAt: '2026-02-02T10:00:00Z',
      blockedUserIds: []
    },
    {
      id: 'u_designer_bhm',
      name: 'Dev Patel',
      email: 'dev@saffronforge.co.uk',
      passwordHash: h('Designer2026!'),
      roles: ['designer'],
      activeRole: 'designer',
      city: 'Birmingham',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: 'assets/images/hero-editorial.jpg',
      bio: 'Independent designer blending Digbeth industrial minimalism with heritage South Asian tailoring.',
      designerId: 'd_saffron',
      createdAt: '2026-02-12T15:30:00Z',
      blockedUserIds: []
    },
    {
      id: 'u_stylist',
      name: 'Amara Mensah',
      email: 'amara@modera.co.uk',
      passwordHash: h('Stylist2026!'),
      roles: ['stylist'],
      activeRole: 'stylist',
      city: 'Birmingham',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: 'assets/images/cat-stylists.jpg',
      bio: 'Editorial and personal stylist working across Birmingham, Manchester and London.',
      stylistId: 's_amara',
      createdAt: '2026-02-18T12:15:00Z',
      blockedUserIds: []
    },
    {
      id: 'u_model',
      name: 'Priya Nair',
      email: 'priya@modera.co.uk',
      passwordHash: h('Model2026!'),
      roles: ['model'],
      activeRole: 'model',
      city: 'Sheffield',
      verified: true,
      emailVerified: true,
      status: 'Active',
      avatar: 'assets/images/cat-models.jpg',
      bio: 'Editorial and runway model based in Sheffield, represented independently on MODERA.',
      modelId: 'm_priya',
      createdAt: '2026-03-01T14:00:00Z',
      blockedUserIds: []
    }
  ];

  var designers = [
    {
      id: 'd_voss',
      userId: 'u_designer',
      slug: 'atelier-voss',
      brandName: 'Atelier Voss',
      founderName: 'Clara Voss',
      city: 'Sheffield',
      category: "Women's fashion",
      description: 'Architectural outerwear and modular wool tailoring crafted in small numbered runs in Kelham Island.',
      story: 'Founded in a former Sheffield cutlery workshop, Atelier Voss partners with Yorkshire mills to produce traceable outerwear engineered for permanence. Every coat is cut by hand in batches of twenty.',
      logoText: 'AV',
      coverImage: 'assets/images/cat-designers.jpg',
      instagram: '@ateliervoss.uk',
      website: 'https://ateliervoss.co.uk',
      status: 'Verified',
      followers: 1248,
      profileViews: 4890,
      collections: ['AW26 Steel & Wool', 'Core Tailoring', 'Studio Editions'],
      plan: 'Pro Studio (£49/mo)',
      rating: 4.9,
      payoutBalance: 2480
    },
    {
      id: 'd_saffron',
      userId: 'u_designer_bhm',
      slug: 'saffron-forge',
      brandName: 'Saffron & Forge',
      founderName: 'Dev Patel',
      city: 'Birmingham',
      category: 'Streetwear',
      description: 'Structured utilitarian streetwear meeting crisp Savile-inspired finishes, made between Digbeth and Leicester.',
      story: 'Dev Patel launched Saffron & Forge in Digbeth to bridge technical British workwear with ceremonial drapery. Collections feature heavyweight organic twill, matte hardware and restrained tonal palettes.',
      logoText: 'SF',
      coverImage: 'assets/images/hero-editorial.jpg',
      instagram: '@saffronandforge',
      website: 'https://saffronandforge.co.uk',
      status: 'Verified',
      followers: 964,
      profileViews: 3720,
      collections: ['Digbeth Utility', 'Night Transit', 'Essentials'],
      plan: 'Pro Studio (£49/mo)',
      rating: 4.8,
      payoutBalance: 1840
    },
    {
      id: 'd_kestrel',
      userId: '',
      slug: 'kestrel-leather-co',
      brandName: 'Kestrel Leather Co.',
      founderName: 'Tomás Alvarez',
      city: 'Sheffield',
      category: 'Bags',
      description: 'Sculptural vegetable-tanned leather totes and footwear handmade with heritage British brasswork.',
      story: 'Working with full-grain hides and traditional saddlery stitching, Kestrel builds understated bags and boots designed to patina beautifully across decades of daily wear.',
      logoText: 'KL',
      coverImage: 'assets/images/cat-designers.jpg',
      instagram: '@kestrelleather',
      website: 'https://kestrelleather.co.uk',
      status: 'Verified',
      followers: 812,
      profileViews: 2890,
      collections: ['Monolith Carry', 'Footwear Capsule'],
      plan: 'Growth (£29/mo)',
      rating: 4.9,
      payoutBalance: 1320
    },
    {
      id: 'd_jewellery_q',
      userId: '',
      slug: 'aurelia-foundry',
      brandName: 'Aurelia Foundry',
      founderName: 'Nadia Hussain',
      city: 'Birmingham',
      category: 'Jewellery',
      description: 'Recycled sterling silver and brushed vermeil sculptural jewellery cast in Birmingham’s Jewellery Quarter.',
      story: 'Nadia collaborates with third-generation casters to form tactile, quiet statement pieces inspired by modernist sculpture and brutalist concrete.',
      logoText: 'AF',
      coverImage: 'assets/images/cat-models.jpg',
      instagram: '@aureliafoundry',
      website: 'https://aureliafoundry.co.uk',
      status: 'Verified',
      followers: 1530,
      profileViews: 5110,
      collections: ['Cast Forms', 'Brutalist Links'],
      plan: 'Pro Studio (£49/mo)',
      rating: 5.0,
      payoutBalance: 2910
    },
    {
      id: 'd_meridian',
      userId: '',
      slug: 'meridian-knitwear',
      brandName: 'Meridian Knitwear',
      founderName: 'Freya Lindqvist',
      city: 'Manchester',
      category: 'Sustainable fashion',
      description: 'Zero-waste merino and Scottish cashmere knitwear shaped to order in neutral architectural tones.',
      story: 'Every Meridian garment uses 3D seamless whole-garment knitting to cut textile waste below 2%, supporting ethical British spinning heritage.',
      logoText: 'MK',
      coverImage: 'assets/images/cat-stylists.jpg',
      instagram: '@meridianknitwear',
      website: 'https://meridianknitwear.co.uk',
      status: 'Verified',
      followers: 740,
      profileViews: 2210,
      collections: ['Winter Warmth', 'Undyed Archive'],
      plan: 'Growth (£29/mo)',
      rating: 4.8,
      payoutBalance: 980
    },
    {
      id: 'd_solstice',
      userId: '',
      slug: 'maison-solstice',
      brandName: 'Maison Solstice',
      founderName: 'Simone Laurent',
      city: 'London',
      category: 'Occasion wear',
      description: 'Fluid draped silk and linen occasion wear crafted for modern ceremonies and gallery evenings.',
      story: 'An independent East London atelier focused on unhurried couture techniques, bias cutting and timeless neutral silhouettes that move effortlessly.',
      logoText: 'MS',
      coverImage: 'assets/images/event-runway.jpg',
      instagram: '@maisonsolstice.ldn',
      website: 'https://maisonsolstice.co.uk',
      status: 'Pending Verification',
      followers: 420,
      profileViews: 1540,
      collections: ['Evening Study', 'Ceremony 26'],
      plan: 'Starter (£0/mo)',
      rating: 4.7,
      payoutBalance: 640
    }
  ];

  var products = [
    {
      id: 'p_1', designerId: 'd_voss', name: 'Kelham Double-Breasted Wool Coat', category: "Women's fashion",
      price: 385, discountPrice: null, sizes: ['XS', 'S', 'M', 'L', 'XL'], colours: ['Deep Charcoal', 'Black'],
      stock: 14, availability: 'In Stock', shipping: 'Free UK tracked courier (2–3 working days). Studio pickup available in Sheffield.',
      image: 'assets/images/prod-coat.jpg', gallery: ['assets/images/prod-coat.jpg', 'assets/images/cat-designers.jpg'],
      description: 'Cut from 520gsm Yorkshire virgin wool with horn buttons, dropped architectural shoulder and full Bemberg viscose lining.',
      featured: true, trending: true, createdAt: '2026-11-18T10:00:00Z', views: 1240, sales: 32, status: 'Active'
    },
    {
      id: 'p_2', designerId: 'd_meridian', name: 'Undyed Cashmere Ribbed Roll-Neck', category: 'Sustainable fashion',
      price: 220, discountPrice: 185, sizes: ['XS', 'S', 'M', 'L'], colours: ['Warm Ivory', 'Oatmeal'],
      stock: 9, availability: 'In Stock', shipping: 'Ships within 48 hours from Manchester in recyclable garment box.',
      image: 'assets/images/cat-stylists.jpg', gallery: ['assets/images/cat-stylists.jpg'],
      description: 'Spun in Scotland from undyed recycled cashmere fibres. Zero-waste seamless knit with generous funnel neck.',
      featured: true, trending: true, createdAt: '2026-11-24T10:00:00Z', views: 980, sales: 28, status: 'Active'
    },
    {
      id: 'p_3', designerId: 'd_solstice', name: 'Bias-Cut Silk Column Gown', category: 'Occasion wear',
      price: 440, discountPrice: null, sizes: ['XS', 'S', 'M', 'L'], colours: ['Champagne Stone', 'Ivory'],
      stock: 6, availability: 'Limited Run', shipping: 'Made in small batches. Dispatched within 4 working days via Royal Mail Special Delivery.',
      image: 'assets/images/event-runway.jpg', gallery: ['assets/images/event-runway.jpg'],
      description: 'Heavyweight 30-momme mulberry silk cut strictly on the bias for fluid movement and sculptural drape.',
      featured: true, trending: true, createdAt: '2026-12-01T10:00:00Z', views: 870, sales: 14, status: 'Active'
    },
    {
      id: 'p_4', designerId: 'd_saffron', name: 'Digbeth Structured Utility Jacket', category: 'Streetwear',
      price: 245, discountPrice: null, sizes: ['S', 'M', 'L', 'XL'], colours: ['Washed Black', 'Slate'],
      stock: 18, availability: 'In Stock', shipping: 'Dispatched from Birmingham studio in 1–2 working days. Free Digbeth pickup.',
      image: 'assets/images/hero-editorial.jpg', gallery: ['assets/images/hero-editorial.jpg'],
      description: 'Heavy 14oz organic cotton twill chore-utility hybrid featuring concealed placket, bellows pockets and matte black snaps.',
      featured: true, trending: true, createdAt: '2026-12-04T10:00:00Z', views: 1105, sales: 41, status: 'Active'
    },
    {
      id: 'p_5', designerId: 'd_kestrel', name: 'Monolith Structured Leather Tote', category: 'Bags',
      price: 310, discountPrice: 275, sizes: ['One Size'], colours: ['Obsidian Black', 'Espresso'],
      stock: 11, availability: 'In Stock', shipping: 'Packed in organic cotton dust bag. Insured UK courier.',
      image: 'assets/images/cat-designers.jpg', gallery: ['assets/images/cat-designers.jpg'],
      description: 'Full-grain vegetable-tanned leather with hand-painted edges, suede interior laptop sleeve and discreet solid brass feet.',
      featured: true, trending: true, createdAt: '2026-11-12T10:00:00Z', views: 940, sales: 22, status: 'Active'
    },
    {
      id: 'p_6', designerId: 'd_jewellery_q', name: 'Foundry Sculpted Cuff Bracelet', category: 'Jewellery',
      price: 165, discountPrice: null, sizes: ['S/M', 'M/L'], colours: ['Brushed Silver', 'Warm Gold Vermeil'],
      stock: 20, availability: 'In Stock', shipping: 'Hallmarked at the Birmingham Assay Office. Gift-boxed next-day dispatch.',
      image: 'assets/images/cat-models.jpg', gallery: ['assets/images/cat-models.jpg'],
      description: 'Hand-carved wax form cast in recycled 925 sterling silver with soft satin matte finish.',
      featured: true, trending: true, createdAt: '2026-12-02T10:00:00Z', views: 1320, sales: 49, status: 'Active'
    },
    {
      id: 'p_7', designerId: 'd_kestrel', name: 'Saddle-Stitched Ankle Boot', category: 'Footwear',
      price: 295, discountPrice: null, sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'], colours: ['Black Calf'],
      stock: 12, availability: 'In Stock', shipping: 'Free size exchange within 30 days. Tracked UK delivery.',
      image: 'assets/images/prod-coat.jpg', gallery: ['assets/images/prod-coat.jpg'],
      description: 'Goodyear-welted Italian calfskin ankle boot featuring clean squared toe and stacked leather heel.',
      featured: false, trending: true, createdAt: '2026-10-29T10:00:00Z', views: 760, sales: 18, status: 'Active'
    },
    {
      id: 'p_8', designerId: 'd_voss', name: 'Atelier Relaxed Pleated Suit Set', category: "Men's fashion",
      price: 420, discountPrice: null, sizes: ['S', 'M', 'L', 'XL'], colours: ['Warm Oatmeal', 'Charcoal'],
      stock: 8, availability: 'In Stock', shipping: 'Delivered on shaped hanger in breathable cotton garment cover.',
      image: 'assets/images/hero-editorial.jpg', gallery: ['assets/images/hero-editorial.jpg'],
      description: 'Unstructured double-pleat wool trouser paired with softly canvassed single-breasted jacket.',
      featured: true, trending: true, createdAt: '2026-12-07T10:00:00Z', views: 890, sales: 16, status: 'Active'
    },
    {
      id: 'p_9', designerId: 'd_saffron', name: 'Oversized Unisex Gallery Trench', category: 'Unisex clothing',
      price: 335, discountPrice: 289, sizes: ['XS', 'S', 'M', 'L', 'XL'], colours: ['Stone Beige', 'Black'],
      stock: 10, availability: 'In Stock', shipping: 'Free UK tracked courier.',
      image: 'assets/images/hero-editorial.jpg', gallery: ['assets/images/hero-editorial.jpg'],
      description: 'Water-repellent organic gabardine storm trench with elongated lapel and detachable throat latch.',
      featured: false, trending: false, createdAt: '2026-11-05T10:00:00Z', views: 610, sales: 15, status: 'Active'
    },
    {
      id: 'p_10', designerId: 'd_jewellery_q', name: 'Architectural Link Silk Scarf Clasp', category: 'Accessories',
      price: 78, discountPrice: null, sizes: ['One Size'], colours: ['Brushed Silver', 'Brass'],
      stock: 25, availability: 'In Stock', shipping: 'Royal Mail Tracked 24 from Birmingham.',
      image: 'assets/images/cat-models.jpg', gallery: ['assets/images/cat-models.jpg'],
      description: 'Minimalist weighted scarf ring and collar pin crafted to pair with silk squares and wool outerwear.',
      featured: false, trending: false, createdAt: '2026-11-28T10:00:00Z', views: 440, sales: 27, status: 'Active'
    },
    {
      id: 'p_11', designerId: 'd_meridian', name: 'Merino Studio Cardigan', category: 'Sustainable fashion',
      price: 175, discountPrice: null, sizes: ['XS', 'S', 'M', 'L'], colours: ['Ivory', 'Charcoal'],
      stock: 13, availability: 'In Stock', shipping: 'Standard & Express UK courier available.',
      image: 'assets/images/cat-stylists.jpg', gallery: ['assets/images/cat-stylists.jpg'],
      description: 'Mid-weight fine merino button-front cardigan designed for effortless seasonal layering.',
      featured: false, trending: false, createdAt: '2026-10-18T10:00:00Z', views: 520, sales: 19, status: 'Active'
    },
    {
      id: 'p_12', designerId: 'd_voss', name: 'Sheffield Atelier Studio Blazer', category: 'Unisex clothing',
      price: 290, discountPrice: null, sizes: ['XS', 'S', 'M', 'L', 'XL'], colours: ['Black', 'Putty'],
      stock: 7, availability: 'Low Stock', shipping: 'Studio pickup in Sheffield or UK next-day courier.',
      image: 'assets/images/cat-models.jpg', gallery: ['assets/images/cat-models.jpg'],
      description: 'Sharp sculpted asymmetric lapel jacket with concealed hook closure and clean matte finish.',
      featured: false, trending: false, createdAt: '2026-12-09T10:00:00Z', views: 675, sales: 11, status: 'Active'
    }
  ];

  var stylists = [
    {
      id: 's_amara',
      userId: 'u_stylist',
      name: 'Amara Mensah',
      city: 'Birmingham',
      experience: 8,
      specialisation: 'Personal styling',
      categories: ['Personal styling', 'Wardrobe consultation', 'Celebrity and editorial styling', 'Virtual styling'],
      startingPrice: 95,
      rating: 4.9,
      reviewCount: 42,
      status: 'Verified',
      photo: 'assets/images/cat-stylists.jpg',
      portfolio: ['assets/images/cat-stylists.jpg', 'assets/images/prod-coat.jpg', 'assets/images/event-runway.jpg'],
      bio: 'Former London editorial assistant now building quiet, confident wardrobes for creatives, founders and campaign shoots across the Midlands.',
      instagram: '@amaramensah.style',
      timeSlots: ['09:30', '11:00', '13:30', '15:00', '16:30'],
      blockedDates: ['2026-12-28'],
      packages: [
        { id: 'pkg_a1', name: 'Virtual Wardrobe Edit', category: 'Virtual styling', price: 95, duration: '75 min', description: 'Live video review, outfit formula board and curated UK independent shoppable links.' },
        { id: 'pkg_a2', name: 'Full Seasonal Wardrobe Consultation', category: 'Wardrobe consultation', price: 240, duration: '3 hrs', description: 'In-person edit, tailoring checklist and capsule wardrobe blueprint.' },
        { id: 'pkg_a3', name: 'Editorial & Campaign Direction', category: 'Celebrity and editorial styling', price: 480, duration: 'Full Day', description: 'Concept moodboard, look sourcing from MODERA designers and on-set styling.' }
      ]
    },
    {
      id: 's_marcus',
      userId: '',
      name: 'Marcus Bennett',
      city: 'Sheffield',
      experience: 11,
      specialisation: 'Corporate styling',
      categories: ['Corporate styling', 'Personal shopping assistance', 'Personal styling'],
      startingPrice: 120,
      rating: 4.8,
      reviewCount: 29,
      status: 'Verified',
      photo: 'assets/images/cat-community.jpg',
      portfolio: ['assets/images/hero-editorial.jpg', 'assets/images/hero-editorial.jpg'],
      bio: 'Menswear and executive image consultant helping architects, lawyers and creatives refine modern British tailoring without stiffness.',
      instagram: '@marcusbennettstyling',
      timeSlots: ['10:00', '12:00', '14:00', '16:00'],
      blockedDates: [],
      packages: [
        { id: 'pkg_m1', name: 'Executive Presence Audit', category: 'Corporate styling', price: 120, duration: '90 min', description: 'Precision tailoring assessment and key investment recommendations.' },
        { id: 'pkg_m2', name: 'Personal Shopping Day (Sheffield / Leeds)', category: 'Personal shopping assistance', price: 320, duration: '4 hrs', description: 'Guided independent boutique & atelier tour with pre-pulled looks.' }
      ]
    },
    {
      id: 's_sophie',
      userId: '',
      name: 'Sophie Al-Mansoor',
      city: 'Birmingham',
      experience: 6,
      specialisation: 'Wedding styling',
      categories: ['Wedding styling', 'Event styling', 'Personal shopping assistance'],
      startingPrice: 145,
      rating: 5.0,
      reviewCount: 31,
      status: 'Verified',
      photo: 'assets/images/cat-stylists.jpg',
      portfolio: ['assets/images/event-runway.jpg', 'assets/images/cat-models.jpg'],
      bio: 'Specialising in contemporary bridal, evening and cultural celebration styling with independent UK ateliers.',
      instagram: '@sophie.atelierstyle',
      timeSlots: ['09:00', '11:30', '14:30', '17:00'],
      blockedDates: [],
      packages: [
        { id: 'pkg_s1', name: 'Event & Red Carpet Look', category: 'Event styling', price: 145, duration: '2 hrs', description: 'End-to-end look, jewellery and footwear curation for galas and launches.' },
        { id: 'pkg_s2', name: 'Modern Bridal Styling Suite', category: 'Wedding styling', price: 550, duration: 'Multi-session', description: 'Designer introductions, fittings accompaniment and wedding-party styling.' }
      ]
    },
    {
      id: 's_leah',
      userId: '',
      name: 'Leah Whitaker',
      city: 'Manchester',
      experience: 7,
      specialisation: 'Celebrity and editorial styling',
      categories: ['Celebrity and editorial styling', 'Virtual styling', 'Event styling'],
      startingPrice: 110,
      rating: 4.9,
      reviewCount: 19,
      status: 'Verified',
      photo: 'assets/images/cat-community.jpg',
      portfolio: ['assets/images/hero-editorial.jpg', 'assets/images/event-runway.jpg'],
      bio: 'Lookbook, music video and press tour stylist bridging northern underground designers with international editorial standards.',
      instagram: '@leahwhitaker.studio',
      timeSlots: ['10:00', '13:00', '15:30'],
      blockedDates: [],
      packages: [
        { id: 'pkg_l1', name: 'Virtual Campaign Consultation', category: 'Virtual styling', price: 110, duration: '60 min', description: 'Creative direction review and silhouette deck for upcoming shoots.' },
        { id: 'pkg_l2', name: 'Full Lookbook Styling Package', category: 'Celebrity and editorial styling', price: 420, duration: 'Full Day', description: 'Pulling independent pieces, fitting notes and on-set creative support.' }
      ]
    }
  ];

  var models = [
    {
      id: 'm_priya',
      userId: 'u_model',
      name: 'Priya Nair',
      professionalName: 'Priya Nair',
      city: 'Sheffield',
      categories: ['Editorial modelling', 'Runway modelling', 'Fashion modelling'],
      specialisation: 'Editorial modelling',
      height: '176 cm / 5\'9"',
      clothingSize: 'UK 8',
      measurements: '84 / 62 / 90 cm',
      experience: '4 years — Sheffield Fashion Showcase, print editorials & lookbooks.',
      availability: 'Available',
      verified: true,
      profileViews: 1940,
      photo: 'assets/images/cat-models.jpg',
      portfolio: ['assets/images/cat-models.jpg', 'assets/images/prod-coat.jpg', 'assets/images/event-runway.jpg'],
      instagram: '@priyanair.mod',
      bio: 'Sculptural movement and poised editorial presence. Experienced in studio lookbooks, outerwear campaigns and live runway.',
      privacy: { showHeight: true, showSizes: true, showMeasurements: true, showCity: true, showInstagram: true }
    },
    {
      id: 'm_chloe',
      userId: '',
      name: 'Chloe Adeyemi',
      professionalName: 'Chloe A.',
      city: 'Birmingham',
      categories: ['Commercial modelling', 'Lifestyle modelling', 'E-commerce modelling'],
      specialisation: 'Commercial modelling',
      height: '174 cm / 5\'8.5"',
      clothingSize: 'UK 10',
      measurements: '88 / 68 / 96 cm',
      experience: '3 years — Jewellery Quarter campaigns, e-commerce & lifestyle shoots.',
      availability: 'Available',
      verified: true,
      profileViews: 1480,
      photo: 'assets/images/prod-coat.jpg',
      portfolio: ['assets/images/prod-coat.jpg', 'assets/images/cat-stylists.jpg'],
      instagram: '@chloeadeyemi.uk',
      bio: 'Warm commercial energy and crisp product framing for contemporary womenswear, knitwear and jewellery brands.',
      privacy: { showHeight: true, showSizes: true, showMeasurements: false, showCity: true, showInstagram: true }
    },
    {
      id: 'm_tobi',
      userId: '',
      name: 'Tobi Okafor',
      professionalName: 'Tobi Okafor',
      city: 'Birmingham',
      categories: ['Runway modelling', 'Editorial modelling', 'Promotional modelling'],
      specialisation: 'Runway modelling',
      height: '188 cm / 6\'2"',
      clothingSize: 'M / 38R',
      measurements: '96 / 79 / 95 cm',
      experience: '5 years — AW25 Birmingham Runway, menswear lookbooks & streetwear launches.',
      availability: 'Limited',
      verified: true,
      profileViews: 2110,
      photo: 'assets/images/hero-editorial.jpg',
      portfolio: ['assets/images/hero-editorial.jpg', 'assets/images/hero-editorial.jpg', 'assets/images/hero-editorial.jpg'],
      instagram: '@tobi.okafor',
      bio: 'Strong silhouette walk for contemporary menswear, unisex tailoring and heritage outerwear shows.',
      privacy: { showHeight: true, showSizes: true, showMeasurements: true, showCity: true, showInstagram: true }
    },
    {
      id: 'm_mei',
      userId: '',
      name: 'Mei-Ling Zhou',
      professionalName: 'Mei Zhou',
      city: 'Sheffield',
      categories: ['Fashion modelling', 'E-commerce modelling', 'Editorial modelling'],
      specialisation: 'Fashion modelling',
      height: '172 cm / 5\'7.5"',
      clothingSize: 'UK 6',
      measurements: '80 / 60 / 87 cm',
      experience: '2 years — Studio accessories, sustainable knitwear & art direction projects.',
      availability: 'Available',
      verified: true,
      profileViews: 1120,
      photo: 'assets/images/event-runway.jpg',
      portfolio: ['assets/images/event-runway.jpg', 'assets/images/hero-editorial.jpg'],
      instagram: '@meizhou.editorial',
      bio: 'Calm editorial minimalism ideal for independent luxury, silk occasion wear and art-led studio shoots.',
      privacy: { showHeight: true, showSizes: true, showMeasurements: false, showCity: true, showInstagram: true }
    }
  ];

  var castings = [
    {
      id: 'c_1',
      title: 'AW26 Kelham Island Lookbook & Campaign Shoot',
      brandName: 'Atelier Voss',
      designerId: 'd_voss',
      ownerUserId: 'u_designer',
      location: 'Sheffield',
      dates: '18–19 Feb 2027',
      category: 'Editorial modelling',
      experience: '1+ year studio or editorial experience',
      requirements: 'Confident with structured outerwear; calm natural expression. Sizes UK 6–12 & S–L welcome.',
      compensation: '£350/day + lunch & travel within Yorkshire',
      deadline: '2027-01-31',
      instructions: 'Attach portfolio link and confirm availability for both shoot days in Sheffield.',
      status: 'Open',
      verified: true,
      createdAt: '2026-12-10T09:00:00Z'
    },
    {
      id: 'c_2',
      title: 'Digbeth Streetwear Capsule — E-commerce & Street Casting',
      brandName: 'Saffron & Forge',
      designerId: 'd_saffron',
      ownerUserId: 'u_designer_bhm',
      location: 'Birmingham',
      dates: '6 Mar 2027',
      category: 'Commercial modelling',
      experience: 'Open to emerging and experienced talent',
      requirements: 'All genders welcome. Authentic street movement for outerwear and utility sets.',
      compensation: '£280/day + selected capsule piece',
      deadline: '2027-02-15',
      instructions: 'Include two natural daylight photos and clothing size.',
      status: 'Open',
      verified: true,
      createdAt: '2026-12-14T11:30:00Z'
    },
    {
      id: 'c_3',
      title: 'MODERA Spring/Summer Runway Showcase — Open Casting',
      brandName: 'MODERA Events',
      designerId: '',
      ownerUserId: 'u_admin',
      location: 'Sheffield',
      dates: '17 Apr 2027',
      category: 'Runway modelling',
      experience: 'Strong confident catwalk; fittings on 16 Apr',
      requirements: 'Minimum height 5\'7" preferred; diverse ages, backgrounds and silhouettes encouraged.',
      compensation: '£400 show fee + official backstage photography',
      deadline: '2027-03-10',
      instructions: 'Apply with a 30-second walk clip link or runway portfolio.',
      status: 'Open',
      verified: true,
      createdAt: '2026-12-18T14:00:00Z'
    }
  ];

  var communityPosts = [
    {
      id: 'post_1',
      authorId: 'u_designer',
      authorName: 'Clara Voss',
      authorRole: 'Designer · Atelier Voss',
      city: 'Sheffield',
      category: 'Collaboration',
      title: 'Looking for a professional model & fashion stylist for an upcoming collection shoot in Sheffield',
      body: 'We are shooting our AW26 Steel & Wool capsule in Kelham Island this February. Seeking one editorial model and one stylist interested in tonal Yorkshire wool tailoring. Paid day rate + full press credits.',
      tags: ['Sheffield', 'Editorial', 'Paid'],
      createdAt: '2026-12-20T10:15:00Z',
      interestedUserIds: ['u_model'],
      savedByUserIds: ['u_stylist']
    },
    {
      id: 'post_2',
      authorId: 'u_stylist',
      authorName: 'Amara Mensah',
      authorRole: 'Stylist',
      city: 'Birmingham',
      category: 'Availability',
      title: 'Available for fashion editorial and personal styling collaborations in Birmingham',
      body: 'Opening two February test-shoot slots in Digbeth / Jewellery Quarter alongside independent jewellery and menswear designers. Also accepting private virtual wardrobe consultations nationwide.',
      tags: ['Birmingham', 'Styling', 'Editorial'],
      createdAt: '2026-12-21T14:40:00Z',
      interestedUserIds: ['u_designer_bhm'],
      savedByUserIds: []
    },
    {
      id: 'post_3',
      authorId: 'u_designer_bhm',
      authorName: 'Dev Patel',
      authorRole: 'Designer · Saffron & Forge',
      city: 'Birmingham',
      category: 'Photography',
      title: 'Seeking independent fashion photographer for architectural night-shoot lookbook',
      body: 'Planning a medium-format twilight campaign outside the Custard Factory. Looking for someone with moody film lighting experience. Budget allocated.',
      tags: ['Birmingham', 'Photography', 'Campaign'],
      createdAt: '2026-12-22T09:05:00Z',
      interestedUserIds: [],
      savedByUserIds: []
    },
    {
      id: 'post_4',
      authorId: 'u_model',
      authorName: 'Priya Nair',
      authorRole: 'Model',
      city: 'Sheffield',
      category: 'Discussion',
      title: 'How are independent UK brands approaching sustainable sampling ahead of SS27?',
      body: 'Curious to hear from fellow Sheffield and Manchester designers about digital draping vs. low-run studio samples for runway previews.',
      tags: ['Sustainability', 'Discussion', 'UK Fashion'],
      createdAt: '2026-12-23T16:20:00Z',
      interestedUserIds: ['u_designer'],
      savedByUserIds: []
    }
  ];

  var events = [
    {
      id: 'ev_1',
      title: 'MODERA Autumn/Winter Runway Showcase — Sheffield',
      type: 'Runway Exhibition',
      city: 'Sheffield',
      venue: 'Kelham Island Foundry Hall, Sheffield S3 8RY',
      date: '2027-04-17',
      time: '18:30 – 22:30',
      image: 'assets/images/event-runway.jpg',
      status: 'Upcoming',
      sponsors: ['Yorkshire Wool Collective', 'Kelham Roasters', 'MODERA Studio'],
      description: 'Our bi-annual flagship runway showcase celebrating twelve independent designers from South Yorkshire, the Midlands and beyond, followed by a private buyer & press salon.',
      tiers: [
        { id: 't_1a', name: 'General Admission', price: 28, capacity: 180, sold: 94 },
        { id: 't_1b', name: 'Front Row Reserve', price: 65, capacity: 40, sold: 27 },
        { id: 't_1c', name: 'VIP Backstage & Afterparty', price: 115, capacity: 25, sold: 14 }
      ]
    },
    {
      id: 'ev_2',
      title: 'Birmingham Independent Makers Salon & Networking Evening',
      type: 'Networking Event',
      city: 'Birmingham',
      venue: 'The Courtyard Gallery, Custard Factory, Digbeth B9 4AA',
      date: '2027-02-26',
      time: '18:00 – 21:00',
      image: 'assets/images/cat-community.jpg',
      status: 'Upcoming',
      sponsors: ['Digbeth Creative Trust', 'Aurelia Foundry'],
      description: 'An intimate evening uniting stylists, designers, jewellers, photographers and models for portfolio speed-networking, panel talks and curated pop-up racks.',
      tiers: [
        { id: 't_2a', name: 'Community Pass', price: 15, capacity: 120, sold: 62 },
        { id: 't_2b', name: 'Designer Table Pass', price: 45, capacity: 20, sold: 13 }
      ]
    },
    {
      id: 'ev_3',
      title: 'Sustainable Tailoring & Zero-Waste Pattern Workshop',
      type: 'Workshop',
      city: 'Sheffield',
      venue: 'Atelier Voss Studio, Alma Street, Sheffield S3 8SA',
      date: '2027-03-14',
      time: '11:00 – 15:30',
      image: 'assets/images/cat-designers.jpg',
      status: 'Upcoming',
      sponsors: ['Atelier Voss', 'Meridian Knitwear'],
      description: 'Hands-on studio workshop exploring zero-waste block cutting, Yorkshire wool grading and garment longevity for emerging designers.',
      tiers: [
        { id: 't_3a', name: 'Workshop Seat', price: 55, capacity: 16, sold: 11 }
      ]
    },
    {
      id: 'ev_4',
      title: 'MODERA Birmingham Inaugural Runway — Archive',
      type: 'Fashion Show',
      city: 'Birmingham',
      venue: 'Grand Works Hall, Jewellery Quarter',
      date: '2026-09-19',
      time: '19:00 – 22:00',
      image: 'assets/images/hero-editorial.jpg',
      status: 'Past',
      sponsors: ['MODERA UK', 'Midlands Arts Council'],
      description: 'Eight emerging Birmingham designers premiered capsule collections to a sold-out audience of 240 buyers, stylists and fashion press.',
      tiers: []
    }
  ];

  var orders = [
    {
      id: 'ORD-26018',
      userId: 'u_customer',
      customerName: 'Hannah Osei',
      customerEmail: 'hannah@example.co.uk',
      createdAt: '2026-12-08T13:45:00Z',
      status: 'Delivered',
      deliveryMethod: 'Standard UK Courier (£4.95)',
      shippingFee: 4.95,
      address: { name: 'Hannah Osei', line1: '42 Abbeydale Road', city: 'Sheffield', postcode: 'S7 1FS' },
      items: [
        { productId: 'p_1', designerId: 'd_voss', name: 'Kelham Double-Breasted Wool Coat', size: 'M', colour: 'Deep Charcoal', qty: 1, price: 385, image: 'assets/images/prod-coat.jpg' }
      ],
      subtotal: 385,
      total: 389.95,
      trackingStep: 4,
      refundReason: ''
    },
    {
      id: 'ORD-26029',
      userId: 'u_customer',
      customerName: 'Hannah Osei',
      customerEmail: 'hannah@example.co.uk',
      createdAt: '2026-12-21T10:15:00Z',
      status: 'Processing',
      deliveryMethod: 'Express Next Day (£9.95)',
      shippingFee: 9.95,
      address: { name: 'Hannah Osei', line1: '42 Abbeydale Road', city: 'Sheffield', postcode: 'S7 1FS' },
      items: [
        { productId: 'p_6', designerId: 'd_jewellery_q', name: 'Foundry Sculpted Cuff Bracelet', size: 'S/M', colour: 'Brushed Silver', qty: 1, price: 165, image: 'assets/images/cat-models.jpg' }
      ],
      subtotal: 165,
      total: 174.95,
      trackingStep: 1,
      refundReason: ''
    }
  ];

  var bookings = [
    {
      id: 'BKG-1041',
      stylistId: 's_amara',
      stylistName: 'Amara Mensah',
      customerId: 'u_customer',
      customerName: 'Hannah Osei',
      serviceId: 'pkg_a1',
      serviceName: 'Virtual Wardrobe Edit',
      category: 'Virtual styling',
      date: '2027-01-12',
      timeSlot: '11:00',
      mode: 'Virtual',
      price: 95,
      notes: 'Preparing a cohesive winter capsule around neutral coats and knitwear.',
      status: 'Confirmed',
      createdAt: '2026-12-18T15:00:00Z'
    },
    {
      id: 'BKG-1028',
      stylistId: 's_amara',
      stylistName: 'Amara Mensah',
      customerId: 'u_customer',
      customerName: 'Hannah Osei',
      serviceId: 'pkg_a2',
      serviceName: 'Full Seasonal Wardrobe Consultation',
      category: 'Wardrobe consultation',
      date: '2026-11-22',
      timeSlot: '13:30',
      mode: 'In-person',
      price: 240,
      notes: 'Autumn tailoring review in Birmingham.',
      status: 'Completed',
      createdAt: '2026-11-05T11:10:00Z'
    }
  ];

  var tickets = [
    {
      id: 'TCK-8821',
      eventId: 'ev_1',
      eventTitle: 'MODERA Autumn/Winter Runway Showcase — Sheffield',
      userId: 'u_customer',
      holderName: 'Hannah Osei',
      tierName: 'Front Row Reserve',
      qty: 1,
      total: 65,
      code: 'MDR-SHF-FR-8821',
      venue: 'Kelham Island Foundry Hall, Sheffield S3 8RY',
      date: '2027-04-17',
      time: '18:30 – 22:30',
      status: 'Confirmed'
    }
  ];

  var reviews = [
    { id: 'rv_1', targetType: 'product', targetId: 'p_1', authorId: 'u_customer', authorName: 'Hannah Osei', rating: 5, comment: 'Extraordinary drape and heavyweight Yorkshire wool. Fits effortlessly over thick knitwear.', createdAt: '2026-12-14T09:00:00Z' },
    { id: 'rv_2', targetType: 'designer', targetId: 'd_voss', authorId: 'u_customer', authorName: 'Hannah Osei', rating: 5, comment: 'Impeccable finishing and thoughtful communication from Clara’s Sheffield studio.', createdAt: '2026-12-15T10:00:00Z' },
    { id: 'rv_3', targetType: 'stylist', targetId: 's_amara', authorId: 'u_customer', authorName: 'Hannah Osei', rating: 5, comment: 'Amara completely transformed how I wear my existing pieces and introduced me to three brilliant UK labels.', createdAt: '2026-11-26T18:00:00Z' }
  ];

  var messages = [
    {
      id: 'msg_1',
      threadId: 'u_customer__u_designer',
      fromId: 'u_customer',
      toId: 'u_designer',
      text: 'Hi Clara, will the Kelham wool coat be restocked in size S before February?',
      createdAt: '2026-12-20T14:20:00Z'
    },
    {
      id: 'msg_2',
      threadId: 'u_customer__u_designer',
      fromId: 'u_designer',
      toId: 'u_customer',
      text: 'Hi Hannah! Yes, our next small run leaves the cutting table on 14 January — I can reserve one for you in Sheffield if you wish.',
      createdAt: '2026-12-20T15:05:00Z'
    },
    {
      id: 'msg_3',
      threadId: 'u_designer__u_model',
      fromId: 'u_designer',
      toId: 'u_model',
      text: 'Hi Priya, would love to confirm you for the AW26 Kelham Island lookbook fitting next month!',
      createdAt: '2026-12-22T11:30:00Z'
    }
  ];

  var notifications = [
    { id: 'n_1', userId: 'u_customer', title: 'Booking Confirmed', body: 'Virtual Wardrobe Edit with Amara Mensah on 12 Jan 2027 at 11:00.', read: false, createdAt: '2026-12-18T15:01:00Z', link: '#/dashboard' },
    { id: 'n_2', userId: 'u_customer', title: 'Order Processing', body: 'ORD-26029 from Aurelia Foundry is being prepared for Express dispatch.', read: false, createdAt: '2026-12-21T10:16:00Z', link: '#/dashboard' },
    { id: 'n_3', userId: 'u_designer', title: 'New Interest in Collaboration', body: 'Priya Nair expressed interest in your Sheffield collection shoot post.', read: false, createdAt: '2026-12-20T12:00:00Z', link: '#/community' },
    { id: 'n_4', userId: 'u_admin', title: 'Verification Queue', body: 'Maison Solstice (London) is awaiting designer storefront verification.', read: false, createdAt: '2026-12-22T09:00:00Z', link: '#/admin' }
  ];

  var applications = [
    {
      id: 'app_1',
      castingId: 'c_1',
      castingTitle: 'AW26 Kelham Island Lookbook & Campaign Shoot',
      modelId: 'm_priya',
      modelUserId: 'u_model',
      modelName: 'Priya Nair',
      portfolioLink: 'https://instagram.com/priyanair.mod',
      note: 'Available both 18–19 Feb in Sheffield. Huge fan of Atelier Voss tailoring!',
      status: 'Shortlisted',
      createdAt: '2026-12-19T13:15:00Z'
    }
  ];

  var invitations = [
    {
      id: 'inv_1',
      modelId: 'm_priya',
      fromUserId: 'u_designer',
      fromName: 'Atelier Voss (Clara Voss)',
      project: 'AW26 Kelham Island Lookbook',
      location: 'Sheffield',
      date: '2027-02-18',
      fee: '£350/day',
      status: 'Pending',
      createdAt: '2026-12-22T11:32:00Z'
    }
  ];

  var eventApplications = [
    {
      id: 'ea_1',
      eventId: 'ev_1',
      eventTitle: 'MODERA Autumn/Winter Runway Showcase — Sheffield',
      applicantUserId: 'u_designer',
      applicantName: 'Atelier Voss',
      type: 'Designer Showcase',
      email: 'clara@ateliervoss.co.uk',
      notes: 'Applying with 10 AW26 architectural wool looks for the flagship runway slot.',
      status: 'Pending Review',
      createdAt: '2026-12-19T10:00:00Z'
    }
  ];

  var roleRequests = [
    {
      id: 'rr_1',
      userId: 'u_designer',
      userName: 'Clara Voss',
      requestedRole: 'stylist',
      reason: 'Expanding studio offering to include private tailoring & wardrobe consultations in Sheffield.',
      status: 'Pending Review',
      createdAt: '2026-12-21T16:00:00Z'
    }
  ];

  var reports = [
    {
      id: 'rep_1',
      reporterId: 'u_model',
      reporterName: 'Priya Nair',
      targetType: 'Casting',
      targetId: 'c_unverified_sample',
      targetLabel: 'Unverified unpaid street shoot listing (external DM)',
      reason: 'Asked applicants to pay a refundable registration fee off-platform.',
      status: 'Open',
      createdAt: '2026-12-22T17:45:00Z'
    }
  ];

  var deletionRequests = [];

  var newsletterSubscribers = ['editor@yorkshirestyle.co.uk'];

  return {
    version: 1,
    cities: cities,
    productCategories: productCategories,
    stylingCategories: stylingCategories,
    modellingCategories: modellingCategories,
    users: users,
    designers: designers,
    products: products,
    stylists: stylists,
    models: models,
    castings: castings,
    communityPosts: communityPosts,
    events: events,
    orders: orders,
    bookings: bookings,
    tickets: tickets,
    reviews: reviews,
    messages: messages,
    notifications: notifications,
    applications: applications,
    invitations: invitations,
    eventApplications: eventApplications,
    roleRequests: roleRequests,
    reports: reports,
    deletionRequests: deletionRequests,
    newsletterSubscribers: newsletterSubscribers,
    sessionUserId: null,
    cart: [],
    wishlist: ['p_2', 'p_6'],
    followedDesignerIds: ['d_voss'],
    savedStylistIds: ['s_amara'],
    savedModelIds: ['m_priya'],
    settings: {
      commissionPct: 12,
      platformFeeGbp: 0,
      activeCities: ['Sheffield', 'Birmingham'],
      maintenanceMode: false
    }
  };
})();
