/* MODERA Utility Helpers */
window.ModeraUtils = (function () {
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function gbp(amount) {
    var num = Number(amount || 0);
    return '£' + num.toLocaleString('en-GB', {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatDateTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
      ' · ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  function initials(name) {
    var parts = String(name || 'M').trim().split(/\s+/);
    return ((parts[0] || '')[0] || 'M').toUpperCase() + (parts[1] ? parts[1][0].toUpperCase() : '');
  }

  function simpleHash(input) {
    // Deterministic salted digest fallback for file:// / non-secure contexts
    var str = 'modera_salt_v1::' + String(input || '');
    var h1 = 0xdeadbeef ^ str.length;
    var h2 = 0x41c6ce57 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'h_' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function stars(rating) {
    var r = Math.round(Number(rating || 0));
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += i <= r ? '★' : '☆';
    }
    return '<span class="star-rating" aria-label="' + esc(rating) + ' out of 5 stars">' + out + '</span>';
  }

  function renderQrSvg(code) {
    var seed = 0;
    var s = String(code || 'MODERA');
    for (var i = 0; i < s.length; i++) {
      seed = (seed * 31 + s.charCodeAt(i)) >>> 0;
    }
    var size = 11;
    var cells = '';
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var corner = (x < 3 && y < 3) || (x >= size - 3 && y < 3) || (x < 3 && y >= size - 3);
        seed = (seed * 1664525 + 1013904223) >>> 0;
        var filled = corner || ((seed >>> 29) & 1) === 1;
        if (filled) {
          cells += '<rect x="' + (x * 8) + '" y="' + (y * 8) + '" width="7" height="7" fill="#171717"/>';
        }
      }
    }
    return '<svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label="Digital pass code ' + esc(code) + '">' + cells + '</svg>';
  }

  function renderBarChart(labels, values, muted) {
    var max = Math.max.apply(null, values.concat([1]));
    return '<div class="chart-bars">' + labels.map(function (label, idx) {
      var val = Number(values[idx] || 0);
      var pct = Math.max(8, Math.round((val / max) * 100));
      return '<div class="chart-col">' +
        '<span class="text-xs text-muted">' + esc(val >= 1000 ? '£' + (val / 1000).toFixed(1) + 'k' : (typeof val === 'number' ? val : '')) + '</span>' +
        '<div class="chart-bar' + (muted ? ' muted' : '') + '" style="height:' + pct + '%" title="' + esc(label) + ': ' + esc(val) + '"></div>' +
        '<span class="text-xs text-muted">' + esc(label) + '</span>' +
      '</div>';
    }).join('') + '</div>';
  }

  function toast(message, type) {
    var host = document.getElementById('toast-container');
    if (!host) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.innerHTML = '<span>' + esc(message) + '</span><button aria-label="Dismiss" style="color:inherit;font-size:1.1rem">&times;</button>';
    el.querySelector('button').addEventListener('click', function () { el.remove(); });
    host.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 4200);
  }

  function openModal(title, bodyHtml, size) {
    var root = document.getElementById('modal-root');
    var dialog = document.getElementById('modal-dialog');
    document.getElementById('modal-title').textContent = title || '';
    document.getElementById('modal-body').innerHTML = bodyHtml || '';
    dialog.className = 'modal-dialog' + (size ? ' ' + size : '');
    root.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var root = document.getElementById('modal-root');
    if (root) root.classList.remove('open');
    document.body.style.overflow = '';
  }

  function statusBadge(status) {
    var st = String(status || '').toLowerCase();
    var cls = 'badge';
    if (['verified', 'completed', 'confirmed', 'delivered', 'approved', 'paid', 'active', 'accepted', 'published', 'resolved'].indexOf(st) !== -1) cls += ' badge-success';
    else if (['pending', 'processing', 'in review', 'requested', 'pending review', 'waitlist', 'pending verification', 'shortlisted'].indexOf(st) !== -1) cls += ' badge-warning';
    else if (['cancelled', 'rejected', 'suspended', 'refunded', 'declined', 'removed', 'archived', 'flagged'].indexOf(st) !== -1) cls += ' badge-danger';
    else if (['shipped', 'dispatched', 'upcoming', 'live'].indexOf(st) !== -1) cls += ' badge-info';
    return '<span class="' + cls + '">' + esc(status) + '</span>';
  }

  function readFileAsDataUrl(file, cb) {
    if (!file) return cb('');
    var reader = new FileReader();
    reader.onload = function (e) { cb(String(e.target.result || '')); };
    reader.readAsDataURL(file);
  }

  function calcProfileCompletion(user, entity) {
    var fields = [user && user.name, user && user.email, user && user.city, user && user.bio, user && user.avatar];
    if (entity) {
      fields.push(entity.coverImage || entity.photo || entity.image);
      fields.push(entity.specialisation || entity.category || (entity.categories && entity.categories.length));
      fields.push(entity.story || entity.bio || entity.description);
      fields.push(entity.instagram || entity.website || entity.portfolioLink);
    }
    var filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  }

  return {
    esc: esc,
    gbp: gbp,
    slugify: slugify,
    uid: uid,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    initials: initials,
    simpleHash: simpleHash,
    stars: stars,
    renderQrSvg: renderQrSvg,
    renderBarChart: renderBarChart,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    statusBadge: statusBadge,
    readFileAsDataUrl: readFileAsDataUrl,
    calcProfileCompletion: calcProfileCompletion
  };
})();
