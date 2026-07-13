/**
 * Rahul Kumar Roy - Premium Portfolio Website
 * Main JavaScript Controller (script.js)
 * Design Style: Apple + Vercel + Framer + Linear
 */

document.addEventListener("DOMContentLoaded", () => {
  // Above-the-fold immediately initialized modules
  initPageLoader();
  initThemeToggle();
  initMobileMenu();
  initStickyNavbar();
  initTypingEffect();
  initCursorGlow();
  initRippleButtons();
  initScrollProgress();
  initResumeModal();
  initCommandPalette();
  initFloatingDock();
  initCustomCursor();
  initAmbientSynthesizer();
  initReadingMode();
  initPerformanceMonitor();
  initRecruiterWidget();
  initWidgets();

  // Lazy initialize below-the-fold modules on viewport overlap to boost FCP/LCP
  const lazySectionsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (id === "about") {
          initCardTilt();
        } else if (id === "community") {
          initAnimatedCounters();
        } else if (id === "tech") {
          initSkillsFilter();
        } else if (id === "projects") {
          initProjectFilter();
        } else if (id === "certifications") {
          initImageModal();
          initCertificationsFilter();
        } else if (id === "faq") {
          initFAQAccordion();
        } else if (id === "contact") {
          initContactForm();
        }
        lazySectionsObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "250px 0px" });

  // Register targets to lazy observer
  ["about", "community", "tech", "projects", "certifications", "faq", "contact"].forEach(id => {
    const el = document.getElementById(id);
    if (el) lazySectionsObserver.observe(el);
  });
});

/* ==========================================
   PAGE LOADER
   ========================================== */
function initPageLoader() {
  const loader = document.querySelector(".page-loader");
  if (!loader) return;

  // Let loading animation run for at least 800ms for premium feels
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
  }, 1000);
}

/* ==========================================
   THEME TOGGLE
   ========================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  if (!themeToggleBtn) return;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Set initial theme state
  if (savedTheme === "light" || (!savedTheme && !prefersDark)) {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    let newTheme = "dark";
    if (currentTheme === "dark") {
      newTheme = "light";
    }

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

/* ==========================================
   MOBILE MENU
   ========================================== */
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-toggle");
  const menu = document.querySelector(".nav-menu");
  const links = document.querySelectorAll(".nav-link");

  if (!toggle || !menu) return;

  function toggleMenu() {
    toggle.classList.toggle("active");
    menu.classList.toggle("active");
  }

  toggle.addEventListener("click", toggleMenu);

  links.forEach(link => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("active")) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================
   STICKY NAVBAR & ACTIVE LINK HIGHLIGHT
   ========================================== */
function initStickyNavbar() {
  const navbar = document.querySelector(".navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navbar) return;

  window.addEventListener("scroll", () => {
    // Sticky Class
    if (window.scrollY > 50) {
      navbar.classList.add("sticky");
    } else {
      navbar.classList.remove("sticky");
    }

    // Active link highlighting
    let currentSectionId = "";
    const scrollPosition = window.scrollY + 150; // offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ==========================================
   TYPING EFFECT (Vanilla JS)
   ========================================== */
function initTypingEffect() {
  const textElement = document.querySelector(".typing-text");
  if (!textElement) return;

  const titles = [
    "Salesforce Developer",
    "Google Cloud Developer",
    "AI Specialist",
    "Cloud Engineer"
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  const cyberGlyphs = "01$#@%&?/[]{}<>+_=-*!X▲▼■◆";

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      // Deleting normally
      textElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 30; // Delete rapidly
    } else {
      // Typing with a trailing holographic glyph scramble
      const typed = currentTitle.substring(0, charIndex);
      let scrambled = "";
      if (charIndex < currentTitle.length) {
        // Scramble up to 2 characters ahead
        const scrambleCount = Math.min(2, currentTitle.length - charIndex);
        for (let i = 0; i < scrambleCount; i++) {
          const nextChar = currentTitle[charIndex + i];
          if (nextChar === " ") {
            scrambled += " ";
          } else {
            scrambled += cyberGlyphs[Math.floor(Math.random() * cyberGlyphs.length)];
          }
        }
      }
      textElement.textContent = typed + scrambled;
      charIndex++;
      typingSpeed = 90 + Math.random() * 50; // Variable organic typing speed
    }

    // Finished typing full word
    if (!isDeleting && charIndex === currentTitle.length) {
      textElement.textContent = currentTitle; // Lock in the clean text
      typingSpeed = 2500; // Large pause at the end
      isDeleting = true;
    } 
    // Finished deleting full word
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 400; // Small pause before next word
    }

    setTimeout(type, typingSpeed);
  }

  // Add the cursor line
  if (!document.querySelector(".typing-cursor")) {
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    textElement.parentNode.appendChild(cursor);
  }

  // Start typing loop
  setTimeout(type, 500);
}

/* ==========================================
   CURSOR GLOW FOLLOWER
   ========================================== */
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow) return;

  window.addEventListener("mousemove", (e) => {
    // Animate coordinates smoothly using transform
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

/* ==========================================
   RIPPLE BUTTONS
   ========================================== */
function initRippleButtons() {
  const rippleButtons = document.querySelectorAll(".ripple-btn");

  rippleButtons.forEach(button => {
    button.addEventListener("click", function (e) {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      // Remove after animation completes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* ==========================================
   SCROLL PROGRESS BAR
   ========================================== */
function initScrollProgress() {
  const progressBar = document.querySelector(".scroll-progress-bar");
  const backToTop = document.querySelector(".back-to-top");
  if (!progressBar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollRatio = (window.scrollY / totalHeight) * 100;
    document.documentElement.style.setProperty("--scroll-progress", `${scrollRatio}%`);

    // Back to top button display threshold
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
}

/* ==========================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-fade");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => {
    observer.observe(el);
  });
}

/* ==========================================
   ANIMATED COUNTERS (STATS)
   ========================================== */
function initAnimatedCounters() {
  const counters = document.querySelectorAll(".stat-number");
  if (counters.length === 0) return;

  const countOptions = {
    threshold: 0.5,
    rootMargin: "0px"
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute("data-target"), 10);
        let start = 0;
        const duration = 1500; // 1.5s animation duration
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          
          // Easing ease-out
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentCount = Math.floor(easeProgress * target);

          counter.textContent = currentCount + (counter.getAttribute("data-suffix") || "");

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + (counter.getAttribute("data-suffix") || "");
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(counter);
      }
    });
  }, countOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

/* ==========================================
   PROJECT FILTERS
   ========================================== */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card-wrapper");

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle button active state
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        // Soft opacity transition during filtering
        card.style.opacity = "0";
        card.style.transform = "scale(0.95)";
        
        setTimeout(() => {
          if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
            card.style.display = "block";
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
            }, 50);
          } else {
            card.style.display = "none";
          }
        }, 300);
      });
    });
  });
}



/* ==========================================
   IMAGE / CERTIFICATE PREVIEW MODAL
   ========================================== */
