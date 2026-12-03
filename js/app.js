Attempting to perform the InitializeDefaultDrives operation on the 'FileSystem' provider failed.
/* =====================================================================
   Sanitized fallback content. Published Sheet data replaces this when available.
   ===================================================================== */
// TODO: confirm whether the public GitHub handle should be m7mdragab14.
let GITHUB_USERNAME = 'm7mdragab14';
let CV_FILE = '';

let CONFIG = {
  name: 'Mohamed Ahmed Ragab',
  handle: 'Mohamed Ahmed Ragab',
  title: 'System Administrator | Azure Track',
  location: 'Cairo, Egypt',
  summary: 'I build and look after the networks, servers and security that organizations rely on.',
  linkedin: 'https://www.linkedin.com/in/mohamed-ahmed-059383261',
  github: 'https://github.com/m7mdragab14',

  stats: [
    {v:'3+', l:'years in IT infrastructure'},
    {v:'5', l:'managed-services clients'},
    {v:'2', l:'hypervisors: Hyper-V & ESXi'},
    {v:'2', l:'virtualization platforms'}
  ],

  what: [
    {icon:'net',    title:'Networks', text:'I keep every department and device connected, by cable and Wi-Fi.'},
    {icon:'server', title:'Servers',  text:'I run the servers that store files and keep logins working.'},
    {icon:'shield', title:'Security', text:'I protect systems with firewalls, permissions and backups.'}
  ],

  terminal: [
    {cmd:'whoami', out:'mohamed-ragab'},
    {cmd:'cat role.txt', out:'System Administrator | Azure Track'},
    {cmd:'cat location.txt', out:'Cairo, Egypt'},
    {cmd:'cat goal.txt', out:'Cloud Infrastructure Engineer'}
  ],

  map: {
    nodes: [
      {id:'internet',x:110,y:60,label:'Internet',sub:'external connectivity',type:'net',desc:'External connectivity for organization services.'},
      {id:'edge',x:110,y:200,label:'Network edge',sub:'traffic control',type:'sec',desc:'Security controls help manage traffic entering and leaving the environment.',plain:'The network edge is the controlled entrance to an organization network.'},
      {id:'network',x:340,y:200,label:'Network',sub:'connected systems',type:'core',desc:'A managed network connects approved users and services.',plain:'The network carries information between approved systems.'},
      {id:'compute',x:570,y:200,label:'Compute',sub:'virtual systems',type:'compute',desc:'Virtual systems run organization applications and services.',plain:'Virtualization lets one physical host run multiple systems.'},
      {id:'identity',x:800,y:100,label:'Identity',sub:'access control',type:'svc',desc:'Identity controls help provide access to approved resources.'},
      {id:'services',x:800,y:220,label:'Shared services',sub:'files and apps',type:'svc',desc:'Shared services support everyday business operations.'},
      {id:'backup',x:570,y:360,label:'Recovery',sub:'backups',type:'svc',desc:'Backups support recovery when systems need to be restored.'},
      {id:'monitoring',x:340,y:360,label:'Monitoring',sub:'service health',type:'svc',desc:'Monitoring helps identify service issues early.'}
    ],
    links: [['internet','edge'],['edge','network'],['network','compute'],['compute','identity'],['compute','services'],['compute','backup'],['network','monitoring']],
    legend: [['sec','Security'],['core','Network'],['compute','Systems'],['svc','Services']]
  },

  pipeline: [
    {name:'Plan',status:'learn',note:'Building stronger software delivery foundations.'},
    {name:'Build',status:'learn',note:'Learning repeatable build and release workflows.'},
    {name:'Test',status:'learn',note:'Practicing automated quality checks.'},
    {name:'Package',status:'done',note:'Working with containerized applications.'},
    {name:'Deploy',status:'done',note:'Supporting web services and internal applications.'},
    {name:'Monitor',status:'done',note:'Using monitoring and backup practices.'}
  ],

  security: [
    {icon:'shield',title:'Network protection',text:'Use layered controls to reduce unwanted access.'},
    {icon:'filter',title:'Web safety',text:'Apply filtering and safe browsing practices.'},
    {icon:'key',title:'Access management',text:'Give users access appropriate to their role.'},
    {icon:'lock',title:'System hardening',text:'Reduce unnecessary services and improve secure configuration.'},
    {icon:'db',title:'Recovery readiness',text:'Maintain backups and check that recovery plans are usable.'}
  ],
  fwRules: [
    {a:'allow',src:'Approved users',dst:'Business services',svc:'Required traffic'},
    {a:'deny',src:'Guest access',dst:'Internal services',svc:'All traffic'},
    {a:'allow',src:'Administrators',dst:'Managed systems',svc:'Approved management'}
  ],

  experience: [
    {role:'IT Senior Application Support',org:'Enterprise IT environment',date:'Jul 2026 – Present',now:true,line:'Supporting business applications and everyday IT services.'},
    {role:'IT System Administrator',org:'Managed services',date:'Sep 2024 – Present',now:true,line:'Providing remote and on-site IT support.'},
    {role:'IT Specialist',org:'Small-business clients',date:'Jan 2025 – Present',now:true,line:'Building and supporting practical IT environments.'},
    {role:'IT System Administrator',org:'Enterprise IT environment',date:'Jul 2024 – Jul 2026',line:'Supporting networks, servers, security, and recovery.'}
  ],
  internships: [
    {role:'IT Officer',org:'Education sector',date:'Jan – Jun 2024',line:'Internship.'},
    {role:'BSc in Computer Science',org:'New Cairo Academy',date:'2024',line:'Degree.'},
    {role:'IT Help Desk',org:'Education sector',date:'Jan – Jun 2023',line:'Internship.'}
  ],

  projects: [
    {title:'Network modernization',where:'Enterprise environment',line:'Improved network organization and connectivity for business users.',tags:['Network design','Segmentation','Documentation'],details:['Reviewed connectivity and service needs.','Organized network components and documentation.','Applied access controls appropriate to the environment.']},
    {title:'Virtual systems migration',where:'Business environment',line:'Supported the transition of virtual systems to a suitable platform.',plain:'Virtualization lets one physical host run multiple systems.',tags:['Virtualization','Migration planning','Service continuity'],details:['Prepared a migration plan.','Moved services with attention to availability.','Reviewed access and service health after the change.']},
    {title:'Backup and monitoring',where:'Business environment',line:'Improved recovery readiness and system visibility.',tags:['Backup planning','Monitoring','Recovery'],details:['Organized backup routines.','Monitored service health.','Documented recovery steps.']},
    {title:'Wireless access',where:'Multi-user environment',line:'Improved wireless access while keeping visitor and internal access separate.',plain:'Separate access groups help protect internal resources.',tags:['Wi-Fi','Guest access','Network security'],details:['Reviewed wireless coverage needs.','Separated visitor access from internal resources.','Documented support procedures.']},
    {title:'Business communications',where:'Organization environment',line:'Supported reliable communications for day-to-day operations.',tags:['Communications','Support','Documentation'],details:['Reviewed user and service requirements.','Improved configuration and support documentation.']},
    {title:'Service monitoring',where:'Business environment',line:'Helped teams identify service issues earlier.',tags:['Monitoring','Operations','Alerts'],details:['Configured service visibility.','Reviewed alerts and escalation practices.']},
    {title:'Office IT setup',where:'Small-business environment',line:'Prepared a practical IT foundation for a growing office.',tags:['Identity','Connectivity','Shared services'],details:['Set up core business services.','Applied role-appropriate access.','Documented the support handoff.']},
    {title:'Small-business IT support',where:'Freelance',line:'Built and supported IT services for small organizations.',tags:['System administration','Network support','Security'],details:['Supported user systems and shared services.','Applied routine security and recovery practices.']},
    {title:'Container lab',where:'Learning environment',line:'Explored containerized applications and web services.',tags:['Containers','Web services','Learning'],details:['Practiced deploying sample services.','Reviewed persistent storage and service configuration.']},
    {title:'Managed IT services',where:'Managed services',line:'Provided practical remote and on-site IT support.',tags:['Remote support','Operations','Troubleshooting'],details:['Supported business systems and connectivity.','Documented recurring issues and follow-up actions.']}
  ],

  skills: [
    {group:'Systems',items:['Windows Server','Directory services','System administration','Linux fundamentals']},
    {group:'Cloud',items:['Azure compute','Azure storage','Azure networking','Cloud administration']},
    {group:'Containers',items:['Docker','Web services'],learning:['CI/CD','SDLC']},
    {group:'Networking',items:['TCP/IP','Network segmentation','Routing and switching','Wireless networking']},
    {group:'Security',items:['Firewall policy','Web filtering','System hardening','Access control']},
    {group:'Operations',items:['Backup and recovery','Monitoring','Troubleshooting']},
    {group:'Tools',items:['PowerShell','Command line','Ticketing systems']}
  ],

  courses: ['Microsoft AZ-104: Azure Administrator','Microsoft MD-102: Endpoint Administrator','Linux Administration','Docker & Containers','Hyper-V & VMware ESXi','CompTIA A+ | Network+ | Security+','Network Security Fundamentals','Project Management']
};
/* ===================== END CONFIG ===================== */

