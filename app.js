// SRNMC Smart Alumni Management Portal v3.0
// Premium SaaS Edition

/***********************************
 * 1. APPLICATION DATA & GLOBALS   *
 ***********************************/
const appData = {
  organizationInfo: {
    name: "Sri S. Ramaswamy Naidu Memorial College(AUTONOMOUS)",
    shortName: "SRNMC",
    address: "Sattur, Virudhunagar - 626203, Tamil Nadu, India",
    upiId: "dharanikaviya0607@okhdfcbank"
  },
  adminCredentials: {
    email: "saivicky8072@gmail.com",
    password: "Vignesh2005",
    displayName: "Administrator",
    role: "admin"
  },
  alumniCredentials: [
    { email: "saivicky8072@gmail.com", password: "Vignesh2005", name: "Krishna Ram B", id: 1, role: "alumni", dept: "CS", year: "2024", city: "Chennai", skills: ["Python", "Machine Learning"], company: "TCS", photo: "", gender: "male" },
    { email: "saivicky8072@gmail.com", password: "Vignesh2005", name: "Mani P", id: 2, role: "alumni", dept: "IT", year: "2023", city: "Coimbatore", skills: ["Java", "Cloud"], company: "Infosys", photo: "", gender: "male" },
    { email: "saivicky8072@gmail.com", password: "Vignesh2005", name: "Babu Prasanth N", id: 3, role: "alumni", dept: "CS", year: "2024", city: "Bangalore", skills: ["React", "Node.js"], company: "Wipro", photo: "", gender: "male" },
    { email: "saivicky8072@gmail.com", password: "Vignesh2005", name: "Vignesh N", id: 4, role: "alumni", dept: "ECE", year: "2022", city: "Chennai", skills: ["Embedded", "IoT"], company: "Bosch", photo: "", gender: "male" },
    { email: "saivicky8072@gmail.com", password: "Vignesh2005", name: "Aravind Ram", id: 5, role: "alumni", dept: "Mech", year: "2023", city: "Madurai", skills: ["AutoCAD", "Design"], company: "L&T", photo: "", gender: "male" }
  ],
  sampleJobs: [
    { id: "job1", title: "Junior Software Developer", company: "Tech Solutions Ltd", location: "Chennai", salary: "₹3-6 LPA", deadline: "2025-10-30", description: "Join our dynamic team as a Junior Software Developer.", requirements: "B.Tech/M.Tech in CS, Java/Python", status: "active", type: "Full-time" },
    { id: "job2", title: "Web Developer Intern", company: "Digital Innovations", location: "Coimbatore", salary: "₹15k-25k/month", deadline: "2025-10-15", description: "Great opportunity for fresh graduates.", requirements: "HTML, CSS, JavaScript, React", status: "active", type: "Internship" },
    { id: "job3", title: "Data Analyst", company: "Analytics Pro", location: "Bangalore", salary: "₹5-8 LPA", deadline: "2025-11-20", description: "Analyze large datasets and build dashboards.", requirements: "SQL, Python, Tableau", status: "active", type: "Full-time" }
  ],
  sampleEvents: [
    { id: "event1", title: "Annual Alumni Meet 2025", date: "2025-12-25", time: "10:00 AM", venue: "SRNMC Main Auditorium", capacity: 300, registered: 156, description: "Networking, cultural programs, and career sessions.", category: "Reunion" },
    { id: "event2", title: "YUVA-Techfest' 25", date: "2025-09-27", time: "09:00 AM", venue: "Thanam Hall", capacity: 500, registered: 234, description: "Technical festival with competitions.", category: "Technical" },
    { id: "event3", title: "Career Guidance Workshop", date: "2025-10-15", time: "02:00 PM", venue: "Conference Hall", capacity: 150, registered: 89, description: "Professional development workshop.", category: "Workshop" }
  ],
  fundraisingStats: { totalDonations: 125000, averageDonation: 5000, activeCampaigns: 3, totalDonors: 25 },
  documents: [
    { id: "doc1", userId: "babu.bcom.ca@gmail.com", title: "Degree Certificate", fileName: "degree_cert.pdf", category: "Academic Certificates", status: "approved", uploadDate: "2024-09-15", size: "2.3 MB", comments: "Approved successfully" },
    { id: "doc2", userId: "krishnaram.bcom.ca@gmail.com", title: "Resume", fileName: "krishnaram_resume.pdf", category: "Resumes & CVs", status: "pending", uploadDate: "2024-09-20", size: "1.8 MB", comments: "" },
    { id: "doc3", userId: "mani.editor@gmail.com", title: "Nativity Certificate", fileName: "nativity_cert.pdf", category: "Identity Documents", status: "pending", uploadDate: "2024-09-21", size: "1.2 MB", comments: "" }
  ],
  mentors: [
    { id: "m1", name: "Dr. Rajesh Kumar", company: "Google", role: "Senior Engineer", expertise: ["AI/ML", "Python", "Research"], matchScore: 95, available: true },
    { id: "m2", name: "Priya Sharma", company: "Microsoft", role: "Product Manager", expertise: ["Product", "Strategy", "UX"], matchScore: 88, available: true },
    { id: "m3", name: "Vikram Patel", company: "Amazon", role: "Tech Lead", expertise: ["Cloud", "DevOps", "Java"], matchScore: 82, available: false },
    { id: "m4", name: "Anitha R", company: "Infosys", role: "Data Scientist", expertise: ["Data Science", "ML", "SQL"], matchScore: 91, available: true }
  ],
  achievements: [
    { id: "a1", name: "Krishna Ram B", title: "Best Paper Award at IEEE Conference", icon: "🏅", year: "2024", desc: "Research on neural networks published at IEEE ICML." },
    { id: "a2", name: "Mani P", title: "Founded EdTech Startup", icon: "🚀", year: "2023", desc: "Launched LearnSmart, an AI-powered tutoring platform." },
    { id: "a3", name: "Babu Prasanth N", title: "Google Summer of Code Scholar", icon: "🎓", year: "2024", desc: "Selected for GSoC with TensorFlow project." },
    { id: "a4", name: "Vignesh N", title: "Patent for IoT Innovation", icon: "💡", year: "2023", desc: "Filed patent for smart irrigation system." }
  ],
  alumniLocations: [
    { name: "Krishna Ram B", city: "Chennai", x: 460, y: 370, company: "TCS" },
    { name: "Mani P", city: "Coimbatore", x: 410, y: 360, company: "Infosys" },
    { name: "Babu Prasanth N", city: "Bangalore", x: 390, y: 340, company: "Wipro" },
    { name: "Vignesh N", city: "Chennai", x: 465, y: 375, company: "Bosch" },
    { name: "Aravind Ram", city: "Madurai", x: 430, y: 390, company: "L&T" }
  ],
  messages: [
    { id: 1, from: "admin", to: "all", message: "Welcome to SRNMC Alumni Connect! 🎓", timestamp: new Date(Date.now() - 3600000).toLocaleTimeString(), status: "delivered", isRead: false }
  ],
  jobApplications: []
};

