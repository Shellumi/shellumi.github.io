# Shellumi website

Official static website and documentation for the Shellumi open-source project.

## Development
Use Node.js 24 and npm. Run `npm install`, `npm run dev`, and `npm run verify`.
`npm run releases` refreshes public release metadata; the site builds with a bundled empty fallback if GitHub is unavailable. Never put tokens in client code.

## Deployment
In repository Settings → Pages select GitHub Actions. The Pages workflow builds on main pushes, manual dispatch and a daily schedule, and verifies required output routes before deployment. Pull requests build without deploying. Review successful runs before declaring a deployment live.

The initial website intentionally links to the authoritative client/server guides instead of copying unverified instructions. Existing source repositories remain at MJKhaani.
