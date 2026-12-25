/* MODERA App Shell: Router, Auth Modals, Global Search, Drawers, Footer & Action Delegation */
window.ModeraApp = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var Home = window.ModeraHomePages;
  var Com = window.ModeraCommercePages;
  var Tal = window.ModeraTalentPages;
  var Comm = window.ModeraCommunityPages;
  var Dash = window.ModeraDashboards;
  var Admin = window.ModeraAdmin;

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('modera_theme', next); } catch (e) {}
    var lbl = document.getElementById('theme-label');
    if (lbl) lbl.textContent = next === 'dark' ? 'Light' : 'Dark';
    var mobLbl = document.getElementById('mobile-theme-label');
    if (mobLbl) mobLbl.textContent = next === 'dark' ? 'Switch to Light Mode (Ivory Atelier)' : 'Switch to Dark Mode (Noir Runway)';
  }

  function toggleTheme() {
    var next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    U.toast(next === 'dark' ? 'Noir Runway (Dark Mode) enabled.' : 'Ivory Atelier (Light Mode) enabled.');
  }

  function renderFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;
    footer.innerHTML = '<div class="container">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<a href="#/" class="wordmark wordmark-light">MODERA</a>' +
          '<p class="text-sm mt-4" style="max-width:300px;color:rgba(247,245,240,.68)">Fashion. Creativity. Connection. An interconnected UK ecosystem uniting independent designers, stylists, models and fashion lovers.</p>' +
          '<p class="text-xs mt-4" style="color:var(--color-beige);letter-spacing:.12em;text-transform:uppercase">Sheffield · Birmingham · UK</p>' +
        '</div>' +
        '<div><div class="footer-heading">Platform</div><div class="footer-links"><a href="#/discover">Discover</a><a href="#/designers">Designers</a><a href="#/shop">Shop</a><a href="#/stylists">Stylists</a><a href="#/models">Models</a><a href="#/community">Community</a><a href="#/events">Events</a></div></div>' +
        '<div><div class="footer-heading">Join MODERA</div><div class="footer-links"><button data-action="open-register" data-role="designer">Designer Registration</button><button data-action="open-register" data-role="stylist">Stylist Registration</button><button data-action="open-register" data-role="model">Model Registration</button><button data-action="open-register" data-role="customer">Customer Account</button></div></div>' +
        '<div><div class="footer-heading">Support</div><div class="footer-links"><a href="#/about">About MODERA</a><a href="#/contact">Contact</a><a href="#/help">Help Centre</a><a href="#/privacy">Privacy Policy</a><a href="#/terms">Terms & Conditions</a></div></div>' +
        '<div><div class="footer-heading">Social</div><div class="footer-links"><a href="#/community">Instagram · @modera.uk</a><a href="#/community">TikTok · @moderauk</a><a href="#/community">LinkedIn · MODERA UK</a><a href="#/events">Runway Journal</a></div></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>&copy; 2026 MODERA UK Ltd. All rights reserved. Prices in GBP (£).</span><span>Fashion finds its people.</span></div>' +
    '</div>';
  }

  function updateHeader() {
    var st = S.getState();
    var u = S.getCurrentUser();
    var cartCount = st.cart.reduce(function (s, i) { return s + i.qty; }, 0);
    var cartBadge = document.getElementById('cart-count');
    var wishBadge = document.getElementById('wishlist-count');
    cartBadge.textContent = cartCount; cartBadge.hidden = cartCount === 0;
    wishBadge.textContent = st.wishlist.length; wishBadge.hidden = st.wishlist.length === 0;

    var notifWrap = document.getElementById('notif-wrap');
    var authEl = document.getElementById('auth-actions');
    if (u) {
      notifWrap.hidden = false;
      var myNotifs = st.notifications.filter(function (n) { return n.userId === u.id; });
      var unread = myNotifs.filter(function (n) { return !n.read; }).length;
      var nb = document.getElementById('notif-count');
      nb.textContent = unread; nb.hidden = unread === 0;
      document.getElementById('notif-popover').innerHTML =
        '<div class="popover-header"><strong class="text-xs" style="letter-spacing:.1em;text-transform:uppercase">Notifications</strong><button class="text-xs text-muted" data-action="mark-notifs-read">Mark all read</button></div>' +
        (myNotifs.length ? myNotifs.slice(0, 5).map(function (n) {
          return '<div class="notif-item' + (n.read ? '' : ' unread') + '" onclick="location.hash=\'' + U.esc(n.link || '#/dashboard') + '\'"><strong class="text-xs">' + U.esc(n.title) + '</strong><span class="text-xs text-charcoal">' + U.esc(n.body) + '</span></div>';
        }).join('') : '<div style="padding:16px" class="text-xs text-muted">All caught up.</div>');

      authEl.innerHTML = '<div class="account-menu-wrap">' +
        '<button class="account-trigger" id="account-menu-toggle">' +
          '<span class="avatar-dot">' + U.esc(U.initials(u.name)) + '</span>' +
          '<span>' + U.esc(u.name.split(' ')[0]) + '</span>' +
        '</button>' +
        '<div class="popover-menu" id="account-popover">' +
          '<div style="padding:8px 12px"><div class="fw-500 text-sm">' + U.esc(u.name) + '</div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.08em">' + U.esc(u.activeRole) + '</div></div>' +
          '<div class="popover-divider"></div>' +
          '<a href="' + (u.activeRole === 'admin' ? '#/admin' : '#/dashboard') + '" class="popover-item">Dashboard</a>' +
          (u.roles.indexOf('admin') !== -1 ? '<a href="#/admin" class="popover-item">Admin Console</a>' : '') +
          '<button class="popover-item" data-action="logout" style="color:var(--color-danger)">Sign Out</button>' +
        '</div>' +
      '</div>';
      var trig = document.getElementById('account-menu-toggle');
      var pop = document.getElementById('account-popover');
      if (trig && pop) trig.addEventListener('click', function (e) { e.stopPropagation(); pop.classList.toggle('open'); document.getElementById('notif-popover').classList.remove('open'); });
    } else {
      notifWrap.hidden = true;
      authEl.innerHTML = '<button class="btn btn-soft btn-xs" data-action="open-login">Login</button>' +
        '<button class="btn btn-primary btn-xs" data-action="open-register" data-role="customer">Join MODERA</button>';
    }

    renderMobileDrawer();
    Com.renderCartDrawer();
    Com.renderWishlistDrawer();
  }

  function renderMobileDrawer() {
    var u = S.getCurrentUser();
    var body = document.getElementById('mobile-drawer-body');
    if (!body) return;
    body.innerHTML = '<div class="mobile-drawer-links">' +
      ['Home:#/', 'Discover:#/discover', 'Designers:#/designers', 'Shop:#/shop', 'Stylists:#/stylists', 'Models:#/models', 'Community:#/community', 'Events:#/events', 'About:#/about'].map(function (it) {
        var p = it.split(':');
        return '<a href="' + p[1] + '" data-action="close-drawers">' + p[0] + '</a>';
      }).join('') +
    '</div>' +
    '<div class="flex flex-col gap-2 mt-6">' +
      '<button class="btn btn-soft btn-sm" data-action="toggle-theme"><span id="mobile-theme-label">' + (getTheme() === 'dark' ? 'Switch to Light Mode (Ivory Atelier)' : 'Switch to Dark Mode (Noir Runway)') + '</span></button>' +
      (u
        ? '<a href="' + (u.activeRole === 'admin' ? '#/admin' : '#/dashboard') + '" class="btn btn-primary btn-sm" data-action="close-drawers">My Dashboard (' + U.esc(u.activeRole) + ')</a><button class="btn btn-danger btn-sm" data-action="logout">Sign Out</button>'
        : '<button class="btn btn-outline btn-sm" data-action="open-login">Login</button><button class="btn btn-primary btn-sm" data-action="open-register" data-role="customer">Join MODERA</button>') +
    '</div>';
  }

  function openDrawer(id) {
    closeDrawers();
    var el = document.getElementById(id);
    if (el) { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); }
    document.getElementById('backdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawers() {
    document.querySelectorAll('.drawer.open').forEach(function (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); });
    document.getElementById('backdrop').classList.remove('open');
    document.body.style.overflow = '';
  }

  function openAuthModal(mode, defaultRole) {
    var isReg = mode === 'register';
    var role = defaultRole || 'customer';
    var html = '<div class="tabs" style="margin-bottom:20px">' +
      '<button class="tab-btn' + (!isReg ? ' active' : '') + '" id="auth-tab-login">Sign In</button>' +
      '<button class="tab-btn' + (isReg ? ' active' : '') + '" id="auth-tab-register">Join MODERA</button>' +
    '</div>' +
    (isReg
      ? '<form id="register-form"><div class="form-grid">' +
          '<div class="form-group full"><label class="form-label">I am joining as a</label><select class="select" name="role" id="reg-role">' +
            '<option value="customer"' + (role === 'customer' ? ' selected' : '') + '>Customer — Shop, book stylists & attend events</option>' +
            '<option value="designer"' + (role === 'designer' ? ' selected' : '') + '>Designer — Launch storefront & sell collections</option>' +
            '<option value="stylist"' + (role === 'stylist' ? ' selected' : '') + '>Stylist — Showcase portfolio & accept bookings</option>' +
            '<option value="model"' + (role === 'model' ? ' selected' : '') + '>Model — Portfolio, privacy controls & castings</option>' +
          '</select></div>' +
          '<div class="form-group"><label class="form-label">Full Name</label><input class="input" name="name" required /></div>' +
          '<div class="form-group"><label class="form-label">City (UK)</label><select class="select" name="city">' + S.getState().cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group"><label class="form-label">Email Address</label><input class="input" type="email" name="email" required /></div>' +
          '<div class="form-group"><label class="form-label">Password</label><input class="input" type="password" name="password" required minlength="6" /></div>' +
          '<div id="reg-extra" class="form-group full"></div>' +
        '</div><button class="btn btn-primary btn-block mt-4" type="submit">Create MODERA Account</button></form>'
      : '<form id="login-form">' +
          '<div class="form-group mb-3"><label class="form-label">Email Address</label><input class="input" type="email" name="email" required /></div>' +
          '<div class="form-group mb-4"><label class="form-label">Password</label><input class="input" type="password" name="password" required /></div>' +
          '<button class="btn btn-primary btn-block" type="submit">Sign In</button>' +
          '<div class="text-right mt-2"><button type="button" class="text-xs text-muted" id="forgot-pw-btn">Forgot password?</button></div>' +
        '</form>' +
        '<div class="divider"></div>' +
        '<div class="form-label mb-2">Instant Demo Account Access</div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<button class="btn btn-soft btn-xs" data-demo="u_customer">Customer (Hannah)</button>' +
          '<button class="btn btn-soft btn-xs" data-demo="u_designer">Designer (Atelier Voss)</button>' +
          '<button class="btn btn-soft btn-xs" data-demo="u_stylist">Stylist (Amara)</button>' +
          '<button class="btn btn-soft btn-xs" data-demo="u_model">Model (Priya)</button>' +
          '<button class="btn btn-outline btn-xs" data-demo="u_admin">Administrator</button>' +
        '</div>');

    U.openModal(isReg ? 'Join MODERA' : 'Welcome back to MODERA', html, 'narrow');

    document.getElementById('auth-tab-login').addEventListener('click', function () { openAuthModal('login'); });
    document.getElementById('auth-tab-register').addEventListener('click', function () { openAuthModal('register', role); });

    if (isReg) {
      var roleSel = document.getElementById('reg-role');
      var extra = document.getElementById('reg-extra');
      function renderExtra() {
        var r = roleSel.value;
        if (r === 'designer') extra.innerHTML = '<div class="form-grid"><div class="form-group"><label class="form-label">Brand Name</label><input class="input" name="brandName" required /></div><div class="form-group"><label class="form-label">Brand Category</label><select class="select" name="category">' + S.getState().productCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div><div class="form-group full"><label class="form-label">Brand Description</label><textarea class="textarea" name="bio" required></textarea></div></div>';
        else if (r === 'stylist') extra.innerHTML = '<div class="form-grid"><div class="form-group"><label class="form-label">Specialisation</label><select class="select" name="specialisation">' + S.getState().stylingCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div><div class="form-group"><label class="form-label">Starting Fee (£)</label><input class="input" type="number" name="startingPrice" value="95" /></div></div>';
        else if (r === 'model') extra.innerHTML = '<div class="form-grid"><div class="form-group"><label class="form-label">Height</label><input class="input" name="height" placeholder="175 cm / 5\'9&quot;" /></div><div class="form-group"><label class="form-label">Clothing Size</label><input class="input" name="clothingSize" placeholder="UK 8 / M" /></div></div>';
        else extra.innerHTML = '';
      }
      renderExtra();
      roleSel.addEventListener('change', renderExtra);
      document.getElementById('register-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target;
        var res = S.register({
          role: f.role.value, name: f.name.value, city: f.city.value, email: f.email.value, password: f.password.value,
          brandName: f.brandName ? f.brandName.value : '', category: f.category ? f.category.value : '', bio: f.bio ? f.bio.value : '',
          specialisation: f.specialisation ? f.specialisation.value : '', startingPrice: f.startingPrice ? f.startingPrice.value : 95,
          height: f.height ? f.height.value : '', clothingSize: f.clothingSize ? f.clothingSize.value : ''
        });
        if (res.ok) { U.closeModal(); U.toast('Welcome to MODERA, ' + res.user.name + '!', 'success'); window.location.hash = '#/dashboard'; }
        else U.toast(res.error, 'error');
      });
    } else {
      document.getElementById('login-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var res = S.login(e.target.email.value, e.target.password.value);
        if (res.ok) { U.closeModal(); U.toast('Signed in as ' + res.user.name + '.', 'success'); window.location.hash = res.user.activeRole === 'admin' ? '#/admin' : '#/dashboard'; }
        else U.toast(res.error, 'error');
      });
      document.getElementById('forgot-pw-btn').addEventListener('click', function () {
        U.toast('Password reset link simulated (use Demo Account buttons to sign in immediately).', 'success');
      });
      document.querySelectorAll('[data-demo]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var res = S.loginDemo(btn.getAttribute('data-demo'));
          if (res.ok) { U.closeModal(); U.toast('Signed in as ' + res.user.name + ' (' + res.user.activeRole + ').', 'success'); window.location.hash = res.user.activeRole === 'admin' ? '#/admin' : '#/dashboard'; }
        });
      });
    }
  }

  function runGlobalSearch(query) {
    var box = document.getElementById('global-search-results');
    if (!box) return;
    var q = (query || '').toLowerCase().trim();
    var st = S.getState();
    if (!q) { box.innerHTML = '<div class="text-sm text-muted">Try searching “Sheffield”, “Wool Coat”, “Amara”, “Runway”, “Birmingham” or “Streetwear”.</div>'; return; }
    var prods = st.products.filter(function (p) { return (p.name + ' ' + p.category + ' ' + p.description).toLowerCase().indexOf(q) !== -1; }).slice(0, 4);
    var des = st.designers.filter(function (d) { return (d.brandName + ' ' + d.city + ' ' + d.description).toLowerCase().indexOf(q) !== -1; }).slice(0, 3);
    var sty = st.stylists.filter(function (s) { return (s.name + ' ' + s.city + ' ' + s.specialisation).toLowerCase().indexOf(q) !== -1; }).slice(0, 3);
    var evs = st.events.filter(function (e) { return (e.title + ' ' + e.city + ' ' + e.type).toLowerCase().indexOf(q) !== -1; }).slice(0, 3);

    box.innerHTML = '<div class="grid-2 gap-8">' +
      '<div><div class="form-label mb-3">Products (' + prods.length + ')</div>' + (prods.map(function (p) { return '<a href="#/product/' + p.id + '" data-action="close-search" class="toggle-row"><span>' + U.esc(p.name) + '</span><strong>' + U.gbp(p.discountPrice || p.price) + '</strong></a>'; }).join('') || '<span class="text-xs text-muted">No matching products</span>') + '</div>' +
      '<div><div class="form-label mb-3">Designers (' + des.length + ')</div>' + (des.map(function (d) { return '<a href="#/designers/' + d.slug + '" data-action="close-search" class="toggle-row"><span>' + U.esc(d.brandName) + '</span><span class="text-xs text-muted">' + U.esc(d.city) + '</span></a>'; }).join('') || '<span class="text-xs text-muted">No matching designers</span>') +
      '<div class="form-label mt-6 mb-3">Stylists & Events (' + (sty.length + evs.length) + ')</div>' +
        sty.map(function (s) { return '<a href="#/stylists/' + s.id + '" data-action="close-search" class="toggle-row"><span>' + U.esc(s.name) + ' (Stylist)</span><span class="text-xs text-muted">' + U.esc(s.city) + '</span></a>'; }).join('') +
        evs.map(function (e) { return '<a href="#/events/' + e.id + '" data-action="close-search" class="toggle-row"><span>' + U.esc(e.title) + '</span><span class="text-xs text-muted">' + U.esc(e.city) + '</span></a>'; }).join('') +
      '</div>' +
    '</div>';
  }

  function route() {
    var rawHash = window.location.hash || '#/';
    var clean = rawHash.replace(/^#/, '');
    var qIdx = clean.indexOf('?');
    var path = qIdx === -1 ? clean : clean.slice(0, qIdx);
    var qs = qIdx === -1 ? '' : clean.slice(qIdx + 1);
    if (!path || path[0] !== '/') path = '/';

    var parts = path.split('/').filter(Boolean);
    var main = document.getElementById('app-main');
    var navKey = parts[0] || 'home';

    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === navKey); });

    if (parts.length === 0) { main.innerHTML = Home.renderHome(); Home.bindHome(); }
    else if (parts[0] === 'discover') main.innerHTML = Home.renderDiscover();
    else if (parts[0] === 'about') main.innerHTML = Home.renderAbout();
    else if (parts[0] === 'contact') { main.innerHTML = Home.renderContact(); Home.bindContact(); }
    else if (parts[0] === 'help') main.innerHTML = Home.renderHelp();
    else if (parts[0] === 'privacy') main.innerHTML = Home.renderLegal('privacy');
    else if (parts[0] === 'terms') main.innerHTML = Home.renderLegal('terms');
    else if (parts[0] === 'shop') { main.innerHTML = Com.renderShop(qs); Com.bindShop(); }
    else if (parts[0] === 'product' && parts[1]) { main.innerHTML = Com.renderProductDetail(parts[1]); Com.bindProductDetail(); }
    else if (parts[0] === 'designers' && parts[1]) { main.innerHTML = Com.renderDesignerStorefront(parts[1]); Com.bindDesignerStorefront(); }
    else if (parts[0] === 'designers') { main.innerHTML = Com.renderDesigners(); Com.bindDesigners(); }
    else if (parts[0] === 'checkout') { main.innerHTML = Com.renderCheckout(); Com.bindCheckout(); }
    else if (parts[0] === 'stylists' && parts[1]) { main.innerHTML = Tal.renderStylistProfile(parts[1]); Tal.bindStylistProfile(); }
    else if (parts[0] === 'stylists') { main.innerHTML = Tal.renderStylists(); Tal.bindStylists(); }
    else if (parts[0] === 'models' && parts[1]) main.innerHTML = Tal.renderModelProfile(parts[1]);
    else if (parts[0] === 'models') { main.innerHTML = Tal.renderModels(); Tal.bindModels(); }
    else if (parts[0] === 'community') { main.innerHTML = Comm.renderCommunity(); Comm.bindCommunity(); }
    else if (parts[0] === 'events' && parts[1]) { main.innerHTML = Comm.renderEventDetail(parts[1]); Comm.bindEventDetail(); }
    else if (parts[0] === 'events') main.innerHTML = Comm.renderEvents();
    else if (parts[0] === 'dashboard') { main.innerHTML = Dash.render(); Dash.bind(); }
    else if (parts[0] === 'admin') { main.innerHTML = Admin.render(); Admin.bind(); }
    else { main.innerHTML = Home.renderHome(); Home.bindHome(); }

    updateHeader();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function bindGlobalActions() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var act = btn.getAttribute('data-action');

      if (act === 'toggle-theme') toggleTheme();
      else if (act === 'open-search') {
        document.getElementById('search-overlay').classList.add('open');
        var inp = document.getElementById('global-search-input');
        inp.focus(); runGlobalSearch(inp.value);
      } else if (act === 'close-search') {
        document.getElementById('search-overlay').classList.remove('open');
      } else if (act === 'open-cart') openDrawer('cart-drawer');
      else if (act === 'open-wishlist') openDrawer('wishlist-drawer');
      else if (act === 'close-drawers') closeDrawers();
      else if (act === 'close-modal') U.closeModal();
      else if (act === 'open-login') { closeDrawers(); openAuthModal('login'); }
      else if (act === 'open-register') { closeDrawers(); openAuthModal('register', btn.getAttribute('data-role') || 'customer'); }
      else if (act === 'logout') { S.logout(); closeDrawers(); U.toast('You have been signed out.'); window.location.hash = '#/'; route(); }
      else if (act === 'toggle-wishlist') {
        var added = S.toggleWishlist(btn.getAttribute('data-id'));
        U.toast(added ? 'Saved to wishlist.' : 'Removed from wishlist.');
        route();
      } else if (act === 'quick-add') {
        var res = S.addToCart(btn.getAttribute('data-id'));
        if (res.ok) { U.toast('Added to shopping bag.', 'success'); openDrawer('cart-drawer'); } else U.toast(res.error, 'error');
      } else if (act === 'cart-qty') { S.updateCartQty(Number(btn.getAttribute('data-index')), Number(btn.getAttribute('data-delta'))); updateHeader(); }
      else if (act === 'cart-remove') { S.removeCartItem(Number(btn.getAttribute('data-index'))); updateHeader(); }
      else if (act === 'toggle-follow') {
        var flw = S.toggleFollowDesigner(btn.getAttribute('data-id'));
        U.toast(flw ? 'Following designer storefront.' : 'Unfollowed storefront.');
        route();
      } else if (act === 'toggle-save-stylist') {
        var ss = S.toggleSavedStylist(btn.getAttribute('data-id'));
        U.toast(ss ? 'Stylist saved.' : 'Removed from saved stylists.'); route();
      } else if (act === 'toggle-save-model') {
        var sm = S.toggleSavedModel(btn.getAttribute('data-id'));
        U.toast(sm ? 'Model saved to favourites.' : 'Removed from favourites.'); route();
      } else if (act === 'swap-pdp-img') {
        var mi = document.getElementById('pdp-main-img'); if (mi) mi.src = btn.getAttribute('data-src');
      } else if (act === 'open-booking') {
        Tal.openBookingModal(btn.getAttribute('data-id'), btn.getAttribute('data-service-id'));
      } else if (act === 'post-interest') {
        var pi = S.togglePostInterest(btn.getAttribute('data-id'));
        if (!pi.ok) { U.toast('Please sign in to express interest.', 'error'); openAuthModal('login'); }
        else { U.toast(pi.active ? 'Interest sent!' : 'Interest removed.'); route(); }
      } else if (act === 'post-save') {
        var ps = S.togglePostSaved(btn.getAttribute('data-id'));
        if (!ps.ok) { U.toast('Please sign in to save posts.', 'error'); openAuthModal('login'); }
        else { U.toast(ps.active ? 'Opportunity saved.' : 'Removed from saved.'); route(); }
      } else if (act === 'open-message') {
        if (!S.getCurrentUser()) { U.toast('Please sign in to message members.', 'error'); openAuthModal('login'); return; }
        var uid = btn.getAttribute('data-user-id');
        var name = btn.getAttribute('data-name') || 'Member';
        U.openModal('Message ' + name, '<form id="quick-msg-form"><div class="form-group mb-4"><label class="form-label">Your Message</label><textarea class="textarea" name="text" required placeholder="Introduce your project or enquiry…"></textarea></div><button class="btn btn-primary btn-block" type="submit">Send Message</button></form>', 'narrow');
        document.getElementById('quick-msg-form').addEventListener('submit', function (ev) {
          ev.preventDefault();
          S.sendMessage(uid, ev.target.text.value);
          Dash.setThreadPeer(uid);
          U.closeModal(); U.toast('Message sent!', 'success');
        });
      } else if (act === 'open-report') {
        var tType = btn.getAttribute('data-type'), tId = btn.getAttribute('data-id'), tLabel = btn.getAttribute('data-label');
        U.openModal('Report Concern', '<form id="report-form"><p class="text-sm text-charcoal mb-3">Reporting: <strong>' + U.esc(tLabel) + '</strong></p><div class="form-group mb-4"><label class="form-label">Reason</label><textarea class="textarea" name="reason" required placeholder="Describe fraudulent behaviour, off-platform fee requests or safety concerns…"></textarea></div><button class="btn btn-danger btn-block" type="submit">Submit Report to Moderation</button></form>', 'narrow');
        document.getElementById('report-form').addEventListener('submit', function (ev) {
          ev.preventDefault();
          S.submitReport(tType, tId, tLabel, ev.target.reason.value);
          U.closeModal(); U.toast('Thank you — report sent to our moderation team.', 'success');
        });
      } else if (act === 'block-user') {
        S.blockUser(btn.getAttribute('data-id'));
        U.toast('User blocked. Their posts will no longer appear in your feed.'); route();
      } else if (act === 'open-new-post') {
        if (!S.getCurrentUser()) { U.toast('Sign in to publish a collaboration post.', 'error'); openAuthModal('login'); return; }
        U.openModal('Publish Collaboration / Discussion', '<form id="new-post-form"><div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Category</label><select class="select" name="category"><option>Collaboration</option><option>Availability</option><option>Photography</option><option>Discussion</option><option>Project Announcement</option></select></div>' +
          '<div class="form-group"><label class="form-label">City</label><select class="select" name="city">' + S.getState().cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group full"><label class="form-label">Headline</label><input class="input" name="title" required /></div>' +
          '<div class="form-group full"><label class="form-label">Details</label><textarea class="textarea" name="body" required></textarea></div>' +
          '<div class="form-group full"><label class="form-label">Tags (comma-separated)</label><input class="input" name="tags" placeholder="Sheffield, Editorial, Paid" /></div>' +
        '</div><button class="btn btn-primary btn-block mt-4" type="submit">Publish Post</button></form>');
        document.getElementById('new-post-form').addEventListener('submit', function (ev) {
          ev.preventDefault(); var f = ev.target;
          S.addCommunityPost({ category: f.category.value, city: f.city.value, title: f.title.value, body: f.body.value, tags: f.tags.value });
          U.closeModal(); U.toast('Post published!', 'success'); route();
        });
      } else if (act === 'open-new-casting') {
        if (!S.getCurrentUser()) { U.toast('Sign in to publish a casting call.', 'error'); openAuthModal('login'); return; }
        U.openModal('Publish Casting Opportunity', '<form id="new-cast-form"><div class="form-grid">' +
          '<div class="form-group full"><label class="form-label">Project Title</label><input class="input" name="title" required /></div>' +
          '<div class="form-group"><label class="form-label">Location</label><select class="select" name="location">' + S.getState().cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group"><label class="form-label">Category</label><select class="select" name="category">' + S.getState().modellingCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group"><label class="form-label">Shoot Dates</label><input class="input" name="dates" required placeholder="12 Mar 2027" /></div>' +
          '<div class="form-group"><label class="form-label">Deadline</label><input type="date" class="input" name="deadline" required value="2027-02-28" /></div>' +
          '<div class="form-group full"><label class="form-label">Compensation</label><input class="input" name="compensation" required placeholder="£300/day + travel" /></div>' +
          '<div class="form-group full"><label class="form-label">Requirements</label><textarea class="textarea" name="requirements" required></textarea></div>' +
        '</div><button class="btn btn-primary btn-block mt-4" type="submit">Publish Casting</button></form>');
        document.getElementById('new-cast-form').addEventListener('submit', function (ev) {
          ev.preventDefault(); var f = ev.target; var u = S.getCurrentUser();
          S.mutate(function (draft) {
            draft.castings.unshift({
              id: U.uid('c'), title: f.title.value, brandName: u.name, designerId: u.designerId || '', ownerUserId: u.id,
              location: f.location.value, category: f.category.value, dates: f.dates.value, deadline: f.deadline.value,
              compensation: f.compensation.value, requirements: f.requirements.value, experience: 'Open', status: 'Open', verified: !!u.verified, createdAt: new Date().toISOString()
            });
          });
          U.closeModal(); U.toast('Casting call published!', 'success'); route();
        });
      } else if (act === 'apply-casting') {
        if (!S.getCurrentUser()) { U.toast('Sign in to apply for castings.', 'error'); openAuthModal('login'); return; }
        var cid = btn.getAttribute('data-id'), ctitle = btn.getAttribute('data-title');
        U.openModal('Apply: ' + ctitle, '<form id="apply-cast-form"><div class="form-group mb-3"><label class="form-label">Portfolio Link</label><input class="input" name="link" placeholder="https://instagram.com/..." required /></div><div class="form-group mb-4"><label class="form-label">Note & Availability</label><textarea class="textarea" name="note" required></textarea></div><button class="btn btn-primary btn-block" type="submit">Submit Application</button></form>', 'narrow');
        document.getElementById('apply-cast-form').addEventListener('submit', function (ev) {
          ev.preventDefault();
          var r = S.applyCasting(cid, ev.target.link.value, ev.target.note.value);
          U.closeModal(); U.toast(r.ok ? 'Application submitted!' : r.error, r.ok ? 'success' : 'error');
        });
      } else if (act === 'invite-model') {
        if (!S.getCurrentUser()) { U.toast('Sign in to invite models.', 'error'); openAuthModal('login'); return; }
        var mid = btn.getAttribute('data-id'), mname = btn.getAttribute('data-name');
        U.openModal('Invite ' + mname, '<form id="invite-form"><div class="form-grid"><div class="form-group full"><label class="form-label">Project Title</label><input class="input" name="project" required /></div><div class="form-group"><label class="form-label">Location</label><input class="input" name="location" value="Sheffield" required /></div><div class="form-group"><label class="form-label">Date</label><input type="date" class="input" name="date" required value="2027-02-20" /></div><div class="form-group full"><label class="form-label">Fee / Compensation</label><input class="input" name="fee" value="£350/day" required /></div></div><button class="btn btn-primary btn-block mt-4" type="submit">Send Invitation</button></form>', 'narrow');
        document.getElementById('invite-form').addEventListener('submit', function (ev) {
          ev.preventDefault(); var f = ev.target;
          S.sendModelInvitation(mid, f.project.value, f.location.value, f.date.value, f.fee.value);
          U.closeModal(); U.toast('Collaboration invitation sent!', 'success');
        });
      } else if (act === 'open-event-apply') {
        var evId = btn.getAttribute('data-event-id'), appType = btn.getAttribute('data-app-type');
        var u = S.getCurrentUser();
        U.openModal(appType + ' Application', '<form id="ea-form"><div class="form-group mb-3"><label class="form-label">Name / Brand / Company</label><input class="input" name="name" required value="' + U.esc(u ? u.name : '') + '" /></div><div class="form-group mb-3"><label class="form-label">Email</label><input class="input" type="email" name="email" required value="' + U.esc(u ? u.email : '') + '" /></div><div class="form-group mb-4"><label class="form-label">Notes & Portfolio / Proposal</label><textarea class="textarea" name="notes" required></textarea></div><button class="btn btn-primary btn-block" type="submit">Submit Application</button></form>', 'narrow');
        document.getElementById('ea-form').addEventListener('submit', function (ev) {
          ev.preventDefault(); var f = ev.target;
          S.submitEventApplication(evId, appType, f.name.value, f.email.value, f.notes.value);
          U.closeModal(); U.toast(appType + ' application submitted!', 'success');
        });
      } else if (act === 'toggle-accordion') {
        var panel = btn.nextElementSibling;
        if (panel) { panel.hidden = !panel.hidden; btn.lastElementChild.textContent = panel.hidden ? '+' : '−'; }
      } else if (act === 'mark-notifs-read') {
        var cu = S.getCurrentUser(); if (cu) S.markAllNotificationsRead(cu.id);
      } else if (act === 'edit-product') Dash.openProductModal(btn.getAttribute('data-id'));
      else if (act === 'toggle-archive-product') {
        S.mutate(function (d) { var p = d.products.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (p) p.status = p.status === 'Active' ? 'Archived' : 'Active'; });
        route();
      } else if (act === 'set-designer-plan') {
        S.mutate(function (d) { var des = d.designers.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (des) des.plan = btn.getAttribute('data-plan'); });
        U.toast('Subscription updated.', 'success'); route();
      } else if (act === 'app-status') {
        S.mutate(function (d) { var a = d.applications.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (a) a.status = btn.getAttribute('data-status'); });
        U.toast('Application status updated.', 'success'); route();
      } else if (act === 'inv-status') {
        S.mutate(function (d) { var i = d.invitations.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (i) i.status = btn.getAttribute('data-status'); });
        U.toast('Invitation updated.', 'success'); route();
      } else if (act === 'model-avail') {
        S.mutate(function (d) { var m = d.models.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (m) m.availability = btn.getAttribute('data-val'); });
        U.toast('Availability updated.', 'success'); route();
      } else if (act === 'unblock-date') {
        var cur = S.getCurrentUser();
        S.mutate(function (d) { var s = d.stylists.find(function (x) { return x.id === cur.stylistId || x.userId === cur.id; }); if (s) s.blockedDates = s.blockedDates.filter(function (x) { return x !== btn.getAttribute('data-date'); }); });
        route();
      } else if (act === 'request-refund') {
        var oid = btn.getAttribute('data-id');
        U.openModal('Request Cancellation / Refund', '<form id="refund-form"><div class="form-group mb-4"><label class="form-label">Reason</label><textarea class="textarea" name="reason" required></textarea></div><button class="btn btn-danger btn-block" type="submit">Submit Request</button></form>', 'narrow');
        document.getElementById('refund-form').addEventListener('submit', function (ev) {
          ev.preventDefault(); S.requestOrderRefund(oid, ev.target.reason.value); U.closeModal(); U.toast('Refund request submitted.', 'success'); route();
        });
      } else if (act === 'cancel-booking') {
        S.updateBookingStatus(btn.getAttribute('data-id'), 'Cancelled'); U.toast('Booking cancelled.'); route();
      } else if (act === 'open-reschedule') {
        var bid = btn.getAttribute('data-id');
        U.openModal('Reschedule Appointment', '<form id="resched-form"><div class="form-grid"><div class="form-group"><label class="form-label">New Date</label><input type="date" class="input" name="date" required value="2027-01-19" /></div><div class="form-group"><label class="form-label">New Slot</label><select class="select" name="slot"><option>09:30</option><option>11:00</option><option>13:30</option><option>15:00</option><option>16:30</option></select></div></div><button class="btn btn-primary btn-block mt-4" type="submit">Confirm Reschedule</button></form>', 'narrow');
        document.getElementById('resched-form').addEventListener('submit', function (ev) {
          ev.preventDefault();
          var r = S.rescheduleBooking(bid, ev.target.date.value, ev.target.slot.value);
          if (r.ok) { U.closeModal(); U.toast('Appointment rescheduled!', 'success'); route(); } else U.toast(r.error, 'error');
        });
      } else if (act === 'select-thread') {
        Dash.setThreadPeer(btn.getAttribute('data-peer')); route();
      } else if (act === 'order-status' && btn.tagName === 'BUTTON') {
        S.updateOrderStatus(btn.getAttribute('data-id'), btn.getAttribute('data-status')); U.toast('Order updated.', 'success'); route();
      } else if (act === 'admin-verify-designer') {
        S.mutate(function (d) { var des = d.designers.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (des) des.status = btn.getAttribute('data-status'); });
        U.toast('Designer verification updated.', 'success'); route();
      } else if (act === 'admin-verify-model') {
        S.mutate(function (d) { var m = d.models.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (m) m.verified = true; });
        U.toast('Model verified!', 'success'); route();
      } else if (act === 'admin-role-decision') {
        var rrid = btn.getAttribute('data-id'), stVal = btn.getAttribute('data-status');
        S.mutate(function (d) {
          var req = d.roleRequests.find(function (x) { return x.id === rrid; });
          if (req) {
            req.status = stVal;
            if (stVal === 'Approved') {
              var usr = d.users.find(function (x) { return x.id === req.userId; });
              if (usr && usr.roles.indexOf(req.requestedRole) === -1) usr.roles.push(req.requestedRole);
            }
          }
        });
        U.toast('Role request ' + stVal.toLowerCase() + '.', 'success'); route();
      } else if (act === 'admin-toggle-suspend') {
        S.mutate(function (d) { var usr = d.users.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (usr) usr.status = usr.status === 'Suspended' ? 'Active' : 'Suspended'; });
        route();
      } else if (act === 'admin-ea-decision') {
        S.mutate(function (d) { var a = d.eventApplications.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (a) a.status = btn.getAttribute('data-status'); });
        U.toast('Application approved.', 'success'); route();
      } else if (act === 'admin-resolve-report') {
        S.mutate(function (d) { var r = d.reports.find(function (x) { return x.id === btn.getAttribute('data-id'); }); if (r) r.status = btn.getAttribute('data-status'); });
        U.toast('Report updated.', 'success'); route();
      }
    });

    document.addEventListener('change', function (e) {
      var el = e.target;
      if (el.matches('select[data-action="order-status"]')) {
        S.updateOrderStatus(el.getAttribute('data-id'), el.value);
        U.toast('Order status updated to ' + el.value + '.', 'success');
      } else if (el.matches('select[data-action="booking-status"]')) {
        S.updateBookingStatus(el.getAttribute('data-id'), el.value);
        U.toast('Booking status updated to ' + el.value + '.', 'success');
      }
    });

    document.getElementById('mobile-menu-toggle').addEventListener('click', function () { openDrawer('mobile-drawer'); });
    document.getElementById('backdrop').addEventListener('click', closeDrawers);
    document.getElementById('modal-root').addEventListener('click', function (e) { if (e.target.id === 'modal-root') U.closeModal(); });
    document.getElementById('global-search-input').addEventListener('input', function (e) { runGlobalSearch(e.target.value); });

    document.getElementById('notif-toggle').addEventListener('click', function (e) {
      e.stopPropagation();
      document.getElementById('notif-popover').classList.toggle('open');
      var ap = document.getElementById('account-popover'); if (ap) ap.classList.remove('open');
    });

    document.addEventListener('click', function () {
      document.querySelectorAll('.popover-menu.open').forEach(function (p) { p.classList.remove('open'); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        U.closeModal();
        closeDrawers();
        document.getElementById('search-overlay').classList.remove('open');
      }
    });

    window.addEventListener('scroll', function () {
      document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  function init() {
    applyTheme(getTheme());
    renderFooter();
    bindGlobalActions();
    S.subscribe(updateHeader);
    window.addEventListener('hashchange', route);
    route();
  }

  return {
    init: init,
    reroute: route,
    openDrawer: openDrawer,
    closeDrawers: closeDrawers,
    openAuthModal: openAuthModal
  };
})();

document.addEventListener('DOMContentLoaded', window.ModeraApp.init);