let currentUser = null;
let currentRole = null;
let selectedDocument = null;
let activeChat = null;

/***********************************
 * 2. PAGE & VIEW MANAGEMENT       *
 ***********************************/
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
  const target = document.getElementById(pageId);
  if (target) { target.style.display = 'block'; target.classList.add('active'); }
  if (pageId === 'admin-dashboard-page') showView('admin-dashboard');
  else if (pageId === 'alumni-dashboard-page') showView('alumni-dashboard');
}

function showView(viewId) {
  const container = currentRole === 'admin' ? '#admin-dashboard-page' : '#alumni-dashboard-page';
  document.querySelectorAll(`${container} .view`).forEach(v => { v.classList.remove('active'); v.style.display = 'none'; });
  const target = document.querySelector(`#${viewId}-view`);
  if (target) { target.style.display = 'block'; target.classList.add('active'); }
  // Update topbar title
  const titleMap = { 'admin-dashboard': 'Dashboard', 'admin-directory': 'Alumni Directory', 'admin-documents': 'Documents', 'admin-events': 'Events', 'admin-jobs': 'Job Board', 'admin-mentorship': 'Mentorship', 'admin-achievements': 'Achievements', 'admin-map': 'Alumni Map', 'admin-fundraising': 'Fundraising', 'admin-communications': 'Communication', 'admin-ai-assistant': 'AI Assistant', 'alumni-dashboard': 'Dashboard', 'alumni-directory': 'Alumni Network', 'alumni-documents': 'My Documents', 'alumni-events': 'Events', 'alumni-jobs': 'Job Board', 'alumni-mentorship': 'Find Mentor', 'alumni-achievements': 'Achievements', 'alumni-map': 'Alumni Map', 'alumni-fundraising': 'Fundraising', 'alumni-communications': 'Communication', 'alumni-ai-assistant': 'AI Assistant' };
  const titleEl = document.getElementById(currentRole === 'admin' ? 'admin-page-title' : 'alumni-page-title');
  if (titleEl && titleMap[viewId]) titleEl.textContent = titleMap[viewId];
}

window.showPage = showPage;

/***********************************
 * 2b. ROLE SWITCH                 *
 ***********************************/
function switchRole(role) {
  document.querySelectorAll('.role-btn').forEach(b => b.classList.toggle('active', b.dataset.role === role));
  const indicator = document.querySelector('.role-indicator');
  if (indicator) { role === 'admin' ? indicator.classList.add('admin-active') : indicator.classList.remove('admin-active'); }
  document.querySelectorAll('.role-form').forEach(f => f.classList.remove('active'));
  const target = document.getElementById(role === 'admin' ? 'admin-role-form' : 'alumni-role-form');
  if (target) target.classList.add('active');
  document.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
}
window.switchRole = switchRole;

/***********************************
 * 3. UTILITIES                    *
 ***********************************/
function qs(s) { return document.querySelector(s); }
function qsa(s) { return Array.from(document.querySelectorAll(s)); }
function formatDate(d) { return new Date(d).toLocaleDateString('en-GB'); }

/* ── Password Show/Hide Toggle ── */
function togglePassword(inputId, toggleBtn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  const eyeIcon = toggleBtn.querySelector('.eye-icon');
  const eyeOffIcon = toggleBtn.querySelector('.eye-off-icon');
  if (eyeIcon) eyeIcon.classList.toggle('hidden', isHidden);
  if (eyeOffIcon) eyeOffIcon.classList.toggle('hidden', !isHidden);
}
window.togglePassword = togglePassword;

/* ── AI Avatar Generation (DiceBear) ── */
const AVATAR_STYLES = ['adventurer', 'avataaars', 'big-smile', 'lorelei', 'notionists', 'personas'];
const DEFAULT_AVATAR_STYLE = 'adventurer';

function getAvatarUrl(name, size = 128, style) {
  const seed = encodeURIComponent(name.trim());
  const avatarStyle = style || DEFAULT_AVATAR_STYLE;
  return `https://api.dicebear.com/9.x/${avatarStyle}/svg?seed=${seed}&size=${size}&radius=50`;
}

function getAvatarHTML(name, photo, cssClass, size = 128) {
  if (photo) {
    return `<div class="${cssClass}"><img src="${photo}" alt="${name}" loading="lazy"></div>`;
  }
  const url = getAvatarUrl(name, size);
  return `<div class="${cssClass} has-ai-avatar"><img src="${url}" alt="${name}" loading="lazy"></div>`;
}

function setAvatarElement(el, name, photo, size = 128) {
  if (!el) return;
  if (photo) {
    el.innerHTML = `<img src="${photo}" alt="${name}" loading="lazy">`;
  } else {
    const url = getAvatarUrl(name, size);
    el.innerHTML = `<img src="${url}" alt="${name}" loading="lazy">`;
    el.classList.add('has-ai-avatar');
  }
}

window.getAvatarUrl = getAvatarUrl;
window.getAvatarHTML = getAvatarHTML;

function generateId() { return 'id' + Date.now() + Math.random().toString(36).substr(2, 9); }
function escapeHTML(str) { return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/***********************************
 * 4. TOAST NOTIFICATIONS          *
 ***********************************/
function showToast(message, type = 'info') {
  const container = qs('#toast-container');
  if (!container) return;
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('hide'); setTimeout(() => toast.remove(), 400); }, 4000);
}

/***********************************
 * 5. MODAL SYSTEM                 *
 ***********************************/
