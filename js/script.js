/* =========================================================
   Rahul Kumar Roy — Main Scroll Choreography & Interactivity
   Preserves 100% of verified data, EmailJS, and Supabase
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   VERIFIED PORTFOLIO DATA (Extracted from original workspace)
   --------------------------------------------------------- */

const JOURNEY_DATA = [
  {
    date: "FEB 2026 — JUL 2026",
    role: "Associate Salesforce Developer",
    meta: "Teqfocus Solutions Pvt. Ltd. · Full-Time",
    desc: "Built custom Salesforce applications using Apex, LWC, and Flow Builder to automate key sales and service workflows. Designed secure architectures with advanced approvals."
  },
  {
    date: "JUL 2025 — DEC 2025",
    role: "Google Cloud Developer Intern",
    meta: "Cloud Edge Technology · 6 Months",
    desc: "Deployed scalable cloud-native applications utilizing GCP infrastructure. Engineered optimized CI/CD pipelines that reduced production deployment times by 40%."
  },
  {
    date: "JUL 2024 — SEP 2024",
    role: "Salesforce Administrator Intern",
    meta: "Teqfocus Solutions Pvt. Ltd. · 3 Months",
    desc: "Designed Dynamic Forms and Lightning Pages coupled with declarative automations. Executed automated data migrations and security compliance updates using admin tools."
  },
  {
    date: "2021 — 2025",
    role: "Bachelor of Technology (B.Tech)",
    meta: "Ranchi University · CGPA: 8.4 (Class XII: 92%, St. Xavier's College)",
    desc: "Published research paper at ICFAI University on a Multi-Modal HCI System for impaired users detailing eye-blink classifiers, head-tracking, and voice commands."
  }
];

const PROJECTS_DATA = {
  inventory: {
    eyebrow: "SALESFORCE LWC · COMPLETED",
    title: "Inventory",
    titleEm: "System.",
    img: "assets/images/inventory_system.webp",
    duration: "Aug – Sep 2025",
    role: "Lead Developer",
    architecture: "Apex Trigger Handler, SOQL caches, shadow-DOM LWC framework, custom Sharing Rules.",
    description: "Real-time multi-warehouse stock synchronization and automated vendor replenishment built on Salesforce Apex OOP and Lightning Web Components.",
    features: [
      "Real-time multi-warehouse stock sync and threshold monitors.",
      "Automated vendor replenishment triggers via Apex email queues.",
      "Dynamic mobile-responsive visual inventory lookup LWC."
    ],
    impact: [
      "Reduced stock reconciliation processing time by 35%.",
      "Cut down inventory stockout occurrences by 50% via auto-draft orders."
    ],
    tags: ["Salesforce", "Apex OOP", "LWC JS", "SOQL"],
    github: "https://github.com/panda601"
  },
  student: {
    eyebrow: "SALESFORCE ADMIN · COMPLETED",
    title: "Student",
    titleEm: "Portal.",
    img: "assets/images/student_portal.webp",
    duration: "Jan – May 2024",
    role: "Administrator Intern",
    architecture: "Declarative Flows, custom Object schemas, Validation Rules, multi-stage approval processes.",
    description: "End-to-end Salesforce student onboarding and application system automating checklists, waivers, and role-based security permissions.",
    features: [
      "Onboarding checklist tracker matching applicant parameters.",
      "Multi-tiered discount and waiver approval trigger loops.",
      "Automated role-based visual layout permissions matching."
    ],
    impact: [
      "Boosted enrollment processing efficiency by 40%.",
      "Reduced data validation errors by 80% using custom triggers."
    ],
    tags: ["Salesforce", "Flows", "Validation", "Security"],
    github: "https://github.com/panda601"
  },
  prescription: {
    eyebrow: "GEMINI AI · ACTIVE DEV",
    title: "Prescription",
    titleEm: "Analyzer.",
    img: "assets/images/prescription_analyzer.webp",
    duration: "Nov – Dec 2025",
    role: "AI Engineer",
    architecture: "Python, Tesseract OCR Engine, Flask REST API, Gemini API, containerized Google Cloud Run.",
    description: "Handwritten medical prescription OCR pipeline combining Tesseract with Gemini API semantic analysis to extract structured drug tables and safety notes.",
    features: [
      "Optical Character Recognition parsing of hand-written prescriptions.",
      "Gemini API semantic analysis extracting drug parameters and warning notes.",
      "Sleek upload dashboard rendering tabular parsed results."
    ],
    impact: [
      "Achieved 94% accuracy in parsing handwritten medical text.",
      "Cut summary compilation times from hours to 3.2 seconds."
    ],
    tags: ["Python", "Flask", "Gemini API", "OCR", "Cloud Run"],
    github: "https://github.com/panda601"
  }
};