/* Normalize every remote row before it can affect generated markup or selectors. */
function normalizeRemote(remote) {
  if (!remote || typeof remote !== 'object' || Array.isArray(remote)) return null;
  const split = value => Array.isArray(value) ? value : typeof value === 'string' ? value.split(/[\n,;|]+/) : [];
  const text = (value, limit=1000) => typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, limit) : '';
  const enabled = row => !row || row.enabled === undefined || row.enabled === true || String(row.enabled).toLowerCase() === 'true';
  const rows = (key, fn) => Array.isArray(remote[key]) ? remote[key].filter(enabled).map(fn).filter(Boolean) : null;
  const iconNames = new Set(['shield','filter','key','lock','db','net','server','mail','pin','gh','in','cap']);
  const nodeTypes = new Set(['sec','core','compute','svc','net']);
  const safeProfile = value => {
    try { const u = new URL(String(value || '')); return u.protocol === 'https:' && ['linkedin.com','www.linkedin.com','github.com','www.github.com'].includes(u.hostname) ? u.href : ''; }
    catch (_error) { return ''; }
  };
  const safeDrive = value => {
    try {
      const u = new URL(String(value || ''));
      if (u.protocol !== 'https:' || u.hostname !== 'drive.google.com') return '';
      const id = u.searchParams.get('id') || '';
      if (u.pathname === '/thumbnail' && /^[A-Za-z0-9_-]{10,}$/.test(id) && /^w\d{2,4}$/.test(u.searchParams.get('sz') || '')) return u.href;
      if (u.pathname === '/uc' && /^[A-Za-z0-9_-]{10,}$/.test(id)) return u.href;
      if (/^\/file\/d\/[A-Za-z0-9_-]{10,}\/(view|preview)$/.test(u.pathname)) return u.href;
    } catch (_error) { /* Ignore malformed external values. */ }
    return '';
  };
  const list = value => split(value).map(v => text(v, 300)).filter(Boolean).slice(0, 80);
  const objRows = (key, fields) => rows(key, row => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) return null;
    const out = {};
    fields.forEach(field => {
      const value = row[field];
      if (field === 'icon') out.icon = iconNames.has(value) ? value : 'shield';
      else if (['tags','details','items','learning','highlights','hl'].includes(field)) out[field] = list(value);
      else if (field === 'metrics') out.metrics = Array.isArray(value) ? value.filter(Array.isArray).map(pair => [text(pair[0],100),text(pair[1],100)]).filter(pair => pair[0] && pair[1]) : typeof value === 'string' ? value.split(';').map(item => item.split('|')).filter(pair => pair.length === 2).map(pair => [text(pair[0],100),text(pair[1],100)]).filter(pair => pair[0] && pair[1]) : [];
      else if (['imageUrl','url','linkedin','github','cvUrl'].includes(field)) out[field] = field === 'imageUrl' || field === 'cvUrl' ? safeDrive(value) : safeProfile(value);
      else if (field === 'enabled') out.enabled = enabled(row);
      else if (field === 'sort_order') { const n = Number(value); if (Number.isFinite(n)) out.sort_order = n; }
      else if (typeof value === 'boolean') out[field] = value;
      else out[field] = text(value, field === 'desc' || field === 'text' || field === 'line' || field === 'summary' ? 1000 : 300);
    });
    return out;
  });
  const nodesRaw = remote.map && Array.isArray(remote.map.nodes) ? remote.map.nodes : [];
  const nodes = nodesRaw.filter(enabled).map(node => {
    if (!node || !/^[a-z0-9_-]{1,40}$/.test(String(node.id || '')) || !nodeTypes.has(node.type)) return null;
    const x = Number(node.x), y = Number(node.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return {id:node.id,x,y,label:text(node.label,100),sub:text(node.sub,120),type:node.type,desc:text(node.desc,1000),plain:text(node.plain,1000)};
  }).filter(Boolean);
  const ids = new Set(nodes.map(node => node.id));
  const links = (remote.map && Array.isArray(remote.map.links) ? remote.map.links : []).filter(link => Array.isArray(link) && ids.has(link[0]) && ids.has(link[1])).map(link => [link[0],link[1]]);
  const metricPairs = value => {
    if (Array.isArray(value)) return value.filter(Array.isArray).map(pair => [text(pair[0],100),text(pair[1],100)]).filter(pair => pair.every(Boolean));
    return typeof value === 'string' ? value.split(';').map(item => item.split('|')).filter(pair => pair.length === 2).map(pair => [text(pair[0],100),text(pair[1],100)]).filter(pair => pair.every(Boolean)) : [];
  };
  const stats = rows('stats', row => row && typeof row === 'object' ? {v:text(row.v,80),l:text(row.l,200)} : null);
  const normalized = {
    ...remote,
    stats: stats && stats.map(row => ({v:row.v,l:row.l})),
    what: objRows('what',['icon','title','text']),
    terminal: objRows('terminal',['cmd','out']),
    contacts: objRows('contacts',['icon','label','value','url']),
    pipeline: objRows('pipeline',['name','status','note','hl']).map(row => ({...row,status:['done','learn'].includes(row.status)?row.status:'learn'})),
    security: objRows('security',['icon','title','text']),
    fwRules: objRows('fwRules',['a','src','dst','svc']).map(row => ({...row,a:['allow','deny'].includes(row.a)?row.a:'deny'})),
    experience: objRows('experience',['role','org','date','now','line']),
    internships: objRows('internships',['role','org','date','now','line']),
    projects: objRows('projects',['title','where','line','plain','imageUrl','imageAlt','metrics','tags','details']),
    skills: objRows('skills',['group','items','learning']),
    courses: remote.courses ? list(remote.courses) : null,
    githubUsername:text(remote.githubUsername,80),
    linkedin:safeProfile(remote.linkedin),
    github:safeProfile(remote.github),
    cvUrl:safeDrive(remote.cvUrl),
    map:{nodes,links,legend:Array.isArray(remote.map?.legend)?remote.map.legend.filter(pair=>Array.isArray(pair)&&nodeTypes.has(pair[0])).map(pair=>[pair[0],text(pair[1],100)]):[]}
  };
  const required = ['stats','what','terminal','contacts','pipeline','security','fwRules','experience','internships','projects','skills','courses'];
  return required.every(key => Array.isArray(normalized[key])) ? normalized : null;
}

