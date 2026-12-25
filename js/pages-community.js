/* MODERA Community & Collaboration Hub + Fashion Events & Runway Management */
window.ModeraCommunityPages = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var C = window.ModeraUI;

  function renderCommunity() {
    var st = S.getState();
    var u = S.getCurrentUser();
    var blocked = (u && u.blockedUserIds) || [];
    var visible = st.communityPosts.filter(function (p) { return blocked.indexOf(p.authorId) === -1; });

    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Professional Networking</span>' +
      '<h1>Great fashion is created together.</h1>' +
      '<p>Connect with designers, stylists, models and photographers across the UK. Publish creative briefs, join projects and start direct conversations.</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<div class="filter-bar">' +
        '<div class="form-group search-wide"><label class="form-label">Search Opportunities</label><input type="search" id="comm-q" class="input" placeholder="Lookbook, Sheffield, photographer, runway…" /></div>' +
        '<div class="form-group"><label class="form-label">City</label><select id="comm-city" class="select"><option value="">All Cities</option>' + st.cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Category</label><select id="comm-cat" class="select"><option value="">All Types</option><option>Collaboration</option><option>Availability</option><option>Photography</option><option>Discussion</option><option>Project Announcement</option></select></div>' +
        '<button class="btn btn-primary btn-sm" data-action="open-new-post">+ Publish Post</button>' +
      '</div>' +
      '<div class="grid-2" id="community-grid">' + visible.map(C.communityCard).join('') + '</div>' +
    '</div></section>';
  }

  function bindCommunity() {
    var qEl = document.getElementById('comm-q');
    var cEl = document.getElementById('comm-city');
    var catEl = document.getElementById('comm-cat');
    var grid = document.getElementById('community-grid');
    if (!grid) return;
    function run() {
      var u = S.getCurrentUser();
      var blocked = (u && u.blockedUserIds) || [];
      var q = (qEl.value || '').toLowerCase();
      var city = cEl.value;
      var cat = catEl.value;
      var list = S.getState().communityPosts.filter(function (p) {
        if (blocked.indexOf(p.authorId) !== -1) return false;
        if (city && p.city !== city) return false;
        if (cat && p.category !== cat) return false;
        if (q && (p.title + ' ' + p.body + ' ' + p.authorName + ' ' + (p.tags || []).join(' ')).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      grid.innerHTML = list.length ? list.map(C.communityCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No community posts match your filters.</div>';
    }
    [qEl, cEl, catEl].forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
  }

  function renderEvents() {
    var st = S.getState();
    var upcoming = st.events.filter(function (e) { return e.status !== 'Past'; });
    var past = st.events.filter(function (e) { return e.status === 'Past'; });

    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">MODERA Events & Runway</span>' +
      '<h1>Runway Showcases, Salons & Workshops</h1>' +
      '<p>Bi-annual independent fashion shows, curated exhibitions and regional networking evenings celebrating UK creativity.</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<div class="flex justify-between items-center mb-6 flex-wrap gap-3">' +
        '<h2 class="section-title">Upcoming Events</h2>' +
        '<div class="flex gap-2">' +
          '<button class="btn btn-outline btn-xs" data-action="open-event-apply" data-event-id="' + U.esc(upcoming[0] ? upcoming[0].id : 'ev_1') + '" data-app-type="Sponsor Enquiry">Sponsor Enquiry</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid-3 mb-8">' + upcoming.map(C.eventCard).join('') + '</div>' +
      (past.length ? '<div class="divider"></div><h2 class="section-title mb-6">Past Events Archive</h2><div class="grid-3">' + past.map(C.eventCard).join('') + '</div>' : '') +
    '</div></section>';
  }

  function renderEventDetail(eventId) {
    var ev = S.getState().events.find(function (e) { return e.id === eventId; });
    if (!ev) return '<div class="container section"><div class="empty-state"><h2>Event not found</h2></div></div>';

    return '<div class="profile-cover" style="height:340px"><img src="' + U.esc(ev.image) + '" alt="' + U.esc(ev.title) + '" /></div>' +
      '<section class="section-sm"><div class="container">' +
        '<div class="pdp-grid">' +
          '<div class="flex flex-col gap-4">' +
            '<div class="flex items-center gap-2">' + U.statusBadge(ev.status) + '<span class="badge badge-beige">' + U.esc(ev.type) + '</span><span class="badge">' + U.esc(ev.city) + '</span></div>' +
            '<h1 class="font-serif" style="font-size:clamp(2rem,3.6vw,2.9rem)">' + U.esc(ev.title) + '</h1>' +
            '<div class="text-sm fw-500">' + U.formatDate(ev.date) + ' · ' + U.esc(ev.time) + '</div>' +
            '<div class="text-sm text-muted">' + U.esc(ev.venue) + '</div>' +
            '<p class="text-charcoal mt-2">' + U.esc(ev.description) + '</p>' +
            (ev.sponsors && ev.sponsors.length ? '<div class="mt-2"><span class="form-label">Event Sponsors & Partners</span><div class="flex flex-wrap gap-2 mt-2">' + ev.sponsors.map(function (sp) { return '<span class="badge">' + U.esc(sp) + '</span>'; }).join('') + '</div></div>' : '') +
            '<div class="divider"></div>' +
            '<h2 class="font-serif" style="font-size:1.7rem">Participate in this Event</h2>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button class="btn btn-outline btn-xs" data-action="open-event-apply" data-event-id="' + U.esc(ev.id) + '" data-app-type="Designer Showcase">Apply as Designer</button>' +
              '<button class="btn btn-outline btn-xs" data-action="open-event-apply" data-event-id="' + U.esc(ev.id) + '" data-app-type="Model Casting">Apply as Model</button>' +
              '<button class="btn btn-outline btn-xs" data-action="open-event-apply" data-event-id="' + U.esc(ev.id) + '" data-app-type="Stylist Participation">Apply as Stylist</button>' +
              '<button class="btn btn-soft btn-xs" data-action="open-event-apply" data-event-id="' + U.esc(ev.id) + '" data-app-type="Sponsor Enquiry">Sponsor Enquiry</button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            (ev.status === 'Past'
              ? '<div class="panel" style="background:var(--color-ivory)"><h3 class="font-serif" style="font-size:1.6rem">Event Completed</h3><p class="text-sm text-charcoal mt-2">This showcase has concluded. Explore our upcoming calendar to reserve passes for the next MODERA runway.</p><a href="#/events" class="btn btn-primary btn-sm mt-4">Upcoming Events</a></div>'
              : '<form class="panel" id="ticket-checkout-form" data-event-id="' + U.esc(ev.id) + '" style="margin:0;background:var(--color-ivory)">' +
                  '<h2 class="font-serif mb-4" style="font-size:1.7rem">Reserve Digital Tickets</h2>' +
                  '<div class="flex flex-col gap-2 mb-4">' +
                    ev.tiers.map(function (t, i) {
                      var left = t.capacity - t.sold;
                      return '<label class="flex justify-between items-center gap-2" style="padding:12px;background:#fff;border:1px solid var(--color-border-strong);cursor:pointer">' +
                        '<span><input type="radio" name="tierId" value="' + U.esc(t.id) + '"' + (i === 0 ? ' checked' : '') + (left <= 0 ? ' disabled' : '') + ' /> <strong>' + U.esc(t.name) + '</strong><br><span class="text-xs text-muted">' + left + ' remaining</span></span>' +
                        '<strong>' + U.gbp(t.price) + '</strong>' +
                      '</label>';
                    }).join('') +
                  '</div>' +
                  '<div class="form-grid">' +
                    '<div class="form-group"><label class="form-label">Quantity</label><select name="qty" class="select"><option value="1">1 Ticket</option><option value="2">2 Tickets</option><option value="3">3 Tickets</option><option value="4">4 Tickets</option></select></div>' +
                    '<div class="form-group"><label class="form-label">Pass Holder Name</label><input class="input" name="holderName" required value="' + U.esc(S.getCurrentUser() ? S.getCurrentUser().name : '') + '" /></div>' +
                    '<div class="form-group full"><label class="form-label">Email for Confirmation</label><input class="input" type="email" name="holderEmail" required value="' + U.esc(S.getCurrentUser() ? S.getCurrentUser().email : '') + '" /></div>' +
                  '</div>' +
                  '<button type="submit" class="btn btn-primary btn-block mt-4">Complete Demo Ticket Order</button>' +
                '</form>' +
                '<div id="ticket-confirmation" class="mt-4"></div>') +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  function bindEventDetail() {
    var form = document.getElementById('ticket-checkout-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = S.buyEventTicket(
        form.getAttribute('data-event-id'),
        form.tierId.value,
        Number(form.qty.value),
        form.holderName.value,
        form.holderEmail.value
      );
      if (res.ok) {
        U.toast('Digital ticket ' + res.ticket.code + ' issued!', 'success');
        document.getElementById('ticket-confirmation').innerHTML = '<div class="text-sm fw-500 mb-2" style="color:var(--color-success)">Booking confirmed! Your digital pass:</div>' + C.digitalTicket(res.ticket);
      } else {
        U.toast(res.error, 'error');
      }
    });
  }

  return {
    renderCommunity: renderCommunity,
    bindCommunity: bindCommunity,
    renderEvents: renderEvents,
    renderEventDetail: renderEventDetail,
    bindEventDetail: bindEventDetail
  };
})();
