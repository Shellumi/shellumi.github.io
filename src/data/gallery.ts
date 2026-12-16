import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const gallery = [
  {
    "id": "current-overview",
    "title": "Infrastructure dashboard",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-hosts",
    "title": "Hosts and groups",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-identities",
    "title": "Keys and identities",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-terminal",
    "title": "Split terminals and input broadcasting",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-sftp",
    "title": "SFTP and transfer queue",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-rdp",
    "title": "Remote Desktop (RDP)",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-vnc",
    "title": "VNC and Apple VNC",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-cloud-discovery",
    "title": "Cloud discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-self-hosted-discovery",
    "title": "Self-hosted discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-aws",
    "title": "AWS discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-azure",
    "title": "Microsoft Azure discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-digitalocean",
    "title": "DigitalOcean discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-vcenter",
    "title": "VMware vCenter discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-proxmox",
    "title": "Proxmox discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-jumpserver",
    "title": "JumpServer discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-cisco-cdp",
    "title": "Recursive Cisco CDP discovery",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-multiple-vaults",
    "title": "Multiple vaults",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-google-drive",
    "title": "Google Drive backup and sync",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-ssh-keys",
    "title": "Local and vault-based SSH keys",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-known-hosts",
    "title": "Known hosts",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-workspaces",
    "title": "Saved workspaces",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-snippets",
    "title": "Snippet packages",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-tunnels",
    "title": "SSH tunnels",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-recordings",
    "title": "Session recordings",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-recording-playback",
    "title": "Recording playback and export",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-legacy-ssh-monitoring",
    "title": "Legacy SSH and monitoring settings",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-settings",
    "title": "Application settings",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-app-themes",
    "title": "Application themes",
    "description": "Actual Shellumi alpha screenshot."
  },
  {
    "id": "current-terminal-themes",
    "title": "Terminal themes",
    "description": "Actual Shellumi alpha screenshot."
  }
] as const;

export const galleryReady = gallery.every(({ id }) => existsSync(join(process.cwd(), 'public', 'gallery', id + '.webp')));
