import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDropdown(null);
    };
    const handleClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node) && !solutionsRef.current?.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClick);
    return () => { document.removeEventListener('keydown', handleKey); document.removeEventListener('mousedown', handleClick); };
  }, []);

  const services = [
    { name: 'Web Development', href: '#services' },
    { name: 'Mobile Apps', href: '#services' },
    { name: 'Cloud Solutions', href: '#services' },
    { name: 'AI & ML', href: '#services' },
    { name: 'Cybersecurity', href: '#services' },
    { name: 'Digital Transformation', href: '#services' },
  ];

  const solutions = [
    { name: 'Enterprise Solutions', href: '#portfolio' },
    { name: 'Startup Solutions', href: '#portfolio' },
    { name: 'E-commerce Platforms', href: '#portfolio' },
    { name: 'Custom Software', href: '#portfolio' },
  ];

  const toggleDropdown = (name: string) => setActiveDropdown((prev) => (prev === name ? null : name));

  const Dropdown = ({ id, label, items, refProp }: { id: string; label: string; items: { name: string; href: string }[]; refProp: React.RefObject<HTMLDivElement> }) => (
    <div ref={refProp} className="relative">
      <button
        aria-haspopup="true"
        aria-expanded={activeDropdown === id}
        aria-controls={`dropdown-${id}`}
        onClick={() => toggleDropdown(id)}
        onMouseEnter={() => setActiveDropdown(id)}
        className="flex items-center space-x-1 font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded"
      >
        <span>{label}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === id ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {activeDropdown === id && (
        <div
          id={`dropdown-${id}`}
          role="menu"
          onMouseLeave={() => setActiveDropdown(null)}
          className="absolute top-full left-0 mt-2 w-56 sm:w-64 bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-slate-200 py-3 sm:py-4 z-50"
        >
          {items.map((item, index) => (
            <a
              key={index}
              href={item.href}
              role="menuitem"
              onClick={() => setActiveDropdown(null)}
              className="block px-4 sm:px-6 py-2 sm:py-3 text-slate-700 hover:bg-slate-50 hover:text-blue-900 transition-colors font-medium text-sm focus:outline-none focus:bg-slate-50"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-white shadow-2xl shadow-slate-900/10 border-b border-slate-200/50'
        : 'bg-white shadow-lg border-b border-slate-200/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 sm:py-3">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 sm:space-x-3 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
            <img
              src="/asan_logo_highres-removebg-preview.png"
              alt="ASAN Innovators home"
              className="h-8 w-auto sm:h-10 lg:h-12 xl:h-14 object-contain transition-all duration-300"
            />
            <span className="text-sm sm:text-lg lg:text-xl xl:text-2xl font-bold tracking-tight">
              <span className="text-blue-900">ASAN</span>
              <span className="text-yellow-500 ml-1">Innovators</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6" aria-label="Main navigation">
            <a href="#home" className="relative font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 group text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-900 to-yellow-500 transition-all duration-300 group-hover:w-full" aria-hidden="true"></span>
            </a>

            <Dropdown id="services" label="Services" items={services} refProp={servicesRef} />
            <Dropdown id="solutions" label="Solutions" items={solutions} refProp={solutionsRef} />

            <a href="#portfolio" className="relative font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 group text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-900 to-yellow-500 transition-all duration-300 group-hover:w-full" aria-hidden="true"></span>
            </a>

            <a href="#contact" className="relative font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 group text-slate-700 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-900 to-yellow-500 transition-all duration-300 group-hover:w-full" aria-hidden="true"></span>
            </a>
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="#contact"
              className="px-4 py-1.5 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg bg-gradient-to-r from-blue-900 to-yellow-500 text-white hover:shadow-xl hover:shadow-blue-900/25 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Start Project
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-slate-900" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 text-slate-900" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav id="mobile-menu" className="lg:hidden bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl mt-2 py-3 border border-slate-200/50" aria-label="Mobile navigation">
            {[
              { name: 'Home', href: '#home' },
              { name: 'Services', href: '#services' },
              { name: 'Portfolio', href: '#portfolio' },
              { name: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors font-semibold text-sm focus:outline-none focus:bg-slate-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 pt-2 border-t border-slate-200 mt-2">
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full px-4 py-2 bg-gradient-to-r from-blue-900 to-yellow-500 text-white rounded-lg font-semibold text-sm text-center hover:shadow-xl hover:shadow-blue-900/25 transition-all duration-300"
              >
                Start Project
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
