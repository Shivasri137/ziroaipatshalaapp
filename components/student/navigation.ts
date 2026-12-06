export const navigation = [
  { label: 'Dashboard', href: '/student/dashboard', icon: '⌂', available: true },
  { label: 'Learning paths', href: '/student/paths', icon: '◇', available: false },
  { label: 'My courses', href: '/student/courses', icon: '▤', available: false },
  { label: 'Mission Lab', href: '/student/missions', icon: '✧', available: false },
  { label: 'My projects', href: '/student/projects', icon: '□', available: false },
  { label: 'My progress', href: '/student/progress', icon: '↗', available: false },
  { label: 'Certificates', href: '/student/certificates', icon: '☆', available: false },
  { label: 'AI Buddy', href: '/student/ai', icon: '✦', available: false },
  { label: 'Profile', href: '/student/profile', icon: '○', available: false },
] as const;
