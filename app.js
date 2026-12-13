(function () {
  'use strict';

  var STORAGE_KEY = 'localhire_state_v5';
  var CATEGORIES = ['Information Technology', 'Customer Service', 'Sales & Retail', 'Hospitality', 'Administration', 'Finance', 'Creative', 'Engineering'];
  var LOCATIONS = ['Cebu IT Park', 'Cebu Business Park', 'Lahug', 'Mandaue City', 'Lapu-Lapu City', 'Talisay City', 'Colon', 'Bulacao'];
  var TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  var EXPERIENCE = ['Fresh graduates welcome', '0–1 year', '1–2 years'];
  var STATUSES = ['Submitted', 'Reviewed', 'Shortlisted', 'Accepted', 'Rejected'];
  var STATUS_CLASS = {
    Submitted: 'b-slate',
    Reviewed: 'b-blue',
    Shortlisted: 'b-amber',
    Accepted: 'b-green',
    Rejected: 'b-red'
  };

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
    bookmark: '<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17.5" cy="9" r="3"/><path d="M17 14.5c2.6.3 4.5 2.1 4.5 4.5"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    building: '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M2 21h20"/><path d="M8 8h3M8 12h3M8 16h3"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/><path d="M9 13h6M9 17h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 15h10l1-15"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    alert: '<path d="M12 3 2 21h20Z"/><path d="M12 9v5M12 17.5v.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    map: '<path d="m9 4-6 2v15l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v15M15 6v15"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  };

  function icon(name, size, cls) {
    size = size || 18;
    return '<svg class="ic ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === 5) return parsed;
      }
    } catch (e) {}
    var seeded = window.LOCALHIRE_SEED();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded)); } catch (e) {}
    return seeded;
  }

  var state = loadState();
  var sessionUid = state.sessionUserId || null;
  var lastPage = null;
  var pendingResume = null;
  var applyResumeName = '';
  var profileSkills = [];
  var searchTimer = null;

  var ui = {
    q: '',
    category: 'All categories',
    location: 'All locations',
    type: 'All types',
    exp: 'Any experience',
    sort: 'newest',
    appStatus: 'All'
  };

  function persist() {
    state.sessionUserId = sessionUid;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function currentUser() {
    if (!sessionUid) return null;
    return state.users.find(function (u) { return u.id === sessionUid; }) || null;
  }

  function getCompany(id) {
    return state.companies.find(function (c) { return c.id === id; }) || {
      id: id, name: 'Employer', industry: 'Company', address: '', about: '', verified: false, ownerUserId: null
    };
  }

  function getJob(id) {
    return state.jobs.find(function (j) { return j.id === id; }) || null;
  }

  function timeAgo(iso) {
    var diff = (Date.now() - new Date(iso).getTime()) / 1000;
    if (diff < 60) return 'Just now';
    var m = Math.floor(diff / 60);
    if (m < 60) return m + 'm ago';
    var h = Math.floor(m / 60);
    if (h < 24) return h + 'h ago';
    var d = Math.floor(h / 24);
    if (d < 7) return d + 'd ago';
    if (d < 30) return Math.floor(d / 7) + 'w ago';
    return fmtDate(iso);
  }

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function peso(n) {
    return '₱' + Number(n || 0).toLocaleString('en-PH');
  }

  function pesoShort(n) {
    return n >= 1000 ? '₱' + (n / 1000) + 'k' : '₱' + n;
  }

  function initials(name) {
    return String(name || '').trim().split(/\s+/).slice(0, 2).map(function (w) {
      return (w[0] || '').toUpperCase();
    }).join('');
  }

  function colorClass(key) {
    var h = 0;
    var s = String(key || 'x');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 97;
    return 'a' + (h % 6);
  }

  function unreadCount(uid) {
    return state.notifications.filter(function (n) { return n.userId === uid && !n.read; }).length;
  }

  function isSaved(jobId, user) {
    if (!user || user.role !== 'seeker') return false;
    return state.savedJobs.some(function (s) { return s.userId === user.id && s.jobId === jobId; });
  }

  function matchScore(job, user) {
    if (!user || user.role !== 'seeker') return null;
    var req = job.skills || [];
    var mine = (user.skills || []).map(function (s) { return s.toLowerCase(); });
    if (!req.length || !mine.length) return null;
    var hit = 0;
    req.forEach(function (r) {
      var rr = r.toLowerCase();
      if (mine.some(function (s) { return s.indexOf(rr) !== -1 || rr.indexOf(s) !== -1; })) hit++;
    });
    var score = 45 + Math.round((hit / req.length) * 48);
    var area = String(user.location || '').split(',')[0].toLowerCase();
    if (area && job.location.toLowerCase().indexOf(area) !== -1) score += 4;
    return Math.max(30, Math.min(98, score));
  }

  function notify(uid, type, message) {
    if (!uid) return;
    state.notifications.push({
      id: 'n_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      userId: uid,
      type: type,
      message: message,
      read: false,
      createdAt: new Date().toISOString()
    });
  }

  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    return { page: parts[0] || 'jobs', param: parts[1] || '' };
  }

  function go(hash) {
    if (location.hash === hash) {
      render();
    } else {
      location.hash = hash;
    }
  }

  function first(name) {
    return String(name || '').trim().split(/\s+/)[0] || '';
  }

  function statusBadge(status) {
    return '<span class="badge ' + (STATUS_CLASS[status] || 'b-slate') + '">' + esc(status) + '</span>';
  }

  function options(values, selected, allLabel) {
    var list = values.slice();
    if (allLabel) list.unshift(allLabel);
    return list.map(function (v) {
      return '<option value="' + esc(v) + '"' + (v === selected ? ' selected' : '') + '>' + esc(v) + '</option>';
    }).join('');
  }

  function paragraphs(job) {
    if (Array.isArray(job.description)) return job.description;
    return String(job.description || '').split(/\n{2,}/).filter(Boolean);
  }

  function footer() {
    return '<footer class="site-footer">' +
      '<span>LocalHire prototype · Cebu City, Philippines</span>' +
      '<span>BSIT-3A · Castillo · Bandoy · Gella · Son · Otarra</span>' +
      '<span>Sample data is stored only in this browser.</span>' +
      '</footer>';
  }

  /* ---------------- Header / nav ---------------- */

  function topbar(user) {
    var page = route().page;
    var links = [['jobs', 'Browse jobs']];
    if (user && user.role === 'seeker') {
      links = [['jobs', 'Browse jobs'], ['applications', 'Applications'], ['saved', 'Saved']];
    } else if (user && user.role === 'employer') {
      links = [['employer', 'Dashboard'], ['applicants', 'Applicants'], ['post-job', 'Post a job']];
    }
    var nav = links.map(function (l) {
      var active = page === l[0] || (l[0] === 'jobs' && page === 'job') ? ' active' : '';
      return '<a class="' + active.trim() + '" href="#/' + l[0] + '">' + l[1] + '</a>';
    }).join('');

    var homeHref = user ? (user.role === 'seeker' ? '#/jobs' : '#/employer') : '#/jobs';
    var brand = '<a class="brand" href="' + homeHref + '">' +
      '<span class="brand-mark">' + icon('briefcase', 18) + '</span>' +
      '<span class="brand-name">Local<span>Hire</span></span>' +
      '</a>';

    var actions = '';
    if (user) {
      var unread = unreadCount(user.id);
      var profileHref = user.role === 'seeker' ? '#/profile' : '#/company';
      var roleLabel = user.role === 'seeker' ? 'Job seeker' : (user.position || 'Employer');
      actions =
        '<a class="iconbtn" href="#/notifications" aria-label="Notifications">' + icon('bell', 20) +
        (unread ? '<span class="count">' + (unread > 9 ? '9+' : unread) + '</span>' : '') + '</a>' +
        '<a class="user-chip" href="' + profileHref + '">' +
        '<span class="avatar avatar-sm ' + colorClass(user.id) + '">' + esc(initials(user.name)) + '</span>' +
        '<span class="user-meta"><strong>' + esc(user.name) + '</strong><small>' + esc(roleLabel) + '</small></span>' +
        '</a>' +
        '<button class="iconbtn" data-action="signout" title="Sign out" aria-label="Sign out">' + icon('logout', 19) + '</button>';
    } else {
      actions = '<a class="btn btn-ghost" href="#/login">Sign in</a>' +
        '<a class="btn btn-primary" href="#/register">Create account</a>';
    }

    return '<div class="topbar-inner">' + brand + '<nav class="topnav">' + nav + '</nav>' +
      '<div class="topbar-actions">' + actions + '</div></div>';
  }

  function mobileNav(user, page) {
    if (page === 'login' || page === 'register') return '';
    var items;
    if (!user) {
      items = [['jobs', 'Jobs', 'home'], ['login', 'Sign in', 'user']];
    } else if (user.role === 'seeker') {
      items = [
        ['jobs', 'Jobs', 'home'],
        ['saved', 'Saved', 'bookmark'],
        ['applications', 'Applications', 'file'],
        ['notifications', 'Alerts', 'bell'],
        ['profile', 'Profile', 'user']
      ];
    } else {
      items = [
        ['employer', 'Home', 'home'],
        ['post-job', 'Post', 'plus'],
        ['applicants', 'Applicants', 'users'],
        ['notifications', 'Alerts', 'bell'],
        ['company', 'Company', 'building']
      ];
    }
    return items.map(function (it) {
      return '<a class="mnav-item' + (page === it[0] ? ' active' : '') + '" href="#/' + it[0] + '">' +
        icon(it[2], 21) + '<span>' + it[1] + '</span></a>';
    }).join('');
  }

  /* ---------------- Jobs ---------------- */

  function jobCard(job, user) {
    var company = getCompany(job.companyId);
    var score = matchScore(job, user);
    var saved = isSaved(job.id, user);
    var skills = (job.skills || []).slice(0, 4).map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('');
    if ((job.skills || []).length > 4) skills += '<span class="tag tag-more">+' + (job.skills.length - 4) + '</span>';
    return '<article class="job-card" data-nav="#/job/' + job.id + '" tabindex="0">' +
      '<span class="avatar avatar-lg ' + colorClass(company.id) + '">' + esc(initials(company.name)) + '</span>' +
      '<div class="job-main">' +
        '<div class="job-title-row"><h3>' + esc(job.title) + '</h3>' +
        (company.verified ? '<span class="verified" title="Verified employer">' + icon('check', 12) + '</span>' : '') +
        '</div>' +
        '<p class="job-company">' + esc(company.name) + '<span class="dot-sep">·</span>' + esc(company.industry) + '</p>' +
        '<div class="job-meta">' +
          '<span>' + icon('pin', 14) + esc(job.location) + '</span>' +
          '<span>' + icon('briefcase', 14) + esc(job.type) + '</span>' +
          '<span>' + icon('clock', 14) + timeAgo(job.postedAt) + '</span>' +
        '</div>' +
        '<div class="tag-row">' + skills + '</div>' +
      '</div>' +
      '<div class="job-side">' +
        (score ? '<span class="match-pill">' + icon('star', 12) + score + '% match</span>' : '') +
        '<div class="salary">' + pesoShort(job.salaryMin) + '–' + pesoShort(job.salaryMax) + '<small>per month</small></div>' +
        '<button class="iconbtn' + (saved ? ' is-saved' : '') + '" data-action="toggle-save" data-id="' + job.id + '" title="' + (saved ? 'Remove from saved jobs' : 'Save job') + '">' + icon('bookmark', 18) + '</button>' +
      '</div>' +
      '</article>';
  }

  function pageJobs(user) {
    var published = state.jobs.filter(function (j) { return j.status === 'published'; });
    var companyCount = {};
    published.forEach(function (j) { companyCount[j.companyId] = true; });
    var employerCount = Object.keys(companyCount).length;

    return '<section class="hero">' +
      '<div class="hero-copy">' +
        '<span class="eyebrow">' + icon('pin', 14) + 'Cebu City and nearby areas</span>' +
        '<h1>Local work, closer to home.</h1>' +
        '<p>Find fresh-graduate friendly jobs from local Cebu employers. Search by role, skill, or area, then track every application in one place.</p>' +
        '<div class="searchbar">' + icon('search', 20) +
          '<input id="jobSearch" type="search" placeholder="Search job title, company, or skill" value="' + esc(ui.q) + '" aria-label="Search jobs">' +
          '<button class="btn btn-primary" type="button" data-action="scroll-results">Search</button>' +
        '</div>' +
        '<div class="quick-chips"><span>Popular:</span>' +
          ['Junior Web Developer', 'Customer Support', 'IT Support', 'HR Assistant'].map(function (q) {
            return '<button class="chip" type="button" data-action="quick-search" data-q="' + esc(q) + '">' + esc(q) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="hero-stats">' +
          '<div><strong>' + published.length + '</strong><span>open roles</span></div>' +
          '<div><strong>' + employerCount + '</strong><span>local employers</span></div>' +
          '<div><strong>4</strong><span>job categories</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-visual" aria-hidden="true">' +
        '<div class="map-card">' +
          '<svg class="map-lines" viewBox="0 0 400 320" preserveAspectRatio="none">' +
            '<path d="M-20 70 C 80 60, 140 110, 220 96 S 360 60, 430 84"/>' +
            '<path d="M-10 170 C 90 150, 150 200, 240 176 S 350 130, 420 150"/>' +
            '<path d="M-10 260 C 100 240, 180 280, 280 250 S 380 210, 430 230"/>' +
            '<path d="M70 -10 C 60 80, 110 140, 96 220 S 80 330, 110 400"/>' +
            '<path d="M230 -10 C 220 90, 280 150, 260 230 S 240 330, 270 400"/>' +
            '<path d="M340 -10 C 330 90, 360 160, 350 240"/>' +
          '</svg>' +
          '<div class="map-pin" style="top:17%;left:13%"><span class="pin-dot"></span><span class="pin-label">Junior Web Developer</span></div>' +
          '<div class="map-pin" style="top:47%;left:44%"><span class="pin-dot"></span><span class="pin-label">Customer Support</span></div>' +
          '<div class="map-pin" style="top:70%;left:20%"><span class="pin-dot"></span><span class="pin-label">Front Desk</span></div>' +
          '<div class="map-caption">' + icon('pin', 13) + published.length + ' open roles around Cebu</div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<div class="jobs-layout">' +
      '<aside class="panel filters">' +
        '<div class="filters-head"><h2>' + icon('filter', 16) + 'Filters</h2>' +
          '<button class="linklike" type="button" data-action="clear-filters">Reset</button></div>' +
        '<div class="filter-grid">' +
          '<label class="field"><span>Category</span><select data-filter="category">' + options(CATEGORIES, ui.category, 'All categories') + '</select></label>' +
          '<label class="field"><span>Location</span><select data-filter="location">' + options(LOCATIONS, ui.location, 'All locations') + '</select></label>' +
          '<label class="field"><span>Employment type</span><select data-filter="type">' + options(TYPES, ui.type, 'All types') + '</select></label>' +
          '<label class="field"><span>Experience</span><select data-filter="exp">' + options(EXPERIENCE, ui.exp, 'Any experience') + '</select></label>' +
        '</div>' +
      '</aside>' +
      '<section>' +
        '<div class="results-head">' +
          '<div><h2>Open roles</h2><p id="resultMeta"></p></div>' +
          '<select data-filter="sort" aria-label="Sort jobs">' +
            '<option value="newest"' + (ui.sort === 'newest' ? ' selected' : '') + '>Newest first</option>' +
            '<option value="match"' + (ui.sort === 'match' ? ' selected' : '') + '>Best match</option>' +
            '<option value="salary"' + (ui.sort === 'salary' ? ' selected' : '') + '>Highest salary</option>' +
          '</select>' +
        '</div>' +
        '<div id="jobResults" class="job-list"></div>' +
      '</section>' +
    '</div>';
  }

  function renderJobResults() {
    var box = $('#jobResults');
    if (!box) return;
    var user = currentUser();
    var list = state.jobs.filter(function (j) { return j.status === 'published'; });
    var q = ui.q.trim().toLowerCase();

    if (q) {
      list = list.filter(function (j) {
        return [j.title, getCompany(j.companyId).name, j.location, j.category].concat(j.skills || [])
          .join(' ').toLowerCase().indexOf(q) !== -1;
      });
    }
    if (ui.category && ui.category !== 'All categories') list = list.filter(function (j) { return j.category === ui.category; });
    if (ui.location && ui.location !== 'All locations') list = list.filter(function (j) { return j.location.toLowerCase().indexOf(ui.location.toLowerCase()) !== -1; });
    if (ui.type && ui.type !== 'All types') list = list.filter(function (j) { return j.type === ui.type; });
    if (ui.exp && ui.exp !== 'Any experience') list = list.filter(function (j) { return j.experience === ui.exp; });

    if (ui.sort === 'match') {
      list.sort(function (a, b) { return (matchScore(b, user) || 0) - (matchScore(a, user) || 0); });
    } else if (ui.sort === 'salary') {
      list.sort(function (a, b) { return b.salaryMax - a.salaryMax; });
    } else {
      list.sort(function (a, b) { return new Date(b.postedAt) - new Date(a.postedAt); });
    }

    var meta = $('#resultMeta');
    if (meta) meta.textContent = list.length + (list.length === 1 ? ' role' : ' roles') + (q ? ' matching "' + ui.q + '"' : '');

    box.innerHTML = list.length ? list.map(function (j) { return jobCard(j, user); }).join('') :
      '<div class="empty"><div class="empty-ic">' + icon('search', 26) + '</div>' +
      '<h3>No roles match those filters</h3>' +
      '<p>Try a different keyword, category, or area. New local jobs are added regularly.</p>' +
      '<button class="btn btn-outline" type="button" data-action="clear-filters">Clear filters</button></div>';
  }

  /* ---------------- Job detail ---------------- */

  function pageJob(id, user) {
    var job = getJob(id);
    if (!job) {
      return '<a class="backlink" href="#/jobs">' + icon('arrowLeft', 15) + 'Back to jobs</a>' +
        '<div class="empty"><div class="empty-ic">' + icon('briefcase', 26) + '</div>' +
        '<h3>This job is no longer available</h3><p>The listing may have been closed by the employer.</p>' +
        '<a class="btn btn-primary" href="#/jobs">Browse open roles</a></div>';
    }
    var company = getCompany(job.companyId);
    var applied = user && user.role === 'seeker' ? state.applications.find(function (a) { return a.jobId === job.id && a.seekerId === user.id; }) : null;
    var saved = isSaved(job.id, user);
    var score = matchScore(job, user);
    var isOwner = user && user.role === 'employer' && company.ownerUserId === user.id;

    var actions = '';
    if (isOwner) {
      actions = '<a class="btn btn-primary btn-block" href="#/applicants/' + job.id + '">' + icon('users', 16) + 'View applicants</a>';
    } else if (user && user.role === 'employer') {
      actions = '<div class="notice">' + icon('alert', 16) + '<span>You are signed in as an employer. Sign in with a job seeker account to apply.</span></div>';
    } else if (applied) {
      actions = '<div class="applied-banner">' + icon('checkCircle', 16) + 'You applied · ' + esc(applied.status) + '</div>' +
        '<a class="btn btn-outline btn-block" href="#/applications">Track application</a>';
    } else {
      actions = '<button class="btn btn-primary btn-block" data-action="apply-open" data-id="' + job.id + '">' +
        (user ? 'Apply now' : 'Sign in to apply') + '</button>';
    }

    var saveBtn = (!user || user.role === 'seeker') ?
      '<button class="iconbtn' + (saved ? ' is-saved' : '') + '" data-action="toggle-save" data-id="' + job.id + '" title="Save job" aria-label="Save job">' + icon('bookmark', 19) + '</button>' : '';

    var closing = job.closingDate ? fmtDate(job.closingDate) : 'Open until filled';
    var skills = (job.skills || []).map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('');

    return '<a class="backlink" href="#/jobs">' + icon('arrowLeft', 15) + 'Back to jobs</a>' +
      '<div class="detail-grid">' +
        '<div class="detail-main">' +
          '<header class="panel job-head">' +
            '<div class="job-head-top">' +
              '<span class="avatar avatar-xl ' + colorClass(company.id) + '">' + esc(initials(company.name)) + '</span>' +
              '<div class="job-head-info">' +
                '<h1>' + esc(job.title) + '</h1>' +
                '<p class="job-company">' + esc(company.name) +
                  (company.verified ? '<span class="verified" title="Verified employer">' + icon('check', 12) + '</span>' : '') +
                  '<span class="dot-sep">·</span>' + esc(company.industry) + '</p>' +
              '</div>' +
              '<div class="head-actions">' + saveBtn +
                '<button class="iconbtn" data-action="report-open" data-id="' + job.id + '" title="Report this job" aria-label="Report this job">' + icon('alert', 18) + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="meta-chips">' +
              '<span class="meta-chip">' + icon('pin', 14) + esc(job.location) + '</span>' +
              '<span class="meta-chip">' + icon('briefcase', 14) + esc(job.type) + '</span>' +
              '<span class="meta-chip">' + icon('calendar', 14) + 'Closes ' + closing + '</span>' +
              '<span class="meta-chip">' + icon('clock', 14) + 'Posted ' + timeAgo(job.postedAt) + '</span>' +
            '</div>' +
            '<div class="tag-section"><div class="tag-row">' + skills + '</div></div>' +
          '</header>' +
          '<section class="panel section-panel">' +
            '<h2>About the role</h2>' +
            paragraphs(job).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            '<h2>Qualifications</h2>' +
            '<ul class="qual-list">' + (job.qualifications || []).map(function (q) {
              return '<li><span class="qual-ic">' + icon('check', 12) + '</span><span>' + esc(q) + '</span></li>';
            }).join('') + '</ul>' +
          '</section>' +
          '<section class="panel section-panel">' +
            '<h2>About the employer</h2>' +
            '<div class="company-about">' +
              '<span class="avatar avatar-lg ' + colorClass(company.id) + '">' + esc(initials(company.name)) + '</span>' +
              '<div class="about-body">' +
                '<div class="about-name">' + esc(company.name) +
                  (company.verified ? '<span class="verified" title="Verified employer">' + icon('check', 12) + '</span>' : '') +
                '</div>' +
                '<div class="about-meta">' + esc(company.industry) + ' · ' + esc(company.address) + '</div>' +
                '<p class="about-text">' + esc(company.about) + '</p>' +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +
        '<aside class="detail-side">' +
          '<div class="panel apply-panel">' +
            '<div class="side-salary">' + peso(job.salaryMin) + ' – ' + peso(job.salaryMax) + '<small>estimated monthly salary</small></div>' +
            '<div style="margin-top:12px">' +
              '<div class="summary-row"><span>Employment type</span><span>' + esc(job.type) + '</span></div>' +
              '<div class="summary-row"><span>Experience</span><span>' + esc(job.experience) + '</span></div>' +
              '<div class="summary-row"><span>Category</span><span>' + esc(job.category) + '</span></div>' +
              '<div class="summary-row"><span>Application deadline</span><span>' + closing + '</span></div>' +
            '</div>' +
            '<div class="apply-actions">' + actions +
              '<button class="linklike danger" type="button" data-action="report-open" data-id="' + job.id + '">' + icon('alert', 14) + 'Report this job</button>' +
            '</div>' +
            '<p class="apply-note">Applications are sent to the employer through LocalHire. The platform does not guarantee employment.</p>' +
          '</div>' +
          '<div class="panel location-card">' +
            '<div class="map-strip">' + icon('pin', 30) + '</div>' +
            '<h3>' + icon('map', 15) + 'Work location</h3>' +
            '<p>' + esc(job.location) + '</p>' +
            '<p>' + esc(company.address) + '. Ask the employer for exact reporting instructions during the interview.</p>' +
          '</div>' +
        '</aside>' +
      '</div>';
  }

  /* ---------------- Apply / report ---------------- */

  function openModal(html) {
    $('#modalRoot').innerHTML = '<div class="overlay" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('#modalRoot').innerHTML = '';
    document.body.style.overflow = '';
  }

  function openApply(jobId) {
    var job = getJob(jobId);
    var user = currentUser();
    if (!user) {
      toast('Sign in as a job seeker to apply.');
      go('#/login');
      return;
    }
    if (user.role !== 'seeker') {
      toast('Only job seeker accounts can apply.');
      return;
    }
    if (state.applications.some(function (a) { return a.jobId === jobId && a.seekerId === user.id; })) {
      toast('You already applied for this job.');
      return;
    }
    var company = getCompany(job.companyId);
    applyResumeName = user.resume || '';
    var resumeLine = applyResumeName ? icon('file', 15) + ' ' + esc(applyResumeName) : icon('file', 15) + ' No resume selected';

    openModal(
      '<div class="modal-head"><div><h2>Apply for ' + esc(job.title) + '</h2>' +
      '<p>' + esc(company.name) + ' · ' + esc(job.location) + '</p></div>' +
      '<button class="iconbtn" data-action="close-modal" aria-label="Close">' + icon('x', 20) + '</button></div>' +
      '<form id="applyForm" data-job="' + job.id + '">' +
        '<div class="field"><span>Resume</span><div class="file-row">' +
          '<span class="file-name" id="applyResumeName">' + resumeLine + '</span>' +
          '<label class="btn btn-outline btn-sm file-btn">Replace file' +
            '<input type="file" id="applyResume" accept=".pdf,.doc,.docx" hidden></label>' +
        '</div><small class="hint">Prototype only: the file stays on your device; only the file name is attached.</small></div>' +
        '<label class="field"><span>Cover letter <small>(optional)</small></span>' +
          '<textarea name="cover" rows="5" placeholder="Tell the employer why you are a good fit for this role."></textarea></label>' +
        '<div class="form-actions">' +
          '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
          '<button type="submit" class="btn btn-primary">' + icon('send', 16) + 'Send application</button>' +
        '</div>' +
      '</form>'
    );
  }

  function submitApplication(form) {
    var user = currentUser();
    var job = getJob(form.dataset.job);
    if (!user || !job) return;
    var cover = (form.querySelector('[name="cover"]').value || '').trim();
    var now = new Date().toISOString();
    state.applications.push({
      id: 'a_' + Date.now(),
      jobId: job.id,
      seekerId: user.id,
      applicant: {
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        education: user.education || '',
        skills: profileSkills.length ? profileSkills.slice() : (user.skills || []).slice(),
        resume: applyResumeName || 'Resume not attached.pdf'
      },
      coverLetter: cover,
      status: 'Submitted',
      appliedAt: now,
      updatedAt: now
    });
    var company = getCompany(job.companyId);
    if (company.ownerUserId) {
      notify(company.ownerUserId, 'application', user.name + ' applied for ' + job.title + '.');
    }
    persist();
    closeModal();
    render();
    toast('Application sent to ' + company.name + '.');
  }

  function openReport(jobId) {
    var user = currentUser();
    if (!user) {
      toast('Sign in to report a job post.');
      go('#/login');
      return;
    }
    var job = getJob(jobId);
    openModal(
      '<div class="modal-head"><div><h2>Report job post</h2><p>' + esc(job.title) + '</p></div>' +
      '<button class="iconbtn" data-action="close-modal" aria-label="Close">' + icon('x', 20) + '</button></div>' +
      '<form id="reportForm" data-job="' + job.id + '">' +
        '<label class="field"><span>Reason</span><select name="reason">' +
          '<option>Misleading job post</option>' +
          '<option>Suspected scam or fee collection</option>' +
          '<option>Discriminatory requirement</option>' +
          '<option>Duplicate post</option>' +
          '<option>Other</option>' +
        '</select></label>' +
        '<label class="field"><span>Details <small>(optional)</small></span><textarea name="details" rows="4" placeholder="Add any details that can help the admin review this post."></textarea></label>' +
        '<div class="form-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
          '<button type="submit" class="btn btn-primary">Submit report</button></div>' +
      '</form>'
    );
  }

  /* ---------------- Applications (seeker) ---------------- */

  function timeline(app) {
    var labels = ['Submitted', 'Reviewed', 'Shortlisted',
      app.status === 'Rejected' ? 'Rejected' : app.status === 'Accepted' ? 'Accepted' : 'Decision'];
    var reached = { Submitted: 0, Reviewed: 1, Shortlisted: 2, Accepted: 3, Rejected: 3 }[app.status] || 0;
    return '<ol class="timeline">' + labels.map(function (label, i) {
      var cls = '';
      if (app.status === 'Rejected' && i === 3) cls = 'rejected';
      else if (i < reached) cls = 'done';
      else if (i === reached) cls = 'done';
      return '<li class="tl-step ' + cls + '"><span class="tl-dot"></span><span class="tl-label">' + label + '</span></li>';
    }).join('') + '</ol>';
  }

  function pageApplications(user) {
    var apps = state.applications.filter(function (a) { return a.seekerId === user.id; })
      .sort(function (a, b) { return new Date(b.updatedAt) - new Date(a.updatedAt); });

    var head = '<div class="page-head"><div><h1>My applications</h1>' +
      '<p>' + apps.length + (apps.length === 1 ? ' application' : ' applications') + ' sent · status updates from employers appear here.</p></div>' +
      '<a class="btn btn-outline" href="#/jobs">' + icon('search', 16) + 'Find more jobs</a></div>';

    if (!apps.length) {
      return head + '<div class="empty"><div class="empty-ic">' + icon('file', 26) + '</div>' +
        '<h3>No applications yet</h3><p>When you apply for a local job, you can follow its progress here.</p>' +
        '<a class="btn btn-primary" href="#/jobs">Browse open roles</a></div>';
    }

    return head + apps.map(function (a) {
      var job = getJob(a.jobId);
      if (!job) return '';
      var company = getCompany(job.companyId);
      return '<article class="panel app-card">' +
        '<div class="app-top">' +
          '<span class="avatar avatar-md ' + colorClass(company.id) + '">' + esc(initials(company.name)) + '</span>' +
          '<div class="app-info"><h3><a href="#/job/' + job.id + '">' + esc(job.title) + '</a></h3>' +
          '<p>' + esc(company.name) + ' · ' + esc(job.location) + '</p></div>' +
          statusBadge(a.status) +
        '</div>' +
        timeline(a) +
        '<div class="app-foot">' +
          '<span class="muted small">Applied ' + fmtDate(a.appliedAt) + ' · updated ' + timeAgo(a.updatedAt) + '</span>' +
          '<a class="btn btn-outline btn-sm" href="#/job/' + job.id + '">View job</a>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ---------------- Saved ---------------- */

  function pageSaved(user) {
    var saved = state.savedJobs.filter(function (s) { return s.userId === user.id; })
      .sort(function (a, b) { return new Date(b.savedAt) - new Date(a.savedAt); });
    var jobs = saved.map(function (s) { return getJob(s.jobId); }).filter(Boolean);
    var head = '<div class="page-head"><div><h1>Saved jobs</h1>' +
      '<p>' + jobs.length + (jobs.length === 1 ? ' saved role' : ' saved roles') + ' · keep interesting listings here while you decide.</p></div></div>';
    if (!jobs.length) {
      return head + '<div class="empty"><div class="empty-ic">' + icon('bookmark', 26) + '</div>' +
        '<h3>No saved jobs yet</h3><p>Tap the bookmark on any job card to save it for later.</p>' +
        '<a class="btn btn-primary" href="#/jobs">Browse open roles</a></div>';
    }
    return head + '<div class="job-list">' + jobs.map(function (j) { return jobCard(j, user); }).join('') + '</div>';
  }

  /* ---------------- Profile ---------------- */

  function pageProfile(user) {
    pendingResume = null;
    profileSkills = (user.skills || []).slice();
    var apps = state.applications.filter(function (a) { return a.seekerId === user.id; });
    var savedCount = state.savedJobs.filter(function (s) { return s.userId === user.id; }).length;

    return '<div class="page-head"><div><h1>My profile</h1>' +
      '<p>Employers see this information when you apply for their jobs.</p></div></div>' +
      '<div class="profile-grid">' +
        '<aside class="panel profile-card">' +
          '<span class="avatar avatar-xl ' + colorClass(user.id) + '">' + esc(initials(user.name)) + '</span>' +
          '<h2>' + esc(user.name) + '</h2>' +
          '<p>' + esc(user.headline || 'Add a short headline') + '</p>' +
          '<div class="profile-stats">' +
            '<div><strong>' + apps.length + '</strong><span>Applications</span></div>' +
            '<div><strong>' + savedCount + '</strong><span>Saved jobs</span></div>' +
          '</div>' +
          '<ul class="contact-list">' +
            '<li>' + icon('mail', 15) + esc(user.email) + '</li>' +
            '<li>' + icon('phone', 15) + esc(user.phone || 'No phone number yet') + '</li>' +
            '<li>' + icon('file', 15) + esc(user.resume || 'No resume attached') + '</li>' +
          '</ul>' +
        '</aside>' +
        '<div class="panel form-panel">' +
          '<h2 class="panel-title">Profile details</h2>' +
          '<p class="panel-sub">Clear details improve your job match and help employers review your application.</p>' +
          '<form id="profileForm" class="form">' +
            '<div class="form-grid">' +
              '<label class="field"><span>Full name</span><input type="text" name="name" required value="' + esc(user.name) + '"></label>' +
              '<label class="field"><span>Email</span><input type="email" value="' + esc(user.email) + '" disabled></label>' +
              '<label class="field full"><span>Headline</span><input type="text" name="headline" value="' + esc(user.headline || '') + '" placeholder="e.g. BSIT graduate · web development"></label>' +
              '<label class="field"><span>Mobile number</span><input type="text" name="phone" value="' + esc(user.phone || '') + '" placeholder="0917 000 0000"></label>' +
              '<label class="field"><span>Location</span><input type="text" name="location" value="' + esc(user.location || '') + '" placeholder="e.g. Lahug, Cebu City"></label>' +
              '<label class="field full"><span>Education</span><input type="text" name="education" value="' + esc(user.education || '') + '" placeholder="Degree, school, year graduated"></label>' +
            '</div>' +
            '<div class="field"><span>Resume file</span><div class="file-row">' +
              '<span class="file-name" id="resumeFileName">' + icon('file', 15) + ' ' + esc(user.resume || 'No file selected') + '</span>' +
              '<label class="btn btn-outline btn-sm file-btn">Choose file' +
                '<input type="file" id="resumeInput" accept=".pdf,.doc,.docx" hidden></label>' +
            '</div><small class="hint">Prototype only: the file stays on your device; only the file name is saved.</small></div>' +
            '<div class="field"><span>Skills</span><div class="chip-input" id="skillChips"></div>' +
              '<small class="hint">Press Enter to add a skill. These are compared with job requirements for your match score.</small></div>' +
            '<div class="form-actions"><button type="submit" class="btn btn-primary">Save changes</button></div>' +
          '</form>' +
        '</div>' +
      '</div>';
  }

  function renderSkillChips() {
    var box = $('#skillChips');
    if (!box) return;
    box.innerHTML = profileSkills.map(function (s, i) {
      return '<span class="skill-chip">' + esc(s) +
        '<button type="button" data-action="remove-skill" data-i="' + i + '" aria-label="Remove ' + esc(s) + '">' + icon('x', 12) + '</button></span>';
    }).join('') +
    '<input id="skillEntry" class="skill-entry" autocomplete="off" placeholder="' +
      (profileSkills.length ? 'Add another skill' : 'e.g. PHP, Communication') + '">';
  }

  function addProfileSkill(raw) {
    var val = String(raw || '').trim().replace(/,$/, '').trim();
    if (!val) return;
    if (!profileSkills.some(function (s) { return s.toLowerCase() === val.toLowerCase(); })) {
      profileSkills.push(val);
    }
    renderSkillChips();
    var el = $('#skillEntry');
    if (el) el.focus();
  }

  /* ---------------- Notifications ---------------- */

  function notifMeta(type) {
    if (type === 'status') return { ic: 'checkCircle', cls: '' };
    if (type === 'application') return { ic: 'file', cls: 'blue' };
    if (type === 'match') return { ic: 'pin', cls: 'amber' };
    return { ic: 'bell', cls: 'slate' };
  }

  function pageNotifications(user) {
    var items = state.notifications.filter(function (n) { return n.userId === user.id; })
      .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
    var unread = unreadCount(user.id);
    var head = '<div class="page-head"><div><h1>Notifications</h1>' +
      '<p>' + (unread ? unread + ' unread update' + (unread === 1 ? '' : 's') : 'You are all caught up') + '.</p></div>' +
      (unread ? '<button class="btn btn-outline" data-action="mark-all-read">Mark all as read</button>' : '') + '</div>';

    if (!items.length) {
      return head + '<div class="empty"><div class="empty-ic">' + icon('bell', 26) + '</div>' +
        '<h3>No notifications yet</h3><p>Application updates and new job matches will appear here.</p></div>';
    }

    return head + '<div class="notif-list">' + items.map(function (n) {
      var meta = notifMeta(n.type);
      return '<div class="notif' + (n.read ? '' : ' unread') + '">' +
        '<span class="notif-ic ' + meta.cls + '">' + icon(meta.ic, 19) + '</span>' +
        '<div class="notif-body"><p>' + esc(n.message) + '</p><time>' + timeAgo(n.createdAt) + '</time></div>' +
        (n.read ? '' : '<span class="udot" aria-label="Unread"></span>') +
      '</div>';
    }).join('') + '</div>';
  }

  /* ---------------- Employer ---------------- */

  function employerApps(user) {
    var jobs = state.jobs.filter(function (j) { return j.companyId === user.companyId; });
    var ids = jobs.map(function (j) { return j.id; });
    return state.applications.filter(function (a) { return ids.indexOf(a.jobId) !== -1; });
  }

  function pageEmployer(user) {
    var company = getCompany(user.companyId);
    var jobs = state.jobs.filter(function (j) { return j.companyId === company.id; })
      .sort(function (a, b) { return new Date(b.postedAt) - new Date(a.postedAt); });
    var apps = employerApps(user);
    var active = jobs.filter(function (j) { return j.status === 'published'; });
    var submitted = apps.filter(function (a) { return a.status === 'Submitted'; });
    var shortlisted = apps.filter(function (a) { return a.status === 'Shortlisted'; });
    var recent = apps.slice().sort(function (a, b) { return new Date(b.appliedAt) - new Date(a.appliedAt); }).slice(0, 4);

    var verifyNote = company.verified ? '' :
      '<div class="verification-note">' + icon('alert', 17) +
      '<span>Your employer account is awaiting verification. Postings are visible in this prototype, but a verified badge is only shown for verified employers.</span></div>';

    var recentHtml = recent.length ? '<div class="list-card">' + recent.map(function (a) {
      var job = getJob(a.jobId);
      return '<div class="list-row">' +
        '<span class="avatar avatar-sm ' + colorClass(a.applicant.name) + '">' + esc(initials(a.applicant.name)) + '</span>' +
        '<div class="list-main"><h3>' + esc(a.applicant.name) + '</h3>' +
          '<p>' + esc(job ? job.title : 'Job') + ' · ' + timeAgo(a.appliedAt) + '</p></div>' +
        statusBadge(a.status) +
      '</div>';
    }).join('') + '</div>' :
      '<div class="empty"><div class="empty-ic">' + icon('users', 26) + '</div>' +
      '<h3>No applications yet</h3><p>Applications to your job posts will show up here.</p></div>';

    var jobsHtml = jobs.length ? '<div class="list-card">' + jobs.map(function (j) {
      var count = state.applications.filter(function (a) { return a.jobId === j.id; }).length;
      var isOpen = j.status === 'published';
      return '<div class="list-row">' +
        '<span class="avatar avatar-md ' + colorClass(company.id) + '">' + esc(initials(company.name)) + '</span>' +
        '<div class="list-main"><h3>' + esc(j.title) + ' ' +
          (isOpen ? '<span class="badge b-soft">Published</span>' : '<span class="badge b-slate">Closed</span>') + '</h3>' +
          '<p>' + esc(j.location) + ' · posted ' + timeAgo(j.postedAt) + '</p></div>' +
        '<div class="list-side">' +
          '<span class="count-chip">' + icon('users', 14) + count + '</span>' +
          '<a class="btn btn-outline btn-sm" href="#/applicants/' + j.id + '">Applicants</a>' +
          '<button class="btn btn-ghost btn-sm" data-action="toggle-job-status" data-id="' + j.id + '">' + (isOpen ? 'Close' : 'Reopen') + '</button>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>' :
      '<div class="empty"><div class="empty-ic">' + icon('briefcase', 26) + '</div>' +
      '<h3>No job posts yet</h3><p>Create your first listing to reach fresh graduates and local job seekers.</p>' +
      '<a class="btn btn-primary" href="#/post-job">Post a job</a></div>';

    return verifyNote +
      '<div class="page-head"><div><h1>Welcome back, ' + esc(first(user.name)) + '</h1>' +
      '<p>' + esc(company.name) + ' · manage local job posts and applicants from one place.</p></div>' +
      '<a class="btn btn-primary" href="#/post-job">' + icon('plus', 16) + 'Post a job</a></div>' +
      '<div class="stat-grid">' +
        '<div class="panel stat"><div class="stat-label">Active listings</div><div class="stat-value">' + active.length + '</div>' +
          '<div class="stat-sub">' + jobs.length + ' total posts</div><span class="stat-ic">' + icon('briefcase', 17) + '</span></div>' +
        '<div class="panel stat"><div class="stat-label">Applications</div><div class="stat-value">' + apps.length + '</div>' +
          '<div class="stat-sub">all job posts</div><span class="stat-ic blue">' + icon('file', 17) + '</span></div>' +
        '<div class="panel stat"><div class="stat-label">New / submitted</div><div class="stat-value">' + submitted.length + '</div>' +
          '<div class="stat-sub">waiting for review</div><span class="stat-ic amber">' + icon('bell', 17) + '</span></div>' +
        '<div class="panel stat"><div class="stat-label">Shortlisted</div><div class="stat-value">' + shortlisted.length + '</div>' +
          '<div class="stat-sub">ready for interview</div><span class="stat-ic">' + icon('users', 17) + '</span></div>' +
      '</div>' +
      '<div class="section-head"><h2>Recent applications</h2><a href="#/applicants">View all</a></div>' +
      recentHtml +
      '<div class="section-head"><h2>Your job postings</h2><a href="#/post-job">Post a job</a></div>' +
      jobsHtml;
  }

  function pagePostJob(user) {
    var company = getCompany(user.companyId);
    return '<a class="backlink" href="#/employer">' + icon('arrowLeft', 15) + 'Back to dashboard</a>' +
      '<div class="page-head"><div><h1>Post a job</h1>' +
      '<p>Publish a vacancy for ' + esc(company.name) + '. Listings stay active until you close them or the deadline passes.</p></div></div>' +
      '<div class="panel form-panel">' +
        '<form id="postJobForm" class="form">' +
          '<div class="form-grid">' +
            '<label class="field full"><span>Job title</span><input type="text" name="title" required placeholder="e.g. Junior Web Developer"></label>' +
            '<label class="field"><span>Category</span><select name="category" required>' + options(CATEGORIES, 'Information Technology') + '</select></label>' +
            '<label class="field"><span>Employment type</span><select name="type" required>' + options(TYPES, 'Full-time') + '</select></label>' +
            '<label class="field full"><span>Work location</span><input type="text" name="location" required list="locationList" placeholder="e.g. Cebu IT Park, Lahug, Cebu City">' +
              '<datalist id="locationList">' + LOCATIONS.map(function (l) { return '<option value="' + esc(l) + '">'; }).join('') + '</datalist></label>' +
            '<label class="field"><span>Salary from (₱ / month)</span><input type="number" name="salaryMin" min="0" required placeholder="15000"></label>' +
            '<label class="field"><span>Salary to (₱ / month)</span><input type="number" name="salaryMax" min="0" required placeholder="20000"></label>' +
            '<label class="field"><span>Experience required</span><select name="experience" required>' + options(EXPERIENCE, 'Fresh graduates welcome') + '</select></label>' +
            '<label class="field"><span>Application deadline</span><input type="date" name="closingDate"></label>' +
          '</div>' +
          '<label class="field"><span>Job description</span><textarea name="description" rows="5" required placeholder="Describe the role, the team, and what the new hire will do. Separate paragraphs with a blank line."></textarea></label>' +
          '<label class="field"><span>Qualifications</span><textarea name="qualifications" rows="5" required placeholder="One qualification per line, e.g.&#10;BS Information Technology or related program&#10;Willing to work onsite in Lahug"></textarea>' +
            '<small class="hint">One requirement per line. These appear as a checklist on the job page.</small></label>' +
          '<label class="field"><span>Skills</span><input type="text" name="skills" placeholder="Comma separated, e.g. PHP, MySQL, JavaScript"></label>' +
          '<div class="form-actions">' +
            '<a class="btn btn-ghost" href="#/employer">Cancel</a>' +
            '<button type="submit" class="btn btn-primary">' + icon('plus', 16) + 'Publish job</button>' +
          '</div>' +
        '</form>' +
      '</div>';
  }

  function pageApplicants(user, param) {
    var company = getCompany(user.companyId);
    var jobs = state.jobs.filter(function (j) { return j.companyId === company.id; });
    var focusJob = param ? jobs.find(function (j) { return j.id === param; }) : null;
    var scope = focusJob ? [focusJob] : jobs;
    var count = state.applications.filter(function (a) {
      return scope.some(function (j) { return j.id === a.jobId; });
    }).length;

    return (focusJob ? '<a class="backlink" href="#/employer">' + icon('arrowLeft', 15) + 'Back to dashboard</a>' : '') +
      '<div class="page-head"><div><h1>' + (focusJob ? 'Applicants · ' + esc(focusJob.title) : 'Applicants') + '</h1>' +
      '<p>' + esc(company.name) + ' · ' + count + (count === 1 ? ' application' : ' applications') +
      (focusJob ? '' : ' across all job posts') + '. Update a status to notify the applicant.</p></div>' +
      (focusJob ? '<a class="btn btn-outline" href="#/applicants">View all applicants</a>' : '') + '</div>' +
      '<div class="tabs" id="applicantTabs" style="margin-bottom:16px"></div>' +
      '<div id="applicantList"></div>';
  }

  function renderApplicantsList(status) {
    status = status || 'All';
    ui.appStatus = status;
    var user = currentUser();
    var listEl = $('#applicantList');
    if (!listEl || !user) return;
    var company = getCompany(user.companyId);
    var jobs = state.jobs.filter(function (j) { return j.companyId === company.id; });
    var param = route().param;
    var focusJob = param ? jobs.find(function (j) { return j.id === param; }) : null;
    var scopeJobs = focusJob ? [focusJob] : jobs;
    var scoped = state.applications.filter(function (a) {
      return scopeJobs.some(function (j) { return j.id === a.jobId; });
    });

    var tabsEl = $('#applicantTabs');
    if (tabsEl) {
      tabsEl.innerHTML = ['All'].concat(STATUSES).map(function (s) {
        var n = s === 'All' ? scoped.length : scoped.filter(function (a) { return a.status === s; }).length;
        return '<button class="tab' + (s === status ? ' active' : '') + '" type="button" data-action="app-filter" data-status="' + s + '">' +
          s + '<span class="n">' + n + '</span></button>';
      }).join('');
    }

    var list = status === 'All' ? scoped.slice() : scoped.filter(function (a) { return a.status === status; });
    list.sort(function (a, b) { return new Date(b.appliedAt) - new Date(a.appliedAt); });

    if (!list.length) {
      listEl.innerHTML = '<div class="empty"><div class="empty-ic">' + icon('users', 26) + '</div>' +
        '<h3>No applicants in this view</h3><p>When candidates apply to your published jobs, their details appear here.</p></div>';
      return;
    }

    listEl.innerHTML = list.map(function (a) {
      var job = getJob(a.jobId);
      return '<article class="applicant-card panel">' +
        '<div class="app-top">' +
          '<span class="avatar avatar-md ' + colorClass(a.applicant.name) + '">' + esc(initials(a.applicant.name)) + '</span>' +
          '<div class="app-info"><h3>' + esc(a.applicant.name) + '</h3>' +
            '<p>' + esc(a.applicant.education || 'Education not provided') + '</p></div>' +
          statusBadge(a.status) +
        '</div>' +
        '<div class="app-meta-row">' +
          '<span>Applied to <a href="#/job/' + a.jobId + '">' + esc(job ? job.title : 'job') + '</a></span>' +
          '<span>' + icon('clock', 13) + ' ' + timeAgo(a.appliedAt) + '</span>' +
        '</div>' +
        (a.coverLetter ? '<p class="cover">' + esc(a.coverLetter) + '</p>' : '') +
        '<div class="tag-row">' + (a.applicant.skills || []).map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</div>' +
        '<div class="applicant-foot">' +
          '<div class="contact-inline">' +
            '<span>' + icon('mail', 14) + esc(a.applicant.email) + '</span>' +
            (a.applicant.phone ? '<span>' + icon('phone', 14) + esc(a.applicant.phone) + '</span>' : '') +
            '<button class="linklike" type="button" data-action="download-resume" data-name="' + esc(a.applicant.resume) + '">' +
              icon('file', 14) + 'Resume</button>' +
          '</div>' +
          '<div class="status-control">' +
            '<select id="status-' + a.id + '" aria-label="Application status">' +
              STATUSES.map(function (s) {
                return '<option value="' + s + '"' + (a.status === s ? ' selected' : '') + '>' + s + '</option>';
              }).join('') +
            '</select>' +
            '<button class="btn btn-primary btn-sm" type="button" data-action="update-status" data-id="' + a.id + '">Update</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function pageCompany(user) {
    var company = getCompany(user.companyId);
    return '<div class="page-head"><div><h1>Company profile</h1>' +
      '<p>This information appears on your job posts and employer page.</p></div>' +
      (company.verified ? '<span class="badge b-green">' + icon('check', 12) + 'Verified employer</span>' :
        '<span class="badge b-amber">Verification pending</span>') + '</div>' +
      '<div class="panel form-panel">' +
        '<form id="companyForm" class="form">' +
          '<div class="form-grid">' +
            '<label class="field"><span>Company name</span><input type="text" name="companyName" required value="' + esc(company.name) + '"></label>' +
            '<label class="field"><span>Industry</span><input type="text" name="industry" value="' + esc(company.industry) + '"></label>' +
            '<label class="field full"><span>Office address</span><input type="text" name="address" value="' + esc(company.address) + '"></label>' +
            '<label class="field full"><span>About the company</span><textarea name="about" rows="5" placeholder="Describe your business for job seekers.">' + esc(company.about) + '</textarea></label>' +
          '</div>' +
          '<div class="form-actions"><button type="submit" class="btn btn-primary">Save company profile</button></div>' +
        '</form>' +
      '</div>';
  }

  /* ---------------- Auth ---------------- */

  function authAside() {
    return '<aside class="auth-aside">' +
      '<span class="brand"><span class="brand-mark">' + icon('briefcase', 18) + '</span>' +
        '<span class="brand-name">Local<span style="color:#fff">Hire</span></span></span>' +
      '<h2>Hire local.<br>Get hired locally.</h2>' +
      '<p>A job-matching platform built around the needs of fresh graduates and local employers in Cebu City.</p>' +
      '<ul class="auth-points">' +
        '<li><span class="pt-ic">' + icon('check', 13) + '</span><span>Fresh-graduate friendly listings with clear requirements</span></li>' +
        '<li><span class="pt-ic">' + icon('check', 13) + '</span><span>Search and filters for role, area, salary, and experience</span></li>' +
        '<li><span class="pt-ic">' + icon('check', 13) + '</span><span>Application tracking and updates from employers</span></li>' +
        '<li><span class="pt-ic">' + icon('check', 13) + '</span><span>Employer tools for posting jobs and reviewing applicants</span></li>' +
      '</ul>' +
      '<div class="aside-foot">Capstone prototype · BSIT-3A · Cebu City</div>' +
    '</aside>';
  }

  function pageLogin() {
    return '<div class="auth">' + authAside() +
      '<div class="auth-form">' +
        '<h1>Welcome back</h1>' +
        '<p>Sign in to continue to LocalHire.</p>' +
        '<form id="loginForm">' +
          '<label class="field"><span>Email address</span><input type="email" name="email" required placeholder="you@example.com" autocomplete="username"></label>' +
          '<label class="field"><span>Password</span><input type="password" name="password" required placeholder="Enter your password" autocomplete="current-password"></label>' +
          '<div class="form-actions" style="margin-top:18px"><button type="submit" class="btn btn-primary btn-block">Sign in</button></div>' +
        '</form>' +
        '<div class="demo-box"><p><strong>Demo accounts</strong> — no setup needed.</p>' +
          '<div class="demo-actions">' +
            '<button class="btn btn-outline btn-sm" type="button" data-action="demo-login" data-role="seeker">Sign in as job seeker</button>' +
            '<button class="btn btn-outline btn-sm" type="button" data-action="demo-login" data-role="employer">Sign in as employer</button>' +
          '</div>' +
          '<code>fritzie@localhire.ph / demo123</code>' +
          '<code>hr@techbridge.ph / demo123</code>' +
        '</div>' +
        '<p class="auth-switch">New here? <a href="#/register">Create an account</a></p>' +
      '</div>' +
    '</div>';
  }

  function pageRegister() {
    return '<div class="auth">' + authAside() +
      '<div class="auth-form">' +
        '<h1>Create your account</h1>' +
        '<p>Choose the account that fits how you will use LocalHire.</p>' +
        '<div class="reg-tabs">' +
          '<button class="reg-tab active" type="button" data-action="reg-tab" data-role="seeker">Job seeker</button>' +
          '<button class="reg-tab" type="button" data-action="reg-tab" data-role="employer">Employer</button>' +
        '</div>' +
        '<form id="regSeekerForm">' +
          '<div class="form-grid">' +
            '<label class="field"><span>Full name</span><input type="text" name="name" required></label>' +
            '<label class="field"><span>Email address</span><input type="email" name="email" required></label>' +
            '<label class="field"><span>Password</span><input type="password" name="password" required minlength="6" placeholder="At least 6 characters"></label>' +
            '<label class="field"><span>Mobile number</span><input type="text" name="phone" placeholder="0917 000 0000"></label>' +
            '<label class="field full"><span>Location</span><input type="text" name="location" placeholder="e.g. Lahug, Cebu City"></label>' +
            '<label class="field full"><span>Education</span><input type="text" name="education" placeholder="Degree, school, year graduated"></label>' +
            '<label class="field full"><span>Skills</span><input type="text" name="skills" placeholder="Comma separated, e.g. PHP, MySQL, Communication"></label>' +
          '</div>' +
          '<div class="form-actions"><button type="submit" class="btn btn-primary">Create job seeker account</button></div>' +
        '</form>' +
        '<form id="regEmployerForm" class="hide">' +
          '<div class="form-grid">' +
            '<label class="field"><span>Contact person</span><input type="text" name="name" required></label>' +
            '<label class="field"><span>Position</span><input type="text" name="position" placeholder="e.g. HR Officer"></label>' +
            '<label class="field"><span>Work email</span><input type="email" name="email" required></label>' +
            '<label class="field"><span>Password</span><input type="password" name="password" required minlength="6" placeholder="At least 6 characters"></label>' +
            '<label class="field full"><span>Company name</span><input type="text" name="companyName" required></label>' +
            '<label class="field full"><span>Industry</span><input type="text" name="industry" placeholder="e.g. Retail, IT services, Hospitality"></label>' +
            '<label class="field full"><span>Office address</span><input type="text" name="address" placeholder="e.g. Mandaue City"></label>' +
          '</div>' +
          '<div class="form-actions"><button type="submit" class="btn btn-primary">Create employer account</button></div>' +
        '</form>' +
        '<p class="auth-switch">Already have an account? <a href="#/login">Sign in</a></p>' +
      '</div>' +
    '</div>';
  }

  function loginUser(email, password) {
    var u = state.users.find(function (x) {
      return x.email.toLowerCase() === String(email).trim().toLowerCase() && x.password === password;
    });
    if (!u) {
      toast('Incorrect email or password. Try the demo accounts below.');
      return false;
    }
    sessionUid = u.id;
    persist();
    toast('Welcome back, ' + first(u.name) + '.');
    go(u.role === 'seeker' ? '#/jobs' : '#/employer');
    return true;
  }

  function demoLogin(role) {
    var id = role === 'employer' ? 'u_emp1' : 'u_seeker1';
    var user = state.users.find(function (u) { return u.id === id; });
    if (!user) return;
    sessionUid = user.id;
    persist();
    toast('Signed in as ' + user.name + ' (demo).');
    go(user.role === 'seeker' ? '#/jobs' : '#/employer');
  }

  function registerSeeker(form) {
    var fd = new FormData(form);
    var email = String(fd.get('email')).trim();
    if (state.users.some(function (u) { return u.email.toLowerCase() === email.toLowerCase(); })) {
      toast('That email is already registered.');
      return;
    }
    var id = 'u_' + Date.now();
    var user = {
      id: id,
      role: 'seeker',
      name: String(fd.get('name')).trim(),
      email: email,
      password: String(fd.get('password')),
      phone: String(fd.get('phone') || '').trim(),
      headline: 'Fresh graduate',
      location: String(fd.get('location') || '').trim(),
      education: String(fd.get('education') || '').trim(),
      skills: String(fd.get('skills') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean),
      resume: '',
      companyId: null
    };
    state.users.push(user);
    notify(id, 'system', 'Welcome to LocalHire. Complete your profile to get better job matches.');
    sessionUid = id;
    persist();
    toast('Account created. Complete your profile to improve your matches.');
    go('#/profile');
  }

  function registerEmployer(form) {
    var fd = new FormData(form);
    var email = String(fd.get('email')).trim();
    if (state.users.some(function (u) { return u.email.toLowerCase() === email.toLowerCase(); })) {
      toast('That email is already registered.');
      return;
    }
    var userId = 'u_' + Date.now();
    var companyId = 'c_' + Date.now();
    state.companies.push({
      id: companyId,
      name: String(fd.get('companyName')).trim(),
      industry: String(fd.get('industry') || 'Company').trim(),
      address: String(fd.get('address') || '').trim(),
      about: 'A local employer using LocalHire to reach fresh graduates and job seekers in Cebu.',
      verified: false,
      ownerUserId: userId
    });
    state.users.push({
      id: userId,
      role: 'employer',
      name: String(fd.get('name')).trim(),
      email: email,
      password: String(fd.get('password')),
      phone: '',
      headline: '',
      location: String(fd.get('address') || '').trim(),
      education: '',
      skills: [],
      resume: '',
      companyId: companyId,
      position: String(fd.get('position') || 'Employer').trim() || 'Employer'
    });
    notify(userId, 'system', 'Welcome to LocalHire. Your employer account is pending verification.');
    sessionUid = userId;
    persist();
    toast('Employer account created. You can post your first job.');
    go('#/employer');
  }

  /* ---------------- Actions ---------------- */

  function toggleSave(jobId) {
    var user = currentUser();
    if (!user) {
      toast('Sign in as a job seeker to save jobs.');
      go('#/login');
      return;
    }
    if (user.role !== 'seeker') {
      toast('Only job seeker accounts can save jobs.');
      return;
    }
    var idx = -1;
    for (var i = 0; i < state.savedJobs.length; i++) {
      if (state.savedJobs[i].userId === user.id && state.savedJobs[i].jobId === jobId) { idx = i; break; }
    }
    if (idx >= 0) {
      state.savedJobs.splice(idx, 1);
      toast('Removed from saved jobs.');
    } else {
      state.savedJobs.push({ id: 's_' + Date.now(), userId: user.id, jobId: jobId, savedAt: new Date().toISOString() });
      toast('Job saved.');
    }
    persist();
    render();
  }

  function updateApplicationStatus(appId) {
    var sel = $('#status-' + appId);
    if (!sel) return;
    var app = state.applications.find(function (a) { return a.id === appId; });
    if (!app) return;
    var next = sel.value;
    if (next === app.status) {
      toast('Status is already ' + next + '.');
      return;
    }
    app.status = next;
    app.updatedAt = new Date().toISOString();
    var job = getJob(app.jobId);
    var seeker = state.users.find(function (u) { return u.id === app.seekerId; });
    if (seeker) {
      notify(seeker.id, 'status', 'Your application for ' + (job ? job.title : 'a job') + ' was updated to ' + next + '.');
    }
    persist();
    render();
    toast('Status updated to ' + next + (seeker ? '. The applicant has been notified.' : '.'));
  }

  function handleAction(action, el, event) {
    switch (action) {
      case 'signout':
        sessionUid = null;
        persist();
        toast('Signed out.');
        go('#/jobs');
        break;
      case 'scroll-results': {
        var res = $('#jobResults');
        if (res) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'quick-search': {
        ui.q = el.dataset.q || '';
        var input = $('#jobSearch');
        if (input) input.value = ui.q;
        renderJobResults();
        break;
      }
      case 'clear-filters':
        ui.q = '';
        ui.category = 'All categories';
        ui.location = 'All locations';
        ui.type = 'All types';
        ui.exp = 'Any experience';
        ui.sort = 'newest';
        var search = $('#jobSearch');
        if (search) search.value = '';
        var boxes = document.querySelectorAll('[data-filter]');
        boxes.forEach(function (box) {
          if (box.dataset.filter === 'category') box.value = ui.category;
          if (box.dataset.filter === 'location') box.value = ui.location;
          if (box.dataset.filter === 'type') box.value = ui.type;
          if (box.dataset.filter === 'exp') box.value = ui.exp;
          if (box.dataset.filter === 'sort') box.value = ui.sort;
        });
        renderJobResults();
        break;
      case 'toggle-save':
        toggleSave(el.dataset.id);
        break;
      case 'apply-open':
        openApply(el.dataset.id);
        break;
      case 'report-open':
        openReport(el.dataset.id);
        break;
      case 'close-modal':
        if (el.classList.contains('overlay') && event.target !== el) return;
        closeModal();
        break;
      case 'demo-login':
        demoLogin(el.dataset.role);
        break;
      case 'mark-all-read':
        state.notifications.forEach(function (n) {
          if (n.userId === sessionUid) n.read = true;
        });
        persist();
        render();
        toast('All notifications marked as read.');
        break;
      case 'toggle-job-status': {
        var job = getJob(el.dataset.id);
        if (!job) return;
        job.status = job.status === 'published' ? 'closed' : 'published';
        persist();
        render();
        toast(job.status === 'published' ? 'Job re-opened to job seekers.' : 'Job closed. It is hidden from job seekers.');
        break;
      }
      case 'update-status':
        updateApplicationStatus(el.dataset.id);
        break;
      case 'download-resume':
        toast('Resume preview is simulated in this prototype (' + (el.dataset.name || 'file') + ').');
        break;
      case 'app-filter':
        renderApplicantsList(el.dataset.status);
        break;
      case 'reg-tab': {
        var role = el.dataset.role;
        document.querySelectorAll('.reg-tab').forEach(function (t) {
          t.classList.toggle('active', t === el);
        });
        var seekerForm = $('#regSeekerForm');
        var employerForm = $('#regEmployerForm');
        if (seekerForm) seekerForm.classList.toggle('hide', role !== 'seeker');
        if (employerForm) employerForm.classList.toggle('hide', role !== 'employer');
        break;
      }
      case 'remove-skill': {
        var i = Number(el.dataset.i);
        if (!isNaN(i)) {
          profileSkills.splice(i, 1);
          renderSkillChips();
          var entry = $('#skillEntry');
          if (entry) entry.focus();
        }
        break;
      }
      default:
        break;
    }
  }

  /* ---------------- Events ---------------- */

  document.addEventListener('click', function (e) {
    var actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      e.preventDefault();
      handleAction(actionEl.dataset.action, actionEl, e);
      return;
    }
    var navEl = e.target.closest('[data-nav]');
    if (navEl) {
      e.preventDefault();
      location.hash = navEl.dataset.nav;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.target.id === 'jobSearch' && e.key === 'Enter') {
      e.preventDefault();
      ui.q = e.target.value.trim();
      renderJobResults();
    }
    if (e.target.id === 'skillEntry' && e.key === 'Enter') {
      e.preventDefault();
      addProfileSkill(e.target.value);
    }
    if (e.target.classList && e.target.classList.contains('job-card') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      location.hash = e.target.dataset.nav;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'jobSearch') {
      var value = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        ui.q = value.trim();
        renderJobResults();
      }, 180);
    }
  });

  document.addEventListener('change', function (e) {
    var filter = e.target.dataset ? e.target.dataset.filter : null;
    if (filter) {
      ui[filter] = e.target.value;
      if (filter === 'sort' && e.target.value === 'match' && !(currentUser() && currentUser().role === 'seeker')) {
        ui.sort = 'newest';
        e.target.value = 'newest';
        toast('Sign in as a job seeker to sort by best match.');
      }
      renderJobResults();
      return;
    }
    if (e.target.id === 'resumeInput' && e.target.files && e.target.files[0]) {
      pendingResume = e.target.files[0].name;
      var nameEl = $('#resumeFileName');
      if (nameEl) nameEl.innerHTML = icon('file', 15) + ' ' + esc(pendingResume);
    }
    if (e.target.id === 'applyResume' && e.target.files && e.target.files[0]) {
      applyResumeName = e.target.files[0].name;
      var applyEl = $('#applyResumeName');
      if (applyEl) applyEl.innerHTML = icon('file', 15) + ' ' + esc(applyResumeName);
    }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.id) return;
    e.preventDefault();

    if (form.id === 'loginForm') {
      loginUser(form.querySelector('[name="email"]').value, form.querySelector('[name="password"]').value);
      return;
    }
    if (form.id === 'regSeekerForm') {
      registerSeeker(form);
      return;
    }
    if (form.id === 'regEmployerForm') {
      registerEmployer(form);
      return;
    }
    if (form.id === 'applyForm') {
      submitApplication(form);
      return;
    }
    if (form.id === 'reportForm') {
      var user = currentUser();
      var fd = new FormData(form);
      state.reports.push({
        id: 'r_' + Date.now(),
        reporterUserId: user ? user.id : null,
        jobId: form.dataset.job,
        reason: String(fd.get('reason')),
        details: String(fd.get('details') || ''),
        status: 'Pending',
        createdAt: new Date().toISOString()
      });
      persist();
      closeModal();
      toast('Report submitted. Thank you for helping keep LocalHire safe.');
      return;
    }
    if (form.id === 'profileForm') {
      var u = currentUser();
      if (!u) return;
      var data = new FormData(form);
      u.name = String(data.get('name')).trim();
      u.headline = String(data.get('headline') || '').trim();
      u.phone = String(data.get('phone') || '').trim();
      u.location = String(data.get('location') || '').trim();
      u.education = String(data.get('education') || '').trim();
      u.skills = profileSkills.slice();
      if (pendingResume) u.resume = pendingResume;
      persist();
      toast('Profile saved.');
      render();
      return;
    }
    if (form.id === 'companyForm') {
      var emp = currentUser();
      if (!emp) return;
      var comp = getCompany(emp.companyId);
      var cd = new FormData(form);
      comp.name = String(cd.get('companyName')).trim();
      comp.industry = String(cd.get('industry') || '').trim();
      comp.address = String(cd.get('address') || '').trim();
      comp.about = String(cd.get('about') || '').trim();
      persist();
      toast('Company profile saved.');
      render();
      return;
    }
    if (form.id === 'postJobForm') {
      var employer = currentUser();
      if (!employer) return;
      var pd = new FormData(form);
      var min = Number(pd.get('salaryMin'));
      var max = Number(pd.get('salaryMax'));
      if (max < min) {
        toast('Salary range is invalid. The maximum must be higher than the minimum.');
        return;
      }
      var newJob = {
        id: 'j_' + Date.now(),
        companyId: employer.companyId,
        title: String(pd.get('title')).trim(),
        category: String(pd.get('category')),
        location: String(pd.get('location')).trim(),
        type: String(pd.get('type')),
        salaryMin: min,
        salaryMax: max,
        experience: String(pd.get('experience')),
        postedAt: new Date().toISOString(),
        closingDate: String(pd.get('closingDate') || ''),
        status: 'published',
        skills: String(pd.get('skills') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean),
        description: String(pd.get('description')).split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean),
        qualifications: String(pd.get('qualifications')).split(/\n+/).map(function (q) { return q.replace(/^[-•]\s*/, '').trim(); }).filter(Boolean)
      };
      state.jobs.push(newJob);
      var company = getCompany(employer.companyId);
      state.users.filter(function (u2) { return u2.role === 'seeker'; }).forEach(function (u2) {
        notify(u2.id, 'match', 'New ' + newJob.title + ' role at ' + company.name + ' in ' + newJob.location + '.');
      });
      persist();
      toast('Job published. It is now visible to job seekers.');
      go('#/employer');
      return;
    }
  });

  /* ---------------- Render ---------------- */

  function render() {
    var r = route();
    var user = currentUser();

    var seekerPages = ['applications', 'saved', 'profile'];
    var employerPages = ['employer', 'post-job', 'applicants', 'company'];

    if ((seekerPages.indexOf(r.page) !== -1 || employerPages.indexOf(r.page) !== -1 || r.page === 'notifications') && !user) {
      toast('Please sign in to continue.');
      go('#/login');
      return;
    }
    if (seekerPages.indexOf(r.page) !== -1 && user.role !== 'seeker') {
      go('#/employer');
      return;
    }
    if (employerPages.indexOf(r.page) !== -1 && user.role !== 'employer') {
      go('#/jobs');
      return;
    }
    if ((r.page === 'login' || r.page === 'register') && user) {
      go(user.role === 'seeker' ? '#/jobs' : '#/employer');
      return;
    }

    $('#topbar').innerHTML = topbar(user);
    $('#mobileNav').innerHTML = mobileNav(user, r.page);

    var html = '';
    switch (r.page) {
      case 'jobs':
        html = pageJobs(user);
        break;
      case 'job':
        html = pageJob(r.param, user);
        break;
      case 'applications':
        html = pageApplications(user);
        break;
      case 'saved':
        html = pageSaved(user);
        break;
      case 'profile':
        html = pageProfile(user);
        break;
      case 'notifications':
        html = pageNotifications(user);
        break;
      case 'employer':
        html = pageEmployer(user);
        break;
      case 'post-job':
        html = pagePostJob(user);
        break;
      case 'applicants':
        html = pageApplicants(user, r.param);
        break;
      case 'company':
        html = pageCompany(user);
        break;
      case 'login':
        html = pageLogin();
        break;
      case 'register':
        html = pageRegister();
        break;
      default:
        html = '<div class="empty"><div class="empty-ic">' + icon('search', 26) + '</div>' +
          '<h3>Page not found</h3><p>The page you are looking for does not exist in this prototype.</p>' +
          '<a class="btn btn-primary" href="#/jobs">Go to jobs</a></div>';
    }

    $('#app').innerHTML = html + footer();

    if (r.page === 'jobs') {
      renderJobResults();
    }
    if (r.page === 'profile') {
      renderSkillChips();
    }
    if (r.page === 'applicants') {
      if (lastPage !== 'applicants' || !ui.appStatus) ui.appStatus = 'All';
      renderApplicantsList(ui.appStatus);
    }

    if (lastPage !== r.page) window.scrollTo(0, 0);
    lastPage = r.page;
  }

  if (!location.hash) {
    location.replace('#/jobs');
  }

  window.addEventListener('hashchange', render);
  render();
})();