function initImageModal() {
  const modal = document.getElementById("image-modal");
  const closeBtn = document.getElementById("modal-close");
  const viewBtns = document.querySelectorAll(".btn-cert-view");
  const modalTitle = document.getElementById("modal-title");
  const modalCertImg = document.getElementById("modal-cert-img");
  
  // Custom mock values to fill certificate details in modal dynamically
  const certDetails = {
    "salesforce_ai": {
      title: "Salesforce Certified AI Associate",
      img: "assets/certificates/salesforce_ai.webp"
    },
    "google_cloud": {
      title: "Professional Cloud Developer",
      img: "assets/certificates/google_cloud.webp"
    },
    "aws_solutions": {
      title: "Solutions Architecture Job Simulation",
      img: "assets/certificates/aws_solutions.webp"
    },
    "accenture_se": {
      title: "Software Engineering Job Simulation",
      img: "assets/certificates/accenture_se.webp"
    },
    "tata_genai": {
      title: "GenAI Powered Data Analytics Job Simulation",
      img: "assets/certificates/tata_genai.webp"
    },
    "postman_expert": {
      title: "API Fundamentals Student Expert",
      img: "assets/certificates/postman_expert.webp"
    },
    "sushacks_participation": {
      title: "Sushacks 2025 Hackathon",
      img: "assets/certificates/sushacks_participation.webp"
    },
    "build_with_ai": {
      title: "Build With AI Seminar Workshop",
      img: "assets/certificates/build_with_ai.webp"
    },
    "cloud_edge_internship": {
      title: "Cloud Engineer Intern Certificate",
      img: "assets/certificates/cloud_edge_internship.webp"
    }
  };

  if (!modal || viewBtns.length === 0) return;

  viewBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const certKey = btn.getAttribute("data-cert");
      const details = certDetails[certKey];

      if (details) {
        modalTitle.textContent = details.title;
        modalCertImg.src = details.img;
        
        // Show Modal
        modal.classList.add("show");
        document.body.style.overflow = "hidden"; // disable scroll
      }
    });
  });

  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = ""; // restore scroll
    modalCertImg.src = ""; // Clear src to stop flash loads
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeModal();
    }
  });
}

/* ==========================================
   CERTIFICATIONS SEARCH & FILTER SYSTEM
   ========================================== */
function initCertificationsFilter() {
  const searchInput = document.getElementById("cert-search-input");
  const filterChips = document.querySelectorAll("[data-cert-filter]");
  const certCards = document.querySelectorAll(".cert-card");

  if (certCards.length === 0) return;

  let activeFilter = "all";
  let searchQuery = "";

  function filterCerts() {
    certCards.forEach(card => {
      const title = card.querySelector(".cert-title").textContent.toLowerCase();
      const issuer = card.querySelector(".cert-issuer").textContent.toLowerCase();
      const category = card.getAttribute("data-cert-cat");
      
      const matchesSearch = title.includes(searchQuery) || issuer.includes(searchQuery);
      const matchesFilter = activeFilter === "all" || category === activeFilter;

      if (matchesSearch && matchesFilter) {
        card.style.display = "flex";
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "scale(1)";
        }, 50);
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(0.95)";
        setTimeout(() => {
          card.style.display = "none";
        }, 200);
      }
    });
  }

  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.getAttribute("data-cert-filter");
      filterCerts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase();
      filterCerts();
    });
  }
}

/* ==========================================
   RESUME PREVIEW MODAL
   ========================================== */
function initResumeModal() {
  const modal = document.getElementById("resume-modal");
  const previewBtns = [
    document.getElementById("btn-preview-resume"),
    document.getElementById("btn-preview-resume-section"),
    document.getElementById("btn-preview-resume-floating")
  ];
  const closeBtn = document.getElementById("resume-modal-close");
  const iframe = modal ? modal.querySelector("iframe") : null;

  if (!modal || !closeBtn) return;

  previewBtns.forEach(btn => {
    if (!btn) return;
    btn.removeAttribute("onclick");
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      // Lazy load the PDF only when opened
      if (iframe && iframe.src === "about:blank" && iframe.getAttribute("data-src")) {
        iframe.src = iframe.getAttribute("data-src");
      }
      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  let zoomLevel = 1.0;
  const zoomInBtn = document.getElementById("pdf-zoom-in");
  const zoomOutBtn = document.getElementById("pdf-zoom-out");
  const fullscreenBtn = document.getElementById("pdf-fullscreen");
  const printBtn = document.getElementById("pdf-print");

  if (zoomInBtn && iframe) {
    zoomInBtn.addEventListener("click", () => {
      zoomLevel += 0.15;
      iframe.style.transform = `scale(${zoomLevel})`;
    });
  }
  if (zoomOutBtn && iframe) {
    zoomOutBtn.addEventListener("click", () => {
      if (zoomLevel > 0.55) {
        zoomLevel -= 0.15;
        iframe.style.transform = `scale(${zoomLevel})`;
      }
    });
  }
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => {
      const modalBox = modal.querySelector(".modal-content-box");
      if (!document.fullscreenElement) {
        modalBox.requestFullscreen().catch(err => console.warn(err));
      } else {
        document.exitFullscreen();
      }
    });
  }
  if (printBtn && iframe) {
    printBtn.addEventListener("click", () => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    });
  }

  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
    zoomLevel = 1.0;
    if (iframe) iframe.style.transform = "";
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeModal();
    }
  });
}

/* ==========================================
   CONTACT FORM VALIDATION & ACTIONS
   ========================================== */
function initContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  // Initialize Supabase Client
  let supabaseClient = null;
  if (typeof supabase !== "undefined" && typeof SUPABASE_CONFIG !== "undefined" && SUPABASE_CONFIG.URL && SUPABASE_CONFIG.ANON_KEY) {
    try {
      supabaseClient = supabase.createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY);
    } catch (e) {
      console.error("Failed to initialize Supabase client:", e);
    }
  }

  // Initialize EmailJS with Public Key from email_config.js
  if (typeof emailjs !== "undefined" && typeof EMAILJS_CONFIG !== "undefined" && EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
    emailjs.init({
      publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
    });
  }

  let isSubmitting = false;
  let firstInteractionTime = null;

  // Track the first user interaction for timing-based bot detection
  const recordInteraction = () => {
    if (!firstInteractionTime) {
      firstInteractionTime = Date.now();
    }
  };

  const nameInput = form.querySelector("#form-name");
  const emailInput = form.querySelector("#form-email");
  const messageInput = form.querySelector("#form-message");

  if (nameInput) nameInput.addEventListener("focus", recordInteraction, { passive: true });
  if (emailInput) emailInput.addEventListener("focus", recordInteraction, { passive: true });
  if (messageInput) messageInput.addEventListener("focus", recordInteraction, { passive: true });

  // Browser & OS parser for client telemetry
  function getClientTelemetry() {
    const userAgent = navigator.userAgent;
    let browser = "Unknown Browser";
    let os = "Unknown OS";

    // Parse Browser
    if (userAgent.includes("Firefox")) {
      browser = "Mozilla Firefox";
    } else if (userAgent.includes("SamsungBrowser")) {
      browser = "Samsung Internet";
    } else if (userAgent.includes("Opera") || userAgent.includes("OPR")) {
      browser = "Opera";
    } else if (userAgent.includes("Trident")) {
      browser = "Microsoft Internet Explorer";
    } else if (userAgent.includes("Edge") || userAgent.includes("Edg")) {
      browser = "Microsoft Edge";
    } else if (userAgent.includes("Chrome")) {
      browser = "Google Chrome";
    } else if (userAgent.includes("Safari")) {
      browser = "Apple Safari";
    }

    // Parse OS
    if (userAgent.includes("Windows")) {
      os = "Windows";
    } else if (userAgent.includes("Macintosh") || userAgent.includes("Mac OS")) {
      os = "macOS";
    } else if (userAgent.includes("Android")) {
      os = "Android";
    } else if (userAgent.includes("iPhone") || userAgent.includes("iPad")) {
      os = "iOS";
    } else if (userAgent.includes("Linux")) {
      os = "Linux";
    }

    return { browser, os };
  }

  // Fetch Public IP and Country Geolocation
  async function fetchIpDetails() {
    // Prevent CORS net::ERR_FAILED when running locally under file:// protocol
    if (window.location.protocol === "file:") {
      console.info("Running locally via file:// protocol. Bypassing external IP geolocation queries to prevent local CORS restrictions.");
      return { ip: "127.0.0.1", country: "Local Host" };
    }

    try {
      const url = "https://ipapi.co/json/";
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        return {
          ip: data.ip || "N/A",
          country: data.country_name || "N/A",
        };
      } else {
        console.warn(`Primary geolocation request failed. URL: ${url}, Status: ${response.status}, StatusText: ${response.statusText}`);
      }
    } catch (e) {
      console.warn("Primary geolocation lookup failed (likely blocked by AdBlocker/DNS/Offline).", {
        message: e.message,
        stack: e.stack,
        url: "https://ipapi.co/json/"
      });
    }

    try {
      const fallbackUrl = "https://api.ipify.org?format=json";
      const fallback = await fetch(fallbackUrl);
      if (fallback.ok) {
        const data = await fallback.json();
        return {
          ip: data.ip || "N/A",
          country: "Unknown (Lookup Failed)"
        };
      } else {
        console.warn(`Fallback geolocation request failed. URL: ${fallbackUrl}, Status: ${fallback.status}, StatusText: ${fallback.statusText}`);
      }
    } catch (e) {
      console.warn("Fallback IP telemetry lookup failed completely.", {
        message: e.message,
        stack: e.stack,
        url: "https://api.ipify.org?format=json"
      });
    }

    return { ip: "N/A", country: "Unknown (Network Offline/Blocked)" };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmitting) return;

    const honeypotVal = form.querySelector("#form-honeypot") ? form.querySelector("#form-honeypot").value : "";
    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    // 1. Spam Protection (Honeypot Trap)
    if (honeypotVal) {
      console.warn("Spam honeypot triggered.");
      showToast("✓ Message Sent Successfully"); // Confuse the bot
      form.reset();
      firstInteractionTime = null;
      return;
    }

    // 2. Timing Analysis Bot Detector
    const timeElapsed = firstInteractionTime ? (Date.now() - firstInteractionTime) / 1000 : 0;
    if (timeElapsed > 0 && timeElapsed < 3.0) {
      console.warn(`Spam bot timing trigger: filled form in ${timeElapsed}s.`);
      showToast("✓ Message Sent Successfully"); // Confuse the bot
      form.reset();
      firstInteractionTime = null;
      return;
    }

    // 3. Cooldown / Rate Limiting (60-second cooldown per client)
    const LAST_SUBMIT_KEY = "last_contact_submission";
    const lastSubmitTime = localStorage.getItem(LAST_SUBMIT_KEY);
    const now = Date.now();
    const COOLDOWN_MS = 60000;

    if (lastSubmitTime && (now - parseInt(lastSubmitTime, 10) < COOLDOWN_MS)) {
      const remaining = Math.ceil((COOLDOWN_MS - (now - parseInt(lastSubmitTime, 10))) / 1000);
      showToast(`Rate limit active. Please wait ${remaining}s before sending another message.`, true);
      return;
    }

    // 4. Client Input Validations
    if (!name || !email || !message) {
      showToast("Please fill in all required fields.", true);
      return;
    }

    if (name.length < 2) {
      showToast("Name must be at least 2 characters.", true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("Please provide a valid email address.", true);
      return;
    }

    if (message.length < 10) {
      showToast("Message must be at least 10 characters.", true);
      return;
    }

    if (message.length > 1000) {
      showToast("Message exceeds 1000 characters limit.", true);
      return;
    }

    // 5. Check if EmailJS is configured before sending
    const isMockMode = typeof emailjs === "undefined" || typeof EMAILJS_CONFIG === "undefined" || 
        EMAILJS_CONFIG.PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" ||
        EMAILJS_CONFIG.SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID";

    // Start Sending State
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : "Send Message";
    
    if (submitBtn) {
      submitBtn.innerHTML = `<span class="btn-spinner" style="display: inline-block; width: 12px; height: 12px; border: 2px solid rgba(255,255,255,0.3); border-radius: 50%; border-top-color: #fff; animation: btn-spin 0.8s linear infinite; margin-right: 8px; vertical-align: middle;"></span>Sending...`;
      submitBtn.disabled = true;
    }
    isSubmitting = true;

    try {
      // Gather geolocation details
      const ipDetails = await fetchIpDetails();
      const clientTelemetry = getClientTelemetry();
      const localDateString = new Date().toLocaleDateString();
      const localTimeString = new Date().toLocaleTimeString();

      const templateParams = {
        name: name,
        email: email,
        message: message,
        date: localDateString,
        time: localTimeString,
        browser: clientTelemetry.browser,
        os: clientTelemetry.os,
        country: ipDetails.country,
        ip: ipDetails.ip,
        page_url: window.location.href,
        timestamp: new Date().toISOString()
      };

      // Construct asynchronous sending pipeline
      const sendPromises = [];

      // Save to Supabase
      if (supabaseClient) {
        sendPromises.push(
          supabaseClient
            .from('contacts')
            .insert([
              {
                name: name,
                email: email,
                message: message,
                browser: clientTelemetry.browser,
                os: clientTelemetry.os,
                country: ipDetails.country,
                ip: ipDetails.ip,
                page_url: window.location.href
              }
            ])
            .then(({ error }) => {
              if (error) throw new Error("Supabase insert error: " + error.message);
              console.log("✓ Message saved to Supabase successfully.");
            })
        );
      } else {
        console.warn("Supabase client not initialized. Bypassing database save.");
      }

      // Send via EmailJS if configured
      if (!isMockMode) {
        sendPromises.push(
          emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
        );

        if (EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID && EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID !== "YOUR_EMAILJS_AUTO_REPLY_TEMPLATE_ID") {
          sendPromises.push(
            emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID, templateParams)
          );
        }
      } else {
        console.info("%c[EmailJS Simulation Mode]", "color: #00E5FF; font-weight: bold; font-size: 1.1em;", {
          message: "Config credentials are placeholders. Simulating API response...",
          payload: templateParams
        });
        if (!supabaseClient) {
          await new Promise(resolve => setTimeout(resolve, 1500));
        }
      }

      // Execute dispatch parallel promises
      if (sendPromises.length > 0) {
        await Promise.all(sendPromises);
      }

      // Success Callback
      if (submitBtn) submitBtn.textContent = "Message Sent";
      form.reset();
      firstInteractionTime = null; // reset interaction timer

      // Store local submission timestamp
      localStorage.setItem(LAST_SUBMIT_KEY, Date.now().toString());

      showToast("✓ Message Sent Successfully");

      // Reset button display state after timeout
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
        isSubmitting = false;
      }, 5000);

    } catch (error) {
      console.error("EmailJS transmission failed:", error);
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
      isSubmitting = false;
      showToast("❌ Failed to send message. Please try again.", true);
    }
  });
}

