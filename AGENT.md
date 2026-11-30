# Website agent instructions

- Read PROJECT.md, upstream client and server documentation and current QA status before changing public feature statements.
- Never promote an untested feature to stable or invent downloads, screenshots, security guarantees or platform support.
- Keep all website work in this repository. Do not modify or transfer either application repository without explicit approval.
- Use static Astro pages and Starlight guides. Keep dependency changes minimal; commit a generated lockfile once installation is possible and switch CI to npm ci.
- Do not add analytics, mandatory cookies, secrets, visitor credential collection or a backend.
- Run npm run verify for every change; add regression tests for defects. Verify desktop/mobile layout, keyboard navigation, theme contrast, downloads, link health, and build output.
- Document progress, limitations, and test evidence in PROGRESS.md; never claim an unexecuted test passed.
- Keep GitHub Actions least-privilege; deploy only trusted main builds.