const CERTIFICATIONS_DATA = [
  {
    key: "google_cloud",
    title: "Professional Cloud Developer",
    issuer: "Google Cloud Certified",
    date: "22 NOV 2025",
    kind: "certification",
    kindLabel: "Certification",
    ribbon: "Certified Developer",
    note: "Validated expertise designing, building, deploying, and monitoring scalable cloud-native applications on Google Cloud Platform.",
    img: "assets/certificates/google_cloud.webp"
  },
  {
    key: "salesforce_ai",
    title: "Salesforce Certified AI Associate",
    issuer: "Salesforce Trailhead",
    date: "27 APR 2025",
    kind: "certification",
    kindLabel: "Certification",
    ribbon: "Certified Associate",
    note: "Foundational credential covering ethical AI principles, data quality, and Salesforce CRM AI capabilities.",
    img: "assets/certificates/salesforce_ai.webp"
  },
  {
    key: "postman_expert",
    title: "API Fundamentals Student Expert",
    issuer: "Postman",
    date: "04 OCT 2025",
    kind: "certification",
    kindLabel: "Certification",
    ribbon: "Student Expert",
    note: "Verified proficiency in REST API requests, collections, variables, scripting, and automated endpoint testing.",
    img: "assets/certificates/postman_expert.webp"
  },
  {
    key: "aws_solutions",
    title: "Solutions Architecture Simulation",
    issuer: "AWS | Forage",
    date: "17 JUL 2025",
    kind: "simulation",
    kindLabel: "Job Simulation",
    ribbon: "Architecture Sim",
    note: "Designed scalable hosting architectures addressing availability, cost optimization, and cloud resilience scenarios.",
    img: "assets/certificates/aws_solutions.webp"
  },
  {
    key: "accenture_se",
    title: "Software Engineering Simulation",
    issuer: "Accenture | Forage",
    date: "15 JUL 2025",
    kind: "simulation",
    kindLabel: "Job Simulation",
    ribbon: "Engineering Sim",
    note: "Completed practical architecture, security, testing, and agile code review simulation modules.",
    img: "assets/certificates/accenture_se.webp"
  },
  {
    key: "tata_genai",
    title: "GenAI Powered Analytics Simulation",
    issuer: "Tata | Forage",
    date: "06 JUL 2025",
    kind: "simulation",
    kindLabel: "Job Simulation",
    ribbon: "GenAI Analytics",
    note: "Applied generative AI workflows to exploratory data analysis, predictive risk modeling, and executive reporting.",
    img: "assets/certificates/tata_genai.webp"
  },
  {
    key: "sushacks_participation",
    title: "Sushacks 2025 Hackathon",
    issuer: "Vignan's Institute VIIT",
    date: "13 APR 2025",
    kind: "participation",
    kindLabel: "Participation",
    ribbon: "Hackathon Builder",
    note: "Competed in a collaborative hackathon sprint building functional software solutions under time constraints.",
    img: "assets/certificates/sushacks_participation.webp"
  },
  {
    key: "build_with_ai",
    title: "Build With AI Seminar Workshop",
    issuer: "GDG Ranchi | Xavier's TechByte",
    date: "10 MAY 2025",
    kind: "participation",
    kindLabel: "Workshop",
    ribbon: "GDG Community",
    note: "Hands-on AI workshop conducted with Google Developer Groups Ranchi focusing on practical Gemini integrations.",
    img: "assets/certificates/build_with_ai.webp"
  },
  {
    key: "cloud_edge_internship",
    title: "Cloud Engineer Intern Certificate",
    issuer: "Cloud Edge Technology",
    date: "JUL — DEC 2025",
    kind: "internship",
    kindLabel: "Internship",
    ribbon: "6-Month Internship",
    note: "Engineered scalable GCP workloads and CI/CD pipelines reducing deployment times by 40%.",
    img: "assets/certificates/cloud_edge_internship.webp"
  }
];

