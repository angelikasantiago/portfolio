export const email = 'angelikasntiago@gmail.com'

export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/anglksntiago' },
  { name: 'GitHub', url: 'https://github.com/angelikasantiago' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/angelika-santiago-5b12341a4?' },
]

function imageSrcSet(name, widths, format) {
  return widths.map(width => `/images/optimized/${name}-${width}.${format} ${width}w`).join(', ')
}

export const images = {
  hero: {
    fallback: '/images/bg.jpg',
    avif: imageSrcSet('bg', [640, 1024, 1440, 1600], 'avif'),
    webp: imageSrcSet('bg', [640, 1024, 1440, 1600], 'webp'),
  },
  portrait: {
    fallback: '/images/aika.png',
    avif: imageSrcSet('aika', [360, 540, 720, 960, 1200], 'avif'),
    webp: imageSrcSet('aika', [360, 540, 720, 960, 1200], 'webp'),
  },
}

export const projects = [
  {
    name: 'Main Website',
    category: 'Corporate website',
    description: 'Official RAKwireless website.',
    image: '/images/projects/rakwireless-logo.svg',
    alt: 'RAKwireless logo',
    url: 'https://rakwireless.com',
    role: 'Web Developer',
  },
  {
    name: 'Store',
    category: 'E-commerce',
    description: 'Online store and e-commerce platform.',
    image: '/images/projects/rakwireless-logo.svg',
    alt: 'RAKwireless logo for the online store',
    url: 'https://store.rakwireless.com',
  },
  {
    name: 'News',
    category: 'News & updates',
    description: 'News and updates platform.',
    image: '/images/projects/rakwireless-logo.svg',
    alt: 'RAKwireless logo for the news platform',
    url: 'https://news.rakwireless.com',
  },
  {
    name: 'Downloads Center',
    category: 'Resources',
    description: 'Digital downloads and resources.',
    image: '/images/projects/rakwireless-logo.svg',
    alt: 'RAKwireless logo for the downloads center',
    url: null,
  },
  {
    name: 'Forum',
    category: 'Community',
    description: 'Community discussion platform.',
    image: '/images/projects/rakwireless-logo.svg',
    alt: 'RAKwireless logo for the community forum',
    url: 'https://forum.rakwireless.com',
  },
  {
    name: 'Bulk Star',
    category: 'E-commerce',
    description: 'Online store and e-commerce platform.',
    image: 'https://bulkstar.com.au/wp-content/uploads/2026/09/bulkstar-logo1-2048x611.png.avif',
    alt: 'Bulk Star logo',
    url: 'https://bulkstar.com.au/',
  },
  {
    name: 'Nadaya Financial',
    category: 'Financial solutions',
    description: 'Financial services platform.',
    image: 'https://i0.wp.com/nadayafinancial.com.au/wp-content/uploads/2026/02/32c0c634f12da6623cbe592a8cc82bd4f79434d3.png?w=1200&ssl=1',
    alt: 'Nadaya Financial logo',
    url: 'https://nadayafinancial.com.au/',
  },
  {
    name: 'Genix Digital',
    category: 'Digital services',
    description: 'Marketing and digital services platform.',
    image: 'https://genixdigital.com/wp-content/uploads/2025/05/Genix-New-Logo-Horisontal-1.svg',
    alt: 'Genix Digital logo',
    url: 'https://genixdigital.com/',
  },
  {
    name: 'NVMed Center',
    category: 'Healthcare',
    description: 'Medical center website.',
    image: '/images/projects/nvmedcenter-logo.png',
    alt: 'NVMed Center logo',
    url: 'https://nvmedcenter.com',
  },
]

export const skills = [
  ['Software engineering', 'Design and build full-stack web applications, from React, TypeScript, and Vue front ends to Node.js back ends and APIs, with a focus on clean, maintainable code.'],
  ['UI/UX design', 'Design intuitive interfaces and user flows, then turn them into working code, so complex products stay easy to use.'],
  ['E-commerce development', 'Build and customize online stores on Shopify and WordPress/WooCommerce, from theme development with Liquid, PHP, HTML, CSS, and JavaScript to new features and storefront improvements.'],  ['Quality assurance', 'Test new features and releases to catch bugs early, making sure products meet quality standards before launch.'],
  ['Troubleshooting & support', 'Diagnose and resolve software, system, and network issues, and set up and maintain company applications.'],
]
