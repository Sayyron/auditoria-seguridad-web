import { defineConfig } from 'vitepress'

// IMPORTANTE: cambia 'auditoria-web-vitepress' por el nombre REAL de tu repositorio
export default defineConfig({
  lang: 'es-ES',
  title: 'Auditoría de Seguridad Web',
  description: 'Guía técnica: OWASP Top 10, SQLi, XSS y análisis con Nmap',
  base: '/auditoria-web-vitepress/',
  head: [['link', { rel: 'icon', href: '/auditoria-web-vitepress/capturas/owasp-top10.svg' }]],
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía', link: '/guia/introduccion' },
      { text: 'Herramientas', link: '/herramientas/nmap' }
    ],
    sidebar: [
      {
        text: 'Fundamentos',
        items: [
          { text: 'Introducción a la auditoría web', link: '/guia/introduccion' },
          { text: 'OWASP Top 10', link: '/guia/owasp-top10' },
          { text: 'SQL Injection y XSS', link: '/guia/sqli-xss' }
        ]
      },
      {
        text: 'Herramientas y práctica',
        items: [
          { text: 'Análisis con Nmap', link: '/herramientas/nmap' },
          { text: 'Checklist y laboratorio', link: '/herramientas/checklist' }
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/TU-USUARIO/auditoria-web-vitepress' }],
    footer: { message: 'Proyecto educativo', copyright: 'Elías Franco Ramírez' },
    outline: { label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    search: { provider: 'local' }
  }
})
