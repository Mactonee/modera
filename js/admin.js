/* MODERA Private Administrator Console (Section 12) */
window.ModeraAdmin = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var tab = 'overview';

  function render() {
    var u = S.getCurrentUser();
    if (!u || u.roles.indexOf('admin') === -1) {
      return '<section class="section"><div class="container-narrow"><div class="empty-state">' +
        '<span class="eyebrow">Restricted Area</span>' +
        '<h1 class="font-serif mt-2" style="font-size:2.3rem">Administrator access only</h1>' +
        '<p class="mt-2 mb-6">Sign in with an authorised MODERA administrator account to manage verification, events, orders and moderation.</p>' +
        '<button class="btn btn-primary" data-action="open-login">Sign In</button>' +
      '</div></div></section>';
    }

    var st = S.getState();
    var pendVer = st.designers.filter(function (d) { return d.status === 'Pending Verification'; }).length +
                  st.stylists.filter(function (s) { return s.status === 'Pending Verification'; }).length +
                  st.models.filter(function (m) { return !m.verified; }).length;
    var openReports = st.reports.filter(function (r) { return r.status === 'Open'; }).length;
    var pendRoles = st.roleRequests.filter(function (r) { return r.status === 'Pending Review'; }).length;
    var pendRefunds = st.orders.filter(function (o) { return o.status === 'Refund Requested'; }).length;

    var nav = [
      { id: 'overview', label: 'Overview' },
      { id: 'verifications', label: 'Verification Queue', badge: pendVer },
      { id: 'roles', label: 'Role Requests', badge: pendRoles },
      { id: 'users', label: 'Users & GDPR' },
      { id: 'events', label: 'Events & Tickets' },
      { id: 'marketplace', label: 'Products & Refunds', badge: pendRefunds },
      { id: 'moderation', label: 'Moderation & Safety', badge: openReports },
      { id: 'settings', label: 'Platform Settings' }
    ];

    return '<div class="dashboard-layout">' +
      '<aside class="dash-sidebar admin-sidebar">' +
        '<div class="dash-profile-mini">' +
          '<div><span class="wordmark wordmark-sm wordmark-light">MODERA</span><div class="text-xs mt-1" style="color:#D6C4AC;letter-spacing:.12em;text-transform:uppercase">Admin Console</div></div>' +
        '</div>' +
        '<nav class="dash-nav">' +
          nav.map(function (n) {
            var active = tab === n.id;
            return '<button class="dash-nav-btn' + (active ? ' active' : '') + '" data-admin-tab="' + n.id + '"><span>' + n.label + '</span>' + (n.badge ? '<span class="badge badge-beige">' + n.badge + '</span>' : '') + '</button>';
          }).join('') +
        '</nav>' +
        '<div class="mt-4"><button class="dash-nav-btn" data-action="logout" style="color:#EE8B8B">Sign Out</button></div>' +
      '</aside>' +
      '<div class="dash-main">' + renderAdminTab(st, tab, pendVer, openReports, pendRoles, pendRefunds) + '</div>' +
    '</div>';
  }

  function renderAdminTab(st, t, pendVer, openReports, pendRoles, pendRefunds) {
    if (t === 'overview') {
      var gmv = st.orders.reduce(function (s, o) { return s + o.total; }, 0);
      var bkgRev = st.bookings.reduce(function (s, b) { return s + b.price; }, 0);
      var tckRev = st.tickets.reduce(function (s, tk) { return s + tk.total; }, 0);
      return '<div class="dash-header"><div><span class="eyebrow">Private Platform Administration</span><h1>Executive Overview</h1></div></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi-card"><span class="kpi-label">Marketplace GMV</span><span class="kpi-value">' + U.gbp(gmv + 18420) + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Stylist Bookings</span><span class="kpi-value">' + U.gbp(bkgRev + 4280) + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Ticket Sales</span><span class="kpi-value">' + U.gbp(tckRev + 3190) + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Pending Verifications</span><span class="kpi-value">' + pendVer + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Open Safety Reports</span><span class="kpi-value">' + openReports + '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Newsletter List</span><span class="kpi-value">' + st.newsletterSubscribers.length + '</span></div>' +
        '</div>' +
        '<div class="panel"><h3 class="font-serif mb-2" style="font-size:1.5rem">Platform Growth Trend (All Revenue Streams)</h3>' +
          U.renderBarChart(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [3200, 4100, 5600, 6200, 7900, 9400]) +
        '</div>';
    }

    if (t === 'verifications') {
      return '<div class="dash-header"><div><h1>Professional Verification Queue</h1></div></div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Designers</h3>' +
          st.designers.map(function (d) {
            return '<div class="toggle-row"><div><strong>' + U.esc(d.brandName) + '</strong> (' + U.esc(d.city) + ' · ' + U.esc(d.founderName) + ')</div>' +
              '<div class="flex gap-2 items-center">' + U.statusBadge(d.status) +
              (d.status !== 'Verified' ? '<button class="btn btn-primary btn-xs" data-action="admin-verify-designer" data-id="' + U.esc(d.id) + '" data-status="Verified">Verify</button><button class="btn btn-danger btn-xs" data-action="admin-verify-designer" data-id="' + U.esc(d.id) + '" data-status="Rejected">Reject</button>' : '') + '</div></div>';
          }).join('') +
        '</div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Models</h3>' +
          st.models.map(function (m) {
            return '<div class="toggle-row"><div><strong>' + U.esc(m.professionalName) + '</strong> (' + U.esc(m.city) + ')</div>' +
              '<div class="flex gap-2 items-center">' + U.statusBadge(m.verified ? 'Verified' : 'Pending Verification') +
              (!m.verified ? '<button class="btn btn-primary btn-xs" data-action="admin-verify-model" data-id="' + U.esc(m.id) + '">Verify</button>' : '') + '</div></div>';
          }).join('') +
        '</div>';
    }

    if (t === 'roles') {
      return '<div class="dash-header"><div><h1>Additional Role Requests</h1></div></div><div class="panel">' +
        (st.roleRequests.length ? st.roleRequests.map(function (r) {
          return '<div class="toggle-row"><div><strong>' + U.esc(r.userName) + '</strong> requests <strong>' + U.esc(r.requestedRole.toUpperCase()) + '</strong><div class="text-xs text-muted">' + U.esc(r.reason) + '</div></div>' +
            '<div class="flex gap-2 items-center">' + U.statusBadge(r.status) +
            (r.status === 'Pending Review' ? '<button class="btn btn-primary btn-xs" data-action="admin-role-decision" data-id="' + U.esc(r.id) + '" data-status="Approved">Approve</button><button class="btn btn-danger btn-xs" data-action="admin-role-decision" data-id="' + U.esc(r.id) + '" data-status="Rejected">Decline</button>' : '') + '</div></div>';
        }).join('') : '<p class="text-sm text-muted">No pending role requests.</p>') +
      '</div>';
    }

    if (t === 'users') {
      return '<div class="dash-header"><div><h1>Users & Deletion Requests</h1></div></div>' +
        '<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Roles</th><th>City</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
          st.users.map(function (u) {
            return '<tr><td><strong>' + U.esc(u.name) + '</strong></td><td>' + U.esc(u.email) + '</td><td>' + U.esc(u.roles.join(', ')) + '</td><td>' + U.esc(u.city) + '</td><td>' + U.statusBadge(u.status) + '</td>' +
              '<td>' + (u.id === 'u_admin' ? '<span class="text-xs text-muted">Protected</span>' : '<button class="btn btn-soft btn-xs" data-action="admin-toggle-suspend" data-id="' + U.esc(u.id) + '">' + (u.status === 'Suspended' ? 'Reinstate' : 'Suspend') + '</button>') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">GDPR Account Deletion Requests (' + st.deletionRequests.length + ')</h3>' +
          (st.deletionRequests.length ? st.deletionRequests.map(function (d) { return '<div class="toggle-row"><div><strong>' + U.esc(d.userName) + '</strong> (' + U.esc(d.email) + ')</div>' + U.statusBadge(d.status) + '</div>'; }).join('') : '<p class="text-sm text-muted">No deletion requests.</p>') +
        '</div>';
    }

    if (t === 'events') {
      return '<div class="dash-header"><div><h1>Events, Tickets & Applications</h1></div><button class="btn btn-primary btn-sm" id="admin-new-event-btn">+ Create Event</button></div>' +
        '<div class="panel table-wrap"><table class="data-table"><thead><tr><th>Event</th><th>City</th><th>Date</th><th>Tickets Sold</th><th>Status</th></tr></thead><tbody>' +
          st.events.map(function (ev) {
            var sold = (ev.tiers || []).reduce(function (s, tr) { return s + tr.sold; }, 0);
            var cap = (ev.tiers || []).reduce(function (s, tr) { return s + tr.capacity; }, 0);
            return '<tr><td><strong>' + U.esc(ev.title) + '</strong><div class="text-xs text-muted">' + U.esc(ev.type) + '</div></td><td>' + U.esc(ev.city) + '</td><td>' + U.formatDate(ev.date) + '</td><td>' + (cap ? sold + ' / ' + cap : '—') + '</td><td>' + U.statusBadge(ev.status) + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Participation & Sponsor Applications (' + st.eventApplications.length + ')</h3>' +
          st.eventApplications.map(function (a) {
            return '<div class="toggle-row"><div><strong>' + U.esc(a.applicantName) + '</strong> — ' + U.esc(a.type) + '<div class="text-xs text-muted">' + U.esc(a.eventTitle) + ' · ' + U.esc(a.notes) + '</div></div>' +
              '<div class="flex gap-2 items-center">' + U.statusBadge(a.status) +
              (a.status === 'Pending Review' ? '<button class="btn btn-primary btn-xs" data-action="admin-ea-decision" data-id="' + U.esc(a.id) + '" data-status="Approved">Approve</button>' : '') + '</div></div>';
          }).join('') +
        '</div>';
    }

    if (t === 'marketplace') {
      return '<div class="dash-header"><div><h1>Products & Refund Queue</h1></div></div>' +
        '<div class="panel"><h3 class="font-serif mb-3" style="font-size:1.4rem">Orders & Refunds</h3>' +
          st.orders.map(function (o) {
            return '<div class="toggle-row"><div><strong>' + U.esc(o.id) + '</strong> — ' + U.esc(o.customerName) + ' (' + U.gbp(o.total) + ') ' + (o.refundReason ? '<div class="text-xs text-danger">Reason: ' + U.esc(o.refundReason) + '</div>' : '') + '</div>' +
              '<div class="flex gap-2 items-center">' + U.statusBadge(o.status) +
              (o.status === 'Refund Requested' ? '<button class="btn btn-danger btn-xs" data-action="order-status" data-id="' + U.esc(o.id) + '" data-status="Refunded">Approve Refund</button>' : '') + '</div></div>';
          }).join('') +
        '</div>';
    }

    if (t === 'moderation') {
      return '<div class="dash-header"><div><h1>Moderation & Safety Queue</h1></div></div><div class="panel">' +
        (st.reports.length ? st.reports.map(function (r) {
          return '<div class="toggle-row"><div><span class="badge badge-warning">' + U.esc(r.targetType) + '</span> <strong>' + U.esc(r.targetLabel) + '</strong><div class="text-xs text-charcoal mt-1">' + U.esc(r.reason) + '</div><div class="text-xs text-muted">Reported by ' + U.esc(r.reporterName) + '</div></div>' +
            '<div class="flex gap-2 items-center">' + U.statusBadge(r.status) +
            (r.status === 'Open' ? '<button class="btn btn-primary btn-xs" data-action="admin-resolve-report" data-id="' + U.esc(r.id) + '" data-status="Resolved">Resolve / Remove</button><button class="btn btn-soft btn-xs" data-action="admin-resolve-report" data-id="' + U.esc(r.id) + '" data-status="Dismissed">Dismiss</button>' : '') + '</div></div>';
        }).join('') : '<p class="text-sm text-muted">No reports in queue.</p>') +
      '</div>';
    }

    return '<div class="dash-header"><div><h1>Platform Settings</h1></div></div>' +
      '<form class="panel" id="admin-settings-form">' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Marketplace Commission (%)</label><input class="input" type="number" name="commissionPct" min="0" max="30" value="' + U.esc(st.settings.commissionPct) + '" /></div>' +
          '<div class="form-group"><label class="form-label">Live City Hubs</label><input class="input" value="' + U.esc(st.settings.activeCities.join(', ')) + '" disabled /></div>' +
        '</div>' +
        '<div class="flex gap-3 mt-4">' +
          '<button class="btn btn-primary btn-sm" type="submit">Save Settings</button>' +
          '<button class="btn btn-outline btn-sm" type="button" id="admin-export-btn">Export JSON Snapshot</button>' +
          '<button class="btn btn-danger btn-sm" type="button" id="admin-reset-btn">Reset Demo Database</button>' +
        '</div>' +
      '</form>';
  }

  function bind() {
    document.querySelectorAll('[data-admin-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tab = btn.getAttribute('data-admin-tab');
        window.ModeraApp.reroute();
      });
    });

    var newEv = document.getElementById('admin-new-event-btn');
    if (newEv) newEv.addEventListener('click', function () {
      U.openModal('Create New MODERA Event', '<form id="admin-ev-form"><div class="form-grid">' +
        '<div class="form-group full"><label class="form-label">Event Title</label><input class="input" name="title" required /></div>' +
        '<div class="form-group"><label class="form-label">Type</label><select class="select" name="type"><option>Runway Exhibition</option><option>Fashion Show</option><option>Networking Event</option><option>Workshop</option><option>Designer Showcase</option></select></div>' +
        '<div class="form-group"><label class="form-label">City</label><select class="select" name="city">' + S.getState().cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Date</label><input type="date" class="input" name="date" required value="2027-06-12" /></div>' +
        '<div class="form-group"><label class="form-label">Time</label><input class="input" name="time" value="18:30 – 22:00" required /></div>' +
        '<div class="form-group full"><label class="form-label">Venue</label><input class="input" name="venue" required /></div>' +
        '<div class="form-group"><label class="form-label">GA Ticket Price (£)</label><input class="input" type="number" name="price" value="30" required /></div>' +
        '<div class="form-group"><label class="form-label">Capacity</label><input class="input" type="number" name="capacity" value="150" required /></div>' +
        '<div class="form-group full"><label class="form-label">Description</label><textarea class="textarea" name="description" required></textarea></div>' +
      '</div><button class="btn btn-primary btn-block mt-4" type="submit">Publish Event</button></form>');
      document.getElementById('admin-ev-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target;
        S.mutate(function (draft) {
          draft.events.unshift({
            id: U.uid('ev'), title: f.title.value, type: f.type.value, city: f.city.value,
            date: f.date.value, time: f.time.value, venue: f.venue.value,
            image: 'assets/images/event-runway.jpg', status: 'Upcoming', sponsors: ['MODERA UK'],
            description: f.description.value,
            tiers: [{ id: U.uid('t'), name: 'General Admission', price: Number(f.price.value), capacity: Number(f.capacity.value), sold: 0 }]
          });
        });
        U.closeModal(); U.toast('Event published!', 'success'); window.ModeraApp.reroute();
      });
    });

    var sf = document.getElementById('admin-settings-form');
    if (sf) sf.addEventListener('submit', function (e) {
      e.preventDefault();
      S.mutate(function (d) { d.settings.commissionPct = Number(sf.commissionPct.value); });
      U.toast('Platform settings saved.', 'success');
    });

    var exp = document.getElementById('admin-export-btn');
    if (exp) exp.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(S.getState(), null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = 'modera-snapshot.json'; a.click();
      URL.revokeObjectURL(url);
      U.toast('Snapshot exported.', 'success');
    });

    var rst = document.getElementById('admin-reset-btn');
    if (rst) rst.addEventListener('click', function () {
      S.resetAll();
      U.toast('Demo database reset to initial state.', 'success');
      window.location.hash = '#/';
    });
  }

  return { render: render, bind: bind };
})();
