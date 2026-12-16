# Shellumi official website

## Goal
Free, static product website and searchable documentation for the MIT-licensed Shellumi client and optional Shellumi Server.

## Architecture
Astro with Starlight, responsive custom CSS, GitHub Pages, GitHub Actions and build-time release metadata from public GitHub APIs. No paid hosting, runtime backend or database. Existing source repositories stay at MJKhaani. English is the initial language.

## Scope
Landing page, downloads, server overview, changelog, documentation, security/privacy, contribution links, roadmap link and source links. Use real upstream logo and screenshot. Clearly mark alpha software and verification limits.

## Acceptance
Successful dependency install, static build and route smoke tests; responsive and keyboard-accessible UI in both themes; correct release URLs and pre-release labels; no fake release metadata or secrets; GitHub Pages deployment confirmed by live URL. Keep the site usable if the GitHub release API fails.

## Follow-ups
Commit a reproducible npm lockfile; validate live deployment; add browser automation, complete docs import with attribution and versioning, accessibility audit, broader platform screenshot coverage and release-triggered dispatch if requested.

## Landing-page motion
Use a sparse, edge-weighted Matrix-inspired background and an illustrative animated diagram showing the client, isolated vaults and their host profiles alongside the actual screenshot. No animation framework, canvas loop, telemetry or implication of network proxying. Respect system reduced motion, avoid an on-page pause button, suspend offscreen/hidden motion, and stack panels on small screens.

## Icon assets
Use original Shellumi icons stored in public/icons, 128px regular for feature and platform cards and the exact 256px hover logo for branding, topology, favicon and documentation. Preserve upstream bytes and record source blob hashes in the manifest. Matrix trails travel the entire hero height plus their own height and reset only outside the clipping region.

## Product architecture pages
The public server, vault-security and multi-company workflow pages explain the encrypted core directory, opt-in manual Google Drive sync, independent company servers and per-device enrollment. Keep architecture claims aligned with upstream verification and deployment warnings; no independent audit or production readiness is implied. The gallery uses eleven locally served sanitized WebP screenshots.

## Platform-aware downloads
Use the public releases list (including previews), select the highest semantic version containing a matching desktop package or executable per platform/architecture, and prefer the package within that release. Build-time snapshot and live browser refresh share validation and selection logic. Platform hints are processed locally; ambiguous CPU or unsupported OS requires manual selection. Never guess Apple Silicon from a MacIntel user agent or trigger automatic downloads. Daily Pages refresh remains a fallback.

## December 16, 2026 — Supplied landing-page design
The supplied design supersedes the previous landing-page-specific motion/layout implementation. Keep the Astro/Starlight documentation and existing release selector, architecture and changelog routes. The landing page uses its own CSS and JavaScript, including pinned third-party animation libraries from CDNs; the terminal and topology are illustrative. Preserve original image bytes, reduced-motion support and offline/no-script fallbacks. Crypto support remains disabled until maintainer-approved public addresses are supplied.

## December 16, 2026 — Homepage content correction
Replace simulated application screens with existing sanitized product images or clearly labeled text capability summaries. Preserve topology as an explicitly conceptual diagram. Homepage and download route share release selection and validation, with explicit architecture choices where detection is ambiguous. Import new screenshots only after privacy review and anonymization.

- Current gallery uses 29 locally served screenshots from the maintainer's December 16 archive, with illustrative infrastructure identifiers and current- asset URLs. The security capability uses the original vault icon; file and remote desktop capabilities show real application images.
