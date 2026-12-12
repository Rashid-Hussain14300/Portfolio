(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const state = {
    roleIndex: 0,
    roles: [
      "Senior .NET & Oracle NetSuite Reporting Developer",
      "SuiteScript 2.x / 2.0 / 2.1 • SuiteQL • Suitelets",
      "Telerik Grid • Customized Popup • ERP Dashboard Specialist"
    ]
  };

  const header = $("#siteHeader");
  const progress = $("#pageProgress");
  const backToTop = $("#backToTop");
  const role = $("#heroRole");
  const year = $("#year");

  if (year) year.textContent = new Date().getFullYear();

  const updateScrollUI = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const percent = max > 0 ? (root.scrollTop / max) * 100 : 0;

    if (progress) progress.style.width = `${percent}%`;
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 520);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Professional rotating role text with a subtle fade.
  if (role) {
    setInterval(() => {
      role.animate(
        [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(6px)" }],
        { duration: 220, fill: "forwards" }
      ).finished.then(() => {
        state.roleIndex = (state.roleIndex + 1) % state.roles.length;
        role.textContent = state.roles[state.roleIndex];

        role.animate(
          [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 260, fill: "forwards" }
        );
      });
    }, 2800);
  }

  // Scroll reveal.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  $$(".reveal").forEach(el => revealObserver.observe(el));

  // Highlight active nav item while scrolling.
  const sections = $$("main section[id]");
  const navLinks = $$("#mainNav .nav-link");

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { threshold: 0.32 });

  sections.forEach(section => navObserver.observe(section));

  // Close Bootstrap mobile navbar after selecting a link.
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const nav = $("#mainNav");
      const instance = bootstrap.Collapse.getInstance(nav);
      if (instance) instance.hide();
    });
  });

  // Bootstrap modal-based project preview.
  const modalEl = $("#projectModal");
  const modalImage = $("#projectModalImage");
  const projectModal = modalEl ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;

  $$("[data-preview]").forEach(button => {
    button.addEventListener("click", () => {
      const src = button.dataset.preview;
      const sourceImage = $("img", button);
      if (!src || !modalImage || !projectModal) return;

      modalImage.src = src;
      modalImage.alt = sourceImage?.alt || "Project preview";
      projectModal.show();
    });
  });

  if (modalEl && modalImage) {
    modalEl.addEventListener("hidden.bs.modal", () => {
      modalImage.src = "";
    });
  }

  // Image error diagnostics: keeps broken assets visually obvious during testing.
  $$("img").forEach(img => {
    img.addEventListener("error", () => {
      img.classList.add("image-error");
      console.error("Image failed to load:", img.getAttribute("src"));
    });
  });
})();

(()=>{const input=document.querySelector('#workSearch'),buttons=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('.work-card[data-category]')];let category='All';function update(){let count=0;cards.forEach(c=>{c.hidden=!( (category==='All'||c.dataset.category===category)&&c.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));if(!c.hidden)count++});document.querySelector('#noWork').hidden=!!count;}input.addEventListener('input',update);buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update()}));})();