const TECH_STACK_DATA = [
  { id: "programming", title: "Programming Languages", skills: ["Java", "Python", "JavaScript", "HTML5", "CSS3", "SQL", "Apex"] },
  { id: "frontend", title: "Frontend Development", skills: ["HTML5 & CSS3", "JavaScript ES6+", "Lightning Web Components", "Responsive Design"] },
  { id: "backend", title: "Backend Development", skills: ["Apex OOP", "Python Flask", "Node.js", "Java OOP", "REST APIs"] },
  { id: "salesforce", title: "Salesforce Ecosystem", skills: ["Sales Cloud", "Service Cloud", "Apex", "LWC", "Flow Builder", "SOQL", "SOSL", "Validation Rules", "Reports & Dashboards", "Security Model", "Agentforce", "Experience Cloud", "Data Loader"] },
  { id: "cloud", title: "Cloud Computing & DevOps", skills: ["Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "CI/CD", "Linux", "IAM", "Cloud Storage", "VPC", "Compute Engine", "Cloud Run"] },
  { id: "databases", title: "Databases", skills: ["SOQL", "Salesforce Database", "SQL"] },
  { id: "ai", title: "AI & Machine Learning", skills: ["Gemini API", "Prompt Engineering", "Tesseract OCR", "Flask", "Claude Code", "AI-Assisted Development"] },
  { id: "tools", title: "Development Tools", skills: ["Git", "GitHub", "VS Code", "Postman", "Salesforce CLI", "Chrome DevTools"] }
];

/* ---------------------------------------------------------
   INITIALIZATION
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initIntro();
  initScrollReel();
  initJumpLinks();
  initJourneyStepper();
  initDrawers();
  initSkillsDrawer();
  initCertsDrawer();
  initLightboxes();
  initContactForm();
});

/* Brush-stroke intro preloader */
function initIntro() {
  const intro = document.getElementById("ink-intro");
  if (!intro) return;
  const finish = () => intro.classList.add("is-done");
  setTimeout(finish, 680);
  window.addEventListener("load", () => setTimeout(finish, 320), { once: true });
}

/* Main Scroll-Reel Choreography */
function initScrollReel() {
  const reel = document.getElementById("main");
  const progressFill = document.getElementById("progress-fill");
  const navLinks = Array.from(document.querySelectorAll(".mast nav a"));
  const frames = {
    hero: document.querySelector('[data-scene="hero"]'),
    bio: document.querySelector('[data-scene="bio"]'),
    journey: document.querySelector('[data-scene="journey"]'),
    toolkit: document.querySelector('[data-scene="toolkit"]'),
    work1: document.querySelector('[data-scene="work1"]'),
    work2: document.querySelector('[data-scene="work2"]'),
    work3: document.querySelector('[data-scene="work3"]'),
    awards: document.querySelector('[data-scene="awards"]'),
    community: document.querySelector('[data-scene="community"]'),
    contact: document.querySelector('[data-scene="contact"]')
  };

  const windows = [
    { key: "hero", start: -0.05, end: 0.06, fade: 0.022, chapter: "default", nav: "" },
    { key: "bio", start: 0.045, end: 0.145, fade: 0.022, chapter: "default", nav: "#intro" },
    { key: "journey", start: 0.13, end: 0.235, fade: 0.022, chapter: "default", nav: "#intro" },
    { key: "toolkit", start: 0.22, end: 0.32, fade: 0.022, chapter: "default", nav: "#intro" },
    { key: "work1", start: 0.305, end: 0.435, fade: 0.024, chapter: "work1", nav: "#work" },
    { key: "work2", start: 0.42, end: 0.555, fade: 0.024, chapter: "work2", nav: "#work" },
    { key: "work3", start: 0.54, end: 0.685, fade: 0.024, chapter: "work3", nav: "#work" },
    { key: "awards", start: 0.67, end: 0.875, fade: 0.025, chapter: "default", nav: "#awards" },
    { key: "community", start: 0.86, end: 0.95, fade: 0.022, chapter: "default", nav: "#awards" },
    { key: "contact", start: 0.935, end: 1.05, fade: 0.022, chapter: "default", nav: "#contact" }
  ];

  const smoothstep = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  let lastAwardIdx = -1;
  let lastJourneyIdx = -1;

  function update() {
    const maxScroll = Math.max(1, reel.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    if (typeof window.setReelProgress === "function") {
      window.setReelProgress(p);
    }

    if (progressFill) {
      progressFill.style.width = `${(p * 100).toFixed(2)}%`;
    }

    let dominant = windows[0];
    let dominantAlpha = 0;

    windows.forEach((w) => {
      const el = frames[w.key];
      if (!el) return;
      const enter = w.start < 0 ? 1 : smoothstep(w.start, w.start + w.fade, p);
      const exit = w.end > 1 ? 1 : 1 - smoothstep(w.end - w.fade, w.end, p);
      const alpha = p >= w.start && p <= w.end ? enter * exit : 0;

      el.style.opacity = alpha.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - alpha) * 16).toFixed(1)}px, 0)`;
      el.classList.toggle("is-active", alpha > 0.01);
      el.classList.toggle("is-interactive", alpha > 0.35);

      if (alpha > dominantAlpha) {
        dominantAlpha = alpha;
        dominant = w;
      }
    });

    // Update live chapter palette
    if (dominant.chapter === "default") {
      document.body.removeAttribute("data-chapter");
    } else {
      document.body.setAttribute("data-chapter", dominant.chapter);
    }

    // Highlight active masthead link
    navLinks.forEach((a) => {
      a.classList.toggle("is-current", a.getAttribute("href") === dominant.nav);
    });

    // Scroll-scrubbed Journey milestones (only auto-advance when user scrolls through journey window)
    if (p >= 0.135 && p <= 0.23) {
      const jp = (p - 0.135) / 0.095;
      const jIdx = Math.min(JOURNEY_DATA.length - 1, Math.floor(jp * JOURNEY_DATA.length));
      if (jIdx !== lastJourneyIdx) {
        lastJourneyIdx = jIdx;
        renderJourneyStep(jIdx);
      }
    }

    // Scroll-scrubbed Awards speech-bubble card cycling through all 9 verified credentials
    if (p >= 0.675 && p <= 0.875) {
      const ap = (p - 0.675) / 0.2;
      const aIdx = Math.min(CERTIFICATIONS_DATA.length - 1, Math.floor(ap * CERTIFICATIONS_DATA.length));
      if (aIdx !== lastAwardIdx) {
        lastAwardIdx = aIdx;
        renderAwardCard(aIdx);
      }
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function initJumpLinks() {
  const reel = document.getElementById("main");
  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const targetP = parseFloat(el.getAttribute("data-jump"));
      const maxScroll = Math.max(1, reel.offsetHeight - window.innerHeight);
      window.scrollTo({ top: targetP * maxScroll, behavior: "smooth" });
    });
  });
}

/* Journey Timeline Renderer & Click Stepper */
function renderJourneyStep(idx) {
  const item = JOURNEY_DATA[idx];
  if (!item) return;
  document.getElementById("journey-date").textContent = item.date;
  document.getElementById("journey-role").textContent = item.role;
  document.getElementById("journey-meta").textContent = item.meta;
  document.getElementById("journey-desc").textContent = item.desc;
  document.querySelectorAll(".step-dot").forEach((dot, i) => {
    const active = i === idx;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-selected", active ? "true" : "false");
  });
}

function initJourneyStepper() {
  document.querySelectorAll(".step-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-step"), 10);
      renderJourneyStep(idx);
    });
  });
}

/* Award Card Renderer */
function renderAwardCard(idx) {
  const c = CERTIFICATIONS_DATA[idx];
  if (!c) return;
  document.getElementById("award-date").textContent = c.date;
  document.getElementById("award-kind").textContent = c.kindLabel.toUpperCase();
  document.getElementById("award-title").textContent = c.title;
  document.getElementById("award-issuer").textContent = c.issuer;
  document.getElementById("award-ribbon-text").textContent = c.ribbon;
  document.getElementById("award-note").textContent = c.note;
  document.getElementById("award-counter").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(CERTIFICATIONS_DATA.length).padStart(2, "0")}`;
  const btn = document.getElementById("award-view-btn");
  if (btn) btn.setAttribute("data-cert", c.key);
}

/* ---------------------------------------------------------
   EDITORIAL DRAWERS
   --------------------------------------------------------- */
let activeDrawer = null;

function openDrawer(id) {
  closeDrawers();
  const drawer = document.getElementById(`drawer-${id}`);
  const backdrop = document.getElementById("drawer-backdrop");
  if (!drawer || !backdrop) return;
  activeDrawer = drawer;
  drawer.hidden = false;
  backdrop.classList.add("is-open");
  requestAnimationFrame(() => drawer.classList.add("is-open"));
  document.body.style.overflow = "hidden";
}

function closeDrawers() {
  const backdrop = document.getElementById("drawer-backdrop");
  document.querySelectorAll(".drawer").forEach((d) => {
    d.classList.remove("is-open");
    setTimeout(() => { if (!d.classList.contains("is-open")) d.hidden = true; }, 320);
  });
  if (backdrop) backdrop.classList.remove("is-open");
  document.body.style.overflow = "";
  activeDrawer = null;
}

function initDrawers() {
  document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => openDrawer(btn.getAttribute("data-open-drawer")));
  });

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PROJECTS_DATA[btn.getAttribute("data-open-project")];
      if (!p) return;
      document.getElementById("proj-eyebrow").textContent = p.eyebrow;
      document.getElementById("drawer-project-title").innerHTML = `${p.title} <em>${p.titleEm}</em>`;
      document.getElementById("proj-drawer-body").innerHTML = `
        <img class="proj-hero-img" src="${p.img}" alt="${p.title} ${p.titleEm} screenshot">
        <div class="proj-meta-strip">
          <span><strong>Duration:</strong> ${p.duration}</span>
          <span><strong>Role:</strong> ${p.role}</span>
        </div>
        <p class="drawer-lead">${p.description}</p>
        <h3 class="drawer-sub">Architecture</h3>
        <p class="drawer-lead">${p.architecture}</p>
        <h3 class="drawer-sub">Key Features</h3>
        <ul class="proj-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <h3 class="drawer-sub">Verified Impact</h3>
        <ul class="proj-list">${p.impact.map((m) => `<li>${m}</li>`).join("")}</ul>
        <h3 class="drawer-sub">Technologies</h3>
        <div class="skill-tags" style="margin-bottom:24px;">${p.tags.map((t) => `<span class="skill-tag">${t}</span>`).join("")}</div>
        <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="ink-submit" style="display:inline-block;text-align:center;">View on GitHub</a>
      `;
      openDrawer("project");
    });
  });

  document.querySelectorAll("[data-close-drawer]").forEach((btn) => btn.addEventListener("click", closeDrawers));
  document.getElementById("drawer-backdrop")?.addEventListener("click", closeDrawers);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeDrawer) closeDrawers();
      closeLightboxes();
    }
  });
}