function openModal(title, bodyHTML, footerHTML) {
  qs('#modal-title').textContent = title;
  qs('#modal-body').innerHTML = bodyHTML;
  qs('#modal-footer').innerHTML = footerHTML || '';
  qs('#modal-backdrop').classList.remove('hidden');
}
function closeModal() { qs('#modal-backdrop').classList.add('hidden'); }
window.closeModal = closeModal;
window.openModal = openModal;

/***********************************
 * 6. AUTHENTICATION               *
 ***********************************/
function initAuth() {
  const adminForm = qs('#admin-login-form');
  if (adminForm) adminForm.addEventListener('submit', e => { e.preventDefault(); handleAdminLogin(); });
  const alumniForm = qs('#alumni-login-form');
  if (alumniForm) alumniForm.addEventListener('submit', e => { e.preventDefault(); handleAlumniLogin(); });
  const adminLogout = qs('#admin-logout');
  if (adminLogout) adminLogout.addEventListener('click', e => { e.preventDefault(); logout(); });
  const alumniLogout = qs('#alumni-logout');
  if (alumniLogout) alumniLogout.addEventListener('click', e => { e.preventDefault(); logout(); });
}

function handleAdminLogin() {
  const email = qs('#admin-email').value.trim();
  const password = qs('#admin-password').value;
  if (!email || !password) { showError('admin-login-error', 'Please enter both fields.'); return; }
  if (email === appData.adminCredentials.email && password === appData.adminCredentials.password) {
    currentUser = { email, displayName: 'Administrator' }; currentRole = 'admin';
    qs('#admin-email').value = ''; qs('#admin-password').value = '';
    showPage('admin-dashboard-page'); initNavigation(); loadAdminView('admin-dashboard');
    animateChartBars(); showToast('Welcome, Administrator!', 'success');
  } else { showError('admin-login-error', 'Invalid credentials.'); }
}

function handleAlumniLogin() {
  const email = qs('#alumni-email').value.trim();
  const password = qs('#alumni-password').value;
  if (!email || !password) { showError('alumni-login-error', 'Please enter both fields.'); return; }
  const alumni = appData.alumniCredentials.find(a => a.email === email && a.password === password);
  if (alumni) {
    currentUser = alumni; currentRole = 'alumni';
    qs('#alumni-email').value = ''; qs('#alumni-password').value = '';
    const welcomeEl = qs('#alumni-welcome');
    if (welcomeEl) welcomeEl.innerHTML = `<div style="text-align:center;font-size:12px">Welcome back,<br><strong>${alumni.name}</strong></div>`;
    // Update sidebar & topbar user info with AI avatar
    setAvatarElement(qs('#alumni-sidebar-avatar'), alumni.name, alumni.photo, 72);
    setAvatarElement(qs('#alumni-topbar-avatar'), alumni.name, alumni.photo, 68);
    ['#alumni-sidebar-name', '#alumni-topbar-name'].forEach(s => { const el = qs(s); if (el) el.textContent = alumni.name; });
    const greet = qs('#alumni-dash-greeting');
    if (greet) greet.textContent = `Welcome, ${alumni.name} 👋`;
    showPage('alumni-dashboard-page'); initNavigation(); loadAlumniView('alumni-dashboard');
    showToast(`Welcome back, ${alumni.name}!`, 'success');
  } else { showError('alumni-login-error', 'Invalid credentials.'); }
}

function showError(id, msg) {
  const el = qs(`#${id}`);
  if (el) { el.textContent = msg; el.classList.remove('hidden'); setTimeout(() => el.classList.add('hidden'), 5000); }
}

function logout() {
  currentUser = null; currentRole = null; selectedDocument = null; activeChat = null;
  qsa('.menu-item').forEach(i => i.classList.remove('active'));
  qsa('form').forEach(f => { if (f.reset) f.reset(); });
  showPage('landing-page'); showToast('Signed out successfully.', 'info');
}

/***********************************
 * 7. NAVIGATION                   *
 ***********************************/
function initNavigation() {
  qsa('.menu-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      if (item.dataset.role !== currentRole || !item.dataset.view) return;
      const sidebar = item.closest('.sidebar');
      if (sidebar) sidebar.querySelectorAll('.menu-item').forEach(mi => mi.classList.remove('active'));
      item.classList.add('active');
      showView(item.dataset.view);
      if (currentRole === 'admin') loadAdminView(item.dataset.view);
      else loadAlumniView(item.dataset.view);
      // Auto-close sidebar on mobile
      if (window.innerWidth <= 768) closeMobileSidebar();
    });
  });
}

/***********************************
 * 8. ADMIN VIEWS                  *
 ***********************************/
function loadAdminView(view) {
  switch (view) {
    case 'admin-dashboard': updateAdminDashboard(); break;
    case 'admin-directory': loadAlumniDirectory(); break;
    case 'admin-documents': loadAdminDocuments(); break;
    case 'admin-events': loadAdminEvents(); break;
    case 'admin-jobs': loadAdminJobs(); break;
    case 'admin-mentorship': loadMentorship(); break;
    case 'admin-achievements': loadAchievements('admin'); break;
    case 'admin-map': loadAlumniMap('map-pins'); break;
    case 'admin-fundraising': break;
    case 'admin-communications': loadAdminCommunications(); break;
    case 'admin-ai-assistant': loadAdminAI(); break;
  }
}

function updateAdminDashboard() {
  const el = (id, val) => { const e = qs(id); if (e) e.textContent = val; };
  el('#total-alumni', appData.alumniCredentials.length);
  el('#pending-documents', appData.documents.filter(d => d.status === 'pending').length);
  el('#active-events', appData.sampleEvents.length);
  el('#total-donations', `₹${appData.fundraisingStats.totalDonations.toLocaleString()}`);
}

function animateChartBars() {
  setTimeout(() => {
    qsa('.chart-bar-fill[data-target]').forEach(bar => { bar.style.width = bar.dataset.target; });
  }, 300);
}

function loadAlumniDirectory() {
  renderDirectory('alumni-directory-grid', appData.alumniCredentials);
}