// ===== Interactive NetSuite Technology Galaxy =====
(() => {
  const section = document.querySelector('#skills.skills-galaxy-section');
  const stage = document.querySelector('#skillsGalaxy');
  if (!section || !stage) return;

  const nameEl = document.querySelector('#galaxySkillName');
  const descEl = document.querySelector('#galaxySkillDesc');
  const categoryEl = document.querySelector('#galaxySkillCategory');
  const focusEl = document.querySelector('#galaxySkillFocus');
  const useEl = document.querySelector('#galaxySkillUse');
  const levelEl = document.querySelector('#galaxySkillLevel');
  const hintEl = document.querySelector('#galaxyHint');
  const pauseBtn = document.querySelector('#galaxyPauseBtn');
  const playBtn = document.querySelector('#galaxyPlayBtn');
  const selectedIconEl = document.querySelector('#galaxySelectedIcon');

  const skills = [
    { orbit: 1, label: 'NS',  icon: 'images/skill-netsuite.svg',   name: 'SuiteScript 2.1',          category: 'ERP Core',            focus: 'Automation',              use: 'Suitelets, User Events, Client Scripts', level: 'Advanced',     color: '#5eead4', desc: 'Custom business logic, automation and tailored NetSuite solutions using SuiteScript 2.x for real enterprise workflows.' },
    { orbit: 1, label: 'SQL', icon: 'images/skill-sqlserver.png',  name: 'SuiteQL',                   category: 'ERP Core',            focus: 'Reporting',               use: 'Custom queries, datasets, analytics',    level: 'Advanced',     color: '#a78bfa', desc: 'Fast and flexible reporting queries for dashboards, KPIs, analyzers and highly optimized NetSuite data extraction.' },
    { orbit: 1, label: 'JS',  icon: 'images/skill-javascript.png', name: 'Suitelet',                  category: 'ERP Core',            focus: 'Applications',            use: 'Custom forms, portals, tools',            level: 'Advanced',     color: '#f472b6', desc: 'Interactive Suitelet applications for data entry, dashboards, popup tools, imports and enhanced user experiences.' },
    { orbit: 1, label: 'MR',  icon: 'images/skill-dotnet.png',     name: 'Map / Reduce',              category: 'ERP Core',            focus: 'Processing',              use: 'Batch jobs, heavy processing',            level: 'Advanced',     color: '#fb7185', desc: 'Scalable Map/Reduce processing for large volume tasks, background operations and performance-conscious ERP automation.' },
    { orbit: 1, label: 'API', icon: 'images/skill-html5.png',      name: 'RESTlet / API',             category: 'ERP Core',            focus: 'Integration',             use: 'External systems, APIs',                  level: 'Advanced',     color: '#38bdf8', desc: 'Structured API connectivity between NetSuite and external platforms for automation, sync and system integration.' },
    { orbit: 1, label: 'PDF', icon: 'images/skill-visualstudio.png',name:'Advanced PDF / HTML',       category: 'ERP Core',            focus: 'Documents',               use: 'Print formats, reports, forms',           level: 'Advanced',     color: '#f59e0b', desc: 'Professional PDF and HTML outputs for business-ready print formats, reports, transactional documents and approvals.' },

    { orbit: 2, label: 'JS',  icon: 'images/skill-javascript.png', name: 'JavaScript',                category: 'Reporting & UI',      focus: 'Frontend',                use: 'Interactivity, behavior, UX',             level: 'Advanced',     color: '#facc15', desc: 'Dynamic UI behavior, business interaction logic and rich frontend functionality across portfolio and enterprise projects.' },
    { orbit: 2, label: 'H5',  icon: 'images/skill-html5.png',      name: 'HTML5',                     category: 'Reporting & UI',      focus: 'Markup',                  use: 'Responsive structure, UI layout',         level: 'Advanced',     color: '#fb923c', desc: 'Clean semantic structures for responsive business interfaces, dashboards and professional portfolio presentation.' },
    { orbit: 2, label: 'CSS', icon: 'images/demo-1.webp',          name: 'CSS3',                      category: 'Reporting & UI',      focus: 'Design',                  use: 'Responsive design, animation',            level: 'Advanced',     color: '#60a5fa', desc: 'Professional styling systems, component design, animations and responsive layouts for modern business-facing experiences.' },
    { orbit: 2, label: 'KUI', icon: 'images/demo-2.webp',          name: 'Telerik / Kendo UI',        category: 'Reporting & UI',      focus: 'Grids & Reports',         use: 'Enterprise grids, reporting',             level: 'Advanced',     color: '#34d399', desc: 'Rich data grids, filters, grouping, exports and reporting interfaces for enterprise-grade .NET and NetSuite solutions.' },
    { orbit: 2, label: 'KPI', icon: 'images/demo-3.webp',          name: 'Dashboards & KPIs',         category: 'Reporting & UI',      focus: 'Analytics',               use: 'Cards, charts, insights',                 level: 'Advanced',     color: '#22c55e', desc: 'Business-friendly dashboards with KPIs, analyzers, charts and decision-support reporting across ERP workflows.' },
    { orbit: 2, label: 'XLS', icon: 'images/demo-4.webp',          name: 'Excel Import Tools',        category: 'Reporting & UI',      focus: 'Productivity',            use: 'Bulk import, templates, validation',      level: 'Advanced',     color: '#10b981', desc: 'Excel and CSV import solutions with preview, progress tracking and validation to streamline routine business operations.' },

    { orbit: 3, label: 'NET', icon: 'images/skill-dotnet.png',     name: '.NET Core',                 category: 'Tools & Integration', focus: 'Application Development', use: 'Business apps, APIs, services',           level: 'Advanced',     color: '#8b5cf6', desc: 'Robust .NET development for enterprise applications, internal tools, business systems and extensible architectures.' },
    { orbit: 3, label: 'C#',  icon: 'images/skill-csharp.png',     name: 'C#',                        category: 'Tools & Integration', focus: 'Backend Logic',            use: 'Business logic, services, modules',       level: 'Advanced',     color: '#c084fc', desc: 'Core backend development for structured business logic, system integrations and high-utility enterprise features.' },
    { orbit: 3, label: 'DB',  icon: 'images/skill-sqlserver.png',  name: 'SQL Server',                category: 'Tools & Integration', focus: 'Data Layer',                use: 'Queries, reports, storage',               level: 'Advanced',     color: '#f87171', desc: 'Reliable relational database design, reporting queries and business data handling for enterprise applications.' },
    { orbit: 3, label: 'GH',  icon: 'images/demo-5.webp',          name: 'GitHub',                    category: 'Tools & Integration', focus: 'Version Control',           use: 'Code management, collaboration',          level: 'Professional', color: '#e5e7eb', desc: 'Source control and project collaboration practices for maintainable, versioned and team-friendly development.' },
    { orbit: 3, label: 'AI',  icon: 'images/demo-6.webp',          name: 'AI Integration',            category: 'Tools & Integration', focus: 'Emerging Tech',             use: 'Automation, assistants, workflow ideas',  level: 'Professional', color: '#60a5fa', desc: 'Practical exploration of AI-assisted workflows and smart automation opportunities relevant to ERP productivity.' },
    { orbit: 3, label: 'INT', icon: 'images/demo-7.webp',          name: 'REST / Integration Design', category: 'Tools & Integration', focus: 'Systems',                   use: 'Bridges, sync, external connectivity',    level: 'Advanced',     color: '#5eead4', desc: 'Structured integration thinking for linking NetSuite and custom systems into efficient business processes.' }
  ];

  function buildStars() {
    const stars = document.querySelector('#galaxyStars');
    if (!stars || stars.childElementCount) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 85; i++) {
      const dot = document.createElement('span');
      dot.className = 'galaxy-star';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      const size = Math.random() > 0.85 ? 3 : 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.opacity = `${0.2 + Math.random() * 0.7}`;
      frag.appendChild(dot);
    }
    stars.appendChild(frag);
  }

  function setSelectedIcon(skill) {
    if (!selectedIconEl) return;
    selectedIconEl.innerHTML = '';
    const img = document.createElement('img');
    img.src = skill.icon;
    img.alt = `${skill.name} icon`;
    img.onerror = () => {
      selectedIconEl.innerHTML = `<span class="galaxy-fallback" style="color:${skill.color}">${skill.label}</span>`;
    };
    selectedIconEl.appendChild(img);
  }

  function updatePanel(skill, node) {
    if (nameEl) nameEl.textContent = skill.name;
    if (descEl) descEl.textContent = skill.desc;
    if (categoryEl) categoryEl.textContent = skill.category;
    if (focusEl) focusEl.textContent = skill.focus;
    if (useEl) useEl.textContent = skill.use;
    if (levelEl) levelEl.textContent = skill.level;
    if (hintEl) hintEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles me-2"></i>Auto rotating galaxy • hover to stop • ${skill.name}`;
    setSelectedIcon(skill);
    document.querySelectorAll('.galaxy-skill-node').forEach(n => n.classList.remove('is-active'));
    if (node) node.classList.add('is-active');
  }

  function createNode(skill) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'galaxy-skill-node';
    btn.style.setProperty('--node-color', skill.color);
    btn.setAttribute('aria-label', skill.name);

    const img = document.createElement('img');
    img.src = skill.icon;
    img.alt = skill.name;
    img.onerror = () => {
      img.remove();
      const fallback = document.createElement('span');
      fallback.className = 'galaxy-fallback';
      fallback.textContent = skill.label;
      fallback.style.color = skill.color;
      btn.appendChild(fallback);
    };
    btn.appendChild(img);

    btn.addEventListener('mouseenter', () => updatePanel(skill, btn));
    btn.addEventListener('focus', () => updatePanel(skill, btn));
    btn.addEventListener('click', () => updatePanel(skill, btn));
    return btn;
  }

  function buildNodes() {
    const rings = {
      1: stage.querySelector('.ring-1'),
      2: stage.querySelector('.ring-2'),
      3: stage.querySelector('.ring-3')
    };

    Object.values(rings).forEach(ring => {
      if (ring) ring.querySelectorAll('.galaxy-node-shell').forEach(el => el.remove());
    });

    [1,2,3].forEach(orbitNo => {
      const list = skills.filter(item => item.orbit === orbitNo);
      const ring = rings[orbitNo];
      if (!ring) return;
      list.forEach((skill, idx) => {
        const shell = document.createElement('div');
        shell.className = 'galaxy-node-shell';
        shell.style.setProperty('--angle', `${(360 / list.length) * idx - 90}deg`);
        shell.appendChild(createNode(skill));
        ring.appendChild(shell);
      });
    });

    const firstSkill = skills[0];
    const firstNode = stage.querySelector('.galaxy-skill-node');
    if (firstSkill && firstNode) updatePanel(firstSkill, firstNode);
  }

  function pauseGalaxy() { section.classList.add('paused'); }
  function playGalaxy() { section.classList.remove('paused'); }

  stage.addEventListener('mouseenter', pauseGalaxy);
  stage.addEventListener('mouseleave', playGalaxy);
  stage.addEventListener('focusin', pauseGalaxy);
  stage.addEventListener('focusout', (e) => {
    if (!stage.contains(e.relatedTarget)) playGalaxy();
  });

  if (pauseBtn) pauseBtn.addEventListener('click', pauseGalaxy);
  if (playBtn) playBtn.addEventListener('click', playGalaxy);

  buildStars();
  buildNodes();
})();