/* Load the published public read-only Sheet payload before rendering. */
(function bootstrapPortfolio() {
  // Ignore browser data saved before the public API release gate was deployed.
  const DATA_CACHE_KEY = 'portfolio:data:v2';
  try {
    const cached = JSON.parse(localStorage.getItem(DATA_CACHE_KEY) || 'null');
    if (cached && Date.now() - Number(cached.savedAt) < 180000) {
      const normalized = normalizeRemote(cached.data);
      if (normalized) CONFIG = { ...CONFIG, ...normalized };
    }
  } catch (_error) {
    // Storage may be disabled or contain an old payload; keep the local fallback.
  }
  GITHUB_USERNAME = CONFIG.githubUsername || CONFIG.github.replace('https://github.com/', '').replace(/\/$/, '');
  CV_FILE = CONFIG.cvUrl || '';
  const pageTitle = `${CONFIG.name} | ${CONFIG.title}`;
  document.title = pageTitle;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = CONFIG.summary;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  if (socialTitle) socialTitle.content = pageTitle;
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialDescription) socialDescription.content = CONFIG.summary;
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.content = pageTitle;
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.content = CONFIG.summary;

/* ---------- helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = fn => { try { return fn(); } catch(e) { return null; } };
const safeDriveUrl = value => {
  try {
    const url = new URL(String(value || ''));
    const id = url.searchParams.get('id') || '';
    const validThumbnail = url.pathname === '/thumbnail' && /^[A-Za-z0-9_-]{10,}$/.test(id) && /^w\d{2,4}$/.test(url.searchParams.get('sz') || '');
    const validPath = validThumbnail || (url.pathname === '/uc' && /^[A-Za-z0-9_-]{10,}$/.test(id)) || /^\/file\/d\/[A-Za-z0-9_-]{10,}\/(?:view|preview)$/.test(url.pathname);
    return url.protocol === 'https:' && url.hostname === 'drive.google.com' && validPath ? url.href : '';
  } catch (_error) { return ''; }
};
const safeProfileUrl = value => {
  try {
    const url = new URL(String(value || ''));
    const validHost = ['linkedin.com', 'www.linkedin.com', 'github.com', 'www.github.com'].includes(url.hostname);
    return url.protocol === 'https:' && validHost ? url.href : '';
  } catch (_error) { return ''; }
};
const getProfileLinks = () => Object.freeze({linkedin:safeProfileUrl(CONFIG.linkedin),github:safeProfileUrl(CONFIG.github)});
const safeContactUrl = value => {
  const profile = safeProfileUrl(value);
  if (profile) return profile;
  try {
    const url = new URL(String(value || ''));
    if (url.protocol === 'mailto:' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url.pathname)) return url.href;
    if (url.protocol === 'tel:' && /^\+?[0-9(). -]{6,24}$/.test(url.pathname)) return url.href;
    if (url.protocol === 'https:' && ['wa.me','www.wa.me'].includes(url.hostname) && /^\/?[0-9]{8,15}$/.test(url.pathname)) return url.href;
  } catch (_error) { /* Unsafe contact destination. */ }
  return '';
};
const ICONS = {
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  filter:'<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  net:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.500v4M12 11.500l-5.500 5.500M12 11.500l5.500 5.500"/>',
  server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.500h.01M7 16.500h.01"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  gh:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-1 2.6V22"/>',
  in:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'
};
const ico = n => ICONS[n] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>` : '';

/* ---------- static content ---------- */
const SECTIONS = [
  ['home','Home'],['projects','Projects'],['github','GitHub'],['infrastructure','Infrastructure'],['pipeline','Pipeline'],
  ['security','Security'],['experience','Experience'],['skills','Skills'],['courses','Courses'],['contact','Contact']
];
document.title = `${CONFIG.name} | ${CONFIG.title}`;
$('#logoName').textContent = CONFIG.handle;
$('#heroName').textContent = CONFIG.name;
$('#heroTitle').textContent = CONFIG.summary;
$('#heroSum').textContent = `${CONFIG.title} · ${CONFIG.location}`;
const cvButton = $('#cvBtn');
const cvHref = safeDriveUrl(CV_FILE);
cvButton.hidden = !cvHref;
if (cvHref) { cvButton.href = cvHref; cvButton.target = '_blank'; cvButton.rel = 'noopener noreferrer'; }
else cvButton.removeAttribute('href');
$('#heroStats').innerHTML = CONFIG.stats.map(s => `<div class="stat"><b class="grad-text">${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join('');
$('#navLinks').innerHTML = SECTIONS.slice(1).map(([id,l]) => `<li><a href="#${id}" data-s="${id}">${l}</a></li>`).join('');
$('#foot').textContent = `© ${new Date().getFullYear()} ${CONFIG.name} · ${CONFIG.location}`;

/* what I do */
$('#whatRow').innerHTML = CONFIG.what.map(w => `<div class="card item reveal"><div class="sec-ic">${ico(w.icon)}</div><div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div></div>`).join('');

/* pipeline */
$('#pipe').innerHTML = CONFIG.pipeline.map((s,i) => `
    <div class="stage ${['done','learn'].includes(s.status)?s.status:'learn'} reveal"><span class="n">0${i+1}</span><h3>${esc(s.name)}</h3>
  <span class="chip ${['done','learn'].includes(s.status)?s.status:'learn'}">${s.status==='done'?'● Done':'◐ Learning'}</span>
  <p>${esc(s.note)}</p>${s.hl?`<div class="hl">${s.hl.map(h=>`<span class="tag">${esc(h)} · hands-on</span>`).join('')}</div>`:''}</div>`).join('');

/* security */
$('#secCards').innerHTML = CONFIG.security.map(s => `<article class="card reveal"><div class="sec-ic">${ico(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('');
$('#fwRows').innerHTML = CONFIG.fwRules.map((r,i) => { const action = ['allow','deny'].includes(r.a) ? r.a : 'deny'; return `<tr class="row"><td>${i+1}</td><td><span class="act ${action}">${action.toUpperCase()}</span></td><td>${esc(r.src)}</td><td>${esc(r.dst)}</td><td>${esc(r.svc)}</td></tr>`; }).join('');

/* experience: compact timeline */
$('#timeline').innerHTML = CONFIG.experience.concat(CONFIG.internships).map(e => `
  <div class="row reveal ${e.now?'now':''}"><div class="d">${esc(e.date)}</div>
  <div><b>${esc(e.role)}</b> <span>· ${esc(e.org)}</span><p>${esc(e.line)}</p></div></div>`).join('');

/* projects */
const SHOWN = 6;
$('#projCards').innerHTML = CONFIG.projects.map((p,i) => `
  <article class="card proj reveal"${i>=SHOWN?' data-extra hidden':''}>
    ${safeDriveUrl(p.imageUrl) ? `<img class="project-image" src="${esc(safeDriveUrl(p.imageUrl))}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" referrerpolicy="no-referrer">` : ''}
    <h3>${esc(p.title)}</h3><div class="where">${esc(p.where)}</div>
    <p class="line">${esc(p.line)}</p>
    ${p.plain?`<p class="plainline"><b>In plain words:</b> ${esc(p.plain)}</p>`:''}
    ${p.metrics&&p.metrics.length?`<div class="metrics">${p.metrics.map(([v,l])=>`<span class="metric"><b>${esc(v)}</b>${esc(l)}</span>`).join('')}</div>`:''}
    <div class="tags">${p.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    <details class="tech"><summary>Technical details</summary><ul>${p.details.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></details>
  </article>`).join('');
(function moreProjects(){
  const btn = $('#moreBtn'), extra = $$('[data-extra]');
  if(!extra.length){ btn.parentElement.hidden = true; return; }
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    extra.forEach(e => { e.hidden = open; if(!open) e.classList.add('in'); });
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'Show more projects' : 'Show fewer projects';
  });
})();


/* skills */
$('#skillCards').innerHTML = CONFIG.skills.map(g => `
  <article class="card sk reveal"><h3>${esc(g.group)}</h3><div class="tags">
  ${g.items.map(i=>`<span class="tag">${esc(i)}</span>`).join('')}
  ${(g.learning||[]).map(i=>`<span class="tag learning" title="Currently learning">${esc(i)} · Learning</span>`).join('')}</div></article>`).join('');

/* courses */
$('#courseGrid').innerHTML = CONFIG.courses.map(c => `<span class="tag">${esc(c)}</span>`).join('');

/* contact */
const fallbackContacts = [
  ['in','LinkedIn','mohamed-ahmed-059383261',CONFIG.linkedin],
  ['gh','GitHub',GITHUB_USERNAME,CONFIG.github],
  ['pin','Location',CONFIG.location,null]
];
const contacts = Array.isArray(CONFIG.contacts) && CONFIG.contacts.length ? CONFIG.contacts.map(c => [c.icon,c.label,c.value,c.url]) : fallbackContacts;
$('#contactGrid').innerHTML = contacts.map(([i,l,v,h]) => {
  const inner = `${ico(i)}<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`;
  const safeHref = h ? safeContactUrl(h) : '';
  return safeHref ? `<a class="card c-item reveal" href="${esc(safeHref)}" ${safeHref.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${inner}</a>` : `<div class="card c-item reveal">${inner}</div>`;
}).join('');

/* ---------- infrastructure map ---------- */
(function buildMap(){
  const svg = $('#map'), N = {}; CONFIG.map.nodes.forEach(n => N[n.id] = n);
  const W=150,H=48, NS='http://www.w3.org/2000/svg';
  const typeColor = {sec:'var(--bad)',core:'var(--cyan)',compute:'var(--violet)',svc:'var(--ok)',net:'var(--muted)'};
  const perimeter = CONFIG.map.nodes.filter(n => n.type === 'sec' || (n.type === 'net' && n.id === CONFIG.map.nodes.find(node => node.type === 'net')?.id));
  const left = perimeter.length ? Math.min(...perimeter.map(n => n.x)) - 85 : null;
  const right = perimeter.length ? Math.max(...perimeter.map(n => n.x)) + 85 : null;
  const top = perimeter.length ? Math.min(...perimeter.map(n => n.y)) - 48 : null;
  const bottom = perimeter.length ? Math.max(...perimeter.map(n => n.y)) + 48 : null;
  let h = perimeter.length ? `<rect class="zone" x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" rx="16"/><text class="zone-l" x="${left+10}" y="${top+16}">PERIMETER</text>` : '';
  CONFIG.map.links.forEach(([a,b],i) => {
    const A=N[a],B=N[b], d=`M${A.x} ${A.y} L${B.x} ${B.y}`;
    h += `<path class="link" id="lk-${a}-${b}" data-a="${a}" data-b="${b}" d="${d}"/>`;
    if(!reduce){
      const dur = (3 + (i%4)*0.6).toFixed(1);
      h += `<circle class="pkt" r="3.2"><animateMotion dur="${dur}s" begin="${(i*0.35).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`;
      h += `<circle class="pkt" r="2.4" opacity=".6"><animateMotion dur="${dur}s" begin="${(i*0.35+ +dur/2).toFixed(2)}s" repeatCount="indefinite" path="M${B.x} ${B.y} L${A.x} ${A.y}"/></circle>`;
    }
  });
  CONFIG.map.nodes.forEach(n => {
    h += `<g class="node" id="nd-${n.id}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.label)}: ${esc(n.sub)}">
      <rect class="box" x="${n.x-W/2}" y="${n.y-H/2}" width="${W}" height="${H}" rx="11"/>
      <rect class="bar" x="${n.x-W/2}" y="${n.y-H/2+9}" width="4" height="${H-18}" rx="2" fill="${typeColor[n.type]}"/>
      <text class="lbl" x="${n.x-W/2+16}" y="${n.y-3}">${esc(n.label)}</text>
      <text class="sub" x="${n.x-W/2+16}" y="${n.y+13}">${esc(n.sub)}</text></g>`;
  });
  svg.innerHTML = h;
  $('#mapLegend').innerHTML = CONFIG.map.legend.filter(([t]) => Object.prototype.hasOwnProperty.call(typeColor, t)).map(([t,l]) => `<span><i style="background:${typeColor[t]}"></i>${esc(l)}</span>`).join('') + '<span>● animated packets = traffic</span>';
  const chips = $('#mapChips');
  chips.innerHTML = CONFIG.map.nodes.map(n => `<button type="button" data-id="${n.id}">${esc(n.label)}</button>`).join('');
  function select(id){
    const n = N[id]; if(!n) return;
    $$('.node',svg).forEach(e => e.classList.toggle('on', e.dataset.id===id));
    $$('button',chips).forEach(e => e.classList.toggle('on', e.dataset.id===id));
    $$('.link',svg).forEach(l => l.classList.toggle('hot', l.dataset.a===id || l.dataset.b===id));
    $('#miT').textContent = `${n.label} · ${n.sub}`; $('#miD').textContent = n.desc;
    const mp = $('#miP'); mp.hidden = !n.plain; mp.innerHTML = n.plain ? `<b>In plain words:</b> ${esc(n.plain)}` : '';
  }
  $$('.node',svg).forEach(g => {
    g.addEventListener('mouseenter', () => select(g.dataset.id));
    g.addEventListener('focus', () => select(g.dataset.id));
    g.addEventListener('click', () => select(g.dataset.id));
    g.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); select(g.dataset.id);} });
  });
  $$('button',chips).forEach(b => b.addEventListener('click', () => select(b.dataset.id)));
  if(CONFIG.map.nodes.length) select(CONFIG.map.nodes[0].id);
})();

