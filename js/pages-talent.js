/* MODERA Talent: Stylists Marketplace, Booking (no double-booking), Model Directory & Castings */
window.ModeraTalentPages = (function () {
  var U = window.ModeraUtils;
  var S = window.ModeraStore;
  var C = window.ModeraUI;

  function renderStylists() {
    var st = S.getState();
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Professional Styling Marketplace</span>' +
      '<h1>Discover & Book Fashion Stylists</h1>' +
      '<p>Personal styling, wardrobe consultations, corporate image, bridal, editorial and virtual styling across the UK.</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<div class="filter-bar">' +
        '<div class="form-group search-wide"><label class="form-label">Search Stylists</label><input type="search" id="stylist-q" class="input" placeholder="Search by name, expertise or city…" /></div>' +
        '<div class="form-group"><label class="form-label">Specialisation</label><select id="stylist-cat" class="select"><option value="">All 8 Categories</option>' + st.stylingCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label class="form-label">City</label><select id="stylist-city" class="select"><option value="">All Cities</option>' + st.cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<button class="btn btn-primary btn-sm" data-action="open-register" data-role="stylist">Offer Styling Services</button>' +
      '</div>' +
      '<div class="grid-4" id="stylists-grid">' + st.stylists.map(C.stylistCard).join('') + '</div>' +
    '</div></section>';
  }

  function bindStylists() {
    var qEl = document.getElementById('stylist-q');
    var catEl = document.getElementById('stylist-cat');
    var cityEl = document.getElementById('stylist-city');
    var grid = document.getElementById('stylists-grid');
    if (!grid) return;
    function run() {
      var q = (qEl.value || '').toLowerCase();
      var cat = catEl.value;
      var city = cityEl.value;
      var list = S.getState().stylists.filter(function (s) {
        if (city && s.city !== city) return false;
        if (cat && s.specialisation !== cat && (s.categories || []).indexOf(cat) === -1) return false;
        if (q && (s.name + ' ' + s.bio + ' ' + s.city + ' ' + s.specialisation).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      grid.innerHTML = list.length ? list.map(C.stylistCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No stylists match your filters.</div>';
    }
    [qEl, catEl, cityEl].forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
  }

  function renderStylistProfile(stylistId) {
    var st = S.getState();
    var s = st.stylists.find(function (x) { return x.id === stylistId; });
    if (!s) return '<div class="container section"><div class="empty-state"><h2>Stylist not found</h2></div></div>';
    var saved = st.savedStylistIds.indexOf(s.id) !== -1;
    var reviews = st.reviews.filter(function (r) { return r.targetType === 'stylist' && r.targetId === s.id; });
    return '<section class="section-sm"><div class="container">' +
      '<div class="pdp-grid">' +
        '<div>' +
          '<div class="pdp-image"><img src="' + U.esc(s.photo) + '" alt="' + U.esc(s.name) + '" /></div>' +
          '<div class="grid-3 mt-3">' + (s.portfolio || []).map(function (img) { return '<div style="aspect-ratio:4/5;overflow:hidden;border:1px solid var(--color-border)"><img src="' + U.esc(img) + '" style="width:100%;height:100%;object-fit:cover" /></div>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="flex flex-col gap-4">' +
          '<div class="flex items-center gap-2"><span class="eyebrow">' + U.esc(s.city) + ' · ' + U.esc(s.experience) + ' Years Experience</span>' + U.statusBadge(s.status) + '</div>' +
          '<h1 class="font-serif" style="font-size:2.6rem">' + U.esc(s.name) + '</h1>' +
          '<div class="text-sm">★ ' + U.esc(s.rating) + ' (' + U.esc(s.reviewCount) + ' reviews) · ' + U.esc(s.specialisation) + '</div>' +
          '<p class="text-sm text-charcoal">' + U.esc(s.bio) + '</p>' +
          '<div class="flex flex-wrap gap-1">' + (s.categories || []).map(function (c) { return '<span class="badge badge-beige">' + U.esc(c) + '</span>'; }).join('') + '</div>' +
          '<div class="flex gap-2 mt-2">' +
            '<button class="btn btn-primary" data-action="open-booking" data-id="' + U.esc(s.id) + '">Book Consultation</button>' +
            '<button class="btn btn-outline btn-sm" data-action="toggle-save-stylist" data-id="' + U.esc(s.id) + '">' + (saved ? 'Saved ♥' : 'Save Stylist') + '</button>' +
            '<button class="btn btn-soft btn-sm" data-action="open-message" data-user-id="' + U.esc(s.userId || 'u_stylist') + '" data-name="' + U.esc(s.name) + '">Message</button>' +
          '</div>' +
          '<div class="divider" style="margin:8px 0"></div>' +
          '<h2 class="font-serif" style="font-size:1.65rem">Service Packages</h2>' +
          '<div class="flex flex-col gap-3">' +
            (s.packages || []).map(function (pkg) {
              return '<div class="panel" style="margin:0;padding:16px">' +
                '<div class="flex justify-between items-center gap-2"><strong class="text-md">' + U.esc(pkg.name) + '</strong><strong>' + U.gbp(pkg.price) + '</strong></div>' +
                '<div class="text-xs text-muted mt-1">' + U.esc(pkg.category) + ' · ' + U.esc(pkg.duration) + '</div>' +
                '<p class="text-sm text-charcoal mt-2">' + U.esc(pkg.description) + '</p>' +
                '<button class="btn btn-outline btn-xs mt-3" data-action="open-booking" data-id="' + U.esc(s.id) + '" data-service-id="' + U.esc(pkg.id) + '">Select Package</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="grid-2 gap-8">' +
        '<div><h3 class="font-serif mb-4" style="font-size:1.7rem">Client Reviews</h3>' +
          (reviews.length ? reviews.map(function (r) { return '<div style="padding:12px 0;border-bottom:1px solid var(--color-border)">' + U.stars(r.rating) + '<p class="text-sm mt-1">' + U.esc(r.comment) + '</p><span class="text-xs text-muted">— ' + U.esc(r.authorName) + ' · ' + U.formatDate(r.createdAt) + '</span></div>'; }).join('') : '<p class="text-sm text-muted">No reviews yet.</p>') +
        '</div>' +
        '<form class="panel" id="stylist-review-form" data-target-type="stylist" data-target-id="' + U.esc(s.id) + '" style="margin:0">' +
          '<h3 class="font-serif mb-3" style="font-size:1.4rem">Leave a Stylist Review</h3>' +
          '<div class="form-group mb-3"><label class="form-label">Rating</label><select name="rating" class="select"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select></div>' +
          '<div class="form-group mb-3"><label class="form-label">Feedback</label><textarea name="comment" class="textarea" required></textarea></div>' +
          '<button class="btn btn-primary btn-sm" type="submit">Publish Review</button>' +
        '</form>' +
      '</div>' +
    '</div></section>';
  }

  function bindStylistProfile() {
    var rf = document.getElementById('stylist-review-form');
    if (!rf) return;
    rf.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = S.addReview('stylist', rf.getAttribute('data-target-id'), rf.rating.value, rf.comment.value);
      if (res.ok) { U.toast('Review submitted!', 'success'); window.ModeraApp.reroute(); }
      else { U.toast(res.error, 'error'); window.ModeraApp.openAuthModal('login'); }
    });
  }

  function openBookingModal(stylistId, defaultServiceId) {
    var u = S.getCurrentUser();
    if (!u) {
      U.toast('Please sign in to book a styling consultation.', 'error');
      window.ModeraApp.openAuthModal('login');
      return;
    }
    var s = S.getState().stylists.find(function (x) { return x.id === stylistId; });
    if (!s) return;
    var defaultDate = '2027-01-12';

    var html = '<form id="booking-form">' +
      '<div class="text-sm text-charcoal mb-4">Booking with <strong>' + U.esc(s.name) + '</strong> (' + U.esc(s.city) + '). Real-time availability check prevents double-booking.</div>' +
      '<div class="form-grid">' +
        '<div class="form-group full"><label class="form-label">Service Package</label><select class="select" name="serviceId">' +
          s.packages.map(function (p) { return '<option value="' + U.esc(p.id) + '"' + (p.id === defaultServiceId ? ' selected' : '') + '>' + U.esc(p.name) + ' — ' + U.gbp(p.price) + ' (' + U.esc(p.duration) + ')</option>'; }).join('') +
        '</select></div>' +
        '<div class="form-group"><label class="form-label">Appointment Date</label><input type="date" name="date" id="bkg-date" class="input" required value="' + defaultDate + '" min="2026-12-26" /></div>' +
        '<div class="form-group"><label class="form-label">Consultation Format</label><select name="mode" class="select"><option>Virtual</option><option>In-person</option></select></div>' +
        '<div class="form-group full"><label class="form-label">Available Time Slots</label><div class="slot-grid" id="bkg-slots"></div><input type="hidden" name="timeSlot" id="bkg-slot-val" required /></div>' +
        '<div class="form-group full"><label class="form-label">Consultation Notes & Goals</label><textarea name="notes" class="textarea" placeholder="Tell your stylist about your occasion, sizes, budget or wardrobe goals…"></textarea></div>' +
      '</div>' +
      '<div class="text-xs text-muted mt-3">Simulated payment confirmation — no real card charge occurs in demo mode.</div>' +
      '<button type="submit" class="btn btn-primary btn-block mt-4">Confirm & Pay Booking</button>' +
    '</form>';
    U.openModal('Book Styling Consultation', html);

    function renderSlots() {
      var date = document.getElementById('bkg-date').value;
      var wrap = document.getElementById('bkg-slots');
      var hidden = document.getElementById('bkg-slot-val');
      hidden.value = '';
      wrap.innerHTML = (s.timeSlots || ['10:00', '13:00', '15:30']).map(function (slot) {
        var avail = S.isSlotAvailable(s.id, date, slot);
        return '<button type="button" class="slot-btn" data-slot="' + U.esc(slot) + '"' + (avail ? '' : ' disabled title="Already booked or unavailable"') + '>' + U.esc(slot) + (avail ? '' : ' (Booked)') + '</button>';
      }).join('');
      wrap.querySelectorAll('.slot-btn:not(:disabled)').forEach(function (btn) {
        btn.addEventListener('click', function () {
          wrap.querySelectorAll('.slot-btn').forEach(function (b) { b.classList.remove('selected'); });
          btn.classList.add('selected');
          hidden.value = btn.getAttribute('data-slot');
        });
      });
    }
    renderSlots();
    document.getElementById('bkg-date').addEventListener('change', renderSlots);
    document.getElementById('booking-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      if (!f.timeSlot.value) { U.toast('Please pick an available time slot.', 'error'); return; }
      var res = S.createBooking({
        stylistId: s.id,
        serviceId: f.serviceId.value,
        date: f.date.value,
        timeSlot: f.timeSlot.value,
        mode: f.mode.value,
        notes: f.notes.value
      });
      if (res.ok) {
        U.closeModal();
        U.toast('Booking ' + res.booking.id + ' confirmed!', 'success');
        window.location.hash = '#/dashboard';
      } else {
        U.toast(res.error, 'error');
        renderSlots();
      }
    });
  }

  /* ---- Models & Castings ---- */
  function renderModels() {
    var st = S.getState();
    return '<div class="page-banner"><div class="container">' +
      '<span class="eyebrow">Fashion Model Directory & Castings</span>' +
      '<h1>Discover Verified Talent & Casting Calls</h1>' +
      '<p>Direct collaboration between UK designers, stylists and independent fashion models with built-in privacy controls and moderation tools.</p>' +
    '</div></div>' +
    '<section class="section-sm"><div class="container">' +
      '<div class="tabs" id="models-tabs">' +
        '<button class="tab-btn active" data-tab="directory">Model Directory (' + st.models.length + ')</button>' +
        '<button class="tab-btn" data-tab="castings">Casting Opportunities (' + st.castings.length + ')</button>' +
      '</div>' +
      '<div id="models-tab-directory">' +
        '<div class="filter-bar">' +
          '<div class="form-group search-wide"><label class="form-label">Search Models</label><input type="search" id="model-q" class="input" placeholder="Search by name, style or city…" /></div>' +
          '<div class="form-group"><label class="form-label">Modelling Category</label><select id="model-cat" class="select"><option value="">All 7 Categories</option>' + st.modellingCategories.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
          '<div class="form-group"><label class="form-label">City</label><select id="model-city" class="select"><option value="">All Cities</option>' + st.cities.map(function (c) { return '<option>' + U.esc(c.name) + '</option>'; }).join('') + '</select></div>' +
          '<button class="btn btn-primary btn-sm" data-action="open-register" data-role="model">Join as Model</button>' +
        '</div>' +
        '<div class="grid-4" id="models-grid">' + st.models.map(C.modelCard).join('') + '</div>' +
      '</div>' +
      '<div id="models-tab-castings" hidden>' +
        '<div class="flex justify-between items-center mb-6 flex-wrap gap-3">' +
          '<p class="text-sm text-charcoal">Browse verified UK casting opportunities. Report any suspicious off-platform payment requests immediately.</p>' +
          '<button class="btn btn-primary btn-sm" data-action="open-new-casting">Publish Casting Call</button>' +
        '</div>' +
        '<div class="grid-2">' + st.castings.map(renderCastingCard).join('') + '</div>' +
      '</div>' +
    '</div></section>';
  }

  function renderCastingCard(c) {
    return '<article class="card"><div class="card-body">' +
      '<div class="flex justify-between items-center gap-2 flex-wrap">' +
        '<div class="flex items-center gap-2"><span class="badge badge-beige">' + U.esc(c.category) + '</span><span class="badge">' + U.esc(c.location) + '</span></div>' +
        (c.verified ? '<span class="verified-dot">● Verified Call</span>' : U.statusBadge(c.status)) +
      '</div>' +
      '<h3 class="card-title mt-1">' + U.esc(c.title) + '</h3>' +
      '<div class="text-xs text-muted">' + U.esc(c.brandName) + ' · Shoot Date: ' + U.esc(c.dates) + ' · Deadline: ' + U.formatDate(c.deadline) + '</div>' +
      '<p class="card-text mt-2">' + U.esc(c.requirements) + '</p>' +
      '<div class="text-sm fw-500 mt-2">Compensation: ' + U.esc(c.compensation) + '</div>' +
      '<div class="text-xs text-muted">Experience: ' + U.esc(c.experience) + '</div>' +
      '<div class="card-footer">' +
        '<button class="btn btn-primary btn-xs" data-action="apply-casting" data-id="' + U.esc(c.id) + '" data-title="' + U.esc(c.title) + '">Apply Now</button>' +
        '<button class="text-xs text-muted" data-action="open-report" data-type="Casting" data-id="' + U.esc(c.id) + '" data-label="' + U.esc(c.title) + '">Report Fraud / Concern</button>' +
      '</div>' +
    '</div></article>';
  }

  function bindModels() {
    var tabs = document.getElementById('models-tabs');
    if (tabs) {
      tabs.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (!b) return;
        var target = b.getAttribute('data-tab');
        tabs.querySelectorAll('.tab-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
        document.getElementById('models-tab-directory').hidden = target !== 'directory';
        document.getElementById('models-tab-castings').hidden = target !== 'castings';
      });
    }
    var qEl = document.getElementById('model-q');
    var catEl = document.getElementById('model-cat');
    var cityEl = document.getElementById('model-city');
    var grid = document.getElementById('models-grid');
    if (grid) {
      function run() {
        var q = (qEl.value || '').toLowerCase();
        var cat = catEl.value;
        var city = cityEl.value;
        var list = S.getState().models.filter(function (m) {
          if (city && m.city !== city) return false;
          if (cat && m.specialisation !== cat && (m.categories || []).indexOf(cat) === -1) return false;
          if (q && (m.name + ' ' + m.professionalName + ' ' + m.bio + ' ' + m.specialisation).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });
        grid.innerHTML = list.length ? list.map(C.modelCard).join('') : '<div class="empty-state" style="grid-column:1/-1">No models match your search.</div>';
      }
      [qEl, catEl, cityEl].forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
    }
  }

  function renderModelProfile(modelId) {
    var st = S.getState();
    var m = st.models.find(function (x) { return x.id === modelId; });
    if (!m) return '<div class="container section"><div class="empty-state"><h2>Model profile not found</h2></div></div>';
    m.profileViews = (m.profileViews || 0) + 1;
    var priv = m.privacy || {};
    var saved = st.savedModelIds.indexOf(m.id) !== -1;

    return '<section class="section-sm"><div class="container">' +
      '<div class="pdp-grid">' +
        '<div>' +
          '<div class="pdp-image"><img src="' + U.esc(m.photo) + '" alt="' + U.esc(m.professionalName) + '" /></div>' +
          '<div class="grid-3 mt-3">' + (m.portfolio || []).map(function (src) { return '<div style="aspect-ratio:4/5;overflow:hidden;border:1px solid var(--color-border)"><img src="' + U.esc(src) + '" style="width:100%;height:100%;object-fit:cover" /></div>'; }).join('') + '</div>' +
        '</div>' +
        '<div class="flex flex-col gap-4">' +
          '<div class="flex items-center gap-2"><span class="eyebrow">' + (priv.showCity !== false ? U.esc(m.city) : 'Location Private') + '</span>' + (m.verified ? '<span class="verified-dot">● Verified Model</span>' : '') + '</div>' +
          '<h1 class="font-serif" style="font-size:2.6rem">' + U.esc(m.professionalName || m.name) + '</h1>' +
          '<div class="flex flex-wrap gap-2">' + U.statusBadge(m.availability) + (m.categories || []).map(function (c) { return '<span class="badge badge-beige">' + U.esc(c) + '</span>'; }).join('') + '</div>' +
          '<p class="text-sm text-charcoal">' + U.esc(m.bio) + '</p>' +
          '<div class="panel" style="margin:0;background:var(--color-ivory)">' +
            '<div class="form-label mb-3">Profile Specifications (Privacy-Controlled)</div>' +
            '<div class="grid-2 text-sm">' +
              '<div><span class="text-muted">Height:</span> <strong>' + (priv.showHeight !== false ? U.esc(m.height || '—') : 'Private') + '</strong></div>' +
              '<div><span class="text-muted">Clothing Size:</span> <strong>' + (priv.showSizes !== false ? U.esc(m.clothingSize || '—') : 'Private') + '</strong></div>' +
              '<div><span class="text-muted">Measurements:</span> <strong>' + (priv.showMeasurements ? U.esc(m.measurements || '—') : 'Visible on approved request') + '</strong></div>' +
              '<div><span class="text-muted">Social:</span> <strong>' + (priv.showInstagram !== false ? U.esc(m.instagram || '—') : 'Private') + '</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="text-sm text-charcoal"><strong>Experience:</strong> ' + U.esc(m.experience) + '</div>' +
          '<div class="flex gap-2 flex-wrap mt-2">' +
            '<button class="btn btn-primary" data-action="invite-model" data-id="' + U.esc(m.id) + '" data-name="' + U.esc(m.professionalName) + '">Send Collaboration Invite</button>' +
            '<button class="btn btn-outline btn-sm" data-action="toggle-save-model" data-id="' + U.esc(m.id) + '">' + (saved ? 'Saved ♥' : 'Save Favourite') + '</button>' +
            '<button class="btn btn-soft btn-sm" data-action="open-report" data-type="Model Profile" data-id="' + U.esc(m.id) + '" data-label="' + U.esc(m.professionalName) + '">Report</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  return {
    renderStylists: renderStylists,
    bindStylists: bindStylists,
    renderStylistProfile: renderStylistProfile,
    bindStylistProfile: bindStylistProfile,
    openBookingModal: openBookingModal,
    renderModels: renderModels,
    bindModels: bindModels,
    renderModelProfile: renderModelProfile
  };
})();
