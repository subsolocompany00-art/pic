import React, { useState, useEffect } from 'react';
import { Menu, X, Camera } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 border-b border-transparent ${
        scrolled 
          ? 'bg-picmi-dark/90 backdrop-blur-md border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-picmi-purple blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
            <Camera className="w-8 h-8 text-white relative z-10" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tighter text-white">
            pic<span className="text-picmi-purple">MI</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm uppercase tracking-widest text-gray-400 hover:text-picmi-purpleLight transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-picmi-purple transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="#contato"
            className="px-6 py-2 border border-white/20 rounded-full text-sm uppercase tracking-wider hover:bg-picmi-purple hover:border-picmi-purple hover:text-white transition-all duration-300"
          >
            Reservar
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-picmi-dark/95 backdrop-blur-xl border-t border-white/10 p-6 flex flex-col gap-6 items-center shadow-2xl">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-serif text-gray-200 hover:text-picmi-purple"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;