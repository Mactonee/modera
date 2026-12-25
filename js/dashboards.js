/* MODERA Role-Specific Dashboards: Customer, Designer, Stylist, Model */
window.ModeraDashboards = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var C = window.ModeraUI;

  var activeTab = 'overview';
  var activeThreadPeer = null;

  function setTab(t) { activeTab = t; }

  function render() {
    var u = S.getCurrentUser();
    if (!u) {
      return '<section class="section"><div class="container-narrow"><div class="empty-state">' +
        '<span class="eyebrow">Account Required</span>' +
        '<h1 class="font-serif mt-2" style="font-size:2.4rem">Sign in to access your dashboard</h1>' +
        '<p class="mt-3 mb-6">Manage your storefront, styling calendar, model portfolio, orders, bookings and messages.</p>' +
        '<button class="btn btn-primary" data-action="open-login">Sign In / Demo Accounts</button>' +
      '</div></div></section>';
    }
    var role = u.activeRole || u.roles[0] || 'customer';
    if (role === 'admin') {
      return window.ModeraAdmin.render();
    }

    var navItems = getNavItems(role);
    if (!navItems.some(function (n) { return n.id === activeTab; })) activeTab = 'overview';

    var roleSwitcher = u.roles.length > 1
      ? '<div class="form-group"><label class="form-label">Active Role</label><select class="select" id="dash-role-switch" style="padding:6px 8px;font-size:0.78rem">' +
          u.roles.map(function (r) { return '<option value="' + U.esc(r) + '"' + (r === role ? ' selected' : '') + '>' + r.toUpperCase() + '</option>'; }).join('') +
        '</select></div>'
      : '';

    var verifyBanner = !u.emailVerified
      ? '<div class="panel" style="background:var(--color-warning-bg);border-color:#EAD6A8;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">' +
          '<span class="text-sm"><strong>Email verification pending:</strong> Confirm <em>' + U.esc(u.email) + '</em> to verify your account.</span>' +
          '<button class="btn btn-primary btn-xs" id="verify-email-btn">Verify Email Now (Demo)</button>' +
        '</div>'
      : '';

    return '<div class="dashboard-layout">' +
      '<aside class="dash-sidebar">' +
        '<div class="dash-profile-mini">' +
          '<div class="avatar-dot" style="width:40px;height:40px">' + (u.avatar ? '<img src="' + U.esc(u.avatar) + '" alt="" />' : U.esc(U.initials(u.name))) + '</div>' +
          '<div style="min-width:0"><div class="fw-500 text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + U.esc(u.name) + '</div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.08em">' + U.esc(role) + '</div></div>' +
        '</div>' +
        roleSwitcher +
        '<nav class="dash-nav" aria-label="Dashboard navigation">' +
          navItems.map(function (n) {
            return '<button class="dash-nav-btn' + (activeTab === n.id ? ' active' : '') + '" data-dash-tab="' + n.id + '"><span>' + U.esc(n.label) + '</span>' + (n.badge ? '<span class="badge badge-dark">' + n.badge + '</span>' : '') + '</button>';
          }).join('') +
        '</nav>' +
        '<div class="mt-4" style="padding-top:12px;border-top:1px solid var(--color-border)">' +
          '<button class="dash-nav-btn" data-action="logout" style="color:var(--color-danger)">Sign Out</button>' +
        '</div>' +
      '</aside>' +
      '<div class="dash-main">' + verifyBanner + renderTabContent(role, u, activeTab) + '</div>' +
    '</div>';
  }

  function getNavItems(role) {
    if (role === 'designer') return [
      { id: 'overview', label: 'Overview' },
      { id: 'storefront', label: 'My Storefront' },
      { id: 'products', label: 'Products' },
      { id: 'collections', label: 'Collections' },
      { id: 'orders', label: 'Orders' },
      { id: 'customers', label: 'Customers' },
      { id: 'collaborations', label: 'Collaborations & Castings' },
      { id: 'messages', label: 'Messages' },
      { id: 'analytics', label: 'Analytics' },
      { id: 'subscription', label: 'Subscription' },
      { id: 'earnings', label: 'Earnings & Payouts' },
      { id: 'settings', label: 'Settings' }
    ];
    if (role === 'stylist') return [
      { id: 'overview', label: 'Overview' },
      { id: 'profile', label: 'My Profile' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'services', label: 'Services & Pricing' },
      { id: 'appointments', label: 'Appointments' },
      { id: 'calendar', label: 'Availability Calendar' },
      { id: 'clients', label: 'Clients' },
      { id: 'messages', label: 'Messages' },
      { id: 'earnings', label: 'Earnings & Payouts' },
      { id: 'reviews', label: 'Reviews' },
      { id: 'subscription', label: 'Subscription' },
      { id: 'settings', label: 'Settings' }
    ];
    if (role === 'model') return [
      { id: 'overview', label: 'Overview' },
      { id: 'portfolio', label: 'My Portfolio & Privacy' },
      { id: 'opportunities', label: 'Casting Opportunities' },
      { id: 'applications', label: 'Applications' },
      { id: 'invitations', label: 'Invitations' },
      { id: 'availability', label: 'Availability' },
      { id: 'messages', label: 'Messages' },
      { id: 'views', label: 'Profile Views' },
      { id: 'settings', label: 'Settings' }
    ];
    return [
      { id: 'overview', label: 'Overview' },
      { id: 'orders', label: 'My Orders' },
      { id: 'bookings', label: 'My Bookings' },
      { id: 'tickets', label: 'My Event Tickets' },
      { id: 'wishlist', label: 'Wishlist' },
      { id: 'followed', label: 'Followed Designers' },
      { id: 'saved-stylists', label: 'Saved Stylists' },
      { id: 'messages', label: 'Messages' },
      { id: 'notifications', label: 'Notifications' },
      { id: 'reviews', label: 'Reviews' },
      { id: 'settings', label: 'Account Settings' }
    ];
  }

  function renderTabContent(role, u, tab) {
    if (tab === 'messages') return renderInbox(u);
    if (tab === 'settings') return renderSettings(u);
    if (tab === 'notifications') return renderNotifications(u);
    if (role === 'designer') return renderDesignerTab(u, tab);
    if (role === 'stylist') return renderStylistTab(u, tab);
    if (role === 'model') return renderModelTab(u, tab);
    return renderCustomerTab(u, tab);
  }

  /* ---- DESIGNER ---- */
  function renderDesignerTab(u, tab) {
    var st = S.getState();
    var d = st.designers.find(function (x) { return x.id === u.designerId || x.userId === u.id; }) || st.designers[0];
    var myProducts = st.products.filter(function (p) { return p.designerId === d.id; });
    var myOrders = st.orders.filter(function (o) { return o.items.some(function (i) { return i.designerId === d.id; }); });
    var totalSales = myOrders.reduce(function (s, o) {
      return s + o.items.filter(function (i) { return i.designerId === d.id; }).reduce(function (x, i) { return x + i.price * i.qty; }, 0);
    }, 0);
    var completed = myOrders.filter(function (o) { return o.status === 'Delivered'; }).length;
    var pending = myOrders.filter(function (o) { return ['Processing', 'Packed', 'Shipped', 'Refund Requested'].indexOf(o.status) !== -1; }).length;
    var views = myProducts.reduce(function (s, p) { return s + (p.views || 0); }, 0);
    var compPct = U.calcProfileCompletion(u, d);

    if (tab === 'overview') {
      return '<div class="dash-header"><div><span class="eyebrow">Designer Dashboard · ' + U.esc(d.city) + '</span><h1>' + U.esc(d.brandName) + '</h1></div>' +
        '<div class="flex gap-2"><a href="#/designers/' + U.esc(d.slug) + '" class="btn btn-outline btn-xs">View Public Storefront</a><button class="btn btn-primary btn-xs" id="btn-add-product">+ New Product</button></div></div>' +
        '<div class="panel" style="padding:16px 20px"><div class="flex justify-between text-xs mb-2"><span class="fw-500">Storefront Profile Completion</span><span>' + compPct + '%</span></div><div class="progress-track"><div class="progress-fill" style="width:' + compPct + '%"></div></div></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi-card"><span class="kpi-label">Total Sales</span><span class="kpi-value">' + U.gbp(totalSales + 3820) + '</span><span class="kpi-note">Gross marketplace revenue</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Completed Orders</span><span class="kpi-value">' + (completed + 24) + '</span><span class="kpi-note">Fulfilled & delivered</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Pending Orders</span><span class="kpi-value">' + pending + '</span><span class="kpi-note">Awaiting dispatch / action</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Product Views</span><span class="kpi-value">' + views.toLocaleString() + '</span><span class="kpi-note">Across ' + myProducts.length + ' listings</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Store Followers</span><span class="kpi-value">' + (d.followers || 0).toLocaleString() + '</span><span class="kpi-note">' + U.esc(d.status) + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Payout Balance</span><span class="kpi-value">' + U.gbp(d.payoutBalance || 0) + '</span><span class="kpi-note">Net after 12% fee</span></div>' +
        '</div>' +
        '<div class="panel"><div class="panel-header"><h2 class="font-serif" style="font-size:1.5rem">6-Month Revenue Trend (GBP)</h2></div>' +
          U.renderBarChart(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [1240, 1680, 1920, 2150, 2890, 3420 + totalSales]) +
        '</div>';
    }
    if (tab === 'storefront') {
      return '<div class="dash-header"><div><span class="eyebrow">Public URL: modera.com/designers/' + U.esc(d.slug) + '</span><h1>My Storefront</h1></div></div>' +
        '<form class="panel" id="designer-store-form">' +
          '<div class="form-grid">' +
            '<div class="form-group"><label class="form-label">Brand Name</label><input class="input" name="brandName" value="' + U.esc(d.brandName) + '" required /></div>' +
            '<div class="form-group"><label class="form-label">City</label><select class="select" name="city">' + st.cities.map(function (c) { return '<option' + (c.name === d.city ? ' selected' : '') + '>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Primary Category</label><select class="select" name="category">' + st.productCategories.map(function (c) { return '<option' + (c === d.category ? ' selected' : '') + '>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Instagram</label><input class="input" name="instagram" value="' + U.esc(d.instagram || '') + '" /></div>' +
            '<div class="form-group full"><label class="form-label">Short Description</label><input class="input" name="description" value="' + U.esc(d.description) + '" /></div>' +
            '<div class="form-group full"><label class="form-label">Brand Story</label><textarea class="textarea" name="story">' + U.esc(d.story || '') + '</textarea></div>' +
            '<div class="form-group full"><label class="form-label">Upload New Cover Photo (optional)</label><input type="file" accept="image/*" class="input" name="coverFile" /></div>' +
          '</div>' +
          '<button class="btn btn-primary mt-4" type="submit">Save Storefront Changes</button>' +
        '</form>';
    }
    if (tab === 'products') {
      return '<div class="dash-header"><div><span class="eyebrow">Catalogue Management</span><h1>Products (' + myProducts.length + ')</h1></div><button class="btn btn-primary btn-sm" id="btn-add-product">+ Create Product</button></div>' +
        '<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
          myProducts.map(function (p) {
            return '<tr><td><div class="flex items-center gap-3"><img src="' + U.esc(p.image) + '" style="width:44px;height:54px;object-fit:cover;border:1px solid var(--color-border)" /><div><strong>' + U.esc(p.name) + '</strong><div class="text-xs text-muted">' + U.esc((p.sizes || []).join(', ')) + '</div></div></div></td>' +
              '<td>' + U.esc(p.category) + '</td>' +
              '<td>' + U.gbp(p.discountPrice || p.price) + (p.discountPrice ? ' <span class="price-old">' + U.gbp(p.price) + '</span>' : '') + '</td>' +
              '<td>' + p.stock + '</td>' +
              '<td>' + U.statusBadge(p.status) + '</td>' +
              '<td><div class="flex gap-2"><button class="btn btn-soft btn-xs" data-action="edit-product" data-id="' + U.esc(p.id) + '">Edit</button><button class="btn btn-danger btn-xs" data-action="toggle-archive-product" data-id="' + U.esc(p.id) + '">' + (p.status === 'Active' ? 'Archive' : 'Restore') + '</button></div></td></tr>';
          }).join('') +
        '</tbody></table></div>';
    }
    if (tab === 'collections') {
      return '<div class="dash-header"><div><h1>Collections</h1></div></div>' +
        '<div class="panel"><div class="flex flex-wrap gap-2 mb-4">' + (d.collections || []).map(function (col) { return '<span class="badge badge-beige" style="padding:8px 12px">' + U.esc(col) + '</span>'; }).join('') + '</div>' +
        '<form id="add-collection-form" class="flex gap-2"><input class="input" name="name" placeholder="New collection name (e.g. SS27 Linen Study)" required /><button class="btn btn-primary btn-sm" type="submit">Add Collection</button></form></div>';
    }
    if (tab === 'orders') {
      return '<div class="dash-header"><div><h1>Store Orders</h1></div></div>' +
        '<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th></tr></thead><tbody>' +
          (myOrders.length ? myOrders.map(function (o) {
            return '<tr><td><strong>' + U.esc(o.id) + '</strong><div class="text-xs text-muted">' + U.formatDate(o.createdAt) + '</div></td>' +
              '<td>' + U.esc(o.customerName) + '<div class="text-xs text-muted">' + U.esc(o.address.city) + '</div></td>' +
              '<td>' + o.items.length + ' piece(s)</td>' +
              '<td>' + U.gbp(o.total) + '</td>' +
              '<td>' + U.statusBadge(o.status) + '</td>' +
              '<td><select class="select" data-action="order-status" data-id="' + U.esc(o.id) + '" style="padding:4px 8px;font-size:0.75rem;min-width:130px">' +
                ['Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'].map(function (stOpt) { return '<option' + (o.status === stOpt ? ' selected' : '') + '>' + stOpt + '</option>'; }).join('') +
              '</select></td></tr>';
          }).join('') : '<tr><td colspan="6" class="text-center text-muted">No orders yet.</td></tr>') +
        '</tbody></table></div>';
    }
    if (tab === 'customers') {
      var custMap = {};
      myOrders.forEach(function (o) { custMap[o.customerEmail] = o.customerName; });
      var custs = Object.keys(custMap);
      return '<div class="dash-header"><div><h1>Customers</h1></div></div><div class="panel">' +
        (custs.length ? custs.map(function (em) { return '<div class="toggle-row"><div><strong>' + U.esc(custMap[em]) + '</strong><div class="text-xs text-muted">' + U.esc(em) + '</div></div><span class="badge">Repeat UK Buyer</span></div>'; }).join('') : '<p class="text-sm text-muted">Customers appear here after orders are placed.</p>') +
      '</div>';
    }
    if (tab === 'collaborations') {
      var myCastings = st.castings.filter(function (c) { return c.ownerUserId === u.id || c.designerId === d.id; });
      var apps = st.applications.filter(function (a) { return myCastings.some(function (c) { return c.id === a.castingId; }); });
      return '<div class="dash-header"><div><h1>Collaborations & Castings</h1></div><button class="btn btn-primary btn-sm" data-action="open-new-casting">+ Publish Casting</button></div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Active Casting Calls (' + myCastings.length + ')</h3>' +
          myCastings.map(function (c) { return '<div class="toggle-row"><div><strong>' + U.esc(c.title) + '</strong><div class="text-xs text-muted">' + U.esc(c.location) + ' · ' + U.esc(c.dates) + ' · ' + U.esc(c.compensation) + '</div></div>' + U.statusBadge(c.status) + '</div>'; }).join('') +
        '</div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Model Applications (' + apps.length + ')</h3>' +
          (apps.length ? apps.map(function (a) { return '<div class="toggle-row"><div><strong>' + U.esc(a.modelName) + '</strong> — ' + U.esc(a.castingTitle) + '<div class="text-xs text-muted">' + U.esc(a.note) + '</div></div><div class="flex gap-2">' + U.statusBadge(a.status) + '<button class="btn btn-soft btn-xs" data-action="app-status" data-id="' + U.esc(a.id) + '" data-status="Shortlisted">Shortlist</button><button class="btn btn-primary btn-xs" data-action="app-status" data-id="' + U.esc(a.id) + '" data-status="Accepted">Accept</button></div></div>'; }).join('') : '<p class="text-sm text-muted">No applications received yet.</p>') +
        '</div>';
    }
    if (tab === 'analytics') {
      return '<div class="dash-header"><div><h1>Storefront Analytics</h1></div></div>' +
        '<div class="panel"><h3 class="font-serif mb-2" style="font-size:1.4rem">Product Views by Listing</h3>' +
          U.renderBarChart(myProducts.map(function (p) { return p.name.split(' ')[0]; }), myProducts.map(function (p) { return p.views || 0; }), true) +
        '</div>';
    }
    if (tab === 'subscription') {
      return '<div class="dash-header"><div><h1>Designer Subscription</h1></div></div>' +
        '<div class="grid-3">' +
          ['Starter (£0/mo)', 'Growth (£29/mo)', 'Pro Studio (£49/mo)'].map(function (plan) {
            var active = d.plan === plan;
            return '<div class="panel" style="margin:0;border-color:' + (active ? 'var(--color-black)' : 'var(--color-border)') + '"><h3 class="font-serif" style="font-size:1.5rem">' + plan + '</h3><p class="text-xs text-muted mt-2 mb-4">Includes digital storefront, UK checkout, messaging & runway application access.</p><button class="btn ' + (active ? 'btn-soft' : 'btn-primary') + ' btn-xs" data-action="set-designer-plan" data-id="' + U.esc(d.id) + '" data-plan="' + U.esc(plan) + '">' + (active ? 'Current Plan' : 'Select Plan') + '</button></div>';
          }).join('') +
        '</div>';
    }
    if (tab === 'earnings') {
      return '<div class="dash-header"><div><h1>Earnings & Payouts</h1></div></div>' +
        '<div class="kpi-grid"><div class="kpi-card"><span class="kpi-label">Available Balance</span><span class="kpi-value">' + U.gbp(d.payoutBalance || 0) + '</span></div><div class="kpi-card"><span class="kpi-label">Platform Commission</span><span class="kpi-value">' + st.settings.commissionPct + '%</span></div></div>' +
        '<div class="panel"><p class="text-sm text-charcoal mb-4">Payouts are processed weekly to your connected UK business bank account (simulated in demo mode).</p><button class="btn btn-primary btn-sm" id="request-payout-btn" data-id="' + U.esc(d.id) + '">Request Payout Transfer</button></div>';
    }
    return '';
  }

  /* ---- STYLIST ---- */
  function renderStylistTab(u, tab) {
    var st = S.getState();
    var s = st.stylists.find(function (x) { return x.id === u.stylistId || x.userId === u.id; }) || st.stylists[0];
    var myBookings = st.bookings.filter(function (b) { return b.stylistId === s.id; });
    var completed = myBookings.filter(function (b) { return b.status === 'Completed'; });
    var upcoming = myBookings.filter(function (b) { return b.status === 'Confirmed'; });
    var earned = myBookings.filter(function (b) { return b.status !== 'Cancelled'; }).reduce(function (sum, b) { return sum + b.price; }, 0);
    var myReviews = st.reviews.filter(function (r) { return r.targetType === 'stylist' && r.targetId === s.id; });

    if (tab === 'overview') {
      return '<div class="dash-header"><div><span class="eyebrow">Stylist Dashboard</span><h1>' + U.esc(s.name) + '</h1></div><a href="#/stylists/' + U.esc(s.id) + '" class="btn btn-outline btn-xs">View Public Profile</a></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi-card"><span class="kpi-label">Total Bookings</span><span class="kpi-value">' + myBookings.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Upcoming</span><span class="kpi-value">' + upcoming.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Completed</span><span class="kpi-value">' + completed.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Earnings (GBP)</span><span class="kpi-value">' + U.gbp(earned) + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Rating</span><span class="kpi-value">★ ' + U.esc(s.rating) + '</span></div>' +
        '</div>' +
        '<div class="panel"><div class="panel-header"><h3 class="font-serif" style="font-size:1.4rem">Upcoming Appointments</h3></div>' +
          (upcoming.length ? upcoming.map(function (b) { return '<div class="toggle-row"><div><strong>' + U.esc(b.serviceName) + '</strong> — ' + U.esc(b.customerName) + '<div class="text-xs text-muted">' + U.formatDate(b.date) + ' · ' + U.esc(b.timeSlot) + ' · ' + U.esc(b.mode) + '</div></div><strong>' + U.gbp(b.price) + '</strong></div>'; }).join('') : '<p class="text-sm text-muted">No upcoming appointments.</p>') +
        '</div>';
    }
    if (tab === 'profile') {
      return '<div class="dash-header"><div><h1>My Profile</h1></div></div>' +
        '<form class="panel" id="stylist-profile-form">' +
          '<div class="form-grid">' +
            '<div class="form-group"><label class="form-label">Name</label><input class="input" name="name" value="' + U.esc(s.name) + '" required /></div>' +
            '<div class="form-group"><label class="form-label">City</label><input class="input" name="city" value="' + U.esc(s.city) + '" required /></div>' +
            '<div class="form-group"><label class="form-label">Specialisation</label><select class="select" name="specialisation">' + st.stylingCategories.map(function (c) { return '<option' + (c === s.specialisation ? ' selected' : '') + '>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Starting Price (£)</label><input class="input" type="number" name="startingPrice" value="' + U.esc(s.startingPrice) + '" /></div>' +
            '<div class="form-group full"><label class="form-label">Biography</label><textarea class="textarea" name="bio">' + U.esc(s.bio) + '</textarea></div>' +
          '</div>' +
          '<button class="btn btn-primary mt-4" type="submit">Save Stylist Profile</button>' +
        '</form>';
    }
    if (tab === 'portfolio') {
      return '<div class="dash-header"><div><h1>Portfolio Gallery</h1></div></div>' +
        '<div class="panel"><div class="grid-3 mb-4">' + (s.portfolio || []).map(function (img) { return '<div style="aspect-ratio:4/5;overflow:hidden;border:1px solid var(--color-border)"><img src="' + U.esc(img) + '" style="width:100%;height:100%;object-fit:cover" /></div>'; }).join('') + '</div>' +
        '<form id="add-stylist-photo-form" class="flex gap-2 items-center"><input type="file" accept="image/*" class="input" name="photoFile" required /><button class="btn btn-primary btn-sm" type="submit">Upload Look</button></form></div>';
    }
    if (tab === 'services') {
      return '<div class="dash-header"><div><h1>Services & Pricing</h1></div><button class="btn btn-primary btn-sm" id="btn-add-service">+ Add Package</button></div>' +
        '<div class="panel">' + (s.packages || []).map(function (p) {
          return '<div class="toggle-row"><div><strong>' + U.esc(p.name) + '</strong> (' + U.esc(p.duration) + ')<div class="text-xs text-muted">' + U.esc(p.category) + ' · ' + U.esc(p.description) + '</div></div><strong>' + U.gbp(p.price) + '</strong></div>';
        }).join('') + '</div>';
    }
    if (tab === 'appointments') {
      return '<div class="dash-header"><div><h1>Appointment Management</h1></div></div><div class="panel table-wrap"><table class="data-table"><thead><tr><th>Ref</th><th>Client</th><th>Service</th><th>When</th><th>Mode</th><th>Fee</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
        myBookings.map(function (b) {
          return '<tr><td><strong>' + U.esc(b.id) + '</strong></td><td>' + U.esc(b.customerName) + '</td><td>' + U.esc(b.serviceName) + '</td><td>' + U.formatDate(b.date) + ' · ' + U.esc(b.timeSlot) + '</td><td>' + U.esc(b.mode) + '</td><td>' + U.gbp(b.price) + '</td><td>' + U.statusBadge(b.status) + '</td>' +
            '<td><select class="select" data-action="booking-status" data-id="' + U.esc(b.id) + '" style="padding:4px 8px;font-size:0.74rem">' + ['Confirmed', 'Completed', 'Cancelled'].map(function (x) { return '<option' + (b.status === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    if (tab === 'calendar') {
      return '<div class="dash-header"><div><h1>Availability Calendar</h1></div></div>' +
        '<div class="panel"><p class="text-sm text-charcoal mb-4">Block unavailable dates so customers cannot double-book appointments.</p>' +
        '<form id="block-date-form" class="flex gap-2 mb-4"><input type="date" name="date" class="input" required style="max-width:220px" /><button class="btn btn-primary btn-sm" type="submit">Block Date</button></form>' +
        '<div class="flex flex-wrap gap-2">' + ((s.blockedDates || []).length ? s.blockedDates.map(function (dt) { return '<span class="badge badge-danger">' + U.esc(dt) + ' <button data-action="unblock-date" data-date="' + U.esc(dt) + '" style="margin-left:6px">&times;</button></span>'; }).join('') : '<span class="text-xs text-muted">No dates blocked.</span>') + '</div></div>';
    }
    if (tab === 'clients') {
      var names = {};
      myBookings.forEach(function (b) { names[b.customerName] = b.date; });
      return '<div class="dash-header"><div><h1>Clients</h1></div></div><div class="panel">' + Object.keys(names).map(function (n) { return '<div class="toggle-row"><strong>' + U.esc(n) + '</strong><span class="text-xs text-muted">Latest booking: ' + U.formatDate(names[n]) + '</span></div>'; }).join('') + '</div>';
    }
    if (tab === 'earnings') {
      return '<div class="dash-header"><div><h1>Earnings & Payout History</h1></div></div><div class="panel"><div class="kpi-value mb-2">' + U.gbp(earned) + '</div><p class="text-sm text-muted">Total confirmed & completed styling fees (before 10% platform commission).</p></div>';
    }
    if (tab === 'reviews') {
      return '<div class="dash-header"><div><h1>Client Reviews</h1></div></div><div class="panel">' + (myReviews.length ? myReviews.map(function (r) { return '<div style="padding:12px 0;border-bottom:1px solid var(--color-border)">' + U.stars(r.rating) + '<p class="text-sm mt-1">' + U.esc(r.comment) + '</p><span class="text-xs text-muted">— ' + U.esc(r.authorName) + '</span></div>'; }).join('') : '<p class="text-sm text-muted">No reviews yet.</p>') + '</div>';
    }
    return '<div class="dash-header"><div><h1>Stylist Subscription</h1></div></div><div class="panel"><p class="text-sm">Active Plan: <strong>MODERA Stylist Pro (£19/mo)</strong> — unlimited packages, booking calendar & verified badge.</p></div>';
  }

  /* ---- MODEL ---- */
  function renderModelTab(u, tab) {
    var st = S.getState();
    var m = st.models.find(function (x) { return x.id === u.modelId || x.userId === u.id; }) || st.models[0];
    var myApps = st.applications.filter(function (a) { return a.modelUserId === u.id || a.modelId === m.id; });
    var myInvs = st.invitations.filter(function (i) { return i.modelId === m.id; });

    if (tab === 'overview') {
      return '<div class="dash-header"><div><span class="eyebrow">Model Dashboard</span><h1>' + U.esc(m.professionalName || m.name) + '</h1></div><a href="#/models/' + U.esc(m.id) + '" class="btn btn-outline btn-xs">View Public Portfolio</a></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi-card"><span class="kpi-label">Profile Views</span><span class="kpi-value">' + (m.profileViews || 0).toLocaleString() + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Casting Applications</span><span class="kpi-value">' + myApps.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Pending Invitations</span><span class="kpi-value">' + myInvs.filter(function (i) { return i.status === 'Pending'; }).length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Availability</span><span class="kpi-value" style="font-size:1.5rem">' + U.esc(m.availability) + '</span></div>' +
        '</div>';
    }
    if (tab === 'portfolio') {
      var priv = m.privacy || {};
      return '<div class="dash-header"><div><h1>My Portfolio & Privacy Controls</h1></div></div>' +
        '<form class="panel" id="model-privacy-form">' +
          '<h3 class="font-serif mb-3" style="font-size:1.4rem">Public Visibility Settings</h3>' +
          '<div class="toggle-row"><span>Show height publicly (' + U.esc(m.height) + ')</span><input type="checkbox" name="showHeight"' + (priv.showHeight !== false ? ' checked' : '') + ' /></div>' +
          '<div class="toggle-row"><span>Show clothing size publicly (' + U.esc(m.clothingSize) + ')</span><input type="checkbox" name="showSizes"' + (priv.showSizes !== false ? ' checked' : '') + ' /></div>' +
          '<div class="toggle-row"><span>Show detailed measurements publicly (' + U.esc(m.measurements) + ')</span><input type="checkbox" name="showMeasurements"' + (priv.showMeasurements ? ' checked' : '') + ' /></div>' +
          '<div class="toggle-row"><span>Show city publicly (' + U.esc(m.city) + ')</span><input type="checkbox" name="showCity"' + (priv.showCity !== false ? ' checked' : '') + ' /></div>' +
          '<div class="toggle-row"><span>Show social / portfolio link publicly</span><input type="checkbox" name="showInstagram"' + (priv.showInstagram !== false ? ' checked' : '') + ' /></div>' +
          '<button class="btn btn-primary btn-sm mt-4" type="submit">Save Privacy Settings</button>' +
        '</form>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Portfolio Images</h3><div class="grid-4 mb-4">' + (m.portfolio || []).map(function (src) { return '<div style="aspect-ratio:4/5;overflow:hidden;border:1px solid var(--color-border)"><img src="' + U.esc(src) + '" style="width:100%;height:100%;object-fit:cover" /></div>'; }).join('') + '</div>' +
        '<form id="add-model-photo-form" class="flex gap-2 items-center"><input type="file" accept="image/*" class="input" name="photoFile" required /><button class="btn btn-primary btn-sm" type="submit">Upload Portfolio Photo</button></form></div>';
    }
    if (tab === 'opportunities') {
      return '<div class="dash-header"><div><h1>Casting Opportunities</h1></div></div><div class="grid-2">' + st.castings.map(function (c) {
        return '<div class="panel" style="margin:0"><span class="badge badge-beige">' + U.esc(c.location) + '</span><h3 class="font-serif mt-2" style="font-size:1.4rem">' + U.esc(c.title) + '</h3><p class="text-xs text-muted mt-1">' + U.esc(c.brandName) + ' · ' + U.esc(c.dates) + ' · ' + U.esc(c.compensation) + '</p><button class="btn btn-primary btn-xs mt-3" data-action="apply-casting" data-id="' + U.esc(c.id) + '" data-title="' + U.esc(c.title) + '">Apply Now</button></div>';
      }).join('') + '</div>';
    }
    if (tab === 'applications') {
      return '<div class="dash-header"><div><h1>My Casting Applications</h1></div></div><div class="panel">' + (myApps.length ? myApps.map(function (a) { return '<div class="toggle-row"><div><strong>' + U.esc(a.castingTitle) + '</strong><div class="text-xs text-muted">Applied ' + U.formatDate(a.createdAt) + '</div></div>' + U.statusBadge(a.status) + '</div>'; }).join('') : '<p class="text-sm text-muted">No applications submitted yet.</p>') + '</div>';
    }
    if (tab === 'invitations') {
      return '<div class="dash-header"><div><h1>Collaboration Invitations</h1></div></div><div class="panel">' + (myInvs.length ? myInvs.map(function (inv) {
        return '<div class="toggle-row"><div><strong>' + U.esc(inv.project) + '</strong> — ' + U.esc(inv.fromName) + '<div class="text-xs text-muted">' + U.esc(inv.location) + ' · ' + U.formatDate(inv.date) + ' · ' + U.esc(inv.fee) + '</div></div>' +
          '<div class="flex gap-2">' + (inv.status === 'Pending' ? '<button class="btn btn-primary btn-xs" data-action="inv-status" data-id="' + U.esc(inv.id) + '" data-status="Accepted">Accept</button><button class="btn btn-danger btn-xs" data-action="inv-status" data-id="' + U.esc(inv.id) + '" data-status="Declined">Decline</button>' : U.statusBadge(inv.status)) + '</div></div>';
      }).join('') : '<p class="text-sm text-muted">No invitations yet.</p>') + '</div>';
    }
    if (tab === 'availability') {
      return '<div class="dash-header"><div><h1>Availability Status</h1></div></div><div class="panel"><div class="flex gap-2">' +
        ['Available', 'Limited', 'Booked'].map(function (av) { return '<button class="btn ' + (m.availability === av ? 'btn-primary' : 'btn-outline') + ' btn-sm" data-action="model-avail" data-id="' + U.esc(m.id) + '" data-val="' + av + '">' + av + '</button>'; }).join('') +
      '</div></div>';
    }
    return '<div class="dash-header"><div><h1>Profile Views</h1></div></div><div class="panel">' + U.renderBarChart(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [180, 240, 310, 390, 420, m.profileViews ? Math.round(m.profileViews / 4) : 400], true) + '</div>';
  }

  /* ---- CUSTOMER ---- */
  function renderCustomerTab(u, tab) {
    var st = S.getState();
    var myOrders = st.orders.filter(function (o) { return o.userId === u.id || o.customerEmail === u.email; });
    var myBookings = st.bookings.filter(function (b) { return b.customerId === u.id; });
    var myTickets = st.tickets.filter(function (t) { return t.userId === u.id; });
    var myReviews = st.reviews.filter(function (r) { return r.authorId === u.id; });

    if (tab === 'overview') {
      return '<div class="dash-header"><div><span class="eyebrow">Customer Dashboard</span><h1>Welcome back, ' + U.esc(u.name.split(' ')[0]) + '</h1></div><a href="#/shop" class="btn btn-primary btn-xs">Explore Shop</a></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi-card"><span class="kpi-label">My Orders</span><span class="kpi-value">' + myOrders.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Styling Bookings</span><span class="kpi-value">' + myBookings.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Event Passes</span><span class="kpi-value">' + myTickets.length + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Wishlist Items</span><span class="kpi-value">' + st.wishlist.length + '</span></div>' +
        '</div>' +
        (myTickets.length ? '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.5rem">Upcoming Runway Pass</h3>' + C.digitalTicket(myTickets[0]) + '</div>' : '');
    }
    if (tab === 'orders') {
      return '<div class="dash-header"><div><h1>My Orders & Tracking</h1></div></div>' +
        (myOrders.length ? myOrders.map(function (o) {
          var steps = ['Order Confirmed', 'Packed by Atelier', 'Dispatched with UK Courier', 'Delivered'];
          return '<div class="panel">' +
            '<div class="flex justify-between items-center flex-wrap gap-2 mb-3"><div><strong>' + U.esc(o.id) + '</strong> · <span class="text-xs text-muted">' + U.formatDate(o.createdAt) + '</span></div><div class="flex items-center gap-2">' + U.statusBadge(o.status) + '<strong>' + U.gbp(o.total) + '</strong></div></div>' +
            '<div class="text-xs text-muted mb-3">' + o.items.map(function (i) { return U.esc(i.name) + ' (' + U.esc(i.size) + ' × ' + i.qty + ')'; }).join(', ') + ' — ' + U.esc(o.deliveryMethod) + '</div>' +
            '<div class="timeline mb-4">' + steps.map(function (lbl, idx) { return '<div class="timeline-step' + ((o.trackingStep || 0) >= idx + 1 ? ' done' : '') + '">' + lbl + '</div>'; }).join('') + '</div>' +
            (o.status === 'Processing' || o.status === 'Delivered' ? '<button class="btn btn-danger btn-xs" data-action="request-refund" data-id="' + U.esc(o.id) + '">Request Cancellation / Refund</button>' : '') +
          '</div>';
        }).join('') : '<div class="empty-state">No orders yet.</div>');
    }
    if (tab === 'bookings') {
      return '<div class="dash-header"><div><h1>My Styling Bookings</h1></div></div>' +
        (myBookings.length ? myBookings.map(function (b) {
          return '<div class="panel flex justify-between items-center flex-wrap gap-3"><div><strong>' + U.esc(b.serviceName) + '</strong> with ' + U.esc(b.stylistName) + '<div class="text-xs text-muted">' + U.formatDate(b.date) + ' · ' + U.esc(b.timeSlot) + ' · ' + U.esc(b.mode) + ' · ' + U.gbp(b.price) + '</div></div>' +
            '<div class="flex gap-2 items-center">' + U.statusBadge(b.status) +
            (b.status === 'Confirmed' ? '<button class="btn btn-soft btn-xs" data-action="open-reschedule" data-id="' + U.esc(b.id) + '">Reschedule</button><button class="btn btn-danger btn-xs" data-action="cancel-booking" data-id="' + U.esc(b.id) + '">Cancel</button>' : '') +
          '</div></div>';
        }).join('') : '<div class="empty-state">No styling appointments booked yet.</div>');
    }
    if (tab === 'tickets') {
      return '<div class="dash-header"><div><h1>My Event Tickets</h1></div></div><div class="flex flex-col gap-4">' +
        (myTickets.length ? myTickets.map(C.digitalTicket).join('') : '<div class="empty-state">No event tickets yet. <a href="#/events" class="btn-link">Browse Events</a></div>') + '</div>';
    }
    if (tab === 'wishlist') {
      var wl = st.products.filter(function (p) { return st.wishlist.indexOf(p.id) !== -1; });
      return '<div class="dash-header"><div><h1>Wishlist</h1></div></div><div class="grid-3">' + (wl.length ? wl.map(C.productCard).join('') : '<div class="empty-state" style="grid-column:1/-1">Your wishlist is empty.</div>') + '</div>';
    }
    if (tab === 'followed') {
      var fl = st.designers.filter(function (d) { return st.followedDesignerIds.indexOf(d.id) !== -1; });
      return '<div class="dash-header"><div><h1>Followed Designers</h1></div></div><div class="grid-3">' + (fl.length ? fl.map(C.designerCard).join('') : '<div class="empty-state" style="grid-column:1/-1">Follow designers to track new drops.</div>') + '</div>';
    }
    if (tab === 'saved-stylists') {
      var ss = st.stylists.filter(function (s) { return st.savedStylistIds.indexOf(s.id) !== -1; });
      return '<div class="dash-header"><div><h1>Saved Stylists</h1></div></div><div class="grid-3">' + (ss.length ? ss.map(C.stylistCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No saved stylists yet.</div>') + '</div>';
    }
    return '<div class="dash-header"><div><h1>My Reviews</h1></div></div><div class="panel">' + (myReviews.length ? myReviews.map(function (r) { return '<div style="padding:12px 0;border-bottom:1px solid var(--color-border)">' + U.stars(r.rating) + '<p class="text-sm mt-1">' + U.esc(r.comment) + '</p></div>'; }).join('') : '<p class="text-sm text-muted">You have not written any reviews yet.</p>') + '</div>';
  }

  /* ---- SHARED: INBOX, NOTIFICATIONS, SETTINGS ---- */
  function renderInbox(u) {
    var st = S.getState();
    var myMsgs = st.messages.filter(function (m) { return m.fromId === u.id || m.toId === u.id; });
    var peerIds = [];
    myMsgs.forEach(function (m) {
      var peer = m.fromId === u.id ? m.toId : m.fromId;
      if (peerIds.indexOf(peer) === -1) peerIds.push(peer);
    });
    if (activeThreadPeer && peerIds.indexOf(activeThreadPeer) === -1) peerIds.unshift(activeThreadPeer);
    if (!activeThreadPeer && peerIds.length) activeThreadPeer = peerIds[0];

    var activeMsgs = activeThreadPeer ? myMsgs.filter(function (m) { return m.fromId === activeThreadPeer || m.toId === activeThreadPeer; }) : [];
    var peerUser = st.users.find(function (x) { return x.id === activeThreadPeer; });

    return '<div class="dash-header"><div><h1>Private Messages</h1></div></div>' +
      '<div class="inbox-grid">' +
        '<div class="inbox-threads">' +
          (peerIds.length ? peerIds.map(function (pid) {
            var pu = st.users.find(function (x) { return x.id === pid; });
            return '<button class="thread-item' + (pid === activeThreadPeer ? ' active' : '') + '" data-action="select-thread" data-peer="' + U.esc(pid) + '"><strong class="text-sm">' + U.esc(pu ? pu.name : 'MODERA Member') + '</strong><span class="text-xs text-muted">' + U.esc(pu ? pu.activeRole : '') + '</span></button>';
          }).join('') : '<div style="padding:20px" class="text-xs text-muted">Start a conversation from any storefront, stylist or community post.</div>') +
        '</div>' +
        '<div class="inbox-chat">' +
          (activeThreadPeer
            ? '<div style="padding:12px 16px;border-bottom:1px solid var(--color-border);display:flex;justify-content:space-between;align-items:center"><strong>' + U.esc(peerUser ? peerUser.name : 'Member') + '</strong><button class="text-xs text-danger" data-action="block-user" data-id="' + U.esc(activeThreadPeer) + '">Block User</button></div>' +
              '<div class="chat-messages">' + activeMsgs.map(function (m) { return '<div class="chat-bubble' + (m.fromId === u.id ? ' mine' : '') + '">' + U.esc(m.text) + '<div class="text-xs" style="opacity:.65;margin-top:4px">' + U.formatDateTime(m.createdAt) + '</div></div>'; }).join('') + '</div>' +
              '<form class="chat-composer" id="inbox-send-form" data-peer="' + U.esc(activeThreadPeer) + '"><input class="input" name="text" placeholder="Write a message…" required /><button class="btn btn-primary btn-sm" type="submit">Send</button></form>'
            : '<div class="flex items-center justify-center" style="flex:1"><span class="text-sm text-muted">Select a conversation</span></div>') +
        '</div>' +
      '</div>';
  }

  function renderNotifications(u) {
    var list = S.getState().notifications.filter(function (n) { return n.userId === u.id; });
    return '<div class="dash-header"><div><h1>Notifications</h1></div><button class="btn btn-soft btn-xs" id="mark-all-read-btn">Mark All Read</button></div><div class="panel">' +
      (list.length ? list.map(function (n) { return '<div class="toggle-row"><div><strong>' + U.esc(n.title) + '</strong><div class="text-sm text-charcoal">' + U.esc(n.body) + '</div><div class="text-xs text-muted">' + U.formatDateTime(n.createdAt) + '</div></div>' + (n.read ? '' : '<span class="badge badge-dark">New</span>') + '</div>'; }).join('') : '<p class="text-sm text-muted">No notifications yet.</p>') +
    '</div>';
  }

  function renderSettings(u) {
    return '<div class="dash-header"><div><h1>Account Settings</h1></div></div>' +
      '<form class="panel" id="account-settings-form">' +
        '<h3 class="font-serif mb-3" style="font-size:1.4rem">Personal Details</h3>' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Full Name</label><input class="input" name="name" value="' + U.esc(u.name) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">City</label><input class="input" name="city" value="' + U.esc(u.city) + '" required /></div>' +
          '<div class="form-group full"><label class="form-label">Bio</label><textarea class="textarea" name="bio">' + U.esc(u.bio || '') + '</textarea></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-sm mt-4" type="submit">Update Profile</button>' +
      '</form>' +
      '<form class="panel" id="request-role-form">' +
        '<h3 class="font-serif mb-2" style="font-size:1.4rem">Request Additional Account Role</h3>' +
        '<p class="text-xs text-muted mb-3">Current roles: <strong>' + U.esc(u.roles.join(', ')) + '</strong>. Administrators approve cross-role access (e.g. Designer + Stylist).</p>' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Role to Request</label><select class="select" name="role"><option value="designer">Designer</option><option value="stylist">Stylist</option><option value="model">Model</option></select></div>' +
          '<div class="form-group"><label class="form-label">Reason / Experience</label><input class="input" name="reason" required placeholder="Briefly explain how you will use this role" /></div>' +
        '</div>' +
        '<button class="btn btn-outline btn-sm mt-4" type="submit">Submit Role Request</button>' +
      '</form>' +
      '<div class="panel" style="border-color:#E8C1C1">' +
        '<h3 class="font-serif mb-2" style="font-size:1.4rem;color:var(--color-danger)">Account Deletion Request</h3>' +
        '<p class="text-xs text-charcoal mb-3">Request permanent removal of your account and profile data under UK GDPR.</p>' +
        '<button class="btn btn-danger btn-xs" id="request-delete-btn">Request Account Deletion</button>' +
      '</div>';
  }

  function openProductModal(existingId) {
    var st = S.getState();
    var u = S.getCurrentUser();
    var d = st.designers.find(function (x) { return x.id === u.designerId || x.userId === u.id; }) || st.designers[0];
    var p = existingId ? st.products.find(function (x) { return x.id === existingId; }) : null;
    U.openModal(p ? 'Edit Product' : 'Create New Product',
      '<form id="product-crud-form">' +
        '<div class="form-grid">' +
          '<div class="form-group full"><label class="form-label">Product Name</label><input class="input" name="name" required value="' + U.esc(p ? p.name : '') + '" /></div>' +
          '<div class="form-group"><label class="form-label">Category</label><select class="select" name="category">' + st.productCategories.map(function (c) { return '<option' + (p && p.category === c ? ' selected' : '') + '>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group"><label class="form-label">Stock Quantity</label><input class="input" type="number" name="stock" min="0" required value="' + U.esc(p ? p.stock : 10) + '" /></div>' +
          '<div class="form-group"><label class="form-label">Price (£)</label><input class="input" type="number" step="0.01" name="price" required value="' + U.esc(p ? p.price : '') + '" /></div>' +
          '<div class="form-group"><label class="form-label">Discount Price (£ optional)</label><input class="input" type="number" step="0.01" name="discountPrice" value="' + U.esc(p && p.discountPrice ? p.discountPrice : '') + '" /></div>' +
          '<div class="form-group"><label class="form-label">Sizes (comma-separated)</label><input class="input" name="sizes" value="' + U.esc(p ? (p.sizes || []).join(', ') : 'XS, S, M, L') + '" /></div>' +
          '<div class="form-group"><label class="form-label">Colours (comma-separated)</label><input class="input" name="colours" value="' + U.esc(p ? (p.colours || []).join(', ') : 'Black, Warm Ivory') + '" /></div>' +
          '<div class="form-group full"><label class="form-label">Description</label><textarea class="textarea" name="description" required>' + U.esc(p ? p.description : '') + '</textarea></div>' +
          '<div class="form-group full"><label class="form-label">Shipping Information</label><input class="input" name="shipping" value="' + U.esc(p ? p.shipping : 'Free UK tracked courier (2–3 working days).') + '" /></div>' +
          '<div class="form-group full"><label class="form-label">Upload Image (optional)</label><input type="file" accept="image/*" class="input" name="imgFile" /></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-block mt-4" type="submit">' + (p ? 'Save Changes' : 'Publish Product') + '</button>' +
      '</form>'
    );
    document.getElementById('product-crud-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var finish = function (dataUrl) {
        S.mutate(function (draft) {
          var payload = {
            name: f.name.value,
            category: f.category.value,
            stock: Number(f.stock.value),
            price: Number(f.price.value),
            discountPrice: f.discountPrice.value ? Number(f.discountPrice.value) : null,
            sizes: f.sizes.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
            colours: f.colours.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
            description: f.description.value,
            shipping: f.shipping.value,
            availability: Number(f.stock.value) > 0 ? (Number(f.stock.value) <= 5 ? 'Low Stock' : 'In Stock') : 'Out of Stock'
          };
          if (p) {
            var target = draft.products.find(function (x) { return x.id === p.id; });
            Object.assign(target, payload);
            if (dataUrl) { target.image = dataUrl; target.gallery = [dataUrl]; }
          } else {
            draft.products.unshift(Object.assign({
              id: U.uid('p'),
              designerId: d.id,
              image: dataUrl || 'assets/images/prod-coat.jpg',
              gallery: [dataUrl || 'assets/images/prod-coat.jpg'],
              featured: false,
              trending: true,
              createdAt: new Date().toISOString(),
              views: 1,
              sales: 0,
              status: 'Active'
            }, payload));
          }
        });
        U.closeModal();
        U.toast(p ? 'Product updated.' : 'Product published to your storefront!', 'success');
        window.ModeraApp.reroute();
      };
      var file = f.imgFile.files && f.imgFile.files[0];
      if (file) U.readFileAsDataUrl(file, finish);
      else finish('');
    });
  }

  function bind() {
    var u = S.getCurrentUser();
    if (!u) return;
    if (u.activeRole === 'admin') {
      window.ModeraAdmin.bind();
      return;
    }

    document.querySelectorAll('[data-dash-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-dash-tab');
        window.ModeraApp.reroute();
      });
    });

    var roleSel = document.getElementById('dash-role-switch');
    if (roleSel) roleSel.addEventListener('change', function () { S.switchActiveRole(roleSel.value); activeTab = 'overview'; window.ModeraApp.reroute(); });

    var verBtn = document.getElementById('verify-email-btn');
    if (verBtn) verBtn.addEventListener('click', function () { S.verifyEmail(u.id); U.toast('Email address verified!', 'success'); window.ModeraApp.reroute(); });

    var addProd = document.getElementById('btn-add-product');
    if (addProd) addProd.addEventListener('click', function () { openProductModal(); });

    var sf = document.getElementById('designer-store-form');
    if (sf) sf.addEventListener('submit', function (e) {
      e.preventDefault();
      var save = function (img) {
        S.mutate(function (draft) {
          var d = draft.designers.find(function (x) { return x.id === u.designerId || x.userId === u.id; });
          if (!d) return;
          d.brandName = sf.brandName.value; d.city = sf.city.value; d.category = sf.category.value;
          d.instagram = sf.instagram.value; d.description = sf.description.value; d.story = sf.story.value;
          if (img) d.coverImage = img;
        });
        U.toast('Storefront updated.', 'success');
        window.ModeraApp.reroute();
      };
      var file = sf.coverFile.files && sf.coverFile.files[0];
      if (file) U.readFileAsDataUrl(file, save); else save('');
    });

    var colForm = document.getElementById('add-collection-form');
    if (colForm) colForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (draft) {
        var d = draft.designers.find(function (x) { return x.id === u.designerId || x.userId === u.id; });
        if (d) d.collections.push(colForm.name.value.trim());
      });
      U.toast('Collection created.', 'success');
      window.ModeraApp.reroute();
    });

    var payoutBtn = document.getElementById('request-payout-btn');
    if (payoutBtn) payoutBtn.addEventListener('click', function () {
      S.mutate(function (draft) {
        var d = draft.designers.find(function (x) { return x.id === payoutBtn.getAttribute('data-id'); });
        if (d) d.payoutBalance = 0;
      });
      U.toast('Payout transfer requested to your UK bank account.', 'success');
      window.ModeraApp.reroute();
    });

    var stForm = document.getElementById('stylist-profile-form');
    if (stForm) stForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (draft) {
        var s = draft.stylists.find(function (x) { return x.id === u.stylistId || x.userId === u.id; });
        if (!s) return;
        s.name = stForm.name.value; s.city = stForm.city.value; s.specialisation = stForm.specialisation.value;
        s.startingPrice = Number(stForm.startingPrice.value); s.bio = stForm.bio.value;
      });
      U.toast('Stylist profile updated.', 'success');
      window.ModeraApp.reroute();
    });

    var addSvc = document.getElementById('btn-add-service');
    if (addSvc) addSvc.addEventListener('click', function () {
      U.openModal('Add Service Package', '<form id="svc-form"><div class="form-grid">' +
        '<div class="form-group full"><label class="form-label">Service Name</label><input class="input" name="name" required /></div>' +
        '<div class="form-group"><label class="form-label">Category</label><select class="select" name="category">' + S.getState().stylingCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Price (£)</label><input class="input" type="number" name="price" required /></div>' +
        '<div class="form-group"><label class="form-label">Duration</label><input class="input" name="duration" value="90 min" required /></div>' +
        '<div class="form-group full"><label class="form-label">Description</label><textarea class="textarea" name="description" required></textarea></div>' +
      '</div><button class="btn btn-primary btn-block mt-4" type="submit">Add Service</button></form>');
      document.getElementById('svc-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target;
        S.mutate(function (draft) {
          var s = draft.stylists.find(function (x) { return x.id === u.stylistId || x.userId === u.id; });
          if (s) s.packages.push({ id: U.uid('pkg'), name: f.name.value, category: f.category.value, price: Number(f.price.value), duration: f.duration.value, description: f.description.value });
        });
        U.closeModal(); U.toast('Service package added.', 'success'); window.ModeraApp.reroute();
      });
    });

    var bdForm = document.getElementById('block-date-form');
    if (bdForm) bdForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (draft) {
        var s = draft.stylists.find(function (x) { return x.id === u.stylistId || x.userId === u.id; });
        if (s && s.blockedDates.indexOf(bdForm.date.value) === -1) s.blockedDates.push(bdForm.date.value);
      });
      U.toast('Date blocked on calendar.', 'success'); window.ModeraApp.reroute();
    });

    var spForm = document.getElementById('add-stylist-photo-form');
    if (spForm) spForm.addEventListener('submit', function (e) {
      e.preventDefault();
      U.readFileAsDataUrl(spForm.photoFile.files[0], function (url) {
        S.mutate(function (draft) {
          var s = draft.stylists.find(function (x) { return x.id === u.stylistId || x.userId === u.id; });
          if (s && url) s.portfolio.unshift(url);
        });
        U.toast('Look uploaded to portfolio.', 'success'); window.ModeraApp.reroute();
      });
    });

    var mpForm = document.getElementById('model-privacy-form');
    if (mpForm) mpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (draft) {
        var m = draft.models.find(function (x) { return x.id === u.modelId || x.userId === u.id; });
        if (m) m.privacy = {
          showHeight: mpForm.showHeight.checked,
          showSizes: mpForm.showSizes.checked,
          showMeasurements: mpForm.showMeasurements.checked,
          showCity: mpForm.showCity.checked,
          showInstagram: mpForm.showInstagram.checked
        };
      });
      U.toast('Privacy controls saved.', 'success');
    });

    var mPhoto = document.getElementById('add-model-photo-form');
    if (mPhoto) mPhoto.addEventListener('submit', function (e) {
      e.preventDefault();
      U.readFileAsDataUrl(mPhoto.photoFile.files[0], function (url) {
        S.mutate(function (draft) {
          var m = draft.models.find(function (x) { return x.id === u.modelId || x.userId === u.id; });
          if (m && url) m.portfolio.unshift(url);
        });
        U.toast('Portfolio photo uploaded.', 'success'); window.ModeraApp.reroute();
      });
    });

    var inboxForm = document.getElementById('inbox-send-form');
    if (inboxForm) inboxForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.sendMessage(inboxForm.getAttribute('data-peer'), inboxForm.text.value);
      window.ModeraApp.reroute();
    });

    var markBtn = document.getElementById('mark-all-read-btn');
    if (markBtn) markBtn.addEventListener('click', function () { S.markAllNotificationsRead(u.id); window.ModeraApp.reroute(); });

    var accForm = document.getElementById('account-settings-form');
    if (accForm) accForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (draft) {
        var user = draft.users.find(function (x) { return x.id === u.id; });
        if (user) { user.name = accForm.name.value; user.city = accForm.city.value; user.bio = accForm.bio.value; }
      });
      U.toast('Account profile updated.', 'success');
      window.ModeraApp.reroute();
    });

    var rrForm = document.getElementById('request-role-form');
    if (rrForm) rrForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = S.requestRole(rrForm.role.value, rrForm.reason.value);
      U.toast(res.ok ? 'Role request submitted for administrator review.' : res.error, res.ok ? 'success' : 'error');
      if (res.ok) rrForm.reset();
    });

    var delBtn = document.getElementById('request-delete-btn');
    if (delBtn) delBtn.addEventListener('click', function () {
      S.requestAccountDeletion('Requested from Account Settings.');
      U.toast('Account deletion request logged for review.', 'success');
    });
  }

  return {
    render: render,
    bind: bind,
    setTab: setTab,
    openProductModal: openProductModal,
    setThreadPeer: function (pid) { activeThreadPeer = pid; }
  };
})();
