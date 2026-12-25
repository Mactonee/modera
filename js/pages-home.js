/* MODERA Unique Editorial Homepage (11 sections) + Discover, About & Support */
window.ModeraHomePages = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var C = window.ModeraUI;
  var selectedCity = 'Sheffield';
  var trendingFilter = 'all';

  function filterTrending(list, mode) {
    if (mode === 'outerwear') return list.filter(function (p) { return ["Women's fashion", "Men's fashion", 'Unisex clothing'].indexOf(p.category) !== -1; });
    if (mode === 'street') return list.filter(function (p) { return ['Streetwear', 'Sustainable fashion', 'Occasion wear'].indexOf(p.category) !== -1; });
    if (mode === 'objects') return list.filter(function (p) { return ['Bags', 'Jewellery', 'Footwear', 'Accessories'].indexOf(p.category) !== -1; });
    return list;
  }

  function renderHome() {
    var st = S.getState();
    var featuredDesigners = st.designers.slice(0, 4);
    var allActive = st.products.filter(function (p) { return p.status === 'Active'; });
    var trendingProducts = filterTrending(allActive, trendingFilter).slice(0, 4);
    var stylists = st.stylists.slice(0, 4);
    var models = st.models.slice(0, 4);
    var upcomingEvents = st.events.filter(function (e) { return e.status === 'Upcoming'; }).slice(0, 3);
    var collabPreview = st.communityPosts.slice(0, 2);

    var marqueeItems = [
      'Sheffield Live Hub', 'Birmingham Live Hub', 'Independent Designers',
      'Personal & Editorial Styling', 'Verified Model Directory', 'Runway Showcases',
      'Manchester Expanding', 'London Expanding', 'Leeds & Bristol Roadmap'
    ];
    var marqueeHtml = marqueeItems.concat(marqueeItems).map(function (t) {
      return '<span>' + t + '</span><span class="star">✦</span>';
    }).join('');

    return '' +
      /* 01: Asymmetric Split Editorial Campaign Hero */
      '<section class="editorial-hero">' +
        '<div class="hero-split">' +
          '<div class="hero-editorial-left">' +
            '<div class="hero-issue-row">' +
              '<span><span class="hero-live-dot"></span>UK Ecosystem Live</span>' +
              '<span>Issue 01 · AW26/SS27</span>' +
            '</div>' +
            '<div>' +
              '<span class="eyebrow">Discover · Connect · Create</span>' +
              '<h1 class="hero-headline">Fashion finds <em class="serif-italic">its people.</em></h1>' +
              '<p class="hero-lead">Discover independent designers, connect with creative talent and experience a new way to explore fashion. Shop unique collections, find your personal stylist and become part of a growing UK fashion community.</p>' +
              '<div class="hero-ctas">' +
                '<a href="#/discover" class="btn btn-primary">Explore MODERA &rarr;</a>' +
                '<button class="btn btn-outline" data-action="open-register" data-role="customer">Join the Community</button>' +
              '</div>' +
            '</div>' +
            '<div class="hero-metrics-strip">' +
              '<div><div class="hero-metric-num">' + st.designers.length + '</div><div class="hero-metric-label">Independent Brands</div></div>' +
              '<div><div class="hero-metric-num">' + allActive.length + '</div><div class="hero-metric-label">Curated Pieces</div></div>' +
              '<div><div class="hero-metric-num">' + st.stylists.length + '</div><div class="hero-metric-label">Bookable Stylists</div></div>' +
              '<div><div class="hero-metric-num">2 → 8</div><div class="hero-metric-label">UK City Hubs</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-editorial-right">' +
            '<img src="assets/images/hero-editorial.jpg" alt="MODERA editorial campaign" class="hero-campaign-img" />' +
            '<div class="hero-right-scrim"></div>' +
            '<div class="hero-coord-stamp">53.38° N Sheffield · 52.48° N Birmingham</div>' +
            '<div class="hero-floating-card">' +
              '<div>' +
                '<div class="text-xs" style="letter-spacing:.16em;text-transform:uppercase;color:#D6C4AC">Featured Atelier</div>' +
                '<div class="font-serif" style="font-size:1.45rem;margin-top:2px">Atelier Voss — AW26 Steel &amp; Wool</div>' +
              '</div>' +
              '<a href="#/designers/atelier-voss" class="btn btn-ivory btn-xs">View Storefront</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* Marquee Editorial Ribbon */
      '<div class="marquee-band" aria-hidden="true"><div class="marquee-track">' + marqueeHtml + '</div></div>' +

      /* 02: Asymmetric Magazine Spread — Discover the MODERA experience */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 01</span><span class="eyebrow">Four Interconnected Pillars</span></div>' +
              '<h2 class="section-title">Discover the <em class="serif-italic">MODERA</em> experience</h2>' +
            '</div>' +
            '<p class="section-subtitle">An editorial-grade marketplace paired with professional booking calendars, casting tools and creative networking.</p>' +
          '</div>' +
          '<div class="editorial-spread">' +
            '<article class="spread-card feature">' +
              '<div class="spread-media"><span class="spread-index">01 / DESIGNERS</span><img src="assets/images/cat-designers.jpg" alt="Independent Designers" loading="lazy" /></div>' +
              '<div class="spread-body">' +
                '<h3>Independent Designers</h3>' +
                '<p>Launch unique digital storefronts, sell numbered collections in GBP, manage UK fulfilment and reach audiences well beyond your local city.</p>' +
                '<a href="#/designers" class="btn-link mt-2">Explore Storefronts &rarr;</a>' +
              '</div>' +
            '</article>' +
            '<article class="spread-card">' +
              '<div class="spread-media"><span class="spread-index">02 / STYLISTS</span><img src="assets/images/cat-stylists.jpg" alt="Professional Stylists" loading="lazy" /></div>' +
              '<div class="spread-body">' +
                '<h3>Professional Stylists</h3>' +
                '<p>Compare packages, inspect real client ratings and book virtual or in-person consultations without double-booking.</p>' +
                '<a href="#/stylists" class="btn-link mt-1">Find Your Stylist &rarr;</a>' +
              '</div>' +
            '</article>' +
            '<article class="spread-card">' +
              '<div class="spread-media"><span class="spread-index">03 / MODELS</span><img src="assets/images/cat-models.jpg" alt="Fashion Models" loading="lazy" /></div>' +
              '<div class="spread-body">' +
                '<h3>Fashion Models</h3>' +
                '<p>Verified portfolios with granular privacy controls, direct collaboration invitations and safe casting calls.</p>' +
                '<a href="#/models" class="btn-link mt-1">Browse Talent &rarr;</a>' +
              '</div>' +
            '</article>' +
            '<article class="spread-card" style="grid-column: span 2">' +
              '<div class="spread-media" style="aspect-ratio:21/8"><span class="spread-index">04 / COMMUNITY</span><img src="assets/images/cat-community.jpg" alt="Fashion Community" loading="lazy" /></div>' +
              '<div class="spread-body">' +
                '<h3>Fashion Community &amp; Collaboration Hub</h3>' +
                '<p>Publish editorial briefs, discover local photographers, message creatives directly and co-produce UK campaigns.</p>' +
                '<a href="#/community" class="btn-link mt-1">Enter Collaboration Hub &rarr;</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 03: Featured designers */
      '<section class="section section-ivory">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 02</span><span class="eyebrow">Meet the People Behind the Style</span></div>' +
              '<h2 class="section-title">Featured <em class="serif-italic">designers</em></h2>' +
            '</div>' +
            '<a href="#/designers" class="btn btn-outline btn-sm">All Storefronts &rarr;</a>' +
          '</div>' +
          '<div class="grid-4">' + featuredDesigners.map(C.designerCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      /* 04: Trending collections with instant filter pills */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 03</span><span class="eyebrow">Discover Independent Fashion</span></div>' +
              '<h2 class="section-title">Trending <em class="serif-italic">collections</em></h2>' +
            '</div>' +
            '<div class="filter-pills" id="home-trending-tabs">' +
              '<button class="filter-pill' + (trendingFilter === 'all' ? ' active' : '') + '" data-trend="all">All Pieces</button>' +
              '<button class="filter-pill' + (trendingFilter === 'outerwear' ? ' active' : '') + '" data-trend="outerwear">Tailoring</button>' +
              '<button class="filter-pill' + (trendingFilter === 'street' ? ' active' : '') + '" data-trend="street">Street &amp; Knit</button>' +
              '<button class="filter-pill' + (trendingFilter === 'objects' ? ' active' : '') + '" data-trend="objects">Objects</button>' +
            '</div>' +
          '</div>' +
          '<div class="grid-4" id="home-trending-grid">' + trendingProducts.map(C.productCard).join('') + '</div>' +
          '<div class="text-center mt-8"><a href="#/shop" class="btn btn-outline btn-sm">Explore Full Marketplace (' + allActive.length + ' Pieces) &rarr;</a></div>' +
        '</div>' +
      '</section>' +

      /* 05: Find your stylist */
      '<section class="section section-ivory">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 04</span><span class="eyebrow">Personal &amp; Editorial Services</span></div>' +
              '<h2 class="section-title">Find your <em class="serif-italic">stylist</em></h2>' +
            '</div>' +
            '<a href="#/stylists" class="btn btn-outline btn-sm">Compare All Stylists &rarr;</a>' +
          '</div>' +
          '<div class="grid-4">' + stylists.map(C.stylistCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      /* 06: Discover fashion models */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 05</span><span class="eyebrow">Verified Talent Directory</span></div>' +
              '<h2 class="section-title">Discover fashion <em class="serif-italic">models</em></h2>' +
            '</div>' +
            '<a href="#/models" class="btn btn-outline btn-sm">Directory &amp; Castings &rarr;</a>' +
          '</div>' +
          '<div class="grid-4">' + models.map(C.modelCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      /* 07: Fashion in your city */
      '<section class="section section-ivory" id="city-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 06</span><span class="eyebrow">Where Fashion Talent Connects</span></div>' +
              '<h2 class="section-title">Fashion in <em class="serif-italic">your city</em></h2>' +
              '<p class="section-subtitle">Explore live hubs in Sheffield and Birmingham, plus our expanding national network across the UK.</p>' +
            '</div>' +
            '<div style="min-width:250px">' +
              '<input type="search" class="input" id="home-city-filter" placeholder="Search UK cities…" aria-label="Search UK cities" />' +
            '</div>' +
          '</div>' +
          '<div class="city-pills" id="home-city-pills">' +
            st.cities.map(function (c) {
              return '<button class="city-pill' + (c.name === selectedCity ? ' active' : '') + '" data-city="' + U.esc(c.name) + '">' + U.esc(c.name) + (c.status === 'Live Hub' ? ' ●' : '') + '</button>';
            }).join('') +
          '</div>' +
          '<div id="home-city-panel">' + C.citySpotlightContent(selectedCity) + '</div>' +
        '</div>' +
      '</section>' +

      /* 08: Community and collaboration */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="collab-banner">' +
            '<div class="collab-banner-media">' +
              '<img src="assets/images/cat-community.jpg" alt="Independent UK fashion professionals collaborating" loading="lazy" />' +
            '</div>' +
            '<div class="collab-banner-content">' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 07</span><span class="eyebrow">Collaboration Hub</span></div>' +
              '<h2 class="section-title">Great fashion is created <em class="serif-italic">together.</em></h2>' +
              '<p class="text-charcoal">Connect designers with editorial stylists, models and photographers across the UK. Publish project calls, manage casting applications and message creatives directly.</p>' +
              '<div class="flex flex-col gap-3 mt-2">' +
                collabPreview.map(function (p) {
                  return '<div class="collab-quote-item">' +
                    '<div class="text-xs text-muted">' + U.esc(p.category) + ' · ' + U.esc(p.city) + '</div>' +
                    '<div class="text-sm fw-500 mt-1">' + U.esc(p.title) + '</div>' +
                  '</div>';
                }).join('') +
              '</div>' +
              '<div class="mt-3"><a href="#/community" class="btn btn-primary">Explore Opportunities &rarr;</a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 09: Noir Runway Cinema Band — MODERA Events */
      '<section class="section section-cinema">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index" style="border-color:rgba(245,241,233,.26);color:#D6C4AC">§ 08</span><span class="eyebrow" style="color:#D6C4AC">Runways, Salons &amp; Workshops</span></div>' +
              '<h2 class="section-title">MODERA <em class="serif-italic" style="color:#D6C4AC">events</em></h2>' +
            '</div>' +
            '<a href="#/events" class="btn btn-outline-light btn-sm">All Events &amp; Passes &rarr;</a>' +
          '</div>' +
          '<div class="grid-3">' + upcomingEvents.map(C.eventCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      /* 10: Hairline-Divided Registration Index — Become part of MODERA */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<div class="flex items-center gap-2"><span class="section-index">§ 09</span><span class="eyebrow">Join the Ecosystem</span></div>' +
              '<h2 class="section-title">Become part of <em class="serif-italic">MODERA</em></h2>' +
            '</div>' +
            '<p class="section-subtitle">Dedicated dashboards, tailored workflows and verified visibility for every corner of independent British fashion.</p>' +
          '</div>' +
          '<div class="role-index-list">' +
            [
              { num: '01', role: 'designer', title: 'Independent Designers', desc: 'Launch your digital storefront, manage collections, process UK orders and apply for runway showcases.' },
              { num: '02', role: 'stylist', title: 'Professional Stylists', desc: 'Showcase your portfolio, sell consultation packages and manage conflict-free client bookings.' },
              { num: '03', role: 'model', title: 'Fashion Models', desc: 'Build a verified portfolio with granular privacy controls, apply to castings and accept invitations.' },
              { num: '04', role: 'customer', title: 'Customers & Collectors', desc: 'Shop emerging UK labels, track orders, book stylists and reserve front-row runway tickets.' }
            ].map(function (r) {
              return '<div class="role-index-row">' +
                '<span class="role-num">' + r.num + '</span>' +
                '<h3 class="font-serif" style="font-size:1.75rem">' + r.title + '</h3>' +
                '<p class="text-sm text-charcoal">' + r.desc + '</p>' +
                '<button class="btn btn-outline btn-sm" data-action="open-register" data-role="' + r.role + '">Join as ' + r.role.charAt(0).toUpperCase() + r.role.slice(1) + ' &rarr;</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 11: Newsletter */
      '<section class="section section-black" style="border-bottom:none">' +
        '<div class="container">' +
          '<div class="newsletter-box">' +
            '<div>' +
              '<span class="eyebrow" style="color:var(--accent)">MODERA Dispatch</span>' +
              '<h2 class="section-title" style="color:var(--text-invert)">Stay connected to the world of <em class="serif-italic" style="color:var(--accent)">independent</em> fashion.</h2>' +
              '<p class="section-subtitle" style="color:rgba(245,241,233,0.72)">Receive runway announcements, Sheffield &amp; Birmingham studio drops, casting alerts and editorial stories.</p>' +
            '</div>' +
            '<form id="newsletter-form" class="newsletter-form">' +
              '<input type="email" name="email" required class="input" placeholder="Enter your email address" aria-label="Email address" />' +
              '<button type="submit" class="btn btn-ivory">Subscribe</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function bindHome() {
    var trendTabs = document.getElementById('home-trending-tabs');
    var trendGrid = document.getElementById('home-trending-grid');
    if (trendTabs && trendGrid) {
      trendTabs.addEventListener('click', function (e) {
        var b = e.target.closest('.filter-pill');
        if (!b) return;
        trendingFilter = b.getAttribute('data-trend');
        trendTabs.querySelectorAll('.filter-pill').forEach(function (x) { x.classList.toggle('active', x === b); });
        var list = filterTrending(S.getState().products.filter(function (p) { return p.status === 'Active'; }), trendingFilter).slice(0, 4);
        trendGrid.innerHTML = list.length ? list.map(C.productCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No pieces in this capsule yet.</div>';
      });
    }

    var pills = document.getElementById('home-city-pills');
    var panel = document.getElementById('home-city-panel');
    var filter = document.getElementById('home-city-filter');
    if (pills && panel) {
      pills.addEventListener('click', function (e) {
        var btn = e.target.closest('.city-pill');
        if (!btn) return;
        selectedCity = btn.getAttribute('data-city');
        pills.querySelectorAll('.city-pill').forEach(function (b) { b.classList.toggle('active', b === btn); });
        panel.innerHTML = C.citySpotlightContent(selectedCity);
      });
    }
    if (filter && pills) {
      filter.addEventListener('input', function () {
        var q = filter.value.toLowerCase().trim();
        pills.querySelectorAll('.city-pill').forEach(function (b) {
          var match = !q || b.getAttribute('data-city').toLowerCase().indexOf(q) !== -1;
          b.style.display = match ? '' : 'none';
        });
      });
    }
    var nForm = document.getElementById('newsletter-form');
    if (nForm) {
      nForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var res = S.subscribeNewsletter(nForm.email.value);
        if (res.ok) { U.toast('Thank you — you are subscribed to the MODERA Dispatch.', 'success'); nForm.reset(); }
        else U.toast(res.error, 'error');
      });
    }
  }

  function renderDiscover() {
    var st = S.getState();
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Editorial Discovery</span>' +
      '<h1>Where fashion talent <em class="serif-italic">connects.</em></h1>' +
      '<p>Explore curated collections, regional ateliers, creative collaborations and runway moments emerging across Sheffield, Birmingham and the wider UK.</p>' +
    '</div></div>' +
    '<section class="section"><div class="container">' +
      '<div class="grid-3 mb-8">' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Live Hub 01</span><h3 class="font-serif mt-2" style="font-size:1.85rem">Sheffield</h3><p class="text-sm text-charcoal mt-2">Kelham Island wool tailoring, leather saddlery and independent runway showcases.</p><a href="#/shop?city=Sheffield" class="btn-link mt-4">Explore Sheffield &rarr;</a></div>' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Live Hub 02</span><h3 class="font-serif mt-2" style="font-size:1.85rem">Birmingham</h3><p class="text-sm text-charcoal mt-2">Jewellery Quarter metalwork, Digbeth utility labels and bridal &amp; editorial stylists.</p><a href="#/shop?city=Birmingham" class="btn-link mt-4">Explore Birmingham &rarr;</a></div>' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Next Wave</span><h3 class="font-serif mt-2" style="font-size:1.85rem">UK Expansion</h3><p class="text-sm text-charcoal mt-2">Rolling out across Manchester, London, Leeds, Nottingham, Liverpool and Bristol.</p><a href="#/about" class="btn-link mt-4">View Roadmap &rarr;</a></div>' +
      '</div>' +
      '<h2 class="section-title mb-6">New &amp; Notable Pieces</h2>' +
      '<div class="grid-4 mb-8">' + st.products.filter(function (p) { return p.status === 'Active'; }).slice(0, 8).map(C.productCard).join('') + '</div>' +
      '<h2 class="section-title mb-6">Active Collaboration Calls</h2>' +
      '<div class="grid-2">' + st.communityPosts.slice(0, 2).map(C.communityCard).join('') + '</div>' +
    '</div></section>';
  }

  function renderAbout() {
    var st = S.getState();
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">About MODERA</span>' +
      '<h1>An interconnected ecosystem where <em class="serif-italic">creativity</em> meets opportunity.</h1>' +
      '<p>Built in the United Kingdom to solve the fragmentation of independent fashion — uniting designers, stylists, models, brands and customers under one refined digital roof.</p>' +
    '</div></div>' +
    '<section class="section"><div class="container">' +
      '<div class="grid-2 gap-8" style="align-items:center">' +
        '<div>' +
          '<span class="eyebrow">Our Story</span>' +
          '<h2 class="section-title mt-2">Starting in Sheffield &amp; Birmingham</h2>' +
          '<p class="text-charcoal mt-4">Remarkable British fashion talent has always existed far beyond central London. From Yorkshire wool mills and Sheffield cutlery workshops converted into ateliers, to Birmingham’s historic Jewellery Quarter and Digbeth creative studios, regional makers deserve international-grade commerce and collaboration tools.</p>' +
          '<p class="text-charcoal mt-4">MODERA pairs a curated independent marketplace with a professional booking network, verified model casting board, collaboration hub and bi-annual live runway events.</p>' +
        '</div>' +
        '<div style="border:1px solid var(--border);overflow:hidden"><img src="assets/images/event-runway.jpg" alt="MODERA Runway Showcase" /></div>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<h2 class="section-title mb-6">UK City Rollout Roadmap</h2>' +
      '<div class="grid-4">' +
        st.cities.map(function (c) {
          return '<div class="panel" style="margin:0"><div class="flex justify-between items-center"><h3 class="font-serif" style="font-size:1.5rem">' + U.esc(c.name) + '</h3>' + U.statusBadge(c.status) + '</div><div class="text-xs text-muted mt-1">' + U.esc(c.region) + '</div><p class="text-sm text-charcoal mt-3">' + U.esc(c.tagline) + '</p></div>';
        }).join('') +
      '</div>' +
    '</div></section>';
  }

  function renderContact() {
    return '<div class="page-banner"><div class="container"><span class="eyebrow">Contact</span><h1>Get in touch with MODERA</h1><p>Enquiries from independent designers, press, runway sponsors, stylists and customers.</p></div></div>' +
    '<section class="section"><div class="container-narrow"><div class="grid-2 gap-8">' +
      '<form id="contact-form" class="panel" style="margin:0">' +
        '<h2 class="font-serif mb-4" style="font-size:1.7rem">Send an enquiry</h2>' +
        '<div class="form-group mb-4"><label class="form-label">Full Name</label><input class="input" name="name" required /></div>' +
        '<div class="form-group mb-4"><label class="form-label">Email Address</label><input class="input" type="email" name="email" required /></div>' +
        '<div class="form-group mb-4"><label class="form-label">Department</label><select class="select" name="topic"><option>Designer Onboarding</option><option>Stylist & Model Verification</option><option>Events & Sponsorships</option><option>Customer Orders & Returns</option><option>Press & Partnerships</option></select></div>' +
        '<div class="form-group mb-4"><label class="form-label">Message</label><textarea class="textarea" name="message" required></textarea></div>' +
        '<button class="btn btn-primary btn-block" type="submit">Send Message</button>' +
      '</form>' +
      '<div class="flex flex-col gap-4">' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Sheffield Hub</span><h3 class="font-serif mt-1" style="font-size:1.4rem">Kelham Island Studio</h3><p class="text-sm text-charcoal mt-2">14 Alma Street, Sheffield S3 8SA<br>hello@modera.co.uk</p></div>' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Birmingham Hub</span><h3 class="font-serif mt-1" style="font-size:1.4rem">Digbeth Showroom</h3><p class="text-sm text-charcoal mt-2">Custard Factory, Gibb Street, Birmingham B9 4AA<br>midlands@modera.co.uk</p></div>' +
        '<div class="panel" style="margin:0"><span class="eyebrow">Hours</span><p class="text-sm text-charcoal mt-2">Monday – Friday: 09:00 – 18:00 GMT<br>Support response target: within 24 hours.</p></div>' +
      '</div>' +
    '</div></div></section>';
  }

  function renderHelp() {
    var faqs = [
      { q: 'How do independent designers sell on MODERA?', a: 'Register a Designer account, submit your brand story and location, and once verified you receive a unique storefront URL, product management tools, order tracking and payout reporting.' },
      { q: 'How does MODERA prevent double-booking for stylists?', a: 'Every booking and reschedule validates the stylist’s blocked dates and existing confirmed/pending appointments for that exact date and time slot before confirming.' },
      { q: 'Are prices shown in GBP and where do you ship?', a: 'All products, styling services and event tickets are priced in GBP (£). UK Standard, Express Next Day and Sheffield/Birmingham Studio Pickup options are supported.' },
      { q: 'Can one professional hold multiple roles (e.g. Designer + Stylist)?', a: 'Yes. Inside your Account Settings you can request additional roles. Administrators review and approve the role, allowing you to switch dashboards seamlessly.' },
      { q: 'How are casting opportunities kept safe?', a: 'Profiles and official opportunities carry verification badges. Every model and community member can report suspicious posts or off-platform fee requests directly to our moderation queue.' }
    ];
    return '<div class="page-banner"><div class="container"><span class="eyebrow">Help Centre</span><h1>Frequently asked questions</h1></div></div>' +
      '<section class="section"><div class="container-narrow">' +
        faqs.map(function (f) {
          return '<div class="accordion-item"><button class="accordion-trigger" data-action="toggle-accordion"><span>' + U.esc(f.q) + '</span><span>+</span></button><div class="accordion-panel" hidden>' + U.esc(f.a) + '</div></div>';
        }).join('') +
      '</div></section>';
  }

  function renderLegal(type) {
    var isPrivacy = type === 'privacy';
    return '<div class="page-banner"><div class="container"><span class="eyebrow">Legal</span><h1>' + (isPrivacy ? 'Privacy Policy' : 'Terms & Conditions') + '</h1><p>Effective 2026 · United Kingdom (UK GDPR compliant demo policy)</p></div></div>' +
      '<section class="section"><div class="container-narrow flex flex-col gap-6 text-sm text-charcoal">' +
        (isPrivacy
          ? '<p>MODERA respects your privacy and handles personal data in accordance with UK GDPR principles. Models have explicit controls over which profile fields (height, sizes, measurements, city, social links) are publicly visible.</p><p>Users may request account export or deletion at any time from their Dashboard Account Settings. In this local web-app build, all data is persisted solely in your browser’s localStorage.</p>'
          : '<p>MODERA connects independent designers, stylists, models, brands and customers. Designers remain responsible for garment quality, dispatch timelines and UK Consumer Rights Act returns. Stylist cancellations and reschedules follow each stylist’s published policy.</p><p>Fraudulent casting opportunities, unsolicited payment requests and harassment are strictly prohibited and may result in immediate account suspension.</p>') +
      '</div></section>';
  }

  function bindContact() {
    var f = document.getElementById('contact-form');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); U.toast('Your message has been received. Our UK team will respond shortly.', 'success'); f.reset(); });
  }

  return {
    renderHome: renderHome,
    bindHome: bindHome,
    renderDiscover: renderDiscover,
    renderAbout: renderAbout,
    renderContact: renderContact,
    bindContact: bindContact,
    renderHelp: renderHelp,
    renderLegal: renderLegal
  };
})();
