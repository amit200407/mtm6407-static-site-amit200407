import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Vice City Explorer',
  description: 'An unofficial GTA VI fan guide',

  base: '/mtm6407-static-site-amit200407/',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Characters', link: '/characters' },
      { text: 'Locations', link: '/locations' },
      { text: 'Vehicles', link: '/vehicles' },
      { text: 'Gameplay', link: '/gameplay' },
      { text: 'About', link: '/about' }
    ],

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/amit200407/mtm6407-static-site-amit200407'
      }
    ],

    footer: {
      message: 'An unofficial GTA VI fan website.',
      copyright: 'Copyright © 2026 Vice City Explorer'
    }
  }
})