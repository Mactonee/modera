/* MODERA Commerce: Shop, PDP, Designers Directory, Storefront, Cart, Wishlist, Checkout */
window.ModeraCommercePages = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var C = window.ModeraUI;

  function parseQuery(qs) {
    var out = {};
    if (!qs) return out;
    qs.replace(/^\?/, '').split('&').forEach(function (pair) {
      if (!pair) return;
      var parts = pair.split('=');
      out[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || '');
    });
    return out;
  }

  function renderShop(qs) {
    var st = S.getState();
    var q = parseQuery(qs);
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Independent Marketplace</span>' +
      '<h1>Shop British Independent Fashion</h1>' +
      '<p>Curated collections crafted by verified ateliers across Sheffield, Birmingham and emerging UK hubs. All prices in GBP (£).</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<form class="filter-bar" id="shop-filters">' +
        '<div class="form-group search-wide"><label class="form-label">Search</label><input type="search" name="q" class="input" placeholder="Search garments, fabrics, designers…" value="' + U.esc(q.q || '') + '" /></div>' +
        '<div class="form-group"><label class="form-label">Category</label><select name="category" class="select"><option value="">All Categories</option>' + st.productCategories.map(function (cat) { return '<option' + (q.category === cat ? ' selected' : '') + '>' + U.esc(cat) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Designer</label><select name="designer" class="select"><option value="">All Designers</option>' + st.designers.map(function (d) { return '<option value="' + U.esc(d.id) + '"' + (q.designer === d.id ? ' selected' : '') + '>' + U.esc(d.brandName) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">City</label><select name="city" class="select"><option value="">All UK Cities</option>' + st.cities.map(function (c) { return '<option' + (q.city === c.name ? ' selected' : '') + '>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Max Price (£)</label><input type="number" name="maxPrice" class="input" placeholder="500" min="0" value="' + U.esc(q.maxPrice || '') + '" /></div>' +
        '<div class="form-group"><label class="form-label">Size</label><select name="size" class="select"><option value="">Any Size</option><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>One Size</option><option>UK 6</option><option>UK 8</option></select></div>' +
        '<div class="form-group"><label class="form-label">Colour</label><input type="text" name="colour" class="input" placeholder="Black, Ivory…" /></div>' +
        '<div class="form-group"><label class="form-label">Sort</label><select name="sort" class="select"><option value="featured">Featured Collections</option><option value="new">New Arrivals</option><option value="popular">Popular Products</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select></div>' +
        '<button type="button" class="btn btn-soft btn-sm" id="shop-reset">Reset</button>' +
      '</form>' +
      '<div class="flex justify-between items-center mb-6"><span class="text-sm text-muted" id="shop-result-count"></span></div>' +
      '<div class="grid-4" id="shop-grid"></div>' +
    '</div></section>';
  }

  function applyShopFilters() {
    var form = document.getElementById('shop-filters');
    var grid = document.getElementById('shop-grid');
    var countEl = document.getElementById('shop-result-count');
    if (!form || !grid) return;
    var st = S.getState();
    var q = form.q.value.toLowerCase().trim();
    var category = form.category.value;
    var designer = form.designer.value;
    var city = form.city.value;
    var maxPrice = Number(form.maxPrice.value || 0);
    var size = form.size.value;
    var colour = form.colour.value.toLowerCase().trim();
    var sort = form.sort.value;

    var list = st.products.filter(function (p) {
      if (p.status !== 'Active') return false;
      var d = st.designers.find(function (x) { return x.id === p.designerId; });
      if (category && p.category !== category) return false;
      if (designer && p.designerId !== designer) return false;
      if (city && (!d || d.city !== city)) return false;
      var price = p.discountPrice || p.price;
      if (maxPrice > 0 && price > maxPrice) return false;
      if (size && (!p.sizes || p.sizes.indexOf(size) === -1)) return false;
      if (colour && !(p.colours || []).some(function (c) { return c.toLowerCase().indexOf(colour) !== -1; })) return false;
      if (q) {
        var hay = (p.name + ' ' + p.description + ' ' + p.category + ' ' + (d ? d.brandName + ' ' + d.city : '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (sort === 'new') list.sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
    else if (sort === 'popular') list.sort(function (a, b) { return (b.sales || 0) - (a.sales || 0); });
    else if (sort === 'price-asc') list.sort(function (a, b) { return (a.discountPrice || a.price) - (b.discountPrice || b.price); });
    else if (sort === 'price-desc') list.sort(function (a, b) { return (b.discountPrice || b.price) - (a.discountPrice || a.price); });
    else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });

    countEl.textContent = list.length + ' piece' + (list.length === 1 ? '' : 's') + ' found';
    grid.innerHTML = list.length
      ? list.map(C.productCard).join('')
      : '<div class="empty-state" style="grid-column:1/-1"><p>No pieces match your current filters.</p></div>';
  }

  function bindShop() {
    var form = document.getElementById('shop-filters');
    if (!form) return;
    applyShopFilters();
    form.addEventListener('input', applyShopFilters);
    form.addEventListener('change', applyShopFilters);
    var reset = document.getElementById('shop-reset');
    if (reset) reset.addEventListener('click', function () { form.reset(); applyShopFilters(); });
  }

  function renderProductDetail(productId) {
    var st = S.getState();
    var p = st.products.find(function (x) { return x.id === productId; });
    if (!p) return '<div class="container section"><div class="empty-state"><h2>Product not found</h2><a href="#/shop" class="btn btn-primary mt-4">Back to Shop</a></div></div>';
    p.views = (p.views || 0) + 1;
    var d = st.designers.find(function (x) { return x.id === p.designerId; });
    var reviews = st.reviews.filter(function (r) { return r.targetType === 'product' && r.targetId === p.id; });
    var wished = st.wishlist.indexOf(p.id) !== -1;
    var activePrice = p.discountPrice || p.price;
    var related = st.products.filter(function (x) { return x.id !== p.id && x.status === 'Active' && (x.designerId === p.designerId || x.category === p.category); }).slice(0, 4);

    return '<section class="section-sm"><div class="container">' +
      '<div class="text-xs text-muted mb-6"><a href="#/shop">Shop</a> / <a href="#/shop?category=' + encodeURIComponent(p.category) + '">' + U.esc(p.category) + '</a> / ' + U.esc(p.name) + '</div>' +
      '<div class="pdp-grid">' +
        '<div>' +
          '<div class="pdp-image"><img id="pdp-main-img" src="' + U.esc(p.image) + '" alt="' + U.esc(p.name) + '" /></div>' +
          (p.gallery && p.gallery.length > 1
            ? '<div class="flex gap-2 mt-3">' + p.gallery.map(function (src) {
                return '<button data-action="swap-pdp-img" data-src="' + U.esc(src) + '" style="width:74px;height:90px;border:1px solid var(--color-border-strong);overflow:hidden"><img src="' + U.esc(src) + '" style="width:100%;height:100%;object-fit:cover" /></button>';
              }).join('') + '</div>'
            : '') +
        '</div>' +
        '<div class="flex flex-col gap-4">' +
          '<div>' +
            '<a href="#/designers/' + U.esc(d ? d.slug : '') + '" class="eyebrow">' + U.esc(d ? d.brandName + ' · ' + d.city : 'MODERA') + '</a>' +
            '<h1 class="font-serif mt-2" style="font-size:clamp(2rem,3vw,2.6rem)">' + U.esc(p.name) + '</h1>' +
            '<div class="flex items-center gap-3 mt-2">' +
              '<span style="font-size:1.25rem;font-weight:500">' + U.gbp(activePrice) + '</span>' +
              (p.discountPrice ? '<span class="price-old">' + U.gbp(p.price) + '</span><span class="badge badge-dark">Save ' + U.gbp(p.price - p.discountPrice) + '</span>' : '') +
              U.statusBadge(p.stock > 0 ? p.availability : 'Out of Stock') +
            '</div>' +
          '</div>' +
          '<p class="text-sm text-charcoal">' + U.esc(p.description) + '</p>' +
          '<div class="divider" style="margin:8px 0"></div>' +
          '<div><div class="form-label mb-2">Select Size</div><div class="swatch-group" id="pdp-sizes">' +
            (p.sizes || ['One Size']).map(function (sz, i) { return '<button type="button" class="choice-btn' + (i === 0 ? ' active' : '') + '" data-size="' + U.esc(sz) + '">' + U.esc(sz) + '</button>'; }).join('') +
          '</div></div>' +
          '<div><div class="form-label mb-2">Select Colour</div><div class="swatch-group" id="pdp-colours">' +
            (p.colours || ['Standard']).map(function (col, i) { return '<button type="button" class="choice-btn' + (i === 0 ? ' active' : '') + '" data-colour="' + U.esc(col) + '">' + U.esc(col) + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="text-xs text-muted">' + (p.stock > 0 ? p.stock + ' available in studio stock' : 'Currently sold out') + '</div>' +
          '<div class="flex gap-3 mt-2">' +
            '<button class="btn btn-primary" style="flex:1" id="pdp-add-btn" data-id="' + U.esc(p.id) + '"' + (p.stock <= 0 ? ' disabled' : '') + '>' + (p.stock > 0 ? 'Add to Shopping Bag' : 'Out of Stock') + '</button>' +
            '<button class="btn btn-outline" data-action="toggle-wishlist" data-id="' + U.esc(p.id) + '">' + (wished ? 'Saved ♥' : 'Wishlist ♡') + '</button>' +
          '</div>' +
          '<div class="panel mt-2" style="padding:14px 16px;margin:0;background:var(--color-ivory)">' +
            '<div class="form-label">Shipping & Pickup</div>' +
            '<p class="text-xs text-charcoal mt-1">' + U.esc(p.shipping) + '</p>' +
          '</div>' +
          (d ? '<div class="flex items-center justify-between" style="padding:14px 16px;border:1px solid var(--color-border)">' +
            '<div><div class="text-xs text-muted">Independent Designer</div><div class="fw-500">' + U.esc(d.brandName) + '</div></div>' +
            '<a href="#/designers/' + U.esc(d.slug) + '" class="btn btn-soft btn-xs">Visit Storefront</a>' +
          '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="grid-2 gap-8">' +
        '<div><h2 class="font-serif mb-4" style="font-size:1.8rem">Customer Reviews (' + reviews.length + ')</h2>' +
          (reviews.length ? reviews.map(function (r) {
            return '<div style="padding:14px 0;border-bottom:1px solid var(--color-border)"><div class="flex justify-between">' + U.stars(r.rating) + '<span class="text-xs text-muted">' + U.formatDate(r.createdAt) + '</span></div><p class="text-sm mt-2">' + U.esc(r.comment) + '</p><div class="text-xs text-muted mt-1">— ' + U.esc(r.authorName) + '</div></div>';
          }).join('') : '<p class="text-sm text-muted">No reviews yet. Be the first to review this piece.</p>') +
        '</div>' +
        '<form class="panel" id="pdp-review-form" data-target-type="product" data-target-id="' + U.esc(p.id) + '" style="margin:0">' +
          '<h3 class="font-serif mb-3" style="font-size:1.45rem">Write a Review</h3>' +
          '<div class="form-group mb-3"><label class="form-label">Rating</label><select class="select" name="rating"><option value="5">5 Stars — Exceptional</option><option value="4">4 Stars — Very Good</option><option value="3">3 Stars — Good</option><option value="2">2 Stars — Fair</option><option value="1">1 Star — Poor</option></select></div>' +
          '<div class="form-group mb-3"><label class="form-label">Your Review</label><textarea class="textarea" name="comment" required placeholder="Share fit, fabric quality and experience…"></textarea></div>' +
          '<button type="submit" class="btn btn-primary btn-sm">Submit Review</button>' +
        '</form>' +
      '</div>' +
      (related.length ? '<div class="divider"></div><h2 class="section-title mb-6">You may also like</h2><div class="grid-4">' + related.map(C.productCard).join('') + '</div>' : '') +
    '</div></section>';
  }

  function bindProductDetail() {
    var selectedSize = '';
    var selectedColour = '';
    var sizes = document.getElementById('pdp-sizes');
    var cols = document.getElementById('pdp-colours');
    if (sizes) {
      var firstSz = sizes.querySelector('.choice-btn.active');
      if (firstSz) selectedSize = firstSz.getAttribute('data-size');
      sizes.addEventListener('click', function (e) {
        var b = e.target.closest('.choice-btn');
        if (!b) return;
        sizes.querySelectorAll('.choice-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        selectedSize = b.getAttribute('data-size');
      });
    }
    if (cols) {
      var firstCol = cols.querySelector('.choice-btn.active');
      if (firstCol) selectedColour = firstCol.getAttribute('data-colour');
      cols.addEventListener('click', function (e) {
        var b = e.target.closest('.choice-btn');
        if (!b) return;
        cols.querySelectorAll('.choice-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        selectedColour = b.getAttribute('data-colour');
      });
    }
    var addBtn = document.getElementById('pdp-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var res = S.addToCart(addBtn.getAttribute('data-id'), selectedSize, selectedColour, 1);
        if (res.ok) {
          U.toast('Added to your shopping bag.', 'success');
          window.ModeraApp.openDrawer('cart-drawer');
        } else {
          U.toast(res.error, 'error');
        }
      });
    }
    var rForm = document.getElementById('pdp-review-form');
    if (rForm) bindReviewForm(rForm);
  }

  function bindReviewForm(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = S.addReview(form.getAttribute('data-target-type'), form.getAttribute('data-target-id'), form.rating.value, form.comment.value);
      if (res.ok) {
        U.toast('Review published — thank you!', 'success');
        window.ModeraApp.reroute();
      } else {
        U.toast(res.error, 'error');
        window.ModeraApp.openAuthModal('login');
      }
    });
  }

  function renderDesigners() {
    var st = S.getState();
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Designer Storefronts</span>' +
      '<h1>Independent British Designers</h1>' +
      '<p>Meet the studios shaping contemporary UK fashion from Sheffield, Birmingham, Manchester, London and beyond.</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<div class="filter-bar" id="designer-filters">' +
        '<div class="form-group search-wide"><label class="form-label">Search Brands</label><input type="search" id="designer-q" class="input" placeholder="Search by brand name, founder, or craft…" /></div>' +
        '<div class="form-group"><label class="form-label">City</label><select id="designer-city" class="select"><option value="">All Cities</option>' + st.cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Category</label><select id="designer-cat" class="select"><option value="">All Categories</option>' + st.productCategories.map(function (cat) { return '<option>' + U.esc(cat) + '</option>'; }).join('') + '</select></div>' +
        '<button class="btn btn-primary btn-sm" data-action="open-register" data-role="designer">Launch Your Storefront</button>' +
      '</div>' +
      '<div class="grid-3" id="designers-grid">' + st.designers.map(C.designerCard).join('') + '</div>' +
    '</div></section>';
  }

  function bindDesigners() {
    var qEl = document.getElementById('designer-q');
    var cEl = document.getElementById('designer-city');
    var catEl = document.getElementById('designer-cat');
    var grid = document.getElementById('designers-grid');
    if (!grid) return;
    function run() {
      var q = (qEl.value || '').toLowerCase();
      var city = cEl.value;
      var cat = catEl.value;
      var list = S.getState().designers.filter(function (d) {
        if (city && d.city !== city) return false;
        if (cat && d.category !== cat) return false;
        if (q && (d.brandName + ' ' + d.founderName + ' ' + d.description + ' ' + d.city).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      grid.innerHTML = list.length ? list.map(C.designerCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No designers match your search.</div>';
    }
    [qEl, cEl, catEl].forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
  }

  function renderDesignerStorefront(slug) {
    var st = S.getState();
    var d = st.designers.find(function (x) { return x.slug === slug || x.id === slug; });
    if (!d) return '<div class="container section"><div class="empty-state"><h2>Storefront not found</h2><a href="#/designers" class="btn btn-primary mt-4">All Designers</a></div></div>';
    d.profileViews = (d.profileViews || 0) + 1;
    var products = st.products.filter(function (p) { return p.designerId === d.id && p.status === 'Active'; });
    var reviews = st.reviews.filter(function (r) { return r.targetType === 'designer' && r.targetId === d.id; });
    var following = st.followedDesignerIds.indexOf(d.id) !== -1;

    return '<div class="profile-cover"><img src="' + U.esc(d.coverImage) + '" alt="' + U.esc(d.brandName) + ' cover" /></div>' +
      '<div class="container">' +
        '<div class="profile-header-card">' +
          '<div class="profile-avatar">' + U.esc(d.logoText || U.initials(d.brandName)) + '</div>' +
          '<div style="flex:1;min-width:220px">' +
            '<div class="flex items-center gap-2 flex-wrap"><span class="eyebrow">' + U.esc(d.city) + ' · ' + U.esc(d.category) + '</span>' + (d.status === 'Verified' ? '<span class="verified-dot">● Verified Storefront</span>' : U.statusBadge(d.status)) + '</div>' +
            '<h1 class="font-serif mt-1" style="font-size:clamp(2rem,3.4vw,2.8rem)">' + U.esc(d.brandName) + '</h1>' +
            '<div class="text-sm text-charcoal mt-1">Founded by ' + U.esc(d.founderName) + ' · ' + (d.followers || 0).toLocaleString() + ' followers · ★ ' + U.esc(d.rating) + '</div>' +
          '</div>' +
          '<div class="flex gap-2 flex-wrap">' +
            '<button class="btn ' + (following ? 'btn-primary' : 'btn-outline') + ' btn-sm" data-action="toggle-follow" data-id="' + U.esc(d.id) + '">' + (following ? 'Following ✓' : 'Follow Store') + '</button>' +
            '<button class="btn btn-soft btn-sm" data-action="open-message" data-user-id="' + U.esc(d.userId || 'u_designer') + '" data-name="' + U.esc(d.brandName) + '">Contact / Enquiry</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2 gap-8 mb-8">' +
          '<div class="panel" style="margin:0"><span class="eyebrow">Brand Story</span><p class="text-sm text-charcoal mt-2">' + U.esc(d.story || d.description) + '</p><div class="flex gap-4 mt-4 text-xs text-muted"><span>' + U.esc(d.instagram || '') + '</span><span>' + U.esc(d.website || '') + '</span></div></div>' +
          '<div class="panel" style="margin:0"><span class="eyebrow">Collections</span><div class="flex flex-wrap gap-2 mt-3">' + (d.collections || []).map(function (c) { return '<span class="badge badge-beige">' + U.esc(c) + '</span>'; }).join('') + '</div><div class="text-xs text-muted mt-4">Public Storefront URL: <strong>modera.com/designers/' + U.esc(d.slug) + '</strong></div></div>' +
        '</div>' +
        '<h2 class="section-title mb-6">Shop ' + U.esc(d.brandName) + ' (' + products.length + ')</h2>' +
        '<div class="grid-4 mb-8">' + (products.length ? products.map(C.productCard).join('') : '<div class="empty-state" style="grid-column:1/-1">New pieces arriving soon.</div>') + '</div>' +
        '<div class="divider"></div>' +
        '<div class="grid-2 gap-8 mb-8">' +
          '<div><h3 class="font-serif mb-4" style="font-size:1.7rem">Store Reviews (' + reviews.length + ')</h3>' +
            (reviews.length ? reviews.map(function (r) { return '<div style="padding:12px 0;border-bottom:1px solid var(--color-border)">' + U.stars(r.rating) + '<p class="text-sm mt-1">' + U.esc(r.comment) + '</p><span class="text-xs text-muted">— ' + U.esc(r.authorName) + '</span></div>'; }).join('') : '<p class="text-sm text-muted">No reviews yet.</p>') +
          '</div>' +
          '<form class="panel" id="store-review-form" data-target-type="designer" data-target-id="' + U.esc(d.id) + '" style="margin:0">' +
            '<h3 class="font-serif mb-3" style="font-size:1.4rem">Leave a Store Review</h3>' +
            '<div class="form-group mb-3"><label class="form-label">Rating</label><select name="rating" class="select"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select></div>' +
            '<div class="form-group mb-3"><label class="form-label">Comment</label><textarea name="comment" class="textarea" required></textarea></div>' +
            '<button class="btn btn-primary btn-sm" type="submit">Post Review</button>' +
          '</form>' +
        '</div>' +
      '</div>';
  }

  function bindDesignerStorefront() {
    var rf = document.getElementById('store-review-form');
    if (rf) bindReviewForm(rf);
  }

  function renderCartDrawer() {
    var st = S.getState();
    var body = document.getElementById('cart-drawer-body');
    var footer = document.getElementById('cart-drawer-footer');
    if (!body || !footer) return;
    if (!st.cart.length) {
      body.innerHTML = '<div class="empty-state"><p class="mb-4">Your shopping bag is currently empty.</p><a href="#/shop" class="btn btn-primary btn-sm" data-action="close-drawers">Explore Shop</a></div>';
      footer.innerHTML = '';
      return;
    }
    var subtotal = st.cart.reduce(function (s, i) { return s + (i.price * i.qty); }, 0);
    body.innerHTML = st.cart.map(function (it, idx) {
      return '<div class="cart-item">' +
        '<img src="' + U.esc(it.image) + '" alt="' + U.esc(it.name) + '" />' +
        '<div class="flex flex-col gap-1">' +
          '<div class="flex justify-between gap-2"><strong class="text-sm">' + U.esc(it.name) + '</strong><button class="text-xs text-muted" data-action="cart-remove" data-index="' + idx + '">Remove</button></div>' +
          '<div class="text-xs text-muted">Size: ' + U.esc(it.size) + ' · ' + U.esc(it.colour) + '</div>' +
          '<div class="flex justify-between items-center mt-2">' +
            '<div class="qty-control">' +
              '<button data-action="cart-qty" data-index="' + idx + '" data-delta="-1" aria-label="Decrease">−</button>' +
              '<span>' + it.qty + '</span>' +
              '<button data-action="cart-qty" data-index="' + idx + '" data-delta="1" aria-label="Increase">+</button>' +
            '</div>' +
            '<span class="text-sm fw-500">' + U.gbp(it.price * it.qty) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    footer.innerHTML = '<div class="flex justify-between mb-2"><span class="text-sm text-charcoal">Subtotal</span><strong class="text-md">' + U.gbp(subtotal) + '</strong></div>' +
      '<div class="text-xs text-muted mb-4">Delivery options & studio pickup calculated at checkout.</div>' +
      '<a href="#/checkout" class="btn btn-primary btn-block" data-action="close-drawers">Proceed to Checkout</a>';
  }

  function renderWishlistDrawer() {
    var st = S.getState();
    var body = document.getElementById('wishlist-drawer-body');
    if (!body) return;
    var items = st.products.filter(function (p) { return st.wishlist.indexOf(p.id) !== -1; });
    if (!items.length) {
      body.innerHTML = '<div class="empty-state"><p>Save pieces you love using the heart icon while browsing.</p></div>';
      return;
    }
    body.innerHTML = items.map(function (p) {
      return '<div class="cart-item">' +
        '<a href="#/product/' + U.esc(p.id) + '" data-action="close-drawers"><img src="' + U.esc(p.image) + '" alt="' + U.esc(p.name) + '" /></a>' +
        '<div class="flex flex-col gap-1">' +
          '<a href="#/product/' + U.esc(p.id) + '" data-action="close-drawers" class="text-sm fw-500">' + U.esc(p.name) + '</a>' +
          '<span class="text-sm">' + U.gbp(p.discountPrice || p.price) + '</span>' +
          '<div class="flex gap-2 mt-2">' +
            '<button class="btn btn-primary btn-xs" data-action="quick-add" data-id="' + U.esc(p.id) + '">Move to Bag</button>' +
            '<button class="btn btn-soft btn-xs" data-action="toggle-wishlist" data-id="' + U.esc(p.id) + '">Remove</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderCheckout() {
    var st = S.getState();
    var user = S.getCurrentUser();
    if (!st.cart.length) {
      return '<section class="section"><div class="container-narrow"><div class="empty-state"><h2 class="font-serif mb-3" style="font-size:2rem">Your bag is empty</h2><a href="#/shop" class="btn btn-primary">Continue Shopping</a></div></div></section>';
    }
    var subtotal = st.cart.reduce(function (s, i) { return s + (i.price * i.qty); }, 0);
    var defAddr = (user && user.shippingAddresses && user.shippingAddresses[0]) || {};
    return '<div class="page-banner"><div class="container"><span class="eyebrow">Secure Checkout (Demo Payment)</span><h1>Complete Your Order</h1></div></div>' +
      '<section class="section-sm"><div class="container"><div class="pdp-grid">' +
        '<form id="checkout-form" class="panel" style="margin:0">' +
          '<h2 class="font-serif mb-4" style="font-size:1.6rem">1. Shipping Address</h2>' +
          '<div class="form-grid">' +
            '<div class="form-group"><label class="form-label">Full Name</label><input class="input" name="name" required value="' + U.esc(defAddr.name || (user ? user.name : '')) + '" /></div>' +
            '<div class="form-group"><label class="form-label">Email</label><input class="input" type="email" name="email" required value="' + U.esc(user ? user.email : '') + '" /></div>' +
            '<div class="form-group full"><label class="form-label">Street Address</label><input class="input" name="line1" required value="' + U.esc(defAddr.line1 || '') + '" placeholder="42 Abbeydale Road" /></div>' +
            '<div class="form-group"><label class="form-label">City</label><input class="input" name="city" required value="' + U.esc(defAddr.city || 'Sheffield') + '" /></div>' +
            '<div class="form-group"><label class="form-label">UK Postcode</label><input class="input" name="postcode" required value="' + U.esc(defAddr.postcode || '') + '" placeholder="S7 1FS" /></div>' +
          '</div>' +
          '<div class="divider"></div>' +
          '<h2 class="font-serif mb-4" style="font-size:1.6rem">2. Delivery Method</h2>' +
          '<div class="flex flex-col gap-2">' +
            '<label class="flex justify-between items-center" style="padding:12px;border:1px solid var(--color-border-strong);cursor:pointer"><span><input type="radio" name="delivery" value="4.95|Standard UK Courier (£4.95)" checked /> Standard UK Tracked Courier (2–3 days)</span><strong>£4.95</strong></label>' +
            '<label class="flex justify-between items-center" style="padding:12px;border:1px solid var(--color-border-strong);cursor:pointer"><span><input type="radio" name="delivery" value="9.95|Express Next Day (£9.95)" /> Express Next Working Day</span><strong>£9.95</strong></label>' +
            '<label class="flex justify-between items-center" style="padding:12px;border:1px solid var(--color-border-strong);cursor:pointer"><span><input type="radio" name="delivery" value="0|Studio Pickup — Sheffield / Birmingham (Free)" /> Local Studio Pickup (Sheffield / Birmingham)</span><strong>Free</strong></label>' +
          '</div>' +
          '<div class="divider"></div>' +
          '<h2 class="font-serif mb-2" style="font-size:1.6rem">3. Payment (Simulated Test Checkout)</h2>' +
          '<p class="text-xs text-muted mb-4">No real card is charged in this local demo environment. Enter any placeholder card digits to confirm order creation.</p>' +
          '<div class="form-grid">' +
            '<div class="form-group full"><label class="form-label">Card Number</label><input class="input" placeholder="4242 •••• •••• 4242" required /></div>' +
            '<div class="form-group"><label class="form-label">Expiry</label><input class="input" placeholder="09/29" required /></div>' +
            '<div class="form-group"><label class="form-label">CVC</label><input class="input" placeholder="123" required /></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary btn-block mt-6" id="checkout-submit">Place Order · ' + U.gbp(subtotal + 4.95) + '</button>' +
        '</form>' +
        '<div class="panel" style="margin:0;background:var(--color-ivory)">' +
          '<h3 class="font-serif mb-4" style="font-size:1.5rem">Order Summary</h3>' +
          st.cart.map(function (it) {
            return '<div class="flex justify-between items-center gap-3 mb-3 text-sm">' +
              '<div><div class="fw-500">' + U.esc(it.name) + '</div><div class="text-xs text-muted">' + U.esc(it.size) + ' · ' + U.esc(it.colour) + ' × ' + it.qty + '</div></div>' +
              '<span>' + U.gbp(it.price * it.qty) + '</span>' +
            '</div>';
          }).join('') +
          '<div class="divider"></div>' +
          '<div class="flex justify-between text-sm mb-2"><span>Subtotal</span><span>' + U.gbp(subtotal) + '</span></div>' +
          '<div class="flex justify-between text-sm mb-2"><span>Delivery</span><span id="co-fee">£4.95</span></div>' +
          '<div class="flex justify-between fw-600 mt-3" style="font-size:1.1rem"><span>Total (GBP)</span><span id="co-total">' + U.gbp(subtotal + 4.95) + '</span></div>' +
        '</div>' +
      '</div></div></section>';
  }

  function bindCheckout() {
    var form = document.getElementById('checkout-form');
    if (!form) return;
    var subtotal = S.getState().cart.reduce(function (s, i) { return s + (i.price * i.qty); }, 0);
    form.querySelectorAll('input[name="delivery"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        var fee = Number(radio.value.split('|')[0]);
        document.getElementById('co-fee').textContent = fee === 0 ? 'Free' : U.gbp(fee);
        document.getElementById('co-total').textContent = U.gbp(subtotal + fee);
        document.getElementById('checkout-submit').textContent = 'Place Order · ' + U.gbp(subtotal + fee);
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var chosen = form.querySelector('input[name="delivery"]:checked').value.split('|');
      var res = S.placeOrder({
        name: form.name.value,
        email: form.email.value,
        line1: form.line1.value,
        city: form.city.value,
        postcode: form.postcode.value,
        shippingFee: Number(chosen[0]),
        deliveryMethod: chosen[1]
      });
      if (res.ok) {
        U.toast('Order ' + res.order.id + ' confirmed!', 'success');
        document.getElementById('app-main').innerHTML = '<section class="section"><div class="container-narrow">' +
          '<div class="panel text-center">' +
            '<span class="eyebrow">Order Confirmed</span>' +
            '<h1 class="font-serif mt-2" style="font-size:2.4rem">Thank you, ' + U.esc(res.order.customerName) + '</h1>' +
            '<p class="text-charcoal mt-3">Order Reference: <strong>' + U.esc(res.order.id) + '</strong> · Total: <strong>' + U.gbp(res.order.total) + '</strong></p>' +
            '<p class="text-sm text-muted mt-2">Track fulfilment, manage deliveries or request refunds anytime from your dashboard.</p>' +
            '<div class="flex justify-center gap-3 mt-6" style="justify-content:center">' +
              '<a href="#/dashboard" class="btn btn-primary btn-sm">View Order History</a>' +
              '<a href="#/shop" class="btn btn-outline btn-sm">Continue Shopping</a>' +
            '</div>' +
          '</div>' +
        '</div></section>';
      } else {
        U.toast(res.error, 'error');
      }
    });
  }

  return {
    renderShop: renderShop,
    bindShop: bindShop,
    renderProductDetail: renderProductDetail,
    bindProductDetail: bindProductDetail,
    renderDesigners: renderDesigners,
    bindDesigners: bindDesigners,
    renderDesignerStorefront: renderDesignerStorefront,
    bindDesignerStorefront: bindDesignerStorefront,
    renderCartDrawer: renderCartDrawer,
    renderWishlistDrawer: renderWishlistDrawer,
    renderCheckout: renderCheckout,
    bindCheckout: bindCheckout
  };
})();