function renderDirectory(containerId, list) {
  const container = qs(`#${containerId}`);
  if (!container) return;
  container.innerHTML = list.map(a => {
    const avatarEl = getAvatarHTML(a.name, a.photo, 'alumni-avatar-large', 128);
    return `<div class="alumni-card">
      ${avatarEl}
      <div class="alumni-card-name">${a.name}</div>
      <div class="alumni-card-dept">${a.dept || 'CS'} · ${a.year || '2024'} · ${a.city || 'Chennai'}</div>
      <div style="font-size:12px;color:var(--cyan-dark);font-weight:600;margin-bottom:8px">${a.company || ''}</div>
      <div class="alumni-card-tags">${(a.skills || []).map(s => `<span class="tag">${s}</span>`).join('')}</div>
    </div>`;
  }).join('');
}

function loadAdminDocuments() { renderAdminDocumentsList(); setupDocumentFilters(); setupBulkActions(); }

function renderAdminDocumentsList() {
  const container = qs('#admin-documents-list');
  if (!container) return;
  const filterEl = qs('#document-filter');
  const filter = filterEl ? filterEl.value : 'all';
  let docs = filter === 'all' ? appData.documents : appData.documents.filter(d => d.status === filter);
  if (!docs.length) { container.innerHTML = `<div class="empty-state"><div class="empty-icon">📄</div><p>No ${filter} documents found.</p></div>`; return; }
  container.innerHTML = docs.map(doc => `
    <div class="document-item ${selectedDocument?.id === doc.id ? 'selected' : ''}" onclick="selectDocument('${doc.id}')">
      <div class="document-icon">📄</div>
      <div class="document-info">
        <div class="document-title">${doc.title}</div>
        <div class="document-meta">${doc.fileName} · ${doc.category} · ${doc.size}<br>By: ${doc.userId} · ${formatDate(doc.uploadDate)}</div>
      </div>
      <span class="status-badge status-${doc.status}">${doc.status}</span>
    </div>`).join('');
}

function selectDocument(docId) { selectedDocument = appData.documents.find(d => d.id === docId); renderAdminDocumentsList(); showDocumentDetails(); }

function showDocumentDetails() {
  const container = qs('#document-details-content');
  if (!container || !selectedDocument) { if (container) container.innerHTML = `<div class="empty-state"><div class="empty-icon">📄</div><p>Select a document to review</p></div>`; return; }
  container.innerHTML = `<div class="document-details">
    <h4 style="font-size:16px;font-weight:700;margin-bottom:16px">${selectedDocument.title}</h4>
    <div class="detail-row"><strong>File:</strong> ${selectedDocument.fileName}</div>
    <div class="detail-row"><strong>Category:</strong> ${selectedDocument.category}</div>
    <div class="detail-row"><strong>Size:</strong> ${selectedDocument.size}</div>
    <div class="detail-row"><strong>Uploaded by:</strong> ${selectedDocument.userId}</div>
    <div class="detail-row"><strong>Date:</strong> ${formatDate(selectedDocument.uploadDate)}</div>
    <div class="detail-row"><strong>Status:</strong> <span class="status-badge status-${selectedDocument.status}">${selectedDocument.status}</span></div>
    ${selectedDocument.status === 'pending' ? `
      <div style="margin-top:20px;display:flex;gap:10px">
        <button class="btn btn--success btn--sm" onclick="approveDocument('${selectedDocument.id}')">✅ Approve</button>
        <button class="btn btn--danger btn--sm" onclick="rejectDocument('${selectedDocument.id}')">❌ Reject</button>
      </div>
      <div class="form-group" style="margin-top:14px"><label class="form-label">Comments:</label><textarea class="form-control" id="doc-comments" rows="3" placeholder="Add comments...">${selectedDocument.comments}</textarea></div>
    ` : `<div class="detail-row"><strong>Comments:</strong> ${selectedDocument.comments || 'None'}</div>`}
  </div>`;
}

function approveDocument(id) {
  const doc = appData.documents.find(d => d.id === id);
  if (doc) { doc.status = 'approved'; const c = qs('#doc-comments'); doc.comments = c ? c.value || 'Approved' : 'Approved'; addMessage('admin', doc.userId, `Your document "${doc.title}" has been approved! 🎉`); renderAdminDocumentsList(); showDocumentDetails(); updateAdminDashboard(); showToast('Document approved!', 'success'); }
}

function rejectDocument(id) {
  const doc = appData.documents.find(d => d.id === id);
  if (doc) { doc.status = 'rejected'; const c = qs('#doc-comments'); doc.comments = c ? c.value || 'Rejected' : 'Rejected'; addMessage('admin', doc.userId, `Your document "${doc.title}" needs revision.`); renderAdminDocumentsList(); showDocumentDetails(); updateAdminDashboard(); showToast('Document rejected.', 'warning'); }
}

function setupDocumentFilters() { const f = qs('#document-filter'); if (f) f.addEventListener('change', renderAdminDocumentsList); }
function setupBulkActions() {
  const btn = qs('#bulk-approve-btn');
  if (btn) btn.addEventListener('click', () => {
    const pending = appData.documents.filter(d => d.status === 'pending');
    pending.forEach(d => { d.status = 'approved'; d.comments = 'Bulk approved'; addMessage('admin', d.userId, `Your document "${d.title}" approved! 🎉`); });
    renderAdminDocumentsList(); updateAdminDashboard(); showToast(`${pending.length} documents approved!`, 'success');
  });
}

function loadAdminEvents() {
  const container = qs('#admin-events-grid');
  if (!container) return;
  container.innerHTML = appData.sampleEvents.map(e => `
    <div class="event-card"><h4>${e.title}</h4>
      <p>📅 <strong>${formatDate(e.date)}</strong> at ${e.time}</p>
      <p>📍 ${e.venue}</p>
      <p>👥 ${e.registered}/${e.capacity} registered</p>
      <p style="color:var(--text-muted)">${e.description}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${(e.registered / e.capacity) * 100}%"></div></div>
      <div style="margin-top:12px"><span class="badge badge--active">${e.category}</span></div>
    </div>`).join('');
}

function loadAdminJobs() {
  const container = qs('#admin-jobs-grid');
  if (!container) return;
  container.innerHTML = appData.sampleJobs.map(j => `
    <div class="job-card"><h4>${j.title}</h4>
      <p>🏢 ${j.company}</p><p>📍 ${j.location}</p><p>💰 ${j.salary}</p><p>⏰ Deadline: ${formatDate(j.deadline)}</p>
      <p style="color:var(--text-muted);margin-top:6px">${j.description}</p>
      <div style="margin-top:12px;display:flex;gap:8px"><span class="status-badge status-${j.status}">${j.status}</span><span class="tag">${j.type}</span></div>
    </div>`).join('');
}

