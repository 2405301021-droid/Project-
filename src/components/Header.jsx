import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useOrder();

  const desktopLinkClass = ({ isActive }) =>
    isActive
      ? 'transition-colors bg-secondary-container text-on-secondary-fixed font-label-md text-label-md rounded-full px-space-md py-space-xs shadow-sm'
      : 'font-label-md text-label-md text-on-primary/90 hover:text-secondary-fixed-dim px-space-md py-space-xs transition-colors rounded-full';

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? 'block px-space-md py-space-sm rounded-lg bg-secondary-container text-on-secondary-fixed font-label-md text-label-md'
      : 'block px-space-md py-space-sm rounded-lg text-on-primary/90 hover:text-secondary-fixed-dim hover:bg-primary transition-colors font-label-md text-label-md';

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary-container shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
      <div className="h-[72px] max-w-7xl mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-space-md">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-space-sm focus:outline-none focus:ring-2 focus:ring-secondary-container rounded-lg"
        >
          <img
            alt="Masala Tapri Logo Icon"
            className="h-8 w-auto object-contain"
            src="/images/logo-icon.png"
          />
          <span className="font-headline-md text-headline-md tracking-tight text-on-primary whitespace-nowrap">
            Masala Tapri
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-space-sm"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={desktopLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={
              totalCount > 0
                ? `Open custom order enquiry (${totalCount} items)`
                : 'Open custom order enquiry'
            }
            title="Custom Order Enquiry"
            className="relative w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-fixed text-on-primary transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-container"
          >
            <span className="material-symbols-outlined text-[18px]">
              {totalCount > 0 ? 'local_mall' : 'person'}
            </span>
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-bold flex items-center justify-center shadow-sm">
                {totalCount}
              </span>
            )}
          </button>

          <div className="md:hidden relative">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex items-center justify-center w-10 h-10 rounded-lg text-on-primary hover:bg-primary/50 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-container"
            >
              <span className="material-symbols-outlined text-[24px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            {mobileMenuOpen && (
              <div className="absolute right-0 top-12 w-64 bg-primary-container rounded-xl shadow-[0_12px_32px_-4px_rgba(25,32,80,0.25)] p-space-sm flex flex-col gap-space-xs">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={mobileLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
