import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Meet Us', path: '/meet-us' },
    { name: 'Our Creations', path: '/creations' },
    { name: 'Podcast', path: '/podcast' },
    { name: 'Booking', path: '/booking' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="dark-header">
      <div className="flex items-center justify-between w-full">
        <Link to="/" className="flex items-center gap-4">
          <img 
            src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/vgihsuqy_Original%20Media%20Production%20Logo.png" 
            alt="Original Media Production" 
            className="dark-logo"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex dark-nav items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`dark-nav-link ${isActive(item.path) ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href="#"
            className="ml-6 px-6 py-3 bg-cyan-400 text-black font-semibold text-sm tracking-wider transition-all duration-400 hover:bg-cyan-300"
            style={{ border: 'none', borderRadius: '0px' }}
          >
            CANADA ON
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute left-0 w-full bg-black border-t border-white/25 py-4" style={{ top: '150px' }}>
          <nav className="flex flex-col gap-4 px-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`dark-nav-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="#"
              className="mt-2 px-6 py-3 bg-cyan-400 text-black font-semibold text-sm tracking-wider text-center transition-all duration-400"
              style={{ border: 'none', borderRadius: '0px' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              CANADA ON
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