/* ==========================================
   CUSTOM WIDGETS TELEMETRY
   ========================================== */
function initWidgets() {
  const navClock = document.getElementById("nav-hud-clock");
  const latencyVal = document.getElementById("nav-latency-val");

  // Navigation HUD Clock (Local ticking)
  if (navClock) {
    function updateNavClock() {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      hours = hours < 10 ? '0' + hours : hours;
      minutes = minutes < 10 ? '0' + minutes : minutes;
      seconds = seconds < 10 ? '0' + seconds : seconds;
      navClock.textContent = `${hours}:${minutes}:${seconds}`;
    }
    updateNavClock();
    setInterval(updateNavClock, 1000);
  }

  // Simulated System Latency ticker
  if (latencyVal) {
    setInterval(() => {
      const ping = Math.floor(Math.random() * 8) + 5; // 5ms - 13ms
      latencyVal.textContent = `${ping < 10 ? '0' + ping : ping}ms`;
    }, 4000);
  }

  // Weather Widget
  const weatherVal = document.querySelector(".widget-weather-value");
  if (weatherVal) {
    const weatherConditions = ["Clear Sky", "Light Rain", "Partly Cloudy", "Foggy Haze", "Scattered Clouds"];
    const baseTemp = 24; 
    const currentHour = new Date().getHours();
    
    let modifier = 0;
    if (currentHour > 18 || currentHour < 6) {
      modifier = -5; 
    } else if (currentHour > 11 && currentHour < 15) {
      modifier = 6;  
    }
    
    const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    weatherVal.textContent = `${baseTemp + modifier}°C, ${condition}`;
  }

  // Visitor Counter Widget
  const visitorVal = document.querySelector(".widget-visitor-value");
  if (visitorVal) {
    let count = parseInt(localStorage.getItem("visitor_count"), 10);
    if (isNaN(count)) {
      count = 1729; // Hardcoded seed baseline
    }
    count++;
    localStorage.setItem("visitor_count", count);
    visitorVal.textContent = count;
  }

  // Fluctuate Hero Grid Load
  const gridLoadVal = document.getElementById("hero-grid-load");
  if (gridLoadVal) {
    setInterval(() => {
      const load = (40 + Math.random() * 8).toFixed(1);
      gridLoadVal.textContent = `${load}%`;
    }, 2500);
  }
}

/* ==========================================
   3D CARD TILT INTERACTIVE EFFECT
   ========================================== */
function initCardTilt() {
  const cards = document.querySelectorAll(".project-card, .cert-card, .achievement-card, .tech-card, .integration-card");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 25px rgba(0, 229, 255, 0.15)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      card.style.boxShadow = "";
    });
  });
}

/* ==========================================
   CUSTOM CURSOR FOLLOWER & SPOTLIGHT TRACKING
   ========================================== */
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  const dot = document.getElementById("custom-cursor-dot");
  const spotlight = document.getElementById("mouse-spotlight");

  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update CSS variables for hardware-accelerated spotlight
    document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth follow animation frame loop
  function updateCursor() {
    let dx = mouseX - cursorX;
    let dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Highlight effect on interactive tags
  const interactives = document.querySelectorAll("a, button, .filter-btn, .btn-cert-view, .faq-question, .dock-item, input, textarea");
  interactives.forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hovered");
    });
  });
}

/* ==========================================
   FLOATING DOCK DYNAMIC CONTROLLER
   ========================================== */
function initFloatingDock() {
  const dock = document.getElementById("floating-dock");
  if (!dock) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      dock.classList.add("show");
    } else {
      dock.classList.remove("show");
    }
  });
}

/* ==========================================
   GLOBAL SEARCH COMMAND PALETTE (CTRL+K)
   ========================================== */
let isPaletteOpen = false;

function toggleCommandPalette() {
  const palette = document.getElementById("command-palette");
  const input = document.getElementById("palette-search-input");
  
  if (!palette || !input) return;

  isPaletteOpen = !isPaletteOpen;
  if (isPaletteOpen) {
    palette.classList.add("show");
    input.value = "";
    input.focus();
    renderPaletteItems("");
  } else {
    palette.classList.remove("show");
  }
}

function initCommandPalette() {
  const palette = document.getElementById("command-palette");
  const input = document.getElementById("palette-search-input");
  const resultsContainer = document.getElementById("palette-results");

  if (!palette || !input || !resultsContainer) return;

  // Global Ctrl + K listener and hotkey 'k'
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey && e.key.toLowerCase() === "k") || (e.key === "k" && !isPaletteOpen && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA")) {
      e.preventDefault();
      toggleCommandPalette();
    } else if (e.key === "Escape" && isPaletteOpen) {
      toggleCommandPalette();
    }
  });

  palette.addEventListener("click", (e) => {
    if (e.target === palette) toggleCommandPalette();
  });

  input.addEventListener("input", (e) => {
    renderPaletteItems(e.target.value.trim());
  });
}

const paletteIndex = [
  { title: "Home Welcome Screen", category: "Section", target: "#hero" },
  { title: "About Rahul's Bio & Background", category: "Section", target: "#about" },
  { title: "Technical Skills Matrix", category: "Section", target: "#tech" },
  { title: "Work Experience Timeline", category: "Section", target: "#experience" },
  { title: "Featured Cloud & LWC Projects", category: "Section", target: "#projects" },
  { title: "Professional Certifications Credentials", category: "Section", target: "#certifications" },
  { title: "Community Leadership & Outreach", category: "Section", target: "#community" },
  { title: "Get In Touch Contact Form", category: "Section", target: "#contact" },
  { title: "Inventory Management System", category: "Project", target: "#projects" },
  { title: "Student Application System", category: "Project", target: "#projects" },
  { title: "Doctor Prescription Analyzer", category: "Project", target: "#projects" },
  { title: "Salesforce Certified AI Associate", category: "Certificate", target: "#certifications" },
  { title: "Google Cloud Professional Cloud Developer", category: "Certificate", target: "#certifications" }
];

function renderPaletteItems(query) {
  const container = document.getElementById("palette-results");
  if (!container) return;

  container.innerHTML = "";
  const filtered = paletteIndex.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div style="padding:15px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No results matching "${query}"</div>`;
    return;
  }

  filtered.forEach((item, index) => {
    const el = document.createElement("div");
    el.className = `palette-item ${index === 0 ? "active" : ""}`;
    el.innerHTML = `
      <span class="palette-item-title">${item.title}</span>
      <span class="palette-item-category">${item.category}</span>
    `;
    el.addEventListener("click", () => {
      toggleCommandPalette();
      const targetSec = document.querySelector(item.target);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: "smooth" });
      }
    });
    container.appendChild(el);
  });
}

