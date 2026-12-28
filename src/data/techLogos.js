// Self-hosted official brand SVGs (100% authentic vector marks, zero external CDN requests, strict CSP safe)

export const CORE_TECH_STACK = Object.freeze([
  { id: 'react', name: 'React', category: 'Frontend', src: '/tech/react.svg' },
  { id: 'typescript', name: 'TypeScript', category: 'Language', src: '/tech/typescript.svg' },
  { id: 'nextjs', name: 'Next.js', category: 'Framework', src: '/tech/nextjs.svg' },
  { id: 'javascript', name: 'JavaScript', category: 'Language', src: '/tech/javascript.svg' },
  { id: 'flutter', name: 'Flutter', category: 'Mobile', src: '/tech/flutter.svg' },
  { id: 'dart', name: 'Dart', category: 'Language', src: '/tech/dart.svg' },
  { id: 'laravel', name: 'Laravel', category: 'Backend', src: '/tech/laravel.svg' },
  { id: 'php', name: 'PHP', category: 'Language', src: '/tech/php.svg' },
  { id: 'nodejs', name: 'Node.js', category: 'Runtime', src: '/tech/nodejs.svg' },
  { id: 'python', name: 'Python', category: 'Language', src: '/tech/python.svg' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Styling', src: '/tech/tailwindcss.svg' },
  { id: 'mysql', name: 'MySQL', category: 'Database', src: '/tech/mysql.svg' },
  { id: 'supabase', name: 'Supabase', category: 'Database', src: '/tech/supabase.svg' },
  { id: 'raspberrypi', name: 'Raspberry Pi', category: 'IoT Hardware', src: '/tech/raspberrypi.svg' },
  { id: 'linux', name: 'Linux', category: 'OS & Server', src: '/tech/linux.svg' },
  { id: 'git', name: 'Git', category: 'Version Control', src: '/tech/git.svg' },
].map((t) => Object.freeze(t)))

const STACK_LOGO_RULES = [
  ['react', '/tech/react.svg'],
  ['typescript', '/tech/typescript.svg'],
  ['next.js', '/tech/nextjs.svg'],
  ['nextjs', '/tech/nextjs.svg'],
  ['flutter', '/tech/flutter.svg'],
  ['dart', '/tech/dart.svg'],
  ['android', '/tech/android.svg'],
  ['laravel', '/tech/laravel.svg'],
  ['php', '/tech/php.svg'],
  ['alpine', '/tech/alpinejs.svg'],
  ['tailwind', '/tech/tailwindcss.svg'],
  ['express', '/tech/express.svg'],
  ['node', '/tech/nodejs.svg'],
  ['mysql', '/tech/mysql.svg'],
  ['supabase', '/tech/supabase.svg'],
  ['javascript', '/tech/javascript.svg'],
  ['python', '/tech/python.svg'],
  ['raspberry', '/tech/raspberrypi.svg'],
  ['linux', '/tech/linux.svg'],
  ['vitest', '/tech/vitest.svg'],
  ['vercel', '/tech/vercel.svg'],
  ['git', '/tech/git.svg'],
]

export function getTechLogoSrc(label) {
  const lower = String(label || '').toLowerCase()
  for (const [needle, src] of STACK_LOGO_RULES) {
    if (lower.includes(needle)) return src
  }
  return null
}
