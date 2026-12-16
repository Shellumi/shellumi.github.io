# Progress

- Initial scaffold: product landing page, downloads, changelog, server page, Starlight documentation, custom CSS, theme switching, upstream assets, release metadata script, static smoke test and deployment workflow proposed.
- Source: client and server README files and their linked docs. Native verification limitations explicitly surfaced.
- Verification: npm registry cannot be accessed from the current authoring environment. No local dependency installation, production build or browser test has been executed. CI and live deployment must be checked before marking complete.

## 2026-11-30 — Landing-page motion
- Baseline CI and Pages deployment succeeded for ed91336 (run 46405856789; nine generated HTML pages, eight required routes verified).
- Added a sparse CSS glyph background and a responsive, animated SVG topology showing three illustrative vaults and independent host profiles next to the real screenshot. Added manual pause, reduced-motion support, offscreen/hidden-tab suspension, and static build assertions. No new dependencies.
- New revision: source reviewed; production build and browser motion/layout tests not yet executed in authoring environment. The topology is illustrative, not live monitoring or a proxy. Actual visual performance must be measured in a browser.

## 2026-11-30 — Full-height Matrix loop and original icon pack
- Fixed the visible mid-hero reset by animating each trail from fully above the hero to fully below it. Removed the on-page pause button at maintainer request; system reduced motion and automatic offscreen/tab suspension remain.
- Imported 14 original PNGs byte-for-byte, using the exact 256×256 hover Shellumi logo and 128×128 regular feature/platform icons. Added icons to home, downloads and server cards, and used the local logo in header, favicon, topology and documentation. Asset source and hashes recorded.
- Added static checks for full travel declaration, absence of pause control, original PNG bytes/dimensions, and local icon references. New revision build and browser visual/performance tests pending.

## 2026-12-16 — Supplied landing-page redesign
- Integrated the supplied HTML, CSS and JavaScript into Astro. The original landing-page layout, animation, simulated terminal, interactive vaults, feature explorer and command palette are retained. Reused identical local image assets and kept all eleven sanitized screenshots. Existing documentation, architecture, changelog and download routes remain intact.
- Restored links to platform-specific downloads and installation instructions, including safe fallback for mobile/unknown devices. Disabled donation QR codes, copying and wallet actions because the supplied addresses were placeholders; no payment address is published.
- Existing icon integrity, download selection tests and architecture route checks retained; static homepage checks updated for the new design. Local JavaScript syntax and asset hashes verified. The authoring container has no GitHub/npm network access and no browser build was executed; CI and deployment must be checked. The provided design uses CDN-hosted animation/QR scripts and fonts, with reduced-motion/no-animation fallback; full desktop/mobile browser acceptance is pending.

## 2026-12-16 — Real product imagery and homepage downloads
- Removed the simulated browser shell and six HTML application mockups. Reused the previously sanitized terminal, host, identity, synchronization and workspace screenshots; file transfer and remote desktop are presented as capability summaries until matching sanitized screenshots can be imported. Added discovery and saved workspace capability tabs without replacing the landing-page design.
- Homepage now imports the existing release selector, detects platform and architecture, links directly to the compatible published package when known, offers explicit architecture links when ambiguous, and links to the relevant GitHub release for other platforms. Uses the build-time release snapshot on API failure. No automatic download is triggered.
- Added static regression checks. New supplied archive screenshots have not been uploaded or anonymized; the existing 11 sanitized gallery images remain. Local production build and visual browser acceptance were not run; CI verification pending.

- Removed the redundant HTML dashboard title bar and traffic-light controls; the actual screenshot retains its original native window chrome. Added a static regression assertion. Deployment verification pending.

- Corrected the hero command ticker against the upstream shellumi-cli main.rs USAGE and command dispatch; examples now invoke shellumi-cli with the required database path when applicable. Example database and hostname are illustrative, not live connections. Build and deployment not yet verified.

- Imported all 29 screenshots from the maintainer's supplied archive as WebP files with current- prefixes to avoid stale cached assets. Replaced host/group and identity/key names with illustrative labels, and sanitized other identifying details where identified. Homepage dashboard, terminal, feature panels, and gallery now reference this set. Added real SFTP and RDP images with cropped fit, cloud discovery, new sync and workspace screenshots, and the original vault icon in the security panel. Fixed ticker layout and removed unintended visible accessibility text. Source and blob hashes verified; full CI and browser layout not yet verified.

- Fixed gallery clipping by allocating a bounded viewport-height grid to heading, screenshot track, captions and progress controls during desktop pinning. Removed individual screenshot parallax and forced image containment. Narrow or short screens use a native horizontally scrollable track instead of pinning. Browser acceptance and CI pending.

- Made the fixed navigation persistent, restored alternative platform cards with compatible release links and explicit macOS architecture choices, and added a separate small link to the full GitHub release history. The download watermark now derives the patch version from the latest published release rather than the section index. Refreshed the client fallback release list from GitHub (v0.0.6-alpha); CI and visual acceptance pending.

- Reviewed the maintainer's screen recording: the previous pinned gallery could overlap the Features section, jump, and leave blank space. Removed gallery pinning and per-image transforms entirely; gallery now uses normal page flow, native horizontal scrolling, arrow controls, keyboard navigation and complete contained screenshot frames. Reduced primary display heading sizes approximately 9–10%, preserving typography and gradients. Static regression checks updated; CI and visual acceptance pending.

- Restored desktop vertical-to-horizontal gallery interaction at maintainer request, using native sticky layout and page scroll distance rather than GSAP pinning. Hidden horizontal scrollbars in all modes; preserved arrows and reduced-motion/short-screen fallback. The sticky viewport uses bounded rows for heading, complete screenshots and controls, and releases at the last screenshot. Heading sizes unchanged from preceding revision. CI and full website browser acceptance pending.

- Unified all gallery frames to a compact 16:10 aspect ratio (maximum 520 CSS pixels wide, reduced on shorter/narrower viewports), with center-cropped screenshots and no internal letterboxing. Gallery rows now size to the cards instead of stretching them to fill the sticky viewport. Controls stay directly beneath the captions, with explicit bottom safe-area clearance. Preserved vertical-to-horizontal page scrolling, hidden scrollbars, keyboard controls, all 29 images, and heading sizes. CI and full browser acceptance pending.

- Enlarged uniform center-cropped gallery frames to a maximum of 780 × 487.5 CSS pixels, with viewport-height constraints retained; images now have explicit absolute sizing inside aspect-ratio frames and all 29 are eagerly requested instead of relying on lazy loading in a horizontally clipped track. Restored the original startup progress/logo/curtain visual with a local animation independent of the external GSAP scripts and their loading delays; the original percentage is an illustrative startup animation, not actual vault initialization. Reduced-motion and direct section links remain respected. CI and full browser acceptance pending.
