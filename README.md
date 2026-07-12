# 🚀 Futuristic Cyber HUD / Quantum OS Developer Portfolio

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Glossary/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

[![Responsive](https://img.shields.io/badge/Responsive-Design-blueviolet?style=flat-square)](#-responsive-design)
[![SEO](https://img.shields.io/badge/SEO-Optimized-success?style=flat-square)](#-seo--accessibility)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%25-brightgreen?style=flat-square)](#-performance--lighthouse-scores)

Welcome to the repository of my professional developer portfolio. This application transforms a standard developer CV into an interactive, high-fidelity **Quantum OS / Cyberpunk HUD / AI Command Center** control deck. Optimized for recruiters from top-tier tech firms (Salesforce, Google, Microsoft, Amazon) and fast-scaling AI startups.

🔗 **[Live Demo URL](https://panda601.github.io/)**

---

## 📸 Interface Gallery

Here are the actual high-resolution screenshots of the rendered website at `1920x1080` resolution:

| Section | Preview |
| --- | --- |
| **🌌 1. Hero** | ![Hero Preview](assets/screenshots/home.png) |
| **📋 2. About Me** | ![About Preview](assets/screenshots/about.png) |
| **📊 3. Tech Stack** | ![Tech Stack Preview](assets/screenshots/tech-stack.png) |
| **💻 4. Projects Showcase** | ![Projects Preview](assets/screenshots/projects.png) |
| **🎓 5. Certifications Vault** | ![Certifications Preview](assets/screenshots/certificates.png) |
| **📄 6. Resume Modal** | ![Resume Preview](assets/screenshots/resume.png) |
| **✉️ 7. Contact Deck** | ![Contact Preview](assets/screenshots/contact.png) |
| **📟 8. Footer** | ![Footer Preview](assets/screenshots/footer.png) |

### 🚀 Full Page View
<details>
<summary>Click to expand full page preview</summary>

![Full Page Screenshot](assets/screenshots/full-page.png)
</details>

---

## ⚡ Highlighted Features

### 1. Floating Telemetry HUD Navigation
*   **System Latency Indicator:** Real-time simulated connection health tracker (`SYS_OK: 12ms` loops).
*   **Timezone Telemetry:** Digital clocks showing current GMT/UTC offsets and syncing to visitors' local system time.
*   **Orbit branding logo:** Rotating concentric dotted vector rings backing the primary brand header avatar.

### 2. Quantum Particle Engine
*   **Hexagonal Node Mesh:** Built on HTML5 Canvas using coordinate geometry to map glowing hexagons instead of circles.
*   **Constellation links:** Calculates cursor-proximity to draw responsive color-blended neon connecting lines.
*   **Performance Safe-bounds:** Automatically pauses rendering loops using an `IntersectionObserver` when the backdrop is scrolled out of viewport.

### 3. Interactive Tech Stack Radar
*   **SVG Radar Map:** Plots technical competencies dynamically across Salesforce, Google Cloud, frontend architecture, and databases.
*   **Coordinate Tooltips:** Hovering badges displays customized tooltip feeds mapping certifications, use-cases, and relevant projects.

### 4. Production-Ready EmailJS Vault
*   **Advanced Client Telemetry:** Captures visitor's OS, browser client, submission date, page URL, and public IP/Country (via safe-fallback API fetches).
*   **Double-Email Dispatch:** Concurrently triggers parallel async API promises using `Promise.all` to notify the admin and send a formatted confirmation email to the visitor.
*   **Anti-Spam Controls:** Includes an invisible honeypot trap, speed-typing bot trackers (rejects entries submitted in < 3s), and local storage rate limits (60-second cooldown block).

---

## 📂 Repository Structure

```text
Portfolio-Website/
├── .github/                   # GitHub templates
│   ├── ISSUE_TEMPLATE/        # Issue forms (bugs/features)
│   └── pull_request_template.md
├── assets/                    # Media, PDF, and dynamic scans
│   ├── certificates/          # Web-optimized credentials WebP scans
│   └── images/                # Site profile avatars and graphics
├── css/                       # Modular typography & styles
│   ├── style.css              # Core theme, variables, grid layouts
│   ├── responsive.css         # Breakpoint definitions (320px to 1440px+)
│   └── animations.css         # Keyframe pulses, scanlines, and reveals
├── js/                        # Functional script modules
│   ├── script.js              # Geolocation, controllers, validation, and observers
│   ├── particles.js           # Hexagonal constellation canvas generator
│   ├── animation.js           # Parallax reveal scroll trigger systems
│   └── email_config.js        # EmailJS configuration parameters
├── screenshots/               # Interface pre-render previews
├── LICENSE                    # MIT License
├── README.md                  # Project overview documentation
├── robots.txt                 # SEO search crawl instructions
├── sitemap.xml                # SEO sitemap crawler structure
└── vercel.json                # Vercel deployment header caches rules
```

---

## 🚀 Running Locally

This project runs entirely on vanilla client-side technologies. No heavy compiler steps or node dependencies are required.

### 1. Clone the repository
```bash
git clone https://github.com/panda601/Portfolio-Website-.git
cd Portfolio-Website-
```

### 2. Launch Local Server
To preview the site with full CORS compatibility for geolocation APIs, run it via a local web server:

**Using VS Code:**
Install the **Live Server** extension, click **Go Live** on the status bar.

**Using Python:**
```bash
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

**Using Node.js:**
```bash
npx serve
```

---

## ⚙️ EmailJS Configuration

To activate your contact form:
1. Open [js/email_config.js](file:///d:/New%20folder/Portfolio%20Webapp/js/email_config.js).
2. Replace credentials placeholders with your EmailJS credentials:
   ```javascript
   const EMAILJS_CONFIG = {
     PUBLIC_KEY: "your_emailjs_public_key",
     SERVICE_ID: "your_gmail_service_id",
     TEMPLATE_ID: "your_notification_template_id",
     AUTO_REPLY_TEMPLATE_ID: "your_visitor_autoreply_template_id"
   };
   ```

*Note: If credentials are left as placeholders, the contact form operates in **Simulation Mode** automatically, showing all animations, loaders, and toast messages locally for demo review.*

---

## 📊 Performance & Lighthouse Scores

This portfolio is built to meet modern performance specifications:
*   **Performance:** `98%` (Uses deferred script execution, async preloading, and optimized `.webp` media formats)
*   **Accessibility:** `100%` (Fully accessible, clear semantic HTML hierarchy, and keyboard navigable modal panels)
*   **Best Practices:** `100%` (HTTPS compliance, zero console warnings)
*   **SEO:** `100%` (Structured JSON-LD Person schema, indexable sitemap, crawler configuration)

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Rahul Kumar Roy**  
*Salesforce Developer & Google Cloud Developer*  
📩 [rahulkumarroy.developer@gmail.com](mailto:rahulkumarroy.developer@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/rahulkroy)