/* ==========================================
   PROGRAMMATIC WEB AUDIO AMBIENT SYNTHESIZER
   ========================================== */
let audioCtx = null;
let synthGainNode = null;
let osc1 = null, osc2 = null;
let isMusicPlaying = false;

function initAmbientSynthesizer() {
  const musicBtn = document.getElementById("music-toggle-btn");
  if (!musicBtn) return;

  // Toggle Music state on shortcut key 'm'
  window.addEventListener("keydown", (e) => {
    if (e.key === "m" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      toggleMusic();
    }
  });

  musicBtn.addEventListener("click", toggleMusic);
}

function toggleMusic() {
  const musicBtn = document.getElementById("music-toggle-btn");
  if (!musicBtn) return;

  if (!isMusicPlaying) {
    startMusicSynth();
    musicBtn.classList.add("active");
    musicBtn.style.color = "var(--accent-color)";
    isMusicPlaying = true;
  } else {
    stopMusicSynth();
    musicBtn.classList.remove("active");
    musicBtn.style.color = "";
    isMusicPlaying = false;
  }
}

function startMusicSynth() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    
    synthGainNode = audioCtx.createGain();
    // Beautiful low background ambient drone level
    synthGainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);

    // Deep drone base frequency
    osc1 = audioCtx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(110, audioCtx.currentTime); // A2

    // Harmonizing perfect fifth frequency
    osc2 = audioCtx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(165, audioCtx.currentTime); // E3

    // Low-pass filter for smooth soft ambient texture
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(250, audioCtx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(synthGainNode);
    synthGainNode.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
  } catch (err) {
    console.error("Web Audio Synthesizer init failed:", err);
  }
}

function stopMusicSynth() {
  if (osc1) { osc1.stop(); osc1.disconnect(); }
  if (osc2) { osc2.stop(); osc2.disconnect(); }
  if (audioCtx) { audioCtx.close(); }
  audioCtx = null;
  osc1 = null;
  osc2 = null;
}

/* ==========================================
   READING MODE DYNAMIC CONTROLLER
   ========================================== */
function initReadingMode() {
  const readBtn = document.getElementById("reading-mode-toggle-btn");
  if (!readBtn) return;

  // Global toggle listener key 'r'
  window.addEventListener("keydown", (e) => {
    if (e.key === "r" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      toggleReadingMode();
    }
  });

  readBtn.addEventListener("click", toggleReadingMode);
}

function toggleReadingMode() {
  const readBtn = document.getElementById("reading-mode-toggle-btn");
  document.body.classList.toggle("reading-mode");
  if (document.body.classList.contains("reading-mode")) {
    readBtn.style.color = "var(--accent-color)";
  } else {
    readBtn.style.color = "";
  }
}

/* ==========================================
   PERFORMANCE FRAME MONITOR (FPS & DOM COUNT)
   ========================================== */
function initPerformanceMonitor() {
  const fpsText = document.getElementById("perf-fps");
  const domText = document.getElementById("perf-dom");
  if (!fpsText || !domText) return;

  let frames = 0;
  let lastTime = performance.now();

  function calcFps(time) {
    frames++;
    if (time > lastTime + 1000) {
      let fps = Math.round((frames * 1000) / (time - lastTime));
      fpsText.textContent = `${fps} FPS`;
      frames = 0;
      lastTime = time;
      
      // Update DOM nodes counts dynamically
      domText.textContent = `${document.getElementsByTagName("*").length} nodes`;
    }
    requestAnimationFrame(calcFps);
  }
  requestAnimationFrame(calcFps);
}



function showToast(message, isError = false) {
  const toast = document.getElementById("form-toast");
  if (!toast) return;
  const textSpan = toast.querySelector("span");
  if (textSpan) {
    textSpan.textContent = message;
  }

  const iconSvg = toast.querySelector(".toast-icon");
  if (iconSvg) {
    if (isError) {
      // Display warning error icon
      iconSvg.innerHTML = `<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>`;
      iconSvg.style.fill = "#EF4444";
      toast.style.borderColor = "#EF4444";
      toast.style.boxShadow = "0 0 15px rgba(239, 68, 68, 0.25)";
    } else {
      // Display success checkmark icon
      iconSvg.innerHTML = `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>`;
      iconSvg.style.fill = "var(--accent-color)";
      toast.style.borderColor = "var(--accent-color)";
      toast.style.boxShadow = "var(--glass-shadow)";
    }
  }

  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4500);
}

/* ==========================================
   SKILLS GRID CATEGORY FILTER
   ========================================== */
