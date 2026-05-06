// ─── NAV ──────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });

  const target = document.getElementById('page-' + pageId);

  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.classList.remove('open');
}

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    navigate(a.dataset.page);
  });
});

// ─── RENDER APPS ──────────────────────────────────
function renderApps() {
  const grid = document.getElementById('appGrid');

  grid.innerHTML = APPS.map(app => `
    <div class="app-card" onclick="openModal('${app.id}')">
      <div class="app-card-thumb">
        <div class="thumb-glow"></div>
        <div class="app-icon-large">
          ${
            app.icon && app.icon.includes('.')
              ? `<img src="${app.icon}" alt="${app.name} icon" class="app-icon-img">`
              : app.icon
          }
        </div>
      </div>

      <div class="app-card-body">
        <div class="app-card-name">${app.name}</div>
        <div class="app-card-desc">${app.tagline}</div>

        <div class="app-card-footer">
          <span class="app-badge">${app.badge}</span>
          <span class="app-card-arrow">→</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── MODAL ────────────────────────────────────────
const overlay = document.getElementById('modalOverlay');

function openModal(appId) {
  const app = APPS.find(a => a.id === appId);
  if (!app) return;

  const modalIcon = document.getElementById('modalIcon');

  modalIcon.innerHTML = app.icon && app.icon.includes('.')
    ? `<img src="${app.icon}" alt="${app.name} icon" class="modal-icon-img">`
    : app.icon;

  document.getElementById('modalName').textContent = app.name;
  document.getElementById('modalTagline').textContent = app.tagline;

  // Meta row
  document.getElementById('modalMeta').innerHTML = [
    { label: 'Version',  val: app.version },
    { label: 'Size',     val: app.size },
    { label: 'Requires', val: app.minSdk },
    { label: 'Updated',  val: app.updated },
  ].map(m => `
    <div class="meta-item">
      <span class="meta-label">${m.label}</span>
      <span class="meta-val">${m.val}</span>
    </div>
  `).join('');

  // Screenshots
  document.getElementById('modalScreenshots').innerHTML = app.screenshots.map(ss => `
    <div class="screenshot">
      ${
        ss.image
          ? `<img src="${ss.image}" alt="${ss.label}">`
          : `<span class="ss-placeholder">${ss.emoji}</span>`
      }
      <span>${ss.label}</span>
    </div>
  `).join('');

  // Features
  document.getElementById('modalFeatures').innerHTML = app.features.map(f =>
    `<div class="feature-item">${f}</div>`
  ).join('');

  // Download button
  const btn = document.getElementById('modalDownload');

  btn.href = app.downloadUrl;
  btn.textContent = '';

  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
    Download APK (${app.size})
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

overlay.addEventListener('click', e => {
  if (e.target === overlay) closeModal();
});

document.getElementById('modalCloseBtn').addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── RENDER SKILLS ────────────────────────────────
function renderSkills() {
  const grid = document.getElementById('skillsGrid');

  grid.innerHTML = SKILLS.map(skill => `
    <div class="skill-card">
      <div class="skill-card-header">
        <div class="skill-card-icon">${skill.icon}</div>
        <div class="skill-card-title">${skill.category}</div>
      </div>

      ${
        skill.bars
          ? skill.bars.map(b => `
              <div class="skill-bar-item">
                <div class="skill-bar-header">
                  <span>${b.name}</span>
                  <span>${b.level}%</span>
                </div>

                <div class="skill-bar-track">
                  <div class="skill-bar-fill" data-level="${b.level}" style="width:0%"></div>
                </div>
              </div>
            `).join('')
          : ''
      }

      ${
        skill.tags
          ? `<div class="tag-cloud">
              ${skill.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>`
          : ''
      }
    </div>
  `).join('');

  animateSkillBars();
}

function animateSkillBars() {
  setTimeout(() => {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.level + '%';
    });
  }, 100);
}

// ─── RENDER ABOUT ─────────────────────────────────
function renderAbout() {
  document.getElementById('aboutName').textContent = PROFILE.name;
  document.getElementById('aboutRole').textContent = PROFILE.role;
  document.getElementById('aboutBio').textContent = PROFILE.bio;
  document.getElementById('aboutLocation').textContent = '📍 ' + PROFILE.location;

  // Links
  document.getElementById('aboutGithub').href = PROFILE.github;
  document.getElementById('aboutEmail').href = 'mailto:' + PROFILE.email;
  document.getElementById('aboutLinkedin').href = PROFILE.linkedin;

  // Timeline
  const tl = document.getElementById('timeline');

  tl.innerHTML = PROFILE.timeline.map(t => `
    <div class="timeline-item">
      <div class="timeline-year">${t.year}</div>

      <div class="timeline-body">
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
      </div>
    </div>
  `).join('');
}

// ─── RENDER CONTACT ───────────────────────────────
function renderContact() {
  document.getElementById('contactEmail').textContent = PROFILE.email;
  document.getElementById('contactEmailLink').href = 'mailto:' + PROFILE.email;

  document.getElementById('contactGithub').textContent = PROFILE.github.replace('https://', '');
  document.getElementById('contactGithubLink').href = PROFILE.github;

  document.getElementById('contactLinkedin').textContent = PROFILE.linkedin.replace('https://', '');
  document.getElementById('contactLinkedinLink').href = PROFILE.linkedin;
}


// ─── INIT ─────────────────────────────────────────
renderApps();
renderSkills();
renderAbout();
renderContact();

// Re-animate skill bars when navigating to skills page
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    if (a.dataset.page === 'skills') {
      setTimeout(animateSkillBars, 400);
    }
  });
});