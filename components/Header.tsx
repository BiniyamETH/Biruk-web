'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { SiteLink } from './SiteLink';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/software/', label: 'Software' },
  { href: '/work/', label: 'Work' },
  { href: '/about/', label: 'About' },
  { href: '/benefits/', label: 'What You Get' },
];

const trimSlash = (path: string) => path.replace(/\/+$/, '');

export function Header() {
  const pathname = trimSlash(usePathname());
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const openClass = open ? ' open' : '';

  return (
    <header className="top">
      <div className="wrap nav">
        <SiteLink className="mark" href="/">
          <Logo />
        </SiteLink>
        <button
          ref={toggle}
          className={`nav-toggle${openClass}`}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
        <nav className={`nav-links${openClass}`} id="navLinks" aria-label="Main">
          {navItems.map(({ href, label }) => (
            <SiteLink
              key={href}
              href={href}
              aria-current={trimSlash(href) === pathname ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </SiteLink>
          ))}
          <span className="avail">
            <i />
            Available — taking projects
          </span>
        </nav>
        <SiteLink className="btn tiny" href="/contact/">
          Start a project
        </SiteLink>
      </div>
    </header>
  );
}