const TECH_STACK_DATA = [
  {
    id: "salesforce",
    category: "Salesforce Ecosystem",
    icon: `<svg viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>`,
    items: [
      { name: "Sales Cloud", desc: "CRM cloud solution automating sales processes, leads, and pipeline stages.", level: "90%", status: "Expert", use: "Opportunity pipeline management and lead conversion", projects: "Inventory Management System", certs: "Salesforce Associate" },
      { name: "Service Cloud", desc: "Customer support platform enabling omnichannel routing, case management, and SLAs.", level: "85%", status: "Advanced", use: "Customer case workflows and knowledgebase bases", projects: "Student Application Onboarding", certs: "Salesforce Associate" },
      { name: "Apex", desc: "OOP Java-like programming language executing on Salesforce multitenant runtime.", level: "90%", status: "Expert", use: "Triggers, Batch queues, Scheduled jobs, and REST API endpoints", projects: "Inventory Management, Student App", certs: "Postman API Expert" },
      { name: "Lightning Web Components", desc: "Modern visual rendering framework using shadow DOM and ES6+ standards.", level: "88%", status: "Advanced", use: "Interactive reactive user interfaces and data tables", projects: "Inventory Management System", certs: "Salesforce AI Associate" },
      { name: "Flow Builder", desc: "Declarative automation tool visual modeling of complex business logic.", level: "92%", status: "Expert", use: "Screen flows, Record-triggered flows, and Scheduled events", projects: "Student Application, Inventory sync", certs: "Salesforce Associate" },
      { name: "SOQL", desc: "Salesforce Object Query Language optimized for database record querying.", level: "90%", status: "Expert", use: "Data queries inside Apex classes and trigger loops", projects: "Inventory System, Student App", certs: "Salesforce Associate" },
      { name: "SOSL", desc: "Salesforce Object Search Language text search across multiple objects.", level: "80%", status: "Intermediate-Advanced", use: "Multi-field text indexing and lookup bars", projects: "Global Search Command Panel", certs: "Salesforce Associate" },
      { name: "Validation Rules", desc: "Declarative database validation expressions maintaining data cleanliness.", level: "95%", status: "Expert", use: "Preventing garbage data entries at database commit time", projects: "Student Application onboarding", certs: "Salesforce Associate" },
      { name: "Reports & Dashboards", desc: "Real-time analytics builder visual summaries of Salesforce records.", level: "88%", status: "Advanced", use: "Recruiter KPI metrics and stock status tracking charts", projects: "Inventory Management System", certs: "Salesforce Associate" },
      { name: "Security Model", desc: "Granular access model mapping via profiles, permission sets, and sharing levels.", level: "90%", status: "Expert", use: "Enforcing field-level security and record accessibility boundaries", projects: "Student Onboarding pipeline", certs: "Salesforce Associate" },
      { name: "Agentforce", desc: "Salesforce autonomous AI builder utilizing reasoning engines to orchestrate tasks.", level: "80%", status: "Intermediate-Advanced", use: "Automated support response agents and triggers", projects: "Agentforce Challenges", certs: "Salesforce AI Associate" },
      { name: "Experience Cloud", desc: "Customer and partner portal builder exposing CRM records securely.", level: "82%", status: "Intermediate-Advanced", use: "Exposing applicant profiles to incoming students", projects: "Student Portal Integration", certs: "Salesforce Associate" },
      { name: "Data Loader", desc: "Bulk data migration client tool for inserting, updating, and exporting records.", level: "90%", status: "Expert", use: "Upserting legacy application profiles into CRM objects", projects: "Legacy Database Onboarding", certs: "Salesforce Associate" }
    ]
  },
  {
    id: "cloud",
    category: "Cloud & DevOps",
    icon: `<svg viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>`,
    items: [
      { name: "Google Cloud", desc: "Cloud computing suite providing compute, storage, networking, and analytics.", level: "88%", status: "Professional", use: "Deploying microservices and managing VPC architectures", projects: "Doctor Prescription Analyzer", certs: "GCP Certified Cloud Developer" },
      { name: "Docker", desc: "OS-level virtualization engine packaging code into self-contained container images.", level: "82%", status: "Intermediate-Advanced", use: "Dockerizing Flask backend APIs for portable deployments", projects: "Doctor Prescription Analyzer", certs: "GCP Certified Cloud Developer" },
      { name: "Kubernetes", desc: "Open-source container orchestration engine managing scaled service nodes.", level: "75%", status: "Intermediate", use: "Automated container scaling and load balancing", projects: "Cloud Edge Sandbox", certs: "GCP Certified Cloud Developer" },
      { name: "GitHub Actions", desc: "CI/CD execution runner automating testing and deployment flows.", level: "85%", status: "Advanced", use: "Deploying Google Cloud Functions on main branch pushes", projects: "Portfolio Telemetry Actions", certs: "Accenture Software Engineering" },
      { name: "CI/CD", desc: "Automated test integration and artifact release pipeline principles.", level: "88%", status: "Advanced", use: "Continuous verification of python code formatting and style", projects: "Doctor Prescription Analyzer", certs: "GCP Certified Cloud Developer" },
      { name: "Linux", desc: "Unix-like open-source operating system standard cloud service shells.", level: "85%", status: "Advanced", use: "Writing bash loops and configuring server folder access levels", projects: "Prescription OCR deployment", certs: "GCP Certified Cloud Developer" },
      { name: "IAM", desc: "Identity & Access Management governing service accounts, keys, and roles.", level: "90%", status: "Expert", use: "Restricting cloud run invoke actions to gateway keys only", projects: "GCP Serverless API Gateway", certs: "GCP Certified Cloud Developer" },
      { name: "Cloud Storage", desc: "High-performance object bucket storage for large uncompressed static assets.", level: "92%", status: "Expert", use: "Archiving uploaded prescription image uploads for OCR jobs", projects: "Doctor Prescription Analyzer", certs: "GCP Certified Cloud Developer" },
      { name: "VPC", desc: "Virtual Private Cloud networking isolating infrastructure within private subnets.", level: "80%", status: "Intermediate-Advanced", use: "Connecting Cloud Run instances to internal cache servers securely", projects: "GCP Serverless API Gateway", certs: "GCP Certified Cloud Developer" },
      { name: "Compute Engine", desc: "Scalable virtual machine nodes running raw operating systems on Google host grids.", level: "85%", status: "Advanced", use: "Hosting dev environment servers and mock databases", projects: "Legacy Database Onboarding", certs: "GCP Certified Cloud Developer" }
    ]
  },
  {
    id: "programming",
    category: "Programming Languages",
    icon: `<svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`,
    items: [
      { name: "Java", desc: "Class-based object-oriented language for enterprise application logic.", level: "80%", status: "Advanced", use: "Data processing servers and algorithms design", projects: "B.Tech Academics", certs: "Accenture Software Engineering" },
      { name: "Python", desc: "High-level language optimized for readability, scripting, and machine learning libraries.", level: "85%", status: "Advanced", use: "Backend REST service APIs and data analysis scripts", projects: "Doctor Prescription Analyzer", certs: "Tata GenAI Simulation" },
      { name: "JavaScript", desc: "High-performance web scripting language running DOM elements and client processes.", level: "88%", status: "Advanced", use: "Floating docks, tilt triggers, and reactive DOM loaders", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" },
      { name: "HTML", desc: "Markup language defining the visual layout tree and SEO tag metrics.", level: "95%", status: "Expert", use: "Creating layout boundaries and accessibility hierarchies", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" },
      { name: "CSS", desc: "Stylesheet language modeling design styles, glass filters, and responsive grids.", level: "90%", status: "Expert", use: "Aesthetics optimization, keyframe animations, and light modes", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" },
      { name: "SQL", desc: "Structured Query Language standard relational database tables operations.", level: "85%", status: "Advanced", use: "Selecting records and joining tables across data pools", projects: "Student Database Migrations", certs: "Tata GenAI Simulation" }
    ]
  },
  {
    id: "frontend",
    category: "Frontend Development",
    icon: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>`,
    items: [
      { name: "HTML5 & CSS3", desc: "Modern responsive client skeleton formats and styling selectors.", level: "95%", status: "Expert", use: "Structuring UI skeletons and animating backdrop grid effects", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" },
      { name: "JavaScript ES6+", desc: "Modern scripting syntax supporting asynchronous events and modules.", level: "88%", status: "Advanced", use: "Running client telemetry clocks and modal viewers dynamically", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" },
      { name: "Lightning Web Components", desc: "Shadow DOM based custom HTML tags executing inside Salesforce orgs.", level: "88%", status: "Advanced", use: "Rendering live inventory records in interactive views", projects: "Inventory Management System", certs: "Salesforce AI Associate" },
      { name: "Responsive Design", desc: "Mobile-first layouts ensuring cross-device viewport adaptations.", level: "92%", status: "Expert", use: "Media breakpoint alignments and fluid layout structures", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" }
    ]
  },
  {
    id: "backend",
    category: "Backend Development",
    icon: `<svg viewBox="0 0 24 24"><path d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`,
    items: [
      { name: "Apex OOP", desc: "Salesforce server-side execution runtime supporting triggers and DML.", level: "90%", status: "Expert", use: "Database transaction handlers and trigger controller loops", projects: "Inventory CRM System", certs: "Postman API Expert" },
      { name: "Python Flask", desc: "Lightweight WSGI application framework providing RESTful API controllers.", level: "85%", status: "Advanced", use: "Exposing machine learning models and OCR scripts to web requests", projects: "Doctor Prescription Analyzer", certs: "Tata GenAI Simulation" },
      { name: "Node.js", desc: "Asynchronous event-driven Javascript engine running command script processes.", level: "78%", status: "Intermediate-Advanced", use: "Running small local build tools and local dev servers", projects: "Local Node Server simulations", certs: "Accenture Software Engineering" },
      { name: "Java OOP", desc: "Enterprise object architectures mapping business logic into service modules.", level: "80%", status: "Advanced", use: "Data service backends and object hierarchy pipelines", projects: "B.Tech Academy models", certs: "Accenture Software Engineering" }
    ]
  },
  {
    id: "ai",
    category: "AI & Automation",
    icon: `<svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 4.5L18.5 18H5.5L12 6.5z"/></svg>`,
    items: [
      { name: "Gemini API", desc: "Google advanced multimodal generative model access point.", level: "85%", status: "Advanced", use: "Analyzing scanned medical prescription text to extract drug tables", projects: "Doctor Prescription Analyzer", certs: "Tata GenAI Simulation" },
      { name: "Prompt Engineering", desc: "Instruction tuning optimization methodology maximizing LLM accuracy outputs.", level: "90%", status: "Expert", use: "System prompts layout templates inside Gemini analysis steps", projects: "Doctor Prescription Analyzer", certs: "Salesforce AI Associate" },
      { name: "OCR", desc: "Optical Character Recognition processing extracting text coordinates from images.", level: "82%", status: "Intermediate-Advanced", use: "Parsing hand-written notes into plain string blocks", projects: "Doctor Prescription Analyzer", certs: "Tata GenAI Simulation" },
      { name: "Flask", desc: "Backend web microframework serving AI endpoints.", level: "85%", status: "Advanced", use: "Orchestrating Gemini responses and OCR logic", projects: "Doctor Prescription Analyzer", certs: "Tata GenAI Simulation" },
      { name: "Claude Code", desc: "Autonomous AI agent coding workflow automation client.", level: "80%", status: "Intermediate-Advanced", use: "Writing shell scripts and modifying codebase structure in developer environments", projects: "Premium Portfolio Upgrades", certs: "Salesforce AI Associate" },
      { name: "AI-Assisted Development", desc: "Utilizing code generation tools to speed up boilerplate programming.", level: "90%", status: "Expert", use: "Boosting frontend layout build efficiency and unit test design", projects: "Developer Portfolio Enhancement", certs: "Salesforce AI Associate" }
    ]
  },
  {
    id: "tools",
    category: "Developer Tools",
    icon: `<svg viewBox="0 0 24 24"><path d="M19 15v-3h-2v3h-3v2h3v3h2v-3h3v-2h-3z"/></svg>`,
    items: [
      { name: "Git", desc: "Distributed version control system managing commit states and branches.", level: "90%", status: "Expert", use: "Resolving merge conflicts and version control tracking", projects: "GitHub Pinned Projects", certs: "Accenture Software Engineering" },
      { name: "GitHub", desc: "Cloud repository hosting interface offering automation scripts via Actions.", level: "90%", status: "Expert", use: "Managing release tags, issues lists, and public code shares", projects: "GitHub Telemetry Showcase", certs: "Accenture Software Engineering" },
      { name: "VS Code", desc: "Sleek code editor extending capability via customized plugins.", level: "95%", status: "Expert", use: "Developing LWC markup, JavaScript logic, and CSS style sheets", projects: "All portfolio works", certs: "Salesforce Associate" },
      { name: "Postman", desc: "API platform supporting endpoint request building, testing, and sharing.", level: "88%", status: "Advanced", use: "Testing Salesforce REST integrations and Gemini endpoint payloads", projects: "Inventory CRM connection", certs: "Postman API Expert" },
      { name: "Salesforce CLI", desc: "Command-line tool suite managing Salesforce environment connections and source deploys.", level: "85%", status: "Advanced", use: "Pushing source components to scratch orgs and running apex tests", projects: "Inventory CRM, Student App", certs: "Postman API Expert" },
      { name: "Chrome DevTools", desc: "Browser-based debugging suite assessing DOM nodes, CSS, and JS execution states.", level: "92%", status: "Expert", use: "Monitoring layout rendering speeds, active memory leaks, and light states", projects: "Premium Developer Portfolio", certs: "Accenture Software Engineering" }
    ]
  },
  {
    id: "databases",
    category: "Databases",
    icon: `<svg viewBox="0 0 24 24"><path d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`,
    items: [
      { name: "SOQL", desc: "Salesforce Object Query Language optimized for CRM multi-tenant databases.", level: "90%", status: "Expert", use: "Fetching custom object records inside Apex trigger blocks", projects: "Inventory Management System", certs: "Salesforce Associate" },
      { name: "Salesforce Database", desc: "Multi-tenant relational database backend hosting standard and custom object entities.", level: "92%", status: "Expert", use: "Defining custom relationship lookups, rollups, and security scopes", projects: "Student Application Onboarding", certs: "Salesforce Associate" },
      { name: "SQL", desc: "Standard language for querying and managing records in relational databases.", level: "85%", status: "Advanced", use: "Joining tables and filtering columns in structured databases", projects: "Legacy Database Onboarding", certs: "Tata GenAI Simulation" }
    ]
  }
];

function initSkillsFilter() {
  const searchInput = document.getElementById("tech-search-input");
  const filterChips = document.querySelectorAll(".tech-chip");
  const dashboardGrid = document.getElementById("tech-dashboard-grid");
  const tooltipCard = document.getElementById("tech-tooltip-card");

  if (!dashboardGrid) return;

  let activeFilter = "all";
  let searchQuery = "";

  function renderDashboard() {
    dashboardGrid.innerHTML = "";

    TECH_STACK_DATA.forEach(cat => {
      if (activeFilter !== "all" && cat.id !== activeFilter) {
        return;
      }

      const filteredItems = cat.items.filter(item => {
        const query = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(query) ||
               item.desc.toLowerCase().includes(query) ||
               item.use.toLowerCase().includes(query) ||
               item.projects.toLowerCase().includes(query) ||
               item.certs.toLowerCase().includes(query);
      });

      if (filteredItems.length === 0) {
        return;
      }

      const catCard = document.createElement("div");
      catCard.className = "tech-category-wrapper";
      
      let itemsHTML = filteredItems.map(item => {
        return `<span class="tech-item-badge" 
                      data-name="${item.name}" 
                      data-desc="${item.desc}" 
                      data-level="${item.level}" 
                      data-status="${item.status}" 
                      data-use="${item.use}" 
                      data-projects="${item.projects}" 
                      data-certs="${item.certs}">
                  ${item.name}
                </span>`;
      }).join("");

      catCard.innerHTML = `
        <div class="tech-category-card glass-card" style="padding: 24px; border-radius: 16px;">
          <div class="tech-category-title" style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px; font-weight: 700; color: var(--text-color);">
            ${cat.icon}
            <span>${cat.category}</span>
          </div>
          <div class="tech-items-list" style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${itemsHTML}
          </div>
        </div>
      `;

      dashboardGrid.appendChild(catCard);
    });

    bindTooltipEvents();
  }

  function bindTooltipEvents() {
    const badges = document.querySelectorAll(".tech-item-badge");
    badges.forEach(badge => {
      badge.addEventListener("mouseenter", (e) => {
        const name = badge.getAttribute("data-name");
        const desc = badge.getAttribute("data-desc");
        const level = badge.getAttribute("data-level");
        const status = badge.getAttribute("data-status");
        const use = badge.getAttribute("data-use");
        const projects = badge.getAttribute("data-projects");
        const certs = badge.getAttribute("data-certs");

        if (tooltipCard) {
          tooltipCard.innerHTML = `
            <div style="font-family: var(--font-heading); font-size: 1.05rem; font-weight: 700; color: var(--accent-color); margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center;">
              <span>${name}</span>
              <span style="font-size: 0.72rem; padding: 2px 6px; background: rgba(0, 229, 255, 0.1); border-radius: 4px; color: var(--accent-color);">${status}</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 10px;">${desc}</div>
            
            <div style="margin-bottom: 8px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 2px;">
                <span>Proficiency</span>
                <strong>${level}</strong>
              </div>
              <div class="tooltip-progress-bar">
                <div class="tooltip-progress-fill" style="width: ${level};"></div>
              </div>
            </div>
            
            <div style="font-size: 0.78rem; line-height: 1.4; border-top: 1px solid var(--card-border); padding-top: 8px; color: var(--text-muted);">
              <div style="margin-bottom: 4px;">🔧 <strong>Use Case:</strong> ${use}</div>
              <div style="margin-bottom: 4px;">🚀 <strong>Core Projects:</strong> ${projects}</div>
              <div>🏆 <strong>Cert:</strong> ${certs}</div>
            </div>
          `;
          
          tooltipCard.classList.add("show");
        }
      });

      badge.addEventListener("mousemove", (e) => {
        if (tooltipCard) {
          let x = e.clientX + 15;
          let y = e.clientY + 15;
          
          const tooltipWidth = tooltipCard.offsetWidth || 320;
          const tooltipHeight = tooltipCard.offsetHeight || 220;
          
          if (x + tooltipWidth > window.innerWidth) {
            x = e.clientX - tooltipWidth - 15;
          }
          if (y + tooltipHeight > window.innerHeight) {
            y = e.clientY - tooltipHeight - 15;
          }

          tooltipCard.style.left = x + "px";
          tooltipCard.style.top = y + "px";
        }
      });

      badge.addEventListener("mouseleave", () => {
        if (tooltipCard) {
          tooltipCard.classList.remove("show");
        }
      });
    });
  }

  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.getAttribute("data-filter");
      renderDashboard();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderDashboard();
    });
  }

  function renderRadarChart() {
    const container = document.getElementById("tech-radar-chart-container");
    if (!container) return;

    const width = 280;
    const height = 280;
    const cx = width / 2;
    const cy = height / 2;
    const r = 90; // max radius

    const axes = [
      { label: "CRM_SFDC", val: 0.95 },
      { label: "CLOUD_GCP", val: 0.88 },
      { label: "LANG_CODE", val: 0.85 },
      { label: "FRONTEND", val: 0.80 },
      { label: "BACKEND", val: 0.90 },
      { label: "DATABASES", val: 0.88 }
    ];

    const numAxes = axes.length;
    let polygonPoints = [];
    let gridPaths = [];
    let axisLines = [];
    let labels = [];

    // Generate concentric polygon grid (5 levels)
    for (let level = 1; level <= 5; level++) {
      const curR = (r / 5) * level;
      let points = [];
      for (let i = 0; i < numAxes; i++) {
        const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
        const x = cx + curR * Math.cos(angle);
        const y = cy + curR * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      gridPaths.push(`<polygon points="${points.join(" ")}" fill="none" stroke="rgba(0, 229, 255, ${0.04 + level * 0.03})" stroke-width="0.8" />`);
    }

    // Generate axis radial lines & labels
    for (let i = 0; i < numAxes; i++) {
      const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
      const endX = cx + r * Math.cos(angle);
      const endY = cy + r * Math.sin(angle);
      axisLines.push(`<line x1="${cx}" y1="${cy}" x2="${endX}" y2="${endY}" stroke="rgba(0, 229, 255, 0.15)" stroke-width="0.8" stroke-dasharray="2,3" />`);

      // Label coordinates
      const lblX = cx + (r + 28) * Math.cos(angle);
      const lblY = cy + (r + 14) * Math.sin(angle);
      const textAnchor = Math.cos(angle) > 0.1 ? "start" : (Math.cos(angle) < -0.1 ? "end" : "middle");
      labels.push(`<text x="${lblX}" y="${lblY}" text-anchor="${textAnchor}" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="8" font-weight="700" style="letter-spacing: 0.5px;">${axes[i].label}</text>`);
    }

    // Generate data polygon points
    for (let i = 0; i < numAxes; i++) {
      const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
      const curR = r * axes[i].val;
      const x = cx + curR * Math.cos(angle);
      const y = cy + curR * Math.sin(angle);
      polygonPoints.push(`${x},${y}`);
    }

    const svgContent = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow: visible;">
        <!-- Grid -->
        ${gridPaths.join("\n")}
        <!-- Axis lines -->
        ${axisLines.join("\n")}
        <!-- Skill Polygon -->
        <polygon points="${polygonPoints.join(" ")}" fill="rgba(0, 229, 255, 0.15)" stroke="var(--accent-color)" stroke-width="1.8" style="filter: drop-shadow(0 0 5px rgba(0, 229, 255, 0.4));" />
        <!-- Data Dots -->
        ${polygonPoints.map((pt, idx) => {
          const [x, y] = pt.split(",");
          return `<circle cx="${x}" cy="${y}" r="3" fill="var(--secondary-color)" stroke="var(--accent-color)" stroke-width="0.8" />`;
        }).join("\n")}
        <!-- Labels -->
        ${labels.join("\n")}
      </svg>
    `;

    container.innerHTML = svgContent;
  }

  renderDashboard();
  renderRadarChart();
}

/* ==========================================
   RECRUITER QUICK ACTION PANEL
   ========================================== */
function initRecruiterWidget() {
  const widget = document.getElementById("recruiter-floating-widget");
  if (!widget) return;

  document.addEventListener("click", (e) => {
    const panel = document.getElementById("recruiter-floating-panel");
    if (panel && panel.classList.contains("show")) {
      if (!widget.contains(e.target)) {
        panel.classList.remove("show");
      }
    }
  });
}

function toggleRecruiterPanel() {
  const panel = document.getElementById("recruiter-floating-panel");
  if (panel) {
    panel.classList.toggle("show");
  }
}


/* ==========================================
   FAQ ACCORDION COMPONENT
   ========================================== */
function initFAQAccordion() {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(q => {
    q.addEventListener("click", () => {
      const parent = q.parentElement;
      const isActive = parent.classList.contains("active");

      // Close all other FAQs
      document.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("active");
      });

      if (!isActive) {
        parent.classList.add("active");
      }
    });
  });
}



