# Premium Developer Portfolio - Project Summary

This project is a modern, premium, and highly interactive static web application representing the professional developer portfolio of **Rahul Kumar Roy**. It utilizes clean vanilla technologies (HTML5, CSS3, and JavaScript) to construct a high-fidelity experience optimized for visual excellence, performance, and SEO.

---

## 📂 Repository Structure

```text
Portfolio Webapp/
│
├── index.html            # Core HTML5 page skeleton and metadata schemas
├── robots.txt            # SEO search crawler instructions
├── sitemap.xml           # SEO sitemap index structure
├── README.md             # High-level overview and run instructions
├── CHANGELOG.md          # History of notable version releases and UI refactors
├── CODE_OF_CONDUCT.md    # Community standards and guidelines
├── CONTRIBUTING.md       # Guidelines for contributing to the repository
├── LICENSE               # MIT License declaration
├── PROJECT_SUMMARY.md    # Detailed project documentation and current system summary
├── SECURITY.md           # Security policies and reporting process
├── vercel.json           # Vercel deployment headers and cache rules
├── favicon.ico           # Website favicon icon
├── favicon.png           # High-resolution PNG favicon
│
├── css/
│   ├── style.css         # Typography, global CSS custom properties, and grid layouts
│   ├── responsive.css    # Responsive mobile-first media query breakpoints
│   └── animations.css    # Keyframe presets (pulsing glows, HUD scanning effects)
│
├── js/
│   ├── script.js         # Navigation, widgets, telemetry, Supabase integration, and form validators
│   ├── email_config.js   # EmailJS configuration parameters (Service ID & Public Key)
│   ├── supabase_config.js# Supabase API integration setup and database client initialization
│   ├── particles.js      # Lightweight 2D canvas mouse-repulsion and node network engine
│   └── animation.js      # Custom GSAP-style staggered reveals and scroll parallax engine
│
├── folder/               # Original uncompressed certification scans and resume source
│
└── assets/
    ├── resume.pdf        # Downloadable developer resume
    ├── images/
    │   ├── profile.webp  # Avatar photo used in hero and navigation bar
    │   ├── inventory_system.png      # Project preview image
    │   ├── prescription_analyzer.png  # Project preview image
    │   └── student_portal.png         # Project preview image
    └── certificates/     # Web-optimized certificate images loaded dynamically
        ├── accenture_se.webp
        ├── aws_solutions.webp
        ├── build_with_ai.webp
        ├── cloud_edge_internship.webp
        ├── google_cloud.webp
        ├── postman_expert.webp
        ├── salesforce_ai.webp
        ├── sushacks_participation.webp
        └── tata_genai.webp
```

---

## 🛠️ Technology Stack & Architectures

1. **Frontend Architecture**:
   - Built entirely on **Semantic HTML5** and **Vanilla JavaScript**.
   - Standardized on a high-contrast **Dark Mode HUD Design** using global CSS custom properties for sleek, dark aesthetic consistency across all components.

2. **Core Animation Engines & Interactivity**:
   - **`particles.js`**: Operates on an HTML5 Canvas element. Renders a dynamic node network with particles bouncing off bounding boxes and calculating distances to mouse coordinates for repulsion. Optimized with an `IntersectionObserver` to halt execution loops when out of viewport.
   - **`animation.js`**: Controls scroll-reveal loops. Staggers element visibility using customized cubic-bezier transitions (`cubic-bezier(0.25, 1, 0.5, 1)`), eliminating heavy external animation libraries.

3. **Backend Integration & Telemetry**:
   - **EmailJS Integration**: Configured in `js/email_config.js` to dispatch form submissions asynchronously.
   - **Supabase Persistence**: Integrated via `js/supabase_config.js` to log contact inquiries into Supabase tables alongside client browser/OS telemetry and location details.

4. **SEO & Metadata**:
   - Implements structured semantic metadata using **JSON-LD Schema.org Person** markup.
   - Configured with Open Graph (`og:`) and Twitter Card elements for visual sharing support across platforms.
   - Optimized search crawl compliance with dedicated `robots.txt` and `sitemap.xml`.

---

## 💡 Highlighted Interactive Features

- **Dynamic Navigation & Scroll Progress**: A progress indicator bar tracks reader position across the page. Sticky HUD header dynamically transitions background blur on scroll.
- **Scrambled Typing Subtitles**: An auto-deleting typing animation showcasing roles (*Salesforce Developer*, *Google Cloud Developer*, *AI Enthusiast*) with sci-fi glyph decrypting effects.
- **Consolidated About Me Card Grid**: A 3-column card grid containing the professional Bio & Objective, a tabbed Education & Stats view, and a dedicated Research & Awards highlight card (featuring the published ICFAI HCI paper).
- **Interactive Tech Stack Dashboard & Radar**: A JSON-driven dashboard featuring search inputs, category filter chips, tech badges with cursor-following detailed tooltips, and an embedded SVG Tech Stack Radar visualizer.
- **Upgraded Projects Showcase**: Renders custom screenshot mockups with enriched metadata fields (Duration, Role, System Architecture summaries, Key Features list, Business & Technical Impact metrics, Status Badges, and Live Simulation links).
- **Interactive Contact Form with Subject Support**: Includes dedicated input fields for Name, Email, Subject, and Message with full client validation, bot detection (honeypot trap & fast-typing check), 60-second rate limiting, and dual backend submission (EmailJS + Supabase logging with subject headers).
- **Recruiter Resources Access Section**: A clean recruiter-oriented layout featuring a visual document preview mockup, download tracking counters, ATS badges, and direct call-to-actions (LinkedIn, GitHub, Email, Phone, and Contact).
- **Floating Recruiter Quick Action Widget**: A fixed briefcase widget at the bottom-left of the viewport with a pulsing status dot. Clicking slides out a micro recruiter card containing core contact info, current availability, and downloadable resources.
- **Credentials Modal Viewer**: A pop-up container renders certification images dynamically from structured keys to reduce initial page load size.
- **Embedded Telemetry Widgets**: 
  - Live clock ticking on local system time.
  - Custom weather algorithm reacting to diurnal cycles.
  - Client visitor tracking via persistent browser `localStorage`.
- **Card-Tilt Glare Engine**: Projects and certifications tilt dynamically based on cursor relative offsets to form 3D perspective hover states.
- **Inline Resume Viewer**: Interactive popup rendering an embedded version of the B.Tech resume without forcing immediate file downloads.