// ===== Missing image placeholders =====
(() => {
  const iconMap = {
    'profile': 'fa-solid fa-user-tie',
    'dashboard': 'fa-solid fa-chart-line',
    'report': 'fa-solid fa-chart-pie',
    'invoice': 'fa-solid fa-file-invoice-dollar',
    'login': 'fa-solid fa-right-to-bracket',
    'pdf': 'fa-solid fa-file-pdf',
    'data': 'fa-solid fa-database',
    'project': 'fa-solid fa-briefcase',
    'default': 'fa-solid fa-image'
  };

  function pickIcon(text) {
    const t = text.toLowerCase();
    for (const key of Object.keys(iconMap)) {
      if (key !== 'default' && t.includes(key)) return iconMap[key];
    }
    return iconMap.default;
  }

  function renderPlaceholder(img) {
    if (!img || img.dataset.placeholderReady === '1') return;
    const text = img.getAttribute('alt') || 'Project preview';
    const wrapper = document.createElement('div');
    wrapper.className = 'placeholder-badge';
    wrapper.innerHTML = `<i class="${pickIcon(text)}"></i><strong>${text}</strong><span>Preview asset not supplied, so a clean professional placeholder is shown here.</span>`;

    const host = img.closest('.project-shot, .gallery-shot, .about-portrait, .skill-card, .hero-showcase');
    if (img.closest('.skill-card')) {
      const skillCard = img.closest('.skill-card');
      const badge = document.createElement('div');
      badge.className = 'skill-placeholder';
      badge.style.cssText = 'width:48px;height:48px;border-radius:12px;display:grid;place-items:center;background:rgba(94,234,212,.12);color:#5eead4;font-weight:800;font-size:12px;border:1px solid rgba(94,234,212,.3)';
      badge.textContent = (text.match(/[A-Z0-9#+.]+/g)?.join('').slice(0,4) || text.slice(0,2)).toUpperCase();
      img.replaceWith(badge);
      img.dataset.placeholderReady = '1';
      return;
    }

    if (host) {
      host.innerHTML = '';
      host.appendChild(wrapper);
      if (host.classList.contains('about-portrait')) {
        wrapper.innerHTML = `<i class="fa-solid fa-user-tie"></i><strong>Rashid Hussain</strong><span>Profile image placeholder</span>`;
      }
      img.dataset.placeholderReady = '1';
    }
  }

  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => renderPlaceholder(img));
  });
})();
