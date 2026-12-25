/* MODERA Reusable UI Components */
window.ModeraUI = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;

  function getDesigner(id) {
    return S.getState().designers.find(function (d) { return d.id === id; });
  }

  function productCard(p) {
    var st = S.getState();
    var d = getDesigner(p.designerId);
    var wished = st.wishlist.indexOf(p.id) !== -1;
    var activePrice = p.discountPrice || p.price;
    return '<article class="product-card">' +
      '<div class="product-media">' +
        '<a href="#/product/' + U.esc(p.id) + '">' +
          '<img src="' + U.esc(p.image) + '" alt="' + U.esc(p.name) + '" loading="lazy" />' +
        '</a>' +
        '<div class="product-badges">' +
          (p.discountPrice ? '<span class="badge badge-dark">Sale</span>' : '') +
          (p.availability === 'Limited Run' || p.availability === 'Low Stock' ? '<span class="badge badge-beige">' + U.esc(p.availability) + '</span>' : '') +
          (p.stock <= 0 ? '<span class="badge badge-danger">Sold Out</span>' : '') +
        '</div>' +
        '<div class="product-actions-float">' +
          '<button class="float-icon' + (wished ? ' active' : '') + '" data-action="toggle-wishlist" data-id="' + U.esc(p.id) + '" aria-label="Toggle wishlist" title="Save to wishlist">' +
            (wished ? '♥' : '♡') +
          '</button>' +
        '</div>' +
        (p.stock > 0 ? '<div class="product-quick-add">' +
          '<button class="btn btn-primary btn-sm btn-block" data-action="quick-add" data-id="' + U.esc(p.id) + '">Add to Bag</button>' +
        '</div>' : '') +
      '</div>' +
      '<div class="product-meta">' +
        '<a href="#/designers/' + U.esc(d ? d.slug : '') + '" class="product-brand">' + U.esc(d ? d.brandName : 'MODERA') + (d ? ' · ' + U.esc(d.city) : '') + '</a>' +
        '<a href="#/product/' + U.esc(p.id) + '" class="product-name">' + U.esc(p.name) + '</a>' +
        '<div class="product-price-row">' +
          '<span class="fw-500">' + U.gbp(activePrice) + '</span>' +
          (p.discountPrice ? '<span class="price-old">' + U.gbp(p.price) + '</span>' : '') +
          '<span class="text-xs text-muted">· ' + U.esc(p.category) + '</span>' +
        '</div>' +
        '<div class="product-sizes">Sizes: ' + U.esc((p.sizes || []).slice(0, 5).join(', ')) + '</div>' +
      '</div>' +
    '</article>';
  }

  function designerCard(d) {
    var st = S.getState();
    var prodCount = st.products.filter(function (p) { return p.designerId === d.id && p.status === 'Active'; }).length;
    var following = st.followedDesignerIds.indexOf(d.id) !== -1;
    return '<article class="card">' +
      '<div class="card-cover">' +
        '<a href="#/designers/' + U.esc(d.slug) + '"><img src="' + U.esc(d.coverImage) + '" alt="' + U.esc(d.brandName) + '" loading="lazy" /></a>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="card-sub">' + U.esc(d.city) + ' · ' + U.esc(d.category) + '</span>' +
          (d.status === 'Verified' ? '<span class="verified-dot">● Verified</span>' : U.statusBadge(d.status)) +
        '</div>' +
        '<h3 class="card-title"><a href="#/designers/' + U.esc(d.slug) + '">' + U.esc(d.brandName) + '</a></h3>' +
        '<p class="card-text">' + U.esc(d.description) + '</p>' +
        '<div class="text-xs text-muted">' + prodCount + ' active piece' + (prodCount === 1 ? '' : 's') + ' · ' + (d.followers || 0).toLocaleString() + ' followers</div>' +
        '<div class="card-footer">' +
          '<a href="#/designers/' + U.esc(d.slug) + '" class="btn btn-outline btn-xs">View Designer</a>' +
          '<button class="btn ' + (following ? 'btn-primary' : 'btn-soft') + ' btn-xs" data-action="toggle-follow" data-id="' + U.esc(d.id) + '">' + (following ? 'Following' : 'Follow') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function stylistCard(s) {
    return '<article class="card">' +
      '<div class="card-portrait">' +
        '<a href="#/stylists/' + U.esc(s.id) + '"><img src="' + U.esc(s.photo) + '" alt="' + U.esc(s.name) + '" loading="lazy" /></a>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="card-sub">' + U.esc(s.city) + '</span>' +
          '<span class="text-xs fw-500">★ ' + U.esc(s.rating) + ' (' + U.esc(s.reviewCount) + ')</span>' +
        '</div>' +
        '<h3 class="card-title"><a href="#/stylists/' + U.esc(s.id) + '">' + U.esc(s.name) + '</a></h3>' +
        '<div class="text-xs text-charcoal">' + U.esc(s.specialisation) + ' · ' + U.esc(s.experience) + ' yrs exp</div>' +
        '<p class="card-text">' + U.esc(s.bio) + '</p>' +
        '<div class="text-sm fw-500">From ' + U.gbp(s.startingPrice) + '</div>' +
        '<div class="card-footer">' +
          '<a href="#/stylists/' + U.esc(s.id) + '" class="btn btn-soft btn-xs">View Portfolio</a>' +
          '<button class="btn btn-primary btn-xs" data-action="open-booking" data-id="' + U.esc(s.id) + '">Book Consultation</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function modelCard(m) {
    var priv = m.privacy || {};
    return '<article class="card">' +
      '<div class="card-portrait">' +
        '<a href="#/models/' + U.esc(m.id) + '"><img src="' + U.esc(m.photo) + '" alt="' + U.esc(m.professionalName || m.name) + '" loading="lazy" /></a>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="card-sub">' + (priv.showCity !== false ? U.esc(m.city) : 'UK Based') + '</span>' +
          (m.verified ? '<span class="verified-dot">● Verified</span>' : '') +
        '</div>' +
        '<h3 class="card-title"><a href="#/models/' + U.esc(m.id) + '">' + U.esc(m.professionalName || m.name) + '</a></h3>' +
        '<div class="text-xs text-charcoal">' + U.esc(m.specialisation) + '</div>' +
        '<div class="text-xs text-muted mt-1">' +
          (priv.showHeight !== false && m.height ? U.esc(m.height) : 'Height on request') +
          (priv.showSizes !== false && m.clothingSize ? ' · ' + U.esc(m.clothingSize) : '') +
        '</div>' +
        '<div class="card-footer">' +
          U.statusBadge(m.availability) +
          '<a href="#/models/' + U.esc(m.id) + '" class="btn btn-outline btn-xs">View Portfolio</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function eventCard(ev) {
    var minPrice = ev.tiers && ev.tiers.length ? Math.min.apply(null, ev.tiers.map(function (t) { return t.price; })) : 0;
    return '<article class="card">' +
      '<div class="card-cover">' +
        '<a href="#/events/' + U.esc(ev.id) + '"><img src="' + U.esc(ev.image) + '" alt="' + U.esc(ev.title) + '" loading="lazy" /></a>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="card-sub">' + U.esc(ev.type) + ' · ' + U.esc(ev.city) + '</span>' +
          U.statusBadge(ev.status) +
        '</div>' +
        '<h3 class="card-title"><a href="#/events/' + U.esc(ev.id) + '">' + U.esc(ev.title) + '</a></h3>' +
        '<div class="text-xs fw-500">' + U.formatDate(ev.date) + ' · ' + U.esc(ev.time) + '</div>' +
        '<div class="text-xs text-muted">' + U.esc(ev.venue) + '</div>' +
        '<p class="card-text mt-1">' + U.esc(ev.description) + '</p>' +
        '<div class="card-footer">' +
          '<span class="text-sm fw-500">' + (ev.status === 'Past' ? 'Event Archive' : (minPrice ? 'From ' + U.gbp(minPrice) : 'Open')) + '</span>' +
          '<a href="#/events/' + U.esc(ev.id) + '" class="btn ' + (ev.status === 'Past' ? 'btn-soft' : 'btn-primary') + ' btn-xs">' + (ev.status === 'Past' ? 'View Recap' : 'View & Tickets') + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function communityCard(post) {
    var u = S.getCurrentUser();
    var interested = u && post.interestedUserIds.indexOf(u.id) !== -1;
    var saved = u && post.savedByUserIds.indexOf(u.id) !== -1;
    return '<article class="card">' +
      '<div class="card-body">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          '<div class="flex items-center gap-2">' +
            '<span class="badge badge-beige">' + U.esc(post.category) + '</span>' +
            '<span class="badge">' + U.esc(post.city) + '</span>' +
          '</div>' +
          '<span class="text-xs text-muted">' + U.formatDate(post.createdAt) + '</span>' +
        '</div>' +
        '<h3 class="card-title mt-1">' + U.esc(post.title) + '</h3>' +
        '<p class="card-text">' + U.esc(post.body) + '</p>' +
        '<div class="flex flex-wrap gap-1 mt-1">' +
          (post.tags || []).map(function (t) { return '<span class="text-xs text-muted">#' + U.esc(t) + '</span>'; }).join(' ') +
        '</div>' +
        '<div class="card-footer">' +
          '<div class="text-xs">' +
            '<div class="fw-500">' + U.esc(post.authorName) + '</div>' +
            '<div class="text-muted">' + U.esc(post.authorRole) + '</div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button class="btn ' + (interested ? 'btn-primary' : 'btn-outline') + ' btn-xs" data-action="post-interest" data-id="' + U.esc(post.id) + '">' + (interested ? 'Interested ✓' : 'Express Interest') + ' (' + post.interestedUserIds.length + ')</button>' +
            '<button class="btn btn-soft btn-xs" data-action="post-save" data-id="' + U.esc(post.id) + '">' + (saved ? 'Saved' : 'Save') + '</button>' +
            '<button class="btn btn-soft btn-xs" data-action="open-message" data-user-id="' + U.esc(post.authorId) + '" data-name="' + U.esc(post.authorName) + '">Message</button>' +
            '<button class="text-xs text-muted" style="padding:0 4px" data-action="open-report" data-type="Community Post" data-id="' + U.esc(post.id) + '" data-label="' + U.esc(post.title) + '">Report</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function digitalTicket(tck) {
    return '<div class="ticket-pass">' +
      '<div class="ticket-main">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="wordmark wordmark-sm wordmark-light">MODERA</span>' +
          '<span class="badge badge-beige">' + U.esc(tck.tierName) + '</span>' +
        '</div>' +
        '<h3 class="font-serif mt-2" style="font-size:1.45rem;color:#F7F5F0">' + U.esc(tck.eventTitle) + '</h3>' +
        '<div class="text-xs" style="color:rgba(247,245,240,.8)">' + U.formatDate(tck.date) + ' · ' + U.esc(tck.time) + '</div>' +
        '<div class="text-xs" style="color:rgba(247,245,240,.7)">' + U.esc(tck.venue) + '</div>' +
        '<div class="flex items-center gap-4 mt-2 text-xs" style="color:var(--color-beige)">' +
          '<span>Holder: <strong style="color:#fff">' + U.esc(tck.holderName) + '</strong></span>' +
          '<span>Qty: <strong style="color:#fff">' + U.esc(tck.qty) + '</strong></span>' +
          '<span>Paid: <strong style="color:#fff">' + U.gbp(tck.total) + '</strong></span>' +
        '</div>' +
      '</div>' +
      '<div class="ticket-stub">' +
        U.renderQrSvg(tck.code) +
        '<div class="text-xs fw-600" style="letter-spacing:.08em">' + U.esc(tck.code) + '</div>' +
        '<span class="text-xs text-muted">Digital Pass</span>' +
      '</div>' +
    '</div>';
  }

  function citySpotlightContent(cityName) {
    var st = S.getState();
    var cityInfo = st.cities.find(function (c) { return c.name === cityName; }) || st.cities[0];
    var dList = st.designers.filter(function (d) { return d.city.toLowerCase() === cityName.toLowerCase(); });
    var sList = st.stylists.filter(function (s) { return s.city.toLowerCase() === cityName.toLowerCase(); });
    var mList = st.models.filter(function (m) { return m.city.toLowerCase() === cityName.toLowerCase() && (m.privacy ? m.privacy.showCity !== false : true); });
    var eList = st.events.filter(function (e) { return e.city.toLowerCase() === cityName.toLowerCase() && e.status === 'Upcoming'; });

    return '<div class="panel mt-6" style="background:var(--color-white)">' +
      '<div class="panel-header">' +
        '<div>' +
          '<div class="flex items-center gap-2"><h3 class="font-serif" style="font-size:1.8rem">' + U.esc(cityInfo.name) + '</h3>' + U.statusBadge(cityInfo.status) + '</div>' +
          '<p class="text-sm text-charcoal mt-1">' + U.esc(cityInfo.tagline) + '</p>' +
        '</div>' +
        '<a href="#/shop?city=' + encodeURIComponent(cityInfo.name) + '" class="btn btn-outline btn-xs">Shop ' + U.esc(cityInfo.name) + ' Brands</a>' +
      '</div>' +
      '<div class="kpi-grid">' +
        '<div class="kpi-card"><span class="kpi-label">Designers</span><span class="kpi-value">' + dList.length + '</span><span class="kpi-note">Independent storefronts</span></div>' +
        '<div class="kpi-card"><span class="kpi-label">Stylists</span><span class="kpi-value">' + sList.length + '</span><span class="kpi-note">Available for booking</span></div>' +
        '<div class="kpi-card"><span class="kpi-label">Verified Models</span><span class="kpi-value">' + mList.length + '</span><span class="kpi-note">Open for casting</span></div>' +
        '<div class="kpi-card"><span class="kpi-label">Upcoming Events</span><span class="kpi-value">' + eList.length + '</span><span class="kpi-note">Runways & salons</span></div>' +
      '</div>' +
      (dList.length || sList.length || eList.length
        ? '<div class="grid-3">' +
            dList.slice(0, 2).map(designerCard).join('') +
            sList.slice(0, 1).map(stylistCard).join('') +
            eList.slice(0, 1).map(eventCard).join('') +
          '</div>'
        : '<div class="empty-state"><p class="mb-4">' + U.esc(cityInfo.name) + ' is part of MODERA’s upcoming UK expansion roadmap. Register early as a founding designer, stylist or model.</p>' +
          '<button class="btn btn-primary btn-sm" data-action="open-register" data-role="designer">Apply as Founding Talent</button></div>') +
    '</div>';
  }

  return {
    productCard: productCard,
    designerCard: designerCard,
    stylistCard: stylistCard,
    modelCard: modelCard,
    eventCard: eventCard,
    communityCard: communityCard,
    digitalTicket: digitalTicket,
    citySpotlightContent: citySpotlightContent
  };
})();
