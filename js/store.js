/* MODERA Persistent Client Store (localStorage + business rules) */
window.ModeraStore = (function () {
  var KEY = 'modera_state_v1';
  var U = window.ModeraUtils;
  var listeners = [];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === window.MODERA_SEED.version) {
          return parsed;
        }
      }
    } catch (e) { /* fallback to seed */ }
    var fresh = clone(window.MODERA_SEED);
    saveRaw(fresh);
    return fresh;
  }

  var state = load();

  function saveRaw(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch (e) {
      U.toast('Browser storage limit reached — consider using smaller image uploads.', 'error');
    }
  }

  function commit() {
    saveRaw(state);
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  function getState() {
    return state;
  }

  function resetAll() {
    state = clone(window.MODERA_SEED);
    commit();
  }

  function getCurrentUser() {
    if (!state.sessionUserId) return null;
    return state.users.find(function (u) { return u.id === state.sessionUserId; }) || null;
  }

  function notify(userId, title, body, link) {
    if (!userId) return;
    state.notifications.unshift({
      id: U.uid('n'),
      userId: userId,
      title: title,
      body: body,
      read: false,
      link: link || '#/dashboard',
      createdAt: new Date().toISOString()
    });
  }

  /* ---- Auth ---- */
  function login(email, password) {
    var e = String(email || '').trim().toLowerCase();
    var user = state.users.find(function (u) { return u.email.toLowerCase() === e; });
    if (!user) return { ok: false, error: 'No account found with that email address.' };
    if (user.status === 'Suspended') return { ok: false, error: 'This account has been suspended. Contact support.' };
    if (user.passwordHash !== U.simpleHash(password)) return { ok: false, error: 'Incorrect password.' };
    state.sessionUserId = user.id;
    commit();
    return { ok: true, user: user };
  }

  function loginDemo(userId) {
    var user = state.users.find(function (u) { return u.id === userId; });
    if (!user) return { ok: false, error: 'Demo user not found.' };
    state.sessionUserId = user.id;
    commit();
    return { ok: true, user: user };
  }

  function logout() {
    state.sessionUserId = null;
    commit();
  }

  function register(payload) {
    var email = String(payload.email || '').trim().toLowerCase();
    if (!email || !payload.password || !payload.name) {
      return { ok: false, error: 'Please complete all required fields.' };
    }
    if (state.users.some(function (u) { return u.email.toLowerCase() === email; })) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    var role = payload.role || 'customer';
    var userId = U.uid('u');
    var user = {
      id: userId,
      name: payload.name.trim(),
      email: email,
      passwordHash: U.simpleHash(payload.password),
      roles: [role],
      activeRole: role,
      city: payload.city || 'Sheffield',
      verified: role === 'customer',
      emailVerified: false,
      status: 'Active',
      avatar: payload.avatar || '',
      bio: payload.bio || '',
      shippingAddresses: [],
      blockedUserIds: [],
      createdAt: new Date().toISOString()
    };

    if (role === 'designer') {
      var dId = U.uid('d');
      var brand = (payload.brandName || payload.name + ' Studio').trim();
      var baseSlug = U.slugify(brand) || dId;
      var slug = state.designers.some(function (d) { return d.slug === baseSlug; }) ? baseSlug + '-' + Math.floor(Math.random() * 90 + 10) : baseSlug;
      user.designerId = dId;
      state.designers.unshift({
        id: dId,
        userId: userId,
        slug: slug,
        brandName: brand,
        founderName: user.name,
        city: user.city,
        category: payload.category || "Women's fashion",
        description: payload.bio || 'Independent UK fashion label joining MODERA.',
        story: payload.story || payload.bio || '',
        logoText: U.initials(brand),
        coverImage: payload.coverImage || 'assets/images/cat-designers.jpg',
        instagram: payload.social || '',
        website: payload.website || '',
        status: 'Pending Verification',
        followers: 1,
        profileViews: 12,
        collections: ['Debut Collection'],
        plan: 'Starter (£0/mo)',
        rating: 5.0,
        payoutBalance: 0
      });
      notify('u_admin', 'New Designer Registration', brand + ' (' + user.city + ') submitted for verification.', '#/admin');
    } else if (role === 'stylist') {
      var sId = U.uid('s');
      user.stylistId = sId;
      state.stylists.unshift({
        id: sId,
        userId: userId,
        name: user.name,
        city: user.city,
        experience: Number(payload.experience || 2),
        specialisation: payload.specialisation || 'Personal styling',
        categories: [payload.specialisation || 'Personal styling', 'Virtual styling'],
        startingPrice: Number(payload.startingPrice || 90),
        rating: 5.0,
        reviewCount: 0,
        status: 'Pending Verification',
        photo: payload.avatar || 'assets/images/cat-stylists.jpg',
        portfolio: ['assets/images/cat-stylists.jpg'],
        bio: payload.bio || 'Independent fashion stylist on MODERA.',
        instagram: payload.social || '',
        timeSlots: ['10:00', '12:00', '14:30', '16:30'],
        blockedDates: [],
        packages: [
          { id: U.uid('pkg'), name: 'Introductory Style Consultation', category: payload.specialisation || 'Personal styling', price: Number(payload.startingPrice || 90), duration: '60 min', description: 'Personalised style discovery and look recommendations.' }
        ]
      });
      notify('u_admin', 'New Stylist Registration', user.name + ' (' + user.city + ') is awaiting verification.', '#/admin');
    } else if (role === 'model') {
      var mId = U.uid('m');
      user.modelId = mId;
      state.models.unshift({
        id: mId,
        userId: userId,
        name: user.name,
        professionalName: payload.professionalName || user.name,
        city: user.city,
        categories: [payload.specialisation || 'Editorial modelling'],
        specialisation: payload.specialisation || 'Editorial modelling',
        height: payload.height || '',
        clothingSize: payload.clothingSize || '',
        measurements: payload.measurements || '',
        experience: payload.experience || 'Emerging talent',
        availability: 'Available',
        verified: false,
        profileViews: 8,
        photo: payload.avatar || 'assets/images/cat-models.jpg',
        portfolio: [payload.avatar || 'assets/images/cat-models.jpg'],
        instagram: payload.social || '',
        bio: payload.bio || 'Fashion model represented on MODERA.',
        privacy: { showHeight: true, showSizes: true, showMeasurements: false, showCity: true, showInstagram: true }
      });
      notify('u_admin', 'New Model Registration', user.name + ' (' + user.city + ') submitted a portfolio for verification.', '#/admin');
    }

    state.users.push(user);
    state.sessionUserId = userId;
    notify(userId, 'Welcome to MODERA', 'Please verify your email address and complete your profile to unlock full ecosystem features.', '#/dashboard');
    commit();
    return { ok: true, user: user };
  }

  function verifyEmail(userId) {
    var u = state.users.find(function (x) { return x.id === userId; });
    if (u) {
      u.emailVerified = true;
      commit();
    }
  }

  function requestRole(role, reason) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in first.' };
    if (u.roles.indexOf(role) !== -1) return { ok: false, error: 'You already have this role.' };
    if (state.roleRequests.some(function (r) { return r.userId === u.id && r.requestedRole === role && r.status === 'Pending Review'; })) {
      return { ok: false, error: 'A request for this role is already pending review.' };
    }
    state.roleRequests.unshift({
      id: U.uid('rr'),
      userId: u.id,
      userName: u.name,
      requestedRole: role,
      reason: reason || '',
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    });
    notify('u_admin', 'Additional Role Request', u.name + ' requested access to the ' + role + ' role.', '#/admin');
    commit();
    return { ok: true };
  }

  function switchActiveRole(role) {
    var u = getCurrentUser();
    if (!u || u.roles.indexOf(role) === -1) return;
    u.activeRole = role;
    commit();
  }

  function requestAccountDeletion(reason) {
    var u = getCurrentUser();
    if (!u) return;
    state.deletionRequests.unshift({
      id: U.uid('del'),
      userId: u.id,
      userName: u.name,
      email: u.email,
      reason: reason || 'User requested deletion.',
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    });
    notify('u_admin', 'Account Deletion Request', u.name + ' submitted an account deletion request.', '#/admin');
    commit();
  }

  /* ---- Commerce ---- */
  function addToCart(productId, size, colour, qty) {
    var p = state.products.find(function (x) { return x.id === productId; });
    if (!p || p.status !== 'Active') return { ok: false, error: 'Product unavailable.' };
    if (p.stock <= 0) return { ok: false, error: 'Currently out of stock.' };
    var chosenSize = size || (p.sizes && p.sizes[0]) || 'One Size';
    var chosenColour = colour || (p.colours && p.colours[0]) || 'Standard';
    var addQty = Math.max(1, Number(qty || 1));
    var existing = state.cart.find(function (item) {
      return item.productId === productId && item.size === chosenSize && item.colour === chosenColour;
    });
    if (existing) {
      existing.qty = Math.min(p.stock, existing.qty + addQty);
    } else {
      state.cart.push({
        productId: p.id,
        designerId: p.designerId,
        name: p.name,
        price: p.discountPrice || p.price,
        size: chosenSize,
        colour: chosenColour,
        qty: Math.min(p.stock, addQty),
        image: p.image
      });
    }
    commit();
    return { ok: true };
  }

  function updateCartQty(index, delta) {
    var item = state.cart[index];
    if (!item) return;
    var p = state.products.find(function (x) { return x.id === item.productId; });
    var nextQty = item.qty + delta;
    if (nextQty <= 0) {
      state.cart.splice(index, 1);
    } else {
      item.qty = p ? Math.min(p.stock, nextQty) : nextQty;
    }
    commit();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    commit();
  }

  function toggleWishlist(productId) {
    var idx = state.wishlist.indexOf(productId);
    if (idx === -1) state.wishlist.push(productId);
    else state.wishlist.splice(idx, 1);
    commit();
    return idx === -1;
  }

  function toggleFollowDesigner(designerId) {
    var d = state.designers.find(function (x) { return x.id === designerId; });
    if (!d) return false;
    var idx = state.followedDesignerIds.indexOf(designerId);
    if (idx === -1) {
      state.followedDesignerIds.push(designerId);
      d.followers = (d.followers || 0) + 1;
      if (d.userId) notify(d.userId, 'New Store Follower', 'Someone started following ' + d.brandName + '.', '#/dashboard');
    } else {
      state.followedDesignerIds.splice(idx, 1);
      d.followers = Math.max(0, (d.followers || 1) - 1);
    }
    commit();
    return idx === -1;
  }

  function toggleSavedStylist(stylistId) {
    var idx = state.savedStylistIds.indexOf(stylistId);
    if (idx === -1) state.savedStylistIds.push(stylistId);
    else state.savedStylistIds.splice(idx, 1);
    commit();
    return idx === -1;
  }

  function toggleSavedModel(modelId) {
    var idx = state.savedModelIds.indexOf(modelId);
    if (idx === -1) state.savedModelIds.push(modelId);
    else state.savedModelIds.splice(idx, 1);
    commit();
    return idx === -1;
  }

  function placeOrder(payload) {
    if (!state.cart.length) return { ok: false, error: 'Your shopping bag is empty.' };
    var subtotal = state.cart.reduce(function (sum, it) { return sum + (it.price * it.qty); }, 0);
    var fee = Number(payload.shippingFee || 0);
    var total = subtotal + fee;
    var user = getCurrentUser();
    var orderId = 'ORD-' + Math.floor(26100 + Math.random() * 8800);
    var order = {
      id: orderId,
      userId: user ? user.id : 'guest',
      customerName: payload.name,
      customerEmail: payload.email,
      createdAt: new Date().toISOString(),
      status: 'Processing',
      deliveryMethod: payload.deliveryMethod,
      shippingFee: fee,
      address: {
        name: payload.name,
        line1: payload.line1,
        city: payload.city,
        postcode: payload.postcode
      },
      items: clone(state.cart),
      subtotal: subtotal,
      total: total,
      trackingStep: 1,
      refundReason: ''
    };
    // Decrement stock & credit designer payout preview
    var designerMap = {};
    state.cart.forEach(function (it) {
      var p = state.products.find(function (x) { return x.id === it.productId; });
      if (p) {
        p.stock = Math.max(0, p.stock - it.qty);
        p.sales = (p.sales || 0) + it.qty;
        if (p.stock === 0) p.availability = 'Out of Stock';
        else if (p.stock <= 5) p.availability = 'Low Stock';
      }
      designerMap[it.designerId] = (designerMap[it.designerId] || 0) + (it.price * it.qty);
    });
    Object.keys(designerMap).forEach(function (dId) {
      var d = state.designers.find(function (x) { return x.id === dId; });
      if (d) {
        var net = Math.round(designerMap[dId] * (1 - (state.settings.commissionPct || 12) / 100));
        d.payoutBalance = (d.payoutBalance || 0) + net;
        if (d.userId) notify(d.userId, 'New Order ' + orderId, 'You received a new order worth ' + U.gbp(designerMap[dId]) + '.', '#/dashboard');
      }
    });
    state.orders.unshift(order);
    state.cart = [];
    if (user) notify(user.id, 'Order Confirmed', 'Order ' + orderId + ' (' + U.gbp(total) + ') has been confirmed.', '#/dashboard');
    commit();
    return { ok: true, order: order };
  }

  function requestOrderRefund(orderId, reason) {
    var o = state.orders.find(function (x) { return x.id === orderId; });
    if (!o) return;
    o.status = 'Refund Requested';
    o.refundReason = reason || 'Customer requested cancellation/refund.';
    notify('u_admin', 'Refund Requested', o.id + ' flagged for cancellation/refund review.', '#/admin');
    commit();
  }

  function updateOrderStatus(orderId, status) {
    var o = state.orders.find(function (x) { return x.id === orderId; });
    if (!o) return;
    o.status = status;
    var steps = { Processing: 1, Packed: 2, Shipped: 3, Delivered: 4, Cancelled: 0, Refunded: 0 };
    if (steps[status] !== undefined) o.trackingStep = steps[status];
    if (o.userId && o.userId !== 'guest') {
      notify(o.userId, 'Order Update: ' + o.id, 'Your order status is now ' + status + '.', '#/dashboard');
    }
    commit();
  }

  /* ---- Stylist Bookings (with double-booking prevention) ---- */
  function isSlotAvailable(stylistId, date, timeSlot, ignoreBookingId) {
    var s = state.stylists.find(function (x) { return x.id === stylistId; });
    if (!s) return false;
    if ((s.blockedDates || []).indexOf(date) !== -1) return false;
    return !state.bookings.some(function (b) {
      if (ignoreBookingId && b.id === ignoreBookingId) return false;
      if (b.status === 'Cancelled' || b.status === 'Declined') return false;
      return b.stylistId === stylistId && b.date === date && b.timeSlot === timeSlot;
    });
  }

  function createBooking(payload) {
    var user = getCurrentUser();
    if (!user) return { ok: false, error: 'Please sign in to book a stylist.' };
    if (!isSlotAvailable(payload.stylistId, payload.date, payload.timeSlot)) {
      return { ok: false, error: 'That time slot is no longer available. Please pick another slot.' };
    }
    var s = state.stylists.find(function (x) { return x.id === payload.stylistId; });
    var pkg = s.packages.find(function (p) { return p.id === payload.serviceId; }) || s.packages[0];
    var bkg = {
      id: 'BKG-' + Math.floor(1100 + Math.random() * 8800),
      stylistId: s.id,
      stylistName: s.name,
      customerId: user.id,
      customerName: user.name,
      serviceId: pkg.id,
      serviceName: pkg.name,
      category: pkg.category,
      date: payload.date,
      timeSlot: payload.timeSlot,
      mode: payload.mode || 'Virtual',
      price: pkg.price,
      notes: payload.notes || '',
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };
    state.bookings.unshift(bkg);
    notify(user.id, 'Styling Consultation Booked', pkg.name + ' with ' + s.name + ' on ' + U.formatDate(payload.date) + ' at ' + payload.timeSlot + '.', '#/dashboard');
    if (s.userId) notify(s.userId, 'New Booking Received', user.name + ' booked ' + pkg.name + ' (' + payload.date + ' · ' + payload.timeSlot + ').', '#/dashboard');
    commit();
    return { ok: true, booking: bkg };
  }

  function rescheduleBooking(bookingId, newDate, newSlot) {
    var b = state.bookings.find(function (x) { return x.id === bookingId; });
    if (!b) return { ok: false, error: 'Booking not found.' };
    if (!isSlotAvailable(b.stylistId, newDate, newSlot, bookingId)) {
      return { ok: false, error: 'Selected slot is already booked or blocked.' };
    }
    b.date = newDate;
    b.timeSlot = newSlot;
    b.status = 'Confirmed';
    commit();
    return { ok: true };
  }

  function updateBookingStatus(bookingId, status) {
    var b = state.bookings.find(function (x) { return x.id === bookingId; });
    if (!b) return;
    b.status = status;
    notify(b.customerId, 'Booking ' + status, b.serviceName + ' with ' + b.stylistName + ' is now ' + status + '.', '#/dashboard');
    commit();
  }

  /* ---- Reviews ---- */
  function addReview(targetType, targetId, rating, comment) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in to leave a review.' };
    state.reviews.unshift({
      id: U.uid('rv'),
      targetType: targetType,
      targetId: targetId,
      authorId: u.id,
      authorName: u.name,
      rating: Number(rating || 5),
      comment: comment,
      createdAt: new Date().toISOString()
    });
    if (targetType === 'stylist') {
      var s = state.stylists.find(function (x) { return x.id === targetId; });
      if (s) {
        var rvs = state.reviews.filter(function (r) { return r.targetType === 'stylist' && r.targetId === targetId; });
        s.reviewCount = rvs.length;
        s.rating = Number((rvs.reduce(function (a, b) { return a + b.rating; }, 0) / rvs.length).toFixed(1));
      }
    }
    commit();
    return { ok: true };
  }

  /* ---- Messaging ---- */
  function getThreadId(idA, idB) {
    return [idA, idB].sort().join('__');
  }

  function sendMessage(toUserId, text) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in to send messages.' };
    if (!text || !text.trim()) return { ok: false, error: 'Message cannot be empty.' };
    state.messages.push({
      id: U.uid('msg'),
      threadId: getThreadId(u.id, toUserId),
      fromId: u.id,
      toId: toUserId,
      text: text.trim(),
      createdAt: new Date().toISOString()
    });
    notify(toUserId, 'New Message from ' + u.name, text.trim().slice(0, 80), '#/dashboard');
    commit();
    return { ok: true };
  }

  /* ---- Community, Castings & Reports ---- */
  function addCommunityPost(payload) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in to publish a post.' };
    state.communityPosts.unshift({
      id: U.uid('post'),
      authorId: u.id,
      authorName: u.name,
      authorRole: u.activeRole.charAt(0).toUpperCase() + u.activeRole.slice(1),
      city: payload.city || u.city,
      category: payload.category || 'Collaboration',
      title: payload.title,
      body: payload.body,
      tags: (payload.tags || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean),
      createdAt: new Date().toISOString(),
      interestedUserIds: [],
      savedByUserIds: []
    });
    commit();
    return { ok: true };
  }

  function togglePostInterest(postId) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Sign in required.' };
    var p = state.communityPosts.find(function (x) { return x.id === postId; });
    if (!p) return { ok: false };
    var idx = p.interestedUserIds.indexOf(u.id);
    if (idx === -1) {
      p.interestedUserIds.push(u.id);
      if (p.authorId && p.authorId !== u.id) notify(p.authorId, 'Collaboration Interest', u.name + ' expressed interest in "' + p.title + '".', '#/community');
    } else {
      p.interestedUserIds.splice(idx, 1);
    }
    commit();
    return { ok: true, active: idx === -1 };
  }

  function togglePostSaved(postId) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Sign in required.' };
    var p = state.communityPosts.find(function (x) { return x.id === postId; });
    if (!p) return { ok: false };
    var idx = p.savedByUserIds.indexOf(u.id);
    if (idx === -1) p.savedByUserIds.push(u.id);
    else p.savedByUserIds.splice(idx, 1);
    commit();
    return { ok: true, active: idx === -1 };
  }

  function blockUser(targetUserId) {
    var u = getCurrentUser();
    if (!u) return;
    if (!u.blockedUserIds) u.blockedUserIds = [];
    if (u.blockedUserIds.indexOf(targetUserId) === -1) u.blockedUserIds.push(targetUserId);
    commit();
  }

  function submitReport(targetType, targetId, targetLabel, reason) {
    var u = getCurrentUser();
    state.reports.unshift({
      id: U.uid('rep'),
      reporterId: u ? u.id : 'guest',
      reporterName: u ? u.name : 'Visitor',
      targetType: targetType,
      targetId: targetId,
      targetLabel: targetLabel,
      reason: reason,
      status: 'Open',
      createdAt: new Date().toISOString()
    });
    notify('u_admin', 'New Safety Report', targetType + ': ' + targetLabel, '#/admin');
    commit();
  }

  function applyCasting(castingId, portfolioLink, note) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in to apply.' };
    var c = state.castings.find(function (x) { return x.id === castingId; });
    if (!c) return { ok: false, error: 'Opportunity not found.' };
    if (state.applications.some(function (a) { return a.castingId === castingId && a.modelUserId === u.id; })) {
      return { ok: false, error: 'You have already applied to this opportunity.' };
    }
    state.applications.unshift({
      id: U.uid('app'),
      castingId: castingId,
      castingTitle: c.title,
      modelId: u.modelId || '',
      modelUserId: u.id,
      modelName: u.name,
      portfolioLink: portfolioLink || '',
      note: note || '',
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    });
    if (c.ownerUserId) notify(c.ownerUserId, 'New Casting Application', u.name + ' applied for ' + c.title + '.', '#/dashboard');
    commit();
    return { ok: true };
  }

  function sendModelInvitation(modelId, project, location, date, fee) {
    var u = getCurrentUser();
    if (!u) return { ok: false, error: 'Please sign in to invite a model.' };
    var m = state.models.find(function (x) { return x.id === modelId; });
    if (!m) return { ok: false, error: 'Model not found.' };
    state.invitations.unshift({
      id: U.uid('inv'),
      modelId: modelId,
      fromUserId: u.id,
      fromName: u.name,
      project: project,
      location: location,
      date: date,
      fee: fee,
      status: 'Pending',
      createdAt: new Date().toISOString()
    });
    if (m.userId) notify(m.userId, 'Collaboration Invitation', u.name + ' invited you to "' + project + '".', '#/dashboard');
    commit();
    return { ok: true };
  }

  function buyEventTicket(eventId, tierId, qty, holderName, holderEmail) {
    var ev = state.events.find(function (x) { return x.id === eventId; });
    if (!ev) return { ok: false, error: 'Event not found.' };
    var tier = ev.tiers.find(function (t) { return t.id === tierId; });
    if (!tier) return { ok: false, error: 'Ticket tier not found.' };
    var count = Math.max(1, Number(qty || 1));
    if (tier.sold + count > tier.capacity) return { ok: false, error: 'Not enough tickets remaining for this category.' };
    tier.sold += count;
    var u = getCurrentUser();
    var code = 'MDR-' + ev.city.slice(0, 3).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 8999);
    var tck = {
      id: 'TCK-' + Math.floor(1000 + Math.random() * 8999),
      eventId: ev.id,
      eventTitle: ev.title,
      userId: u ? u.id : 'guest',
      holderName: holderName || (u ? u.name : 'Guest'),
      tierName: tier.name,
      qty: count,
      total: tier.price * count,
      code: code,
      venue: ev.venue,
      date: ev.date,
      time: ev.time,
      status: 'Confirmed'
    };
    state.tickets.unshift(tck);
    if (u) notify(u.id, 'Event Ticket Confirmed', count + '× ' + tier.name + ' for ' + ev.title, '#/dashboard');
    commit();
    return { ok: true, ticket: tck };
  }

  function submitEventApplication(eventId, type, name, email, notes) {
    var ev = state.events.find(function (x) { return x.id === eventId; });
    if (!ev) return { ok: false, error: 'Event not found.' };
    var u = getCurrentUser();
    state.eventApplications.unshift({
      id: U.uid('ea'),
      eventId: eventId,
      eventTitle: ev.title,
      applicantUserId: u ? u.id : 'guest',
      applicantName: name,
      type: type,
      email: email,
      notes: notes,
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    });
    notify('u_admin', 'Event Application', type + ': ' + name + ' applied for ' + ev.title + '.', '#/admin');
    commit();
    return { ok: true };
  }

  function subscribeNewsletter(email) {
    var e = String(email || '').trim().toLowerCase();
    if (!e || e.indexOf('@') === -1) return { ok: false, error: 'Please enter a valid email address.' };
    if (state.newsletterSubscribers.indexOf(e) !== -1) return { ok: false, error: 'You are already subscribed to MODERA updates.' };
    state.newsletterSubscribers.push(e);
    commit();
    return { ok: true };
  }

  function markAllNotificationsRead(userId) {
    state.notifications.forEach(function (n) {
      if (n.userId === userId) n.read = true;
    });
    commit();
  }

  function mutate(fn) {
    fn(state);
    commit();
  }

  return {
    getState: getState,
    subscribe: subscribe,
    commit: commit,
    mutate: mutate,
    resetAll: resetAll,
    getCurrentUser: getCurrentUser,
    notify: notify,
    login: login,
    loginDemo: loginDemo,
    logout: logout,
    register: register,
    verifyEmail: verifyEmail,
    requestRole: requestRole,
    switchActiveRole: switchActiveRole,
    requestAccountDeletion: requestAccountDeletion,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeCartItem: removeCartItem,
    toggleWishlist: toggleWishlist,
    toggleFollowDesigner: toggleFollowDesigner,
    toggleSavedStylist: toggleSavedStylist,
    toggleSavedModel: toggleSavedModel,
    placeOrder: placeOrder,
    requestOrderRefund: requestOrderRefund,
    updateOrderStatus: updateOrderStatus,
    isSlotAvailable: isSlotAvailable,
    createBooking: createBooking,
    rescheduleBooking: rescheduleBooking,
    updateBookingStatus: updateBookingStatus,
    addReview: addReview,
    getThreadId: getThreadId,
    sendMessage: sendMessage,
    addCommunityPost: addCommunityPost,
    togglePostInterest: togglePostInterest,
    togglePostSaved: togglePostSaved,
    blockUser: blockUser,
    submitReport: submitReport,
    applyCasting: applyCasting,
    sendModelInvitation: sendModelInvitation,
    buyEventTicket: buyEventTicket,
    submitEventApplication: submitEventApplication,
    subscribeNewsletter: subscribeNewsletter,
    markAllNotificationsRead: markAllNotificationsRead
  };
})();
