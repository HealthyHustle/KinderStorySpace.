import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, Home, Info, LogOut, Menu, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';
import { assetUrl } from '../utils/assets';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/stories', label: 'Buku Cerita', icon: BookOpen },
  { to: '/modules', label: 'Modul PGPAUD', icon: GraduationCap },
  { to: '/about', label: 'Tentang Kami', icon: Info },
  { to: '/profile', label: 'Profile', icon: User },
];

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastWidthRef = useRef<number>(0);

  // Conditionally load Popover polyfill ONLY when native Popover API is unavailable
  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill');
    }
  }, []);

  // Responsive layout measurement following modern-web-guidance `navbar` pattern
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const syncLayout = () => {
      const currentWidth = header.clientWidth;
      const isCurrentlyWide = header.classList.contains('is-wide');
      if (!isCurrentlyWide && currentWidth <= lastWidthRef.current && lastWidthRef.current > 0) {
        return;
      }
      lastWidthRef.current = currentWidth;

      const wasOpen = menu.matches(':popover-open') || menu.classList.contains(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 2;

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // ignore if polyfill not ready
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    ro.observe(header);
    ro.observe(menu);

    return () => ro.disconnect();
  }, [user?.role]);

  const closePopoverIfCollapsed = () => {
    const menu = menuRef.current;
    if (menu && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // ignore if already closed
      }
    }
  };

  const handleLogout = async () => {
    closePopoverIfCollapsed();
    await logout();
    navigate('/login');
  };

  const initials = (user?.fullName || 'KS')
    .split(' ')
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() || '')
    .join('');

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="header-inner">
        <Link to="/home" className="no-underline" aria-label="Kinder Story Space Home">
          <BrandLogo size="sm" />
        </Link>

        <nav className="flex items-center gap-2" aria-label="Navigasi Utama">
          <button
            className="menu-button"
            type="button"
            popoverTarget="kss-site-menu"
            popoverTargetAction="toggle"
            aria-controls="kss-site-menu"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul id="kss-site-menu" ref={menuRef} className="site-menu" {...({ popover: 'auto' } as Record<string, string>)}>
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
              const isCurrent =
                to === '/stories'
                  ? location.pathname.startsWith('/stories')
                  : to === '/modules'
                  ? location.pathname.startsWith('/modules')
                  : location.pathname === to;

              return (
                <li key={to}>
                  <Link
                    to={to}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={closePopoverIfCollapsed}
                    className="site-nav-link"
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}

            {user?.role === 'admin' && (
              <li>
                <Link
                  to="/admin"
                  aria-current={location.pathname === '/admin' ? 'page' : undefined}
                  onClick={closePopoverIfCollapsed}
                  className="site-nav-link bg-[#FFF3D1] text-[#6B4B00]"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Admin</span>
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 rounded-full bg-[#EAF8FF] hover:bg-[#D5F0FF] border-2 border-[#B8E8FF] pl-1.5 pr-3 py-1 no-underline transition"
            title={`Profil ${user?.fullName || ''}`}
          >
            {user?.photoUrl ? (
              <img
                src={user.photoUrl}
                alt={user.fullName}
                className="w-8 h-8 rounded-full object-cover border-2 border-white"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD66B] to-[#F5A7CE] border-2 border-white flex items-center justify-center overflow-hidden">
                <img
                  src={assetUrl('assets/items/bahagia.png')}
                  alt=""
                  aria-hidden="true"
                  className="w-7 h-7 object-contain"
                />
              </div>
            )}
            <span className="hidden sm:inline font-display font-semibold text-sm text-[#20233A] max-w-[110px] truncate">
              {user?.fullName.split(' ')[0] || initials}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Keluar dari akun"
            title="Logout"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFF0F6] hover:bg-[#F5A7CE] text-[#8E2A5C] border-2 border-[#FAD1E5] transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