/* Skills Drawer (All 8 categories + search + filter) */
function initSkillsDrawer() {
  const grid = document.getElementById("skills-grid");
  const search = document.getElementById("tech-search-input");
  const chips = document.querySelectorAll("[data-tech-filter]");
  if (!grid) return;

  let activeCat = "all";
  let q = "";

  function render() {
    const filtered = TECH_STACK_DATA
      .filter((c) => activeCat === "all" || c.id === activeCat)
      .map((c) => ({
        ...c,
        skills: c.skills.filter((s) => s.toLowerCase().includes(q) || c.title.toLowerCase().includes(q))
      }))
      .filter((c) => c.skills.length > 0);

    grid.innerHTML = filtered.length
      ? filtered.map((c) => `
          <div class="skill-card">
            <h3>${c.title}</h3>
            <div class="skill-tags">${c.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}</div>
          </div>
        `).join("")
      : `<p class="drawer-lead">No matching technologies for "${q}".</p>`;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeCat = chip.getAttribute("data-tech-filter");
      render();
    });
  });

  search?.addEventListener("input", (e) => {
    q = e.target.value.trim().toLowerCase();
    render();
  });

  render();
}

/* Certifications Drawer (All 9 credentials + category distinction) */
function initCertsDrawer() {
  const grid = document.getElementById("certs-grid");
  const search = document.getElementById("cert-search-input");
  const chips = document.querySelectorAll("[data-cert-filter]");
  if (!grid) return;

  let activeKind = "all";
  let q = "";

  function render() {
    const list = CERTIFICATIONS_DATA.filter((c) => {
      const matchKind = activeKind === "all" || c.kind === activeKind;
      const matchQ = c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q) || c.kindLabel.toLowerCase().includes(q);
      return matchKind && matchQ;
    });

    grid.innerHTML = list.length
      ? list.map((c) => `
          <article class="cert-tile">
            <div>
              <span class="eyebrow">${c.kindLabel}</span>
              <h3>${c.title}</h3>
              <p>${c.issuer}</p>
            </div>
            <div class="cert-tile-foot">
              <span>${c.date}</span>
              <button type="button" class="u-link" data-cert="${c.key}">Preview</button>
            </div>
          </article>
        `).join("")
      : `<p class="drawer-lead">No credentials matching "${q}".</p>`;

    grid.querySelectorAll("[data-cert]").forEach((btn) => {
      btn.addEventListener("click", () => openCertLightbox(btn.getAttribute("data-cert")));
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeKind = chip.getAttribute("data-cert-filter");
      render();
    });
  });

  search?.addEventListener("input", (e) => {
    q = e.target.value.trim().toLowerCase();
    render();
  });

  render();
}

