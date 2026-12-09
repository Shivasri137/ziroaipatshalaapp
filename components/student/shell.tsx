'use client';

import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from './navigation';

const primary = [
  { href: '/student/dashboard', name: 'Play', icon: 'play' },
  { href: '/student/paths', name: 'Map', icon: 'map' },
  { href: '/student/missions', name: 'Missions', icon: 'spark' },
] as const;
const moreNames: Record<string, string> = {
  '/student/courses': 'Course Library', '/student/quizzes': 'Quizzes',
  '/student/projects': 'My projects', '/student/progress': 'My progress',
};

function NavIcon({ icon }: { icon: string }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {icon === 'play' ? <><circle cx="12" cy="12" r="8.5"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/></>
      : icon === 'map' ? <><path d="m3.5 6 5-2 7 2 5-2v14l-5 2-7-2-5 2zm5-2v14m7-12v14"/><path d="M11.5 10h1"/></>
      : icon === 'spark' ? <><path d="m12 2.5 2.6 6.9 6.9 2.6-6.9 2.6-2.6 6.9-2.6-6.9L2.5 12l6.9-2.6z"/><path d="m19 3 2 2M3 19l2 2"/></>
      : <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>}
  </svg>;
}

export default function StudentShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  const close = () => { if (details.current) details.current.open = false; };
  const current = (href: string) => pathname === href || pathname.startsWith(href + '/');
  return <div className="ziro-student">
    <a className="zs-skip" href="#student-main">Skip to content</a>
    <header className="zs-playbar">
      <div className="zs-playbar-inner">
        <Link className="zs-playbrand" href="/student/dashboard" onClick={close} aria-label="Ziro playground"><span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="currentColor"/><circle cx="12" cy="12" r="2.2" fill="#593d78"/></svg></span><strong>ziro<span>.</span></strong></Link>
        <nav aria-label="Student navigation" className="zs-playnav">
          {primary.map(item => <Link key={item.href} href={item.href} aria-current={current(item.href) ? 'page' : undefined} onClick={close}><NavIcon icon={item.icon}/>{item.name}</Link>)}
          <details ref={details} className="zs-playmore" onBlur={event => {if (!event.currentTarget.contains(event.relatedTarget)) close();}} onKeyDown={event => {if (event.key === 'Escape' && details.current?.open) {event.preventDefault(); close(); details.current.querySelector('summary')?.focus();}}}>
            <summary><NavIcon icon="more"/>More</summary>
            <ul>
              {navigation.filter(item => item.available && !primary.some(p => p.href === item.href)).map(item =>
                <li key={item.href}><Link href={item.href} onClick={close} aria-current={current(item.href) ? 'page' : undefined}>{moreNames[item.href] ?? item.label}</Link></li>)}
            </ul>
          </details>
        </nav>
        <span className="zs-play-preview">Student preview</span>
      </div>
    </header>
    <div className="zs-workspace">
      <main id="student-main" tabIndex={-1} className="zs-main">{children}</main>
      <footer className="zs-footer zs-play-footer"><span>ZIRO AI PATASHALA</span><span>Preview · No account data</span></footer>
    </div>
  </div>;
}