function loadMentorship() {
  const container = qs('#admin-mentor-grid') || qs('#alumni-mentor-grid');
  if (!container) return;
  container.innerHTML = appData.mentors.map(m => `
    <div class="mentor-card">
      <div class="mentor-match-score">${m.matchScore}% Match</div>
      <div class="mentor-header">
        ${getAvatarHTML(m.name, '', 'mentor-avatar', 104)}
        <div><div class="mentor-name">${m.name}</div><div class="mentor-company">${m.role} at ${m.company}</div></div>
      </div>
      <div class="mentor-skills">${m.expertise.map(e => `<span class="tag">${e}</span>`).join('')}</div>
      <div style="margin-top:14px">
        <button class="btn btn--${m.available ? 'primary' : 'outline'} btn--sm btn--full-width" ${m.available ? '' : 'disabled'}>${m.available ? '🤝 Request Mentorship' : 'Currently Unavailable'}</button>
      </div>
    </div>`).join('');
}

function loadAchievements(role) {
  const container = qs(`#${role}-achievements-grid`);
  if (!container) return;
  container.innerHTML = appData.achievements.map(a => `
    <div class="achievement-card">
      <div class="achievement-icon">${a.icon}</div>
      <div class="achievement-content">
        <h4>${a.title}</h4>
        <p>${a.desc}</p>
        <div class="achievement-year">🧑 ${a.name} · ${a.year}</div>
      </div>
    </div>`).join('');
}

function loadAlumniMap(pinsContainerId) {
  const container = qs(`#${pinsContainerId}`);
  if (!container) return;
  container.innerHTML = appData.alumniLocations.map((loc, i) => `
    <g class="map-pin" onmouseenter="showMapTooltip(event,'${loc.name}','${loc.city}','${loc.company}')" onmouseleave="hideMapTooltip()">
      <circle cx="${loc.x}" cy="${loc.y}" r="8" fill="rgba(6,182,212,0.3)" stroke="none"><animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.6;0.1;0.6" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="${loc.x}" cy="${loc.y}" r="5" fill="#06B6D4" stroke="#fff" stroke-width="1.5"/>
    </g>`).join('');
}

function showMapTooltip(event, name, city, company) {
  const tooltip = qs('#map-tooltip') || qs('.map-tooltip');
  if (!tooltip) return;
  tooltip.innerHTML = `<strong>${name}</strong><br>${city} · ${company}`;
  tooltip.style.display = 'block'; tooltip.style.left = (event.offsetX + 15) + 'px'; tooltip.style.top = (event.offsetY - 10) + 'px';
}
function hideMapTooltip() { const t = qs('#map-tooltip') || qs('.map-tooltip'); if (t) t.style.display = 'none'; }

function exportReport() { showToast('Report exported successfully!', 'success'); }
window.exportReport = exportReport;
window.showMapTooltip = showMapTooltip;
window.hideMapTooltip = hideMapTooltip;

/***********************************
 * 9. ALUMNI VIEWS                 *
 ***********************************/
function loadAlumniView(view) {
  switch (view) {
    case 'alumni-dashboard': updateAlumniDashboard(); break;
    case 'alumni-directory': renderDirectory('alumni-network-grid', appData.alumniCredentials); break;
    case 'alumni-documents': loadAlumniDocuments(); break;
    case 'alumni-events': loadAlumniEvents(); break;
    case 'alumni-jobs': loadAlumniJobs(); break;
    case 'alumni-mentorship': loadMentorship(); break;
    case 'alumni-achievements': loadAchievements('alumni'); break;
    case 'alumni-map': loadAlumniMap('alumni-map-pins-view'); break;
    case 'alumni-fundraising': break;
    case 'alumni-communications': loadAlumniCommunications(); break;
    case 'alumni-ai-assistant': loadAlumniAI(); break;
  }
}

function updateAlumniDashboard() {
  if (!currentUser) return;
  const userDocs = appData.documents.filter(d => d.userId === currentUser.email);
  const el = (id, val) => { const e = qs(id); if (e) e.textContent = val; };
  el('#my-documents', userDocs.length);
  el('#pending-approvals', userDocs.filter(d => d.status === 'pending').length);
  el('#upcoming-events', appData.sampleEvents.length);
  el('#job-applications', appData.jobApplications.filter(a => a.userId === currentUser.email).length);
}

function loadAlumniDocuments() { renderAlumniDocumentsList(); setupDocumentUpload(); setupAlumniDocumentFilters(); }

function renderAlumniDocumentsList() {
  const container = qs('#alumni-documents-list');
  if (!container || !currentUser) return;
  const filterEl = qs('#alumni-document-filter');
  const filter = filterEl ? filterEl.value : 'all';
  let docs = appData.documents.filter(d => d.userId === currentUser.email);
  if (filter !== 'all') docs = docs.filter(d => d.category === filter);
  if (!docs.length) { container.innerHTML = `<div class="empty-state"><div class="empty-icon">📄</div><p>No documents yet</p><p class="empty-subtitle">Upload using the form →</p></div>`; return; }
  container.innerHTML = docs.map(doc => `
    <div class="document-item">
      <div class="document-icon">📄</div>
      <div class="document-info">
        <div class="document-title">${doc.title}</div>
        <div class="document-meta">${doc.fileName} · ${doc.category} · ${doc.size}<br>Uploaded: ${formatDate(doc.uploadDate)}${doc.comments ? '<br>Comments: ' + doc.comments : ''}</div>
      </div>
      <span class="status-badge status-${doc.status}">${doc.status}</span>
    </div>`).join('');
}

function setupAlumniDocumentFilters() { const f = qs('#alumni-document-filter'); if (f) f.addEventListener('change', renderAlumniDocumentsList); }

function setupDocumentUpload() {
  const form = qs('#document-upload-form');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); handleDocumentUpload(); });
}

