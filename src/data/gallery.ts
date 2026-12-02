import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const gallery = [
  { id: 'hosts', title: 'Hosts and groups', description: 'Organize SSH, RDP and VNC connection profiles in one inventory.' },
  { id: 'dashboard', title: 'Infrastructure dashboard', description: 'See saved connections and quick actions at a glance.' },
  { id: 'terminal-splits', title: 'Split terminal sessions', description: 'Work with multiple SSH panes and broadcast input.' },
  { id: 'save-workspace', title: 'Save a workspace', description: 'Capture the current terminal layout for reuse.' },
  { id: 'keys-and-identities', title: 'Keys and identities', description: 'Manage SSH keys and reusable identities in one place.' },
  { id: 'known-hosts', title: 'Known hosts', description: 'Review stored SSH host entries.' },
  { id: 'command-palette', title: 'Command palette', description: 'Find commands, connections and actions from the keyboard.' },
  { id: 'synchronization', title: 'Vault synchronization', description: 'Manage optional Google Drive integration and encrypted backups.' },
  { id: 'appearance', title: 'Midnight Blue', description: 'Customize the interface text size and color scheme.' },
  { id: 'light-theme', title: 'Light theme', description: 'A bright interface for daytime work.' },
  { id: 'graphite-theme', title: 'Graphite Dark', description: 'A neutral dark interface for focused work.' },
] as const;

export const galleryReady = gallery.every(({ id }) =>
  existsSync(join(process.cwd(), 'public', 'gallery', id + '.webp'))
);