/* ---------- firewall panel scan ---------- */
(function fwScan(){
  const rows = $$('#fwRows tr'); if(!rows.length) return;
  if(reduce){ $('#fwStatus').textContent = 'static preview'; return; }
  let i = 0;
  let timer = 0, visible = false;
  const tick = () => {
    if(document.hidden || !visible) { timer = 0; return; }
    rows.forEach(r => r.classList.remove('scan'));
    rows[i % rows.length].classList.add('scan');
    $('#fwStatus').textContent = `matching rule ${(i % rows.length)+1} of ${rows.length}`;
    i++; timer = window.setTimeout(tick, 1100);
  };
  const update = () => { if(document.hidden || !visible) { clearTimeout(timer); timer = 0; } else if(!timer) tick(); };
  document.addEventListener('visibilitychange', update);
  if('IntersectionObserver' in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); }).observe($('#security'));
  else { visible = true; update(); }
})();

/* ---------- terminal typing ---------- */
(async function typeTerm(){
  const el = $('#term'); const sleep = ms => new Promise(r => setTimeout(r, ms));
  if(reduce){
    el.innerHTML = CONFIG.terminal.map(t => `<span class="p">$</span> ${esc(t.cmd)}\n<span class="o">${esc(t.out)}</span>\n`).join(''); initShell();
    return;
  }
  let html = '';
  for(const t of CONFIG.terminal){
    let typed = '';
    for(const ch of t.cmd){ typed += ch; el.innerHTML = html + `<span class="p">$</span> ${esc(typed)}<span class="caret"></span>`; await sleep(55 + Math.random()*50); }
    await sleep(260);
    html += `<span class="p">$</span> ${esc(t.cmd)}\n<span class="o">${esc(t.out)}</span>\n`;
    el.innerHTML = html + '<span class="caret"></span>'; await sleep(500);
  }
  el.innerHTML = html; initShell();
})();