function handleDocumentUpload() {
  if (!currentUser) return;
  const title = qs('#document-title')?.value.trim();
  const category = qs('#document-category')?.value;
  const fileInput = qs('#document-file');
  if (!title || !category || !fileInput?.files[0]) { showToast('Please fill all fields.', 'warning'); return; }
  const file = fileInput.files[0];
  if (!['application/pdf', 'image/jpeg', 'image/jpg'].includes(file.type)) { showToast('Only PDF or JPG files.', 'error'); return; }
  if (file.size > 10 * 1024 * 1024) { showToast('File must be under 10MB.', 'error'); return; }
  showUploadProgress();
  setTimeout(() => {
    appData.documents.push({ id: generateId(), userId: currentUser.email, title, fileName: file.name, category, status: 'pending', uploadDate: new Date().toISOString().split('T')[0], size: (file.size / (1024 * 1024)).toFixed(1) + ' MB', comments: '' });
    qs('#document-upload-form').reset(); hideUploadProgress();
    renderAlumniDocumentsList(); updateAlumniDashboard();
    addMessage(currentUser.email, 'admin', `Uploaded document: "${title}"`);
    showToast('Document uploaded! Admin will review shortly.', 'success');
  }, 2000);
}

function showUploadProgress() {
  const el = qs('#upload-progress'); if (!el) return; el.classList.remove('hidden');
  let p = 0; const iv = setInterval(() => { p += 10; if (qs('#progress-fill')) qs('#progress-fill').style.width = p + '%'; if (qs('#progress-text')) qs('#progress-text').textContent = `Uploading... ${p}%`; if (p >= 100) { clearInterval(iv); if (qs('#progress-text')) qs('#progress-text').textContent = 'Complete!'; } }, 200);
}
function hideUploadProgress() { setTimeout(() => { const el = qs('#upload-progress'); if (el) el.classList.add('hidden'); if (qs('#progress-fill')) qs('#progress-fill').style.width = '0%'; }, 1000); }

function loadAlumniEvents() {
  const container = qs('#alumni-events-grid'); if (!container) return;
  container.innerHTML = appData.sampleEvents.map(e => `
    <div class="event-card"><h4>${e.title}</h4>
      <p>📅 <strong>${formatDate(e.date)}</strong> at ${e.time}</p><p>📍 ${e.venue}</p><p>👥 ${e.registered}/${e.capacity} registered</p>
      <p style="color:var(--text-muted)">${e.description}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${(e.registered / e.capacity) * 100}%"></div></div>
      <div style="margin-top:14px;display:flex;gap:8px;align-items:center">
        <button class="btn btn--primary btn--sm" onclick="registerForEvent('${e.id}')">Register Now</button>
        <span class="badge badge--active">${e.category}</span>
      </div>
    </div>`).join('');
}

function registerForEvent(eventId) {
  const e = appData.sampleEvents.find(ev => ev.id === eventId);
  if (e && e.registered < e.capacity) { e.registered++; showToast(`Registered for ${e.title}!`, 'success'); loadAlumniEvents(); }
  else showToast('Event is full.', 'warning');
}

function loadAlumniJobs() {
  const container = qs('#alumni-jobs-grid'); if (!container) return;
  container.innerHTML = appData.sampleJobs.map(j => `
    <div class="job-card"><h4>${j.title}</h4>
      <p>🏢 ${j.company}</p><p>📍 ${j.location}</p><p>💰 ${j.salary}</p><p>⏰ Deadline: ${formatDate(j.deadline)}</p>
      <p style="color:var(--text-muted);margin-top:4px">${j.description}</p>
      <p style="font-size:12px;margin-top:6px"><strong>Requirements:</strong> ${j.requirements}</p>
      <div style="margin-top:14px;display:flex;gap:8px">
        <button class="btn btn--primary btn--sm" onclick="applyForJob('${j.id}')">Apply Now</button>
        <span class="tag">${j.type}</span>
      </div>
    </div>`).join('');
}

function applyForJob(jobId) {
  if (!currentUser) return;
  const j = appData.sampleJobs.find(job => job.id === jobId);
  if (j) { appData.jobApplications.push({ id: generateId(), userId: currentUser.email, userName: currentUser.name, jobId, jobTitle: j.title, company: j.company, appliedDate: new Date().toISOString().split('T')[0], status: 'applied' }); showToast(`Applied for ${j.title}!`, 'success'); updateAlumniDashboard(); }
}

/***********************************
 * 10. COMMUNICATIONS              *
 ***********************************/
function loadAdminCommunications() { renderAdminChatList(); setupAdminChat(); }

function renderAdminChatList() {
  const container = qs('#admin-chat-list'); if (!container) return;
  container.innerHTML = appData.alumniCredentials.map(a => {
    const chatAvatar = getAvatarHTML(a.name, a.photo, 'avatar', 76);
    return `<div class="chat-list-item ${activeChat === a.email ? 'active' : ''}" onclick="selectAdminChat('${a.email}')">
      <div class="chat-user">${chatAvatar}<div class="user-info"><h4>${a.name}</h4><p class="status online">Online</p></div></div>
    </div>`;
  }).join('');
}

function selectAdminChat(email) {
  activeChat = email; renderAdminChatList();
  const user = appData.alumniCredentials.find(a => a.email === email); if (!user) return;
  const chatAvatar = getAvatarHTML(user.name, user.photo, 'avatar', 76);
  const header = qs('#current-chat-header');
  if (header) header.innerHTML = `<div class="chat-user">${chatAvatar}<div class="user-info"><h3>${user.name}</h3><span class="status online">● Online</span></div></div>`;
  renderAdminChatMessages();
  const input = qs('#admin-chat-input'); if (input) input.disabled = false;
}

function renderAdminChatMessages() {
  const container = qs('#admin-chat-messages'); if (!container) return;
  const msgs = appData.messages.filter(m => (m.from === 'admin' && m.to === activeChat) || (m.from === activeChat && m.to === 'admin') || (m.from === 'admin' && m.to === 'all'));
  container.innerHTML = msgs.map(m => `<div class="chat-message ${m.from === 'admin' ? 'sent' : 'received'}"><div class="message-content">${m.message}</div><div class="message-meta">${m.timestamp}</div></div>`).join('');
  container.scrollTop = container.scrollHeight;
}

