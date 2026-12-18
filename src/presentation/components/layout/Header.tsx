'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from './nav-items';

function isActive(pathname: string, href: string): boolean {
  if (href === '/inicio' && pathname === '/') return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="campaign-header">
      <Link href="/inicio" className="campaign-brand">
        <img src="/images/casa-sao-domingos-savio.png" alt="Casa São Domingos Sávio" />
        <span>
          <b>Casa São Domingos Sávio</b>
          <small>JOGOS BENEFICENTES</small>
        </span>
      </Link>

      <button
        type="button"
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        aria-controls="primary-navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav
        id="primary-navigation"
        aria-label="Navegação principal"
        className={open ? 'campaign-nav open' : 'campaign-nav'}
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={isActive(pathname, href) ? 'active' : ''}
          >
            <Icon size={15} />
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
