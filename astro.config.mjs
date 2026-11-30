import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://shellumi.github.io',
  integrations: [starlight({
    title: 'Shellumi',
    favicon: '/icons/shellumi_logo.png',
    logo: { src: './src/assets/shellumi_logo.png' },
    description: 'The open-source remote infrastructure workspace.',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/MJKhaani/Shellumi' }],
    sidebar: [{ label: 'Start here', items: [{ label: 'Overview', slug: 'docs' }, { label: 'Getting started', slug: 'docs/getting-started' }, { label: 'Security & privacy', slug: 'docs/security' }, { label: 'Contributing', slug: 'docs/contributing' }] }],
    customCss: ['./src/styles/docs.css'],
  })],
});
