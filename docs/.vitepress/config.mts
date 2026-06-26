import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Anna App",
  description: "全能云端媒体播放中心 - 您的私人全功能聚合播放管家",
  
  // 部署到 GitHub Pages 的二级目录名
  base: '/Annamd/',

  head: [
    ['link', { rel: 'icon', href: '/logo.png' }]
  ],

  themeConfig: {
    logo: '/logo.png',

    nav: [
      { text: '首页', link: '/' },
      { text: '说明书', link: '/guide/getting-started' },
      { text: '视频源推荐', link: '/guide/sources' },
      { text: '常见问题', link: '/guide/faq' }
    ],

    sidebar: [
      {
        text: '用户指南',
        items: [
          { text: '快速上手', link: '/guide/getting-started' },
          { text: '功能详解', link: '/guide/features' },
          { text: '视频源推荐', link: '/guide/sources' },
          { text: '隐私与安全备份', link: '/guide/privacy' },
          { text: '常见问题 (FAQ)', link: '/guide/faq' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'telegram', link: 'https://t.me/shumotn' }
    ],

    footer: {
      message: 'Based on your curiosity & private media ecosystem.',
      copyright: 'Copyright © 2026-present Anna Team. All rights reserved.'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outline: {
      label: '页面大纲'
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})
