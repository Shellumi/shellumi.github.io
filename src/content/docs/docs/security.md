---
title: Security and privacy
---
Shellumi is designed around local-first use, separate encrypted vaults and OS credential-store integration. The client does not require an account for local-only operation. The optional Google Drive and self-hosted server integrations involve network requests and distinct data-handling considerations.

These are design goals and documented behaviors, not an independent security audit or a guarantee of production readiness.

- [Client security documentation](https://github.com/MJKhaani/Shellumi/tree/main/docs/security)
- [Synchronization architecture](https://github.com/MJKhaani/Shellumi/tree/main/docs/synchronization)
- [Server threat model](https://github.com/MJKhaani/Shellumi-Server/blob/main/docs/security/THREAT_MODEL.md)
- [Report a vulnerability privately](https://github.com/MJKhaani/Shellumi/blob/main/SECURITY.md)

## Explore the architecture

- [Vault security](/vault-security/)
- [Multi-company workflows](/workflows/)
- [Self-hosted Shellumi Server](/server/)

## Website privacy
This static website does not implement accounts, analytics, tracking scripts or contact forms. It stores an optional appearance preference locally. GitHub hosts the website and downloads; the imported icon pack assets are served locally by the website, and the sanitized gallery screenshots are served locally; GitHub may process requests under its own privacy policies. Build-time release metadata requests use public GitHub release information. The download page also requests public release metadata directly from GitHub without visitor credentials; browser platform detection runs locally. GitHub may receive normal request metadata such as IP address.