function setupAdminChat() {
  const btn = qs('#admin-send-btn'); if (btn) btn.addEventListener('click', sendAdminMessage);
  const input = qs('#admin-chat-input'); if (input) input.addEventListener('keypress', e => { if (e.key === 'Enter') sendAdminMessage(); });
}

function sendAdminMessage() {
  const input = qs('#admin-chat-input'); if (!input) return;
  const msg = input.value.trim(); if (!msg || !activeChat) return;
  addMessage('admin', activeChat, msg); input.value = ''; renderAdminChatMessages();
}

function loadAlumniCommunications() { renderAlumniChat(); setupAlumniChat(); }

function renderAlumniChat() {
  const container = qs('#alumni-chat-messages'); if (!container || !currentUser) return;
  const msgs = appData.messages.filter(m => (m.from === 'admin' && (m.to === currentUser.email || m.to === 'all')) || (m.from === currentUser.email && m.to === 'admin'));
  container.innerHTML = msgs.map(m => `<div class="chat-message ${m.from === currentUser.email ? 'sent' : 'received'}"><div class="message-content">${m.message}</div><div class="message-meta">${m.timestamp}</div></div>`).join('');
  container.scrollTop = container.scrollHeight;
}

function setupAlumniChat() {
  const btn = qs('#alumni-send-btn'); if (btn) btn.addEventListener('click', sendAlumniMessage);
  const input = qs('#alumni-chat-input'); if (input) input.addEventListener('keypress', e => { if (e.key === 'Enter') sendAlumniMessage(); });
}

function sendAlumniMessage() {
  const input = qs('#alumni-chat-input'); if (!input || !currentUser) return;
  const msg = input.value.trim(); if (!msg) return;
  addMessage(currentUser.email, 'admin', msg); input.value = ''; renderAlumniChat();
  setTimeout(() => { const replies = ["Thank you! I'll get back to you shortly.", "Received! Let me check on that.", "Thanks for reaching out!", "Got it! I'll update you soon."]; addMessage('admin', currentUser.email, replies[Math.floor(Math.random() * replies.length)]); renderAlumniChat(); }, 2000);
}

function addMessage(from, to, message) {
  appData.messages.push({ id: Date.now(), from, to, message, timestamp: new Date().toLocaleTimeString(), status: 'delivered', isRead: false });
}

/***********************************
 * 11. AI CHATBOT ENGINE           *
 ***********************************/
const chatbotState = { alumni: { initialized: false, history: [], queryCount: 0 }, admin: { initialized: false, history: [], queryCount: 0 } };

function initSRNMCChatbot(role) {
  const state = chatbotState[role];
  const inputId = role === 'alumni' ? 'alumni-ai-input' : 'admin-ai-input';
  const sendId = role === 'alumni' ? 'alumni-ai-send' : 'admin-ai-send';
  if (!state.initialized) {
    const btn = qs(`#${sendId}`); if (btn) btn.addEventListener('click', () => submitAIMessage(role));
    const input = qs(`#${inputId}`); if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') submitAIMessage(role); });
    state.initialized = true;
  }
  const mc = qs(`#${role}-ai-messages`);
  if (mc && mc.children.length === 0) {
    const welcome = role === 'alumni' ? `Welcome${currentUser ? ', <strong>' + currentUser.name + '</strong>' : ''}! 👋 How can I assist you?` : `Administrator mode active. 🛡️ What would you like to manage?`;
    appendChatBubble(role, 'bot', welcome);
  }
}

function submitAIMessage(role) {
  const input = qs(`#${role === 'alumni' ? 'alumni-ai-input' : 'admin-ai-input'}`); if (!input) return;
  const text = input.value.trim(); if (!text) return;
  appendChatBubble(role, 'user', text); input.value = '';
  const state = chatbotState[role]; state.history.push(text.toLowerCase()); if (state.history.length > 3) state.history.shift(); state.queryCount++;
  showTyping(role);
  setTimeout(() => { hideTyping(role); appendChatBubble(role, 'bot', getResponse(role, text)); }, 900 + Math.random() * 500);
}

function appendChatBubble(role, sender, html) {
  const container = qs(`#${role}-ai-messages`); if (!container) return;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const bubble = document.createElement('div');
  bubble.className = `srnmc-bubble srnmc-bubble--${sender}`;
  bubble.innerHTML = sender === 'bot'
    ? `<div class="srnmc-bubble-avatar">🤖</div><div class="srnmc-bubble-body"><div class="srnmc-bubble-text">${html}</div><div class="srnmc-bubble-time">${time}</div></div>`
    : `<div class="srnmc-bubble-body"><div class="srnmc-bubble-text">${escapeHTML(html)}</div><div class="srnmc-bubble-time">${time}</div></div><div class="srnmc-bubble-avatar srnmc-user-avatar">${currentUser ? `<img src="${currentUser.photo || getAvatarUrl(currentUser.name, 68)}" alt="You">` : '👤'}</div>`;
  container.appendChild(bubble); container.scrollTop = container.scrollHeight;
}

function showTyping(role) { const el = qs(`#${role}-typing`); if (el) el.classList.remove('hidden'); }
function hideTyping(role) { const el = qs(`#${role}-typing`); if (el) el.classList.add('hidden'); }

function clearAIChat(role) {
  const c = qs(`#${role}-ai-messages`); if (c) c.innerHTML = '';
  chatbotState[role].history = []; chatbotState[role].queryCount = 0;
  appendChatBubble(role, 'bot', role === 'alumni' ? `Welcome back! 👋 How can I help?` : `Admin mode ready. 🛡️ What would you like to manage?`);
}

function aiQuickAction(role, action) {
  const queries = { events: 'Show upcoming events', documents: 'Show my documents', jobs: 'Show job opportunities', profile: 'Show my profile', help: 'What can you help me with?', alumni: 'List all alumni', pending: 'Show pending requests', analytics: 'Show platform analytics', broadcast: 'How to broadcast?' };
  const input = qs(`#${role === 'alumni' ? 'alumni-ai-input' : 'admin-ai-input'}`);
  if (input) { input.value = queries[action] || 'Help'; submitAIMessage(role); }
}

