/** Reads only approved, enabled fields from the normalized portfolio workbook. */
var PUBLIC_LIMITS_ = Object.freeze({ rows: 250, text: 5000 });
var PUBLIC_TABLE_CACHE_ = null;

function buildPublicPortfolio_() {
  var profileRows = readTable_('Profile', ['key', 'value'], false);
  var profile = {};
  profileRows.forEach(function (row) {
    var key = text_(row.key, 80);
    if (['name', 'handle', 'title', 'location', 'summary', 'email', 'linkedin', 'github', 'github_username'].indexOf(key) >= 0) {
      profile[key] = text_(row.value, PUBLIC_LIMITS_.text);
    }
  });
  var contacts = enabledRows_('Contact', ['icon','label','value','url','sort_order','enabled'], true)
    .map(function(r){return {icon:enum_(r.icon,['mail','in','gh','pin'],'mail'),label:text_(r.label,80),value:text_(r.value,240),url:safeContact_(r.url,'url'),_order:number_(r.sort_order,9999)};})
    .sort(byOrder_).map(stripOrder_);

  var stats = enabledRows_('Stats', ['value', 'label', 'sort_order', 'enabled'])
    .map(function (r) { return { v: text_(r.value, 80), l: text_(r.label, 160), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(function (r) { return { v: r.v, l: r.l }; });

  var what = enabledRows_('Services', ['icon', 'title', 'text', 'sort_order', 'enabled'])
    .map(function (r) { return { icon: enum_(r.icon, ['net', 'server', 'shield'], 'net'), title: text_(r.title, 160), text: text_(r.text, PUBLIC_LIMITS_.text), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);

  var terminal = enabledRows_('Terminal', ['command', 'response', 'sort_order', 'enabled'], true)
    .map(function (r) { return { cmd: text_(r.command, 100), out: text_(r.response, 500), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);

  var nodes = enabledRows_('MapNodes', ['id', 'label', 'sub', 'type', 'x', 'y', 'description', 'plain', 'sort_order', 'enabled'])
    .map(function (r) {
      return {
        id: safeId_(r.id), label: text_(r.label, 140), sub: text_(r.sub, 140),
        type: enum_(r.type, ['net', 'sec', 'core', 'compute', 'svc'], 'net'),
        x: boundedNumber_(r.x, 0, 920), y: boundedNumber_(r.y, 0, 420),
        desc: text_(r.description, 600), plain: text_(r.plain, 300), _order: number_(r.sort_order, 9999)
      };
    }).filter(function (r) { return r.id && r.x !== null && r.y !== null; }).sort(byOrder_).map(stripOrder_);
  var nodeIds = {};
  nodes.forEach(function (n) { nodeIds[n.id] = true; });

  var links = enabledRows_('MapLinks', ['source', 'target', 'sort_order', 'enabled'], true)
    .filter(function (r) { return nodeIds[safeId_(r.source)] && nodeIds[safeId_(r.target)]; })
    .sort(function (a, b) { return number_(a.sort_order, 9999) - number_(b.sort_order, 9999); })
    .map(function (r) { return [safeId_(r.source), safeId_(r.target)]; });

  var legend = enabledRows_('MapLegend', ['type', 'label', 'sort_order', 'enabled'], true)
    .map(function (r) { return { type: enum_(r.type, ['net', 'sec', 'core', 'compute', 'svc'], ''), label: text_(r.label, 100), _order: number_(r.sort_order, 9999) }; })
    .filter(function (r) { return r.type && r.label; }).sort(byOrder_).map(function (r) { return [r.type, r.label]; });
  if (!legend.length) legend = [['sec', 'Perimeter'], ['core', 'Network'], ['compute', 'Compute'], ['svc', 'Services']];

  var pipeline = enabledRows_('Pipeline', ['name', 'status', 'note', 'highlights', 'sort_order', 'enabled'])
    .map(function (r) { return { name: text_(r.name, 120), status: enum_(r.status, ['done', 'learn'], 'learn'), note: text_(r.note, 600), hl: splitList_(r.highlights), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);

  var security = enabledRows_('Security', ['icon', 'title', 'text', 'sort_order', 'enabled'])
    .map(function (r) { return { icon: enum_(r.icon, ['shield', 'filter', 'key', 'lock', 'db'], 'shield'), title: text_(r.title, 160), text: text_(r.text, 700), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);

  var fwRules = enabledRows_('FirewallRules', ['action', 'source', 'destination', 'service', 'sort_order', 'enabled'])
    .map(function (r) { return { a: enum_(r.action, ['allow', 'deny'], 'deny'), src: text_(r.source, 120), dst: text_(r.destination, 120), svc: text_(r.service, 180), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);

  var experienceRows = enabledRows_('Experience', ['kind', 'role', 'organization', 'date', 'current', 'description', 'sort_order', 'enabled'])
    .map(function (r) { return { kind: enum_(r.kind, ['experience', 'internship', 'education'], ''), role: text_(r.role, 200), org: text_(r.organization, 200), date: text_(r.date, 100), now: isTrue_(r.current), line: text_(r.description, 1200), _order: number_(r.sort_order, 9999) }; })
    .filter(function (r) { return r.kind && r.role; }).sort(byOrder_);
  var experiences = experienceRows.filter(function (r) { return r.kind === 'experience'; }).map(stripOrder_);
  var internships = experienceRows.filter(function (r) { return r.kind !== 'experience'; }).map(stripOrder_);

  var images = readTable_('Images', ['asset_id', 'section', 'record_key', 'drive_file_id', 'drive_url', 'alt_text', 'sort_order', 'enabled', 'published'], true)
    .filter(function (r) { return isTrue_(r.enabled) && isTrue_(r.published) && safeDriveUrl_(r.drive_url); });
  var imageByProject = {};
  images.filter(function (r) { return text_(r.section, 40) === 'project'; }).forEach(function (r) {
    var key = safeId_(r.record_key);
    if (key && !imageByProject[key]) imageByProject[key] = { imageUrl: safeDriveUrl_(r.drive_url), imageAlt: text_(r.alt_text, 240) };
  });

  var projects = enabledRows_('Projects', ['title', 'where', 'line', 'plain', 'metrics', 'tags', 'details', 'sort_order', 'enabled'])
    .map(function (r) {
      var title = text_(r.title, 180);
      var project = {
        title: title, where: text_(r.where, 180), line: text_(r.line, 1200), plain: text_(r.plain, 600),
        metrics: parseMetrics_(r.metrics), tags: splitList_(r.tags), details: splitList_(r.details),
        _order: number_(r.sort_order, 9999)
      };
      var media = imageByProject[slug_(title)];
      if (media) { project.imageUrl = media.imageUrl; project.imageAlt = media.imageAlt || title; }
      return project;
    }).sort(byOrder_).map(stripOrder_);

  var skills = enabledRows_('Skills', ['group', 'items', 'learning', 'sort_order', 'enabled'])
    .map(function (r) { return { group: text_(r.group, 120), items: splitList_(r.items), learning: splitList_(r.learning), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(stripOrder_);
  var courses = enabledRows_('Courses', ['course', 'sort_order', 'enabled'])
    .map(function (r) { return { value: text_(r.course, 240), _order: number_(r.sort_order, 9999) }; })
    .sort(byOrder_).map(function (r) { return r.value; });

  var cvRows = readTable_('CV', ['id', 'label', 'drive_file_id', 'drive_url', 'filename', 'updated_at', 'enabled', 'published'], true);
  var cv = cvRows.filter(function (r) { return String(r.id) === 'main' && isTrue_(r.enabled) && isTrue_(r.published); })[0];

  return {
    name: profile.name || 'Mohamed Ahmed Ragab', handle: profile.handle || profile.name || 'Mohamed Ahmed Ragab',
    title: profile.title || '', location: profile.location || '', summary: profile.summary || '',
    email: safeContact_(profile.email, 'email'), linkedin: safeContact_(profile.linkedin, 'url'), github: safeContact_(profile.github, 'url'),
    githubUsername: safeId_(profile.github_username) || 'm7mdragab14',
    stats: stats, what: what, terminal: terminal, contacts: contacts,
    map: { nodes: nodes, links: links, legend: legend }, pipeline: pipeline, security: security, fwRules: fwRules,
    experience: experiences, internships: internships, projects: projects, skills: skills, courses: courses,
    cvUrl: cv ? safeDriveUrl_(cv.drive_url) : ''
  };
}

function readTable_(name, expectedHeaders, optional) {
  var values = getPublicTabValues_(name);
  if (!values) { if (optional) return []; throw new Error('Missing required tab: ' + name); }
  if (!values.length || !values[0].length) {
    if (optional) return [];
    throw new Error('Empty required tab: ' + name);
  }
  var headers = values[0].map(function (h) { return String(h).trim(); });
  if (expectedHeaders.some(function (h) { return headers.indexOf(h) < 0; })) {
    throw new Error('Schema mismatch in tab: ' + name);
  }
  if (headers.indexOf('data_json') >= 0) throw new Error('Legacy workbook detected; use the normalized multi-tab workbook.');
  return values.slice(1, PUBLIC_LIMITS_.rows + 1).map(function (row) {
    var item = {};
    headers.forEach(function (h, i) { item[h] = row[i] === undefined ? '' : row[i]; });
    return item;
  }).filter(function (item) { return Object.keys(item).some(function (k) { return item[k] !== ''; }); });
}

function enabledRows_(name, headers, optional) {
  return readTable_(name, headers, optional).filter(function (row) { return isTrue_(row.enabled); });
}
function getPublicTabValues_(name) {
  if (!PUBLIC_TABLE_CACHE_) {
    var tabs = ['Profile','Stats','Services','Terminal','MapNodes','MapLinks','MapLegend','Pipeline','Security','FirewallRules','Experience','Projects','Skills','Courses','Contact','Images','CV'];
    var workbook = getPortfolioSpreadsheet_();
    var response = { valueRanges: tabs.map(function(tab) {
      var sheet = workbook.getSheetByName(tab);
      if (!sheet) return {};
      var rowCount = Math.min(sheet.getLastRow(), PUBLIC_LIMITS_.rows + 1);
      var columnCount = Math.min(sheet.getLastColumn(), 26);
      return { values: rowCount && columnCount ? sheet.getRange(1, 1, rowCount, columnCount).getDisplayValues() : [] };
    }) };
    PUBLIC_TABLE_CACHE_ = {};
    (response.valueRanges||[]).forEach(function(v,i){PUBLIC_TABLE_CACHE_[tabs[i]] = v.values || [];});
  }
  return Object.prototype.hasOwnProperty.call(PUBLIC_TABLE_CACHE_,name) ? PUBLIC_TABLE_CACHE_[name] : null;
}
function isTrue_(value) { return String(value).trim().toLowerCase() === 'true'; }
function text_(value, limit) { return String(value == null ? '' : value).trim().slice(0, limit || 1000); }
function number_(value, fallback) { var n = Number(value); return Number.isFinite(n) ? n : fallback; }
function boundedNumber_(value, min, max) { var n = Number(value); return Number.isFinite(n) && n >= min && n <= max ? n : null; }
function splitList_(value) { return text_(value, PUBLIC_LIMITS_.text).split('|').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 40); }
function parseMetrics_(value) {
  return splitList_(value).map(function (entry) {
    var at = entry.indexOf(':');
    return at < 0 ? [entry, ''] : [entry.slice(0, at).trim(), entry.slice(at + 1).trim()];
  }).filter(function (pair) { return pair[0]; });
}
function enum_(value, allowed, fallback) { var s = text_(value, 60).toLowerCase(); return allowed.indexOf(s) >= 0 ? s : fallback; }
function safeId_(value) { var s = text_(value, 80).toLowerCase(); return /^[a-z0-9][a-z0-9_-]{0,79}$/.test(s) ? s : ''; }
function slug_(value) { return text_(value, 180).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80); }
function safeDriveUrl_(value) {
  var s = text_(value, 1000);
  return /^https:\/\/drive\.google\.com\/(?:uc\?|file\/d\/)[A-Za-z0-9_\/?=&.-]+$/.test(s) ? s : '';
}
function safeContact_(value, type) {
  var s = text_(value, 500);
  if (type === 'email') return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(s) ? s : '';
  if (/^mailto:/i.test(s)) return /^mailto:[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(s) ? s : '';
  return /^https:\/\/(?:www\.)?(?:linkedin\.com|github\.com)\/[A-Za-z0-9._~:\/?#\[\]@!$&'()*+,;=%-]+$/i.test(s) ? s : '';
}
function byOrder_(a, b) { return a._order - b._order; }
function stripOrder_(row) { delete row._order; return row; }
