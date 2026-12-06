'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from './navigation';

export default function StudentShell({children}:{children:ReactNode}) {
  const pathname = usePathname();
  const [expanded,setExpanded] = useState(false);
  return <div className="ziro-student">
    <a className="zs-skip" href="#student-main">Skip to content</a>
    <aside className="zs-sidebar">
      <div className="zs-brand"><Link href="/">ZIRO <small>AI PATASHALA</small></Link>
        <button type="button" className="zs-menu" aria-expanded={expanded} aria-controls="student-nav" onClick={()=>setExpanded(v=>!v)}>{expanded?'Close menu':'Menu'}</button>
      </div>
      <nav id="student-nav" aria-label="Student navigation" className={expanded?'zs-nav zs-open':'zs-nav'}>
        <p className="zs-nav-label">LEARN · BUILD · LAUNCH</p>
        {navigation.map(item=>item.available?
          <Link key={item.href} href={item.href} aria-current={pathname===item.href?'page':undefined} onClick={()=>setExpanded(false)}><span aria-hidden="true">{item.icon}</span>{item.label}</Link>:
          <span key={item.href} className="zs-disabled" aria-disabled="true"><span aria-hidden="true">{item.icon}</span>{item.label}<small>Planned</small></span>)}
      </nav>
    </aside>
    <div className="zs-workspace">
      <header className="zs-header"><span>Student workspace</span><span className="zs-preview">UI preview · No account data</span></header>
      <main id="student-main" tabIndex={-1} className="zs-main">{children}</main>
      <footer className="zs-footer">ZIRO AI PATASHALA · Learn responsibly</footer>
    </div>
  </div>;
}