/* ---------------------------------------------------------
   CERTIFICATE LIGHTBOX & RESUME PDF VIEWER
   --------------------------------------------------------- */
function openCertLightbox(key) {
  const c = CERTIFICATIONS_DATA.find((x) => x.key === key);
  const box = document.getElementById("cert-lightbox");
  if (!c || !box) return;
  document.getElementById("lightbox-issuer").textContent = `${c.issuer} · ${c.date}`;
  document.getElementById("lightbox-title").textContent = c.title;
  document.getElementById("lightbox-img").src = c.img;
  box.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightboxes() {
  const certBox = document.getElementById("cert-lightbox");
  const resumeBox = document.getElementById("resume-modal");
  if (certBox) {
    certBox.hidden = true;
    document.getElementById("lightbox-img").src = "";
  }
  if (resumeBox) {
    resumeBox.hidden = true;
    const iframe = document.getElementById("resume-iframe");
    if (iframe) iframe.style.transform = "";
  }
  if (!activeDrawer) document.body.style.overflow = "";
}

function initLightboxes() {
  // Award card preview trigger
  document.getElementById("award-view-btn")?.addEventListener("click", (e) => {
    openCertLightbox(e.currentTarget.getAttribute("data-cert"));
  });

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightboxes);
  document.getElementById("cert-lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "cert-lightbox") closeLightboxes();
  });

  // Resume PDF Modal
  const resumeModal = document.getElementById("resume-modal");
  const iframe = document.getElementById("resume-iframe");
  let zoom = 1;

  ["btn-open-resume", "btn-contact-resume"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      if (iframe && iframe.getAttribute("src") === "about:blank") {
        iframe.src = iframe.getAttribute("data-src");
      }
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  document.getElementById("resume-close")?.addEventListener("click", closeLightboxes);
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeLightboxes();
  });

  document.getElementById("pdf-zoom-in")?.addEventListener("click", () => {
    zoom = Math.min(2, zoom + 0.15);
    if (iframe) iframe.style.transform = `scale(${zoom})`;
  });
  document.getElementById("pdf-zoom-out")?.addEventListener("click", () => {
    zoom = Math.max(0.6, zoom - 0.15);
    if (iframe) iframe.style.transform = `scale(${zoom})`;
  });
  document.getElementById("pdf-print")?.addEventListener("click", () => {
    iframe?.contentWindow?.focus();
    iframe?.contentWindow?.print();
  });
  document.getElementById("pdf-fullscreen")?.addEventListener("click", () => {
    const card = resumeModal.querySelector(".lightbox-card");
    if (!document.fullscreenElement) card?.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });
}