/* ---------- interactive terminal ---------- */
function initShell(){
  const out = $('#term'), form = $('#termForm'), inp = $('#termIn'), body = $('#termBody');
  if(!form || !form.hidden) return;
  form.hidden = false;
  const hist = []; let hi = 0;
  const print = h => { out.insertAdjacentHTML('beforeend', h + '\n'); body.scrollTop = body.scrollHeight; };
  const o = t => `<span class="o">${t}</span>`;
  const m = t => `<span class="m">${t}</span>`;
  const a = (href, txt) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`;
  const openUrl = u => window.open(u, '_blank', 'noopener,noreferrer');
  const sec = q => { q = (q||'').toLowerCase(); return SECTIONS.find(([id,l]) => id===q || l.toLowerCase()===q); };
  const contactList = () => [
    ...(getProfileLinks().linkedin ? [o('linkedin ') + ' ' + a(getProfileLinks().linkedin, getProfileLinks().linkedin.replace('https://www.',''))] : []),
    ...(getProfileLinks().github ? [o('github   ') + ' ' + a(getProfileLinks().github, getProfileLinks().github.replace('https://',''))] : []),
    o('location ') + ' ' + esc(CONFIG.location)
  ].join('\n');

  const C = {
    help:{d:'list all commands', f:() => Object.entries(C).filter(([k,v]) => !v.hide).map(([k,v]) => o(esc(k.padEnd(12))) + esc(v.d)).join('\n')},
    whoami:{d:'who am I?', f:() => `${o(esc(CONFIG.name))}\n${esc(CONFIG.title)} · ${esc(CONFIG.location)}`},
    about:{d:'short intro', f:() => esc(CONFIG.summary)},
    skills:{d:'technical skills', f:() => CONFIG.skills.map(g => o(esc(g.group.padEnd(20))) + esc(g.items.concat((g.learning||[]).map(x => x+' (learning)')).join(', '))).join('\n')},
    experience:{d:'roles and internships', f:() => CONFIG.experience.concat(CONFIG.internships.slice(0,2)).map(e => `${o(esc(e.date))}  ${esc(e.role)} @ ${esc(e.org)}`).join('\n')},
    projects:{d:'key projects', f:() => CONFIG.projects.map(p => `${o(esc(p.title))} ${m('· ' + esc(p.where))}`).join('\n')},
    courses:{d:'courses and training', f:() => CONFIG.courses.map(c => '- ' + esc(c)).join('\n')},
    contact:{d:'how to reach me', f:contactList},
    linkedin:{d:'open LinkedIn', f:() => { const url=getProfileLinks().linkedin; if(url) openUrl(url); return url ? 'opening LinkedIn…' : 'LinkedIn link unavailable.'; }},
    github:{d:'open GitHub', f:() => { const url=getProfileLinks().github; if(url) openUrl(url); return url ? 'opening GitHub…' : 'GitHub link unavailable.'; }},
    cv:{d:'download my CV', f:() => { if(!safeDriveUrl(CV_FILE)) return 'CV is not published yet.'; $('#cvBtn').click(); return 'opening CV…'; }},
    open:{d:'open <section>: jump to a section', f:arg => { const s2 = sec(arg); if(!s2) return 'usage: open ' + SECTIONS.map(x => x[0]).join(' | '); document.getElementById(s2[0]).scrollIntoView({behavior: reduce?'auto':'smooth'}); return 'jumping to ' + esc(s2[1]) + '…'; }},
    theme:{d:'toggle light / dark', f:() => { window.toggleTheme(); return 'theme toggled.'; }},
    ls:{d:'list files', f:() => CONFIG.terminal.filter(t => t.cmd.startsWith('cat ')).map(t => esc(t.cmd.slice(4))).join('  ')},
    cat:{d:'cat <file>', f:arg => { const t = CONFIG.terminal.find(x => x.cmd === 'cat ' + arg); return t ? o(esc(t.out)) : `cat: ${esc(arg||'')}: No such file. Try ls`; }},
    history:{d:'previous commands', f:() => hist.map((h,i) => `${i+1}  ${esc(h)}`).join('\n') || m('empty')},
    clear:{d:'clear the screen', f:() => { out.innerHTML = ''; return null; }},
    sudo:{hide:true, d:'', f:() => 'Nice try :) I would rather you just say hello. Type ' + o('contact')}
  };

  print(m('Type ') + o('help') + m(' to see what you can ask me, or ') + o('contact') + m(' to reach me.'));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const raw = inp.value.trim(); inp.value = '';
    if(!raw) return;
    hist.push(raw); hi = hist.length;
    print(`<span class="p">$</span> ${esc(raw)}`);
    const [name, ...rest] = raw.split(/\s+/); const arg = rest.join(' ');
    const c = C[name.toLowerCase()];
    if(!c){ print(`command not found: ${esc(name)}. Type ${o('help')}`); return; }
    const res = c.f(arg);
    if(res) print(res);
  });
  inp.addEventListener('keydown', e => {
    if(e.key==='ArrowUp'){ e.preventDefault(); if(hi>0){ hi--; inp.value = hist[hi]; } }
    else if(e.key==='ArrowDown'){ e.preventDefault(); if(hi<hist.length-1){ hi++; inp.value = hist[hi]; } else { hi = hist.length; inp.value = ''; } }
    else if(e.key==='Tab'){ e.preventDefault(); const v = inp.value.toLowerCase(); if(v && !v.includes(' ')){ const hit = Object.keys(C).find(k => k.startsWith(v) && !C[k].hide); if(hit) inp.value = hit; } }
    else if(e.key==='l' && e.ctrlKey){ e.preventDefault(); out.innerHTML = ''; }
  });
  body.addEventListener('click', e => { if(!matchMedia('(pointer: coarse)').matches && !e.target.closest('a') && !getSelection().toString()) inp.focus({preventScroll:true}); });
}

/* ---------- GitHub profile (static; no GitHub API request) ---------- */
(function showGitHubProfile(){
  const box = $('#repos');
  const url = getProfileLinks().github;
  box.innerHTML = url
    ? `<a class="card repo reveal in" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><h3>GitHub profile</h3><p>Browse my projects and technical work.</p><div class="foot"><span>${esc(GITHUB_USERNAME)}</span></div></a>`
    : '<div class="notice" style="grid-column:1/-1">GitHub profile link unavailable.</div>';
})();
/* ---------- theme ---------- */
(function theme(){
  const root = document.documentElement, btn = $('#themeBtn');
  const saved = safe(() => localStorage.getItem('theme'));
  const apply = (t, persist) => { root.dataset.theme = t; $('#themeIcon').innerHTML = ICONS[t==='dark'?'sun':'moon']; $('meta[name=theme-color]').content = t==='dark'?'#070b17':'#f4f6fc'; if(persist) safe(() => localStorage.setItem('theme',t)); window.dispatchEvent(new Event('themechange')); };
  const mq = matchMedia('(prefers-color-scheme: light)');
  apply(saved || (mq.matches ? 'light' : 'dark'));
  // follow the device setting live, unless the visitor picked a theme manually
  mq.addEventListener?.('change', e => { if(!safe(() => localStorage.getItem('theme'))) apply(e.matches ? 'light' : 'dark'); });
  btn.addEventListener('click', () => apply(root.dataset.theme==='dark' ? 'light' : 'dark', true));
  window.toggleTheme = () => btn.click();
})();

/* ---------- nav, reveal, active link ---------- */
(function ui(){
  const nav = $('#nav'), burger = $('#burger');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
  const rv = $$('.reveal');
  if(reduce || !('IntersectionObserver' in window)){ rv.forEach(e => e.classList.add('in')); }
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.12});
    rv.forEach((e,i) => { e.style.transitionDelay = (i%3)*70 + 'ms'; io.observe(e); });
  }
  if('IntersectionObserver' in window){
    const links = {}; $$('#navLinks a').forEach(a => links[a.dataset.s] = a);
    const so = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ Object.values(links).forEach(l => l.classList.remove('active')); links[e.target.id]?.classList.add('active'); } }), {rootMargin:'-45% 0px -50% 0px'});
    $$('main section').forEach(s => so.observe(s));
  }
})();

/* ---------- hero network canvas ---------- */
(function netBg(){
  const cv = $('#netcanvas'), ctx = cv.getContext('2d'); let w,h,pts=[],col,raf,vis=true,t0=0;
  const colors = () => { const s = getComputedStyle(document.documentElement); col = {a:s.getPropertyValue('--cyan').trim(), b:s.getPropertyValue('--violet').trim(), line:s.getPropertyValue('--muted').trim()}; if(document.documentElement.dataset.theme==='light'){ col.a='#0891b2'; col.b='#6d28d9'; } };
  function size(){
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio||1,2); w = r.width; h = r.height; cv.width = w*d; cv.height = h*d; ctx.setTransform(d,0,0,d,0,0);
    const n = Math.max(18, Math.min(60, Math.floor(w*h/22000)));
    pts = Array.from({length:n}, () => ({x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25, p:Math.random()*6.28, hub:Math.random()<.18}));
  }
  function draw(t){
    ctx.clearRect(0,0,w,h);
    const max = 150;
    ctx.lineWidth = 1;
    for(let i=0;i<pts.length;i++){
      const a = pts[i];
      for(let j=i+1;j<pts.length;j++){
        const b = pts[j], dx=a.x-b.x, dy=a.y-b.y, d=Math.hypot(dx,dy);
        if(d<max){ ctx.globalAlpha = (1-d/max)*.35; ctx.strokeStyle = col.line; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
      }
    }
    for(const p of pts){
      const pulse = .5 + .5*Math.sin(t/700 + p.p), r = p.hub ? 3.2 + pulse*2.2 : 1.8 + pulse*.8;
      ctx.globalAlpha = p.hub ? .25 + pulse*.4 : .55; ctx.fillStyle = p.hub ? col.b : col.a;
      ctx.beginPath(); ctx.arc(p.x,p.y,r,0,6.283); ctx.fill();
      if(p.hub){ ctx.globalAlpha = .12*(1-pulse); ctx.beginPath(); ctx.arc(p.x,p.y,r+10*pulse,0,6.283); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }
  function step(t){
    if(!vis || document.hidden){ raf = null; return; }
    for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1; }
    draw(t); raf = requestAnimationFrame(step);
  }
  const start = () => { if(!raf && !reduce) raf = requestAnimationFrame(step); };
  colors(); size(); draw(0);
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(() => { size(); draw(0); }, 120); }, {passive:true});
  window.addEventListener('themechange', () => { colors(); draw(0); });
  document.addEventListener('visibilitychange', start);
  if('IntersectionObserver' in window) new IntersectionObserver(e => { vis = e[0].isIntersecting; start(); }).observe($('#home'));
  start();
})();

/* ---------- command palette ---------- */
(function palette(){
  const pal = $('#pal'), inp = $('#palIn'), list = $('#palList'); let items = [], sel = 0, last = null;
  const go = id => () => { document.getElementById(id).scrollIntoView({behavior: reduce?'auto':'smooth'}); };
  const cmds = [
    ...SECTIONS.map(([id,l]) => ({t:`Go to ${l}`, k:'section', f:go(id)})),
    {t:'Toggle light / dark theme', k:'action', f:() => window.toggleTheme()},
    {t:'Download CV', k:'action', f:() => $('#cvBtn').click()},
    {t:'Open LinkedIn', k:'link', f:() => { const url=getProfileLinks().linkedin; if(url) window.open(url,'_blank','noopener,noreferrer'); }},
    {t:'Open GitHub', k:'link', f:() => { const url=getProfileLinks().github; if(url) window.open(url,'_blank','noopener,noreferrer'); }}
  ];
  function render(){
    const q = inp.value.trim().toLowerCase();
    items = cmds.filter(c => c.t.toLowerCase().includes(q)); sel = Math.min(sel, Math.max(items.length-1,0));
    list.innerHTML = items.length ? items.map((c,i) => `<li id="palette-option-${i}" role="option" class="${i===sel?'sel':''}" data-i="${i}" aria-selected="${i===sel}">${esc(c.t)}<small>${esc(c.k)}</small></li>`).join('') : '<li class="empty-option">No matches</li>';
    inp.setAttribute('aria-activedescendant', items.length ? `palette-option-${sel}` : '');
    $('.sel',list)?.scrollIntoView({block:'nearest'});
  }
  function open(){ last = document.activeElement; pal.classList.add('open'); inp.setAttribute('aria-expanded','true'); inp.value=''; sel=0; render(); inp.focus(); }
  function close(){ pal.classList.remove('open'); inp.setAttribute('aria-expanded','false'); inp.removeAttribute('aria-activedescendant'); last?.focus?.(); }
  function run(i){ const c = items[i]; if(!c) return; close(); setTimeout(c.f, 30); }
  $('#palBtn').addEventListener('click', open);
  pal.addEventListener('click', e => { if(e.target===pal) close(); });
  list.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if(li) run(+li.dataset.i); });
  inp.addEventListener('input', () => { sel = 0; render(); });
  document.addEventListener('keydown', e => {
    if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); pal.classList.contains('open') ? close() : open(); return; }
    if(!pal.classList.contains('open')) return;
    if(e.key==='Escape'){ close(); }
    else if(e.key==='ArrowDown'){ e.preventDefault(); sel = (sel+1)%Math.max(items.length,1); render(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); sel = (sel-1+items.length)%Math.max(items.length,1); render(); }
    else if(e.key==='Enter'){ e.preventDefault(); run(sel); }
    else if(e.key==='Tab'){ e.preventDefault(); inp.focus(); }
  });
})();
  // Fetch after the fallback/cache has rendered; a valid response becomes the next
  // visit's first paint. This avoids holding the whole page behind Apps Script.
  if (window.PortfolioDataApi) {
    window.PortfolioDataApi.load().then(remote => {
      const normalized = normalizeRemote(remote);
      if (!normalized) return;
      try { localStorage.setItem(DATA_CACHE_KEY, JSON.stringify({savedAt:Date.now(),data:normalized})); }
      catch (_error) { /* The live read still succeeds when browser storage is unavailable. */ }
    }).catch(() => {});
  }
})(); // render immediately, refresh the short-lived data cache in the background




