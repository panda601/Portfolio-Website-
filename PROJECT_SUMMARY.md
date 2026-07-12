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
├── vercel.json           # Vercel deployment headers and cache rules
│
├── css/
│   ├── style.css         # Typography, global CSS custom properties, and grid layouts
│   ├── style.min.css     # Production-minified stylesheet loaded by index.html
│   ├── responsive.css    # Responsive mobile-first media query breakpoints
│   └── animations.css    # keyframe presets (pulsing glows, custom timers)
│
├── js/
│   ├── script.js         # Navigation, theme controllers, widgets, and form validators
│   ├── script.min.js     # Production-minified core javascript loaded by index.html
│   ├── particles.js      # Lightweight 2D canvas mouse-repulsion particle engine
│   ├── particles.min.js  # Production-minified canvas particle engine
│   ├── animation.js      # Custom GSAP-style staggered reveals and scroll parallax engine
│   └── animation.min.js  # Production-minified animation engine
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
   - Built entirely on **Semantic HTML5** and **Vanilla Javascript**.
   - Theme configurations are handled using standard CSS custom properties mapping to a `[data-theme="dark/light"]` selector on the root element.

2. **Core Animation Engines**:
   - **`particles.js`**: Operates on a HTML5 Canvas element. Particles bounce off bounding boxes and calculate distances to mouse coordinates to repel dynamically. Optimized with an `IntersectionObserver` to automatically halt animation execution loops when the canvas is scrolled out of the viewport.
   - **`animation.js`**: Controls page scroll-reveal loops. Staggers element visibility using customized cubic-bezier transitions (`cubic-bezier(0.25, 1, 0.5, 1)`), eliminating the need for bulky animation libraries.

3. **SEO & Metadata**:
   - Implements structured semantic metadata using **JSON-LD Schema.org Person** markup.
   - Configured with Open Graph (`og:`) and Twitter Card elements for visual sharing support across platforms.
   - Optimized search crawl compliance with dedicated `robots.txt` and `sitemap.xml`.

---

## 💡 Highlighted Interactive Features

- **Dynamic Navigation & Scroll Progress**: A progress indicator bar tracks reader position across the page. Sticky header dynamically transitions backgrounds.
- **Typing Subtitles**: An auto-deleting typing animation showcases roles (*Salesforce Developer*, *Google Cloud Developer*, *AI Enthusiast*).
- **Consolidated About Me Card Grid**: A 3-column card grid containing the professional Bio & Objective, a tabbed Education & Stats view, and a dedicated Research & Awards highlight card (featuring the published ICFAI HCI paper).
- **Interactive Tech Stack Dashboard**: A JSON-driven dashboard replacing the static grid, containing search inputs, category filter chips, and interactive tech badges. Supports a cursor-following fixed-position detailed tooltip displaying use-cases, core projects, and corresponding certifications on hover.
- **Upgraded Projects Showcase**: Renders custom screenshot mockups with enriched metadata fields (Duration, Role, System Architecture summaries, Key Features list, Business & Technical Impact metrics, Status Badges, and Live Simulation links).
- **Recruiter Resources Access Section**: A clean recruiter-oriented layout featuring a visual document preview mockup, download tracking counters, ATS badges, and direct call-to-actions (LinkedIn, GitHub, Email, Phone, and Contact).
- **Floating Recruiter Quick Action Widget**: A fixed briefcase widget at the bottom-left of the viewport with a pulsing status dot. Clicking slides out a micro recruiter card containing core contact info, current availability, and downloadable resources.
- **Credentials Modal Viewer**: A pop-up container renders certification images dynamically from structured keys to reduce initial page load size.
- **Embedded Telemetry widgets**: 
  - Live clock ticking on local system time.
  - Custom weather algorithm reacting to diurnal cycles.
  - Client visitor tracking via persistent browser `localStorage`.
- **Card-Tilt Glare Engine**: Projects and certifications tilt dynamically based on cursor relative offsets to form 3D perspective hover states.
- **Inline Resume Viewer**: Interactive popup rendering an embedded version of the B.Tech resume without forcing files downloads immediately.

