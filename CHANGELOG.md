# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-12
### Added
- **Futuristic HUD UI:** Redesigned header navbar into a floating telemetry dock with ticking timezone clocks, live simulated network latency tracker, and SVG branding orbits.
- **Scrambled Role Subtitles:** Upgraded typing cycle subtitle with random sci-fi decrypting glyphs.
- **Holographic Profile Scanner:** Wrapped bio image in a green rotating coordinates orb and visual laser scanning mask.
- **Constellation Background:** Reworked particle engine in `particles.js` to draw neon green/purple glowing hexagonal nodes and gradient connections.
- **Tech Stack Radar:** Embedded interactive SVG Radar chart with dynamic hover coordinate tooltips showing related certifications.
- **EmailJS Contact Form:** Fully functional Contact form with advanced client browser/OS telemetry parser, public IP geolocation capture, honeypot traps, fast-typing bot detectors, and 60-second cooldown rate limits.
- **Zero-Flash Theme Toggle:** Head block script that reads local preference pre-rendering to eliminate white theme flickering.

### Changed
- Refactored file loads to directly link active source files instead of minified copies.
- Purged unused sections (GitHub dashboard, blog pages, newsletter links) and counter scripts.

### Fixed
- Fixed theme toggler selector conflict.
- Fixed local stylesheet preloading `net::ERR_FAILED` under `file://` protocol.