function getResponse(role, question) {
  const q = question.toLowerCase();
  if (role === 'alumni') {
    if (q.match(/event|meet|techfest|workshop/)) {
      const list = appData.sampleEvents.map(e => `• <strong>${e.title}</strong> — ${formatDate(e.date)} at ${e.venue}`).join('<br>');
      return `📅 Upcoming events:<br><br>${list}<br><br>Visit <strong>Events</strong> to register!`;
    }
    if (q.match(/document|upload|certificate|pdf/)) return `📄 To upload: Go to <strong>My Documents</strong> → Fill title → Select file → Click Upload.`;
    if (q.match(/job|career|salary|apply/)) {
      const list = appData.sampleJobs.filter(j => j.status === 'active').map(j => `• <strong>${j.title}</strong> at ${j.company} | ${j.salary}`).join('<br>');
      return `💼 Active jobs:<br><br>${list}<br><br>Visit <strong>Job Board</strong> to apply!`;
    }
    if (q.match(/profile|my info|name/)) return currentUser ? `👤 <strong>${currentUser.name}</strong><br>Email: ${currentUser.email}<br>Dept: ${currentUser.dept || 'CS'}<br>Year: ${currentUser.year || '2024'}` : 'Please log in first.';
    if (q.match(/mentor/)) return `🤝 Visit <strong>Find Mentor</strong> to see AI-matched mentors based on your skills!`;
    if (q.match(/help|what can|feature/)) return `🤖 I can help with:<br>📅 Events · 📄 Documents · 💼 Jobs · 🤝 Mentors · 👤 Profile · 💰 Fundraising · 💬 Contact Admin`;
    if (q.match(/donat|fundrai|upi/)) return `💰 UPI: <strong>dharanikaviya0607@okhdfcbank</strong><br>Visit <strong>Fundraising</strong> for details.`;
    if (q.match(/contact|admin|message/)) return `💬 Go to <strong>Communication</strong> to chat with administration.`;
  }
  if (role === 'admin') {
    if (q.match(/alumni|student|member|list/)) {
      const list = appData.alumniCredentials.map(a => `• ${a.name} (${a.dept || 'CS'}, ${a.year || '2024'})`).join('<br>');
      return `👥 <strong>Alumni (${appData.alumniCredentials.length})</strong><br><br>${list}`;
    }
    if (q.match(/pending|request|document|approv/)) {
      const pending = appData.documents.filter(d => d.status === 'pending');
      return pending.length ? `📋 <strong>Pending (${pending.length})</strong><br>${pending.map(d => `• ${d.title} by ${d.userId}`).join('<br>')}` : `✅ No pending requests!`;
    }
    if (q.match(/analytic|stat|overview|metric/)) return `📈 Alumni: <strong>${appData.alumniCredentials.length}</strong> · Documents: <strong>${appData.documents.length}</strong> · Events: <strong>${appData.sampleEvents.length}</strong> · Fundraising: <strong>₹${appData.fundraisingStats.totalDonations.toLocaleString()}</strong>`;
    if (q.match(/broadcast|announce/)) return `📢 Go to <strong>Communication</strong> → Select alumni → Send message.`;
    if (q.match(/event/)) { const list = appData.sampleEvents.map(e => `• ${e.title} — ${formatDate(e.date)}`).join('<br>'); return `📅 Events:<br>${list}`; }
    if (q.match(/job/)) { const list = appData.sampleJobs.map(j => `• ${j.title} at ${j.company}`).join('<br>'); return `💼 Jobs:<br>${list}`; }
    if (q.match(/help|what can|feature/)) return `🛡️ I can help with:<br>👥 Alumni · 📋 Approvals · 📈 Analytics · 📅 Events · 💼 Jobs · 📢 Broadcast · 💰 Fundraising`;
  }
  return `I'm not sure about that. Try asking about events, documents, jobs, or type <strong>help</strong> for options.`;
}

function loadAlumniAI() { initSRNMCChatbot('alumni'); }
function loadAdminAI() { initSRNMCChatbot('admin'); }

/***********************************
 * 12. GLOBAL EXPORTS              *
 ***********************************/
window.aiQuickAction = aiQuickAction;
window.clearAIChat = clearAIChat;
window.submitAIMessage = submitAIMessage;
window.selectDocument = selectDocument;
window.approveDocument = approveDocument;
window.rejectDocument = rejectDocument;
window.selectAdminChat = selectAdminChat;
window.registerForEvent = registerForEvent;
window.applyForJob = applyForJob;

/***********************************
 * 12b. MOBILE SIDEBAR TOGGLE      *
 ***********************************/
function toggleMobileSidebar() {
  const page = document.querySelector('.page.active');
  if (!page) return;
  const sidebar = page.querySelector('.sidebar');
  const overlay = page.querySelector('.sidebar-overlay');
  if (!sidebar) return;
  const isOpen = sidebar.classList.contains('mobile-open');
  if (isOpen) closeMobileSidebar();
  else openMobileSidebar();
}

function openMobileSidebar() {
  const page = document.querySelector('.page.active');
  if (!page) return;
  const sidebar = page.querySelector('.sidebar');
  const overlay = page.querySelector('.sidebar-overlay');
  if (sidebar) sidebar.classList.add('mobile-open');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  document.querySelectorAll('.sidebar.mobile-open').forEach(s => s.classList.remove('mobile-open'));
  document.querySelectorAll('.sidebar-overlay.active').forEach(o => o.classList.remove('active'));
  document.body.style.overflow = '';
}

window.toggleMobileSidebar = toggleMobileSidebar;
window.closeMobileSidebar = closeMobileSidebar;
window.openMobileSidebar = openMobileSidebar;

/***********************************
 * 13. INITIALIZATION              *
 ***********************************/
document.addEventListener('DOMContentLoaded', () => {
  showPage('landing-page');
  initAuth();
  // Search filtering
  document.addEventListener('input', e => {
    if (e.target.id === 'alumni-search-input') {
      const q = e.target.value.toLowerCase();
      const filtered = appData.alumniCredentials.filter(a => a.name.toLowerCase().includes(q));
      renderDirectory('alumni-directory-grid', filtered);
    }
    if (e.target.id === 'alumni-net-search') {
      const q = e.target.value.toLowerCase();
      const filtered = appData.alumniCredentials.filter(a => a.name.toLowerCase().includes(q));
      renderDirectory('alumni-network-grid', filtered);
    }
  });
});