/* ---------------------------------------------------------
   CONTACT FORM (Preserves EmailJS + Supabase + Anti-spam)
   --------------------------------------------------------- */
function showToast(msg, isError = false) {
  const toast = document.getElementById("form-toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.toggle("is-error", isError);
  toast.classList.add("is-open");
  setTimeout(() => toast.classList.remove("is-open"), 4200);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  let supabaseClient = null;
  if (typeof supabase !== "undefined" && typeof SUPABASE_CONFIG !== "undefined" && SUPABASE_CONFIG.URL && SUPABASE_CONFIG.ANON_KEY) {
    try {
      supabaseClient = supabase.createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY);
    } catch (e) {
      console.warn("Supabase initialization skipped:", e);
    }
  }

  if (typeof emailjs !== "undefined" && typeof EMAILJS_CONFIG !== "undefined" && EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
    emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
  }

  let firstFocusAt = null;
  let isSending = false;
  ["form-name", "form-email", "form-subject", "form-message"].forEach((id) => {
    document.getElementById(id)?.addEventListener("focus", () => {
      if (!firstFocusAt) firstFocusAt = Date.now();
    }, { passive: true });
  });

  function getTelemetry() {
    const ua = navigator.userAgent;
    let browser = "Unknown Browser";
    let os = "Unknown OS";
    if (ua.includes("Firefox")) browser = "Firefox";
    else if (ua.includes("Edg")) browser = "Edge";
    else if (ua.includes("Chrome")) browser = "Chrome";
    else if (ua.includes("Safari")) browser = "Safari";
    if (ua.includes("Windows")) os = "Windows";
    else if (ua.includes("Mac")) os = "macOS";
    else if (ua.includes("Android")) os = "Android";
    else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
    else if (ua.includes("Linux")) os = "Linux";
    return { browser, os };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSending) return;

    const honeypot = document.getElementById("form-honeypot")?.value || "";
    const name = document.getElementById("form-name")?.value.trim() || "";
    const email = document.getElementById("form-email")?.value.trim() || "";
    const subject = document.getElementById("form-subject")?.value.trim() || "";
    const message = document.getElementById("form-message")?.value.trim() || "";

    if (honeypot) {
      form.reset();
      showToast("Message sent successfully.");
      return;
    }
    if (firstFocusAt && Date.now() - firstFocusAt < 2500) {
      form.reset();
      showToast("Message sent successfully.");
      return;
    }

    const lastSent = parseInt(localStorage.getItem("last_contact_submission") || "0", 10);
    if (lastSent && Date.now() - lastSent < 60000) {
      const wait = Math.ceil((60000 - (Date.now() - lastSent)) / 1000);
      showToast(`Please wait ${wait}s before sending another message.`, true);
      return;
    }

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 3 || message.length < 10) {
      showToast("Please complete all fields with valid details.", true);
      return;
    }

    const submitBtn = document.getElementById("contact-submit-btn");
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    isSending = true;

    const { browser, os } = getTelemetry();
    const promises = [];

    if (supabaseClient) {
      promises.push(
        supabaseClient.from("contacts").insert([{
          name,
          email,
          message: `[Subject: ${subject}]\n\n${message}`,
          browser,
          os,
          country: "Pending",
          ip: "Client",
          page_url: window.location.href
        }]).then(({ error }) => {
          if (error) throw new Error(error.message);
        })
      );
    }

    const emailConfigured = typeof emailjs !== "undefined" && typeof EMAILJS_CONFIG !== "undefined" &&
      EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID" &&
      EMAILJS_CONFIG.TEMPLATE_ID && EMAILJS_CONFIG.TEMPLATE_ID !== "YOUR_EMAILJS_TEMPLATE_ID";

    if (emailConfigured) {
      promises.push(emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
        name, email, subject, message, browser, os, page_url: window.location.href, timestamp: new Date().toISOString()
      }));
    }

    try {
      if (promises.length > 0) await Promise.all(promises);
      else await new Promise((r) => setTimeout(r, 600));
      localStorage.setItem("last_contact_submission", String(Date.now()));
      form.reset();
      firstFocusAt = null;
      showToast("Message sent successfully. I will reach out shortly.");
      closeDrawers();
    } catch (err) {
      console.error("Contact submission error:", err);
      showToast("Could not send message. Please email 723145roy@gmail.com.", true);
    } finally {
      submitBtn.textContent = originalLabel;
      submitBtn.disabled = false;
      isSending = false;
    }
  });
}
