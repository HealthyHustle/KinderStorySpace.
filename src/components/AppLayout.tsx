import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { FloatingDecorations } from './FloatingDecorations';
import { BrandLogo } from './BrandLogo';

interface AppLayoutProps {
  children: React.ReactNode;
  variant?: 'home' | 'subpage';
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, variant = 'subpage' }) => {
  return (
    <div className="min-h-dvh flex flex-col relative">
      <FloatingDecorations variant={variant} />
      <Navbar />
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
      <footer className="relative z-10 mt-12 border-t-2 border-[#D2EEFF] bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <BrandLogo size="sm" showTagline />
            <p className="text-xs text-[#56607E] mt-2 max-w-md">
              Media pembelajaran digital berbasis cerita anak interaktif, modul PGPAUD, dan teknologi AI ramah anak.
            </p>
          </div>
          <nav aria-label="Tautan Footer" className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
            <Link to="/home" className="text-[#3C5070] hover:text-[#2385BB] no-underline">
              Home
            </Link>
            <Link to="/stories" className="text-[#3C5070] hover:text-[#2385BB] no-underline">
              Buku Cerita
            </Link>
            <Link to="/modules" className="text-[#3C5070] hover:text-[#2385BB] no-underline">
              Modul PGPAUD
            </Link>
            <Link to="/about" className="text-[#3C5070] hover:text-[#2385BB] no-underline">
              Tentang Kami
            </Link>
            <Link to="/profile" className="text-[#3C5070] hover:text-[#2385BB] no-underline">
              Profile
            </Link>
          </nav>
          <p className="text-xs text-[#6B7794] m-0">
            © {new Date().getFullYear()} Kinder Story Space • PGPAUD Interactive Learning
          </p>
        </div>
      </footer>
    </div>
  );
};
