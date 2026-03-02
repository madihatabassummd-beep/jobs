import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/#faq' },
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id.replace('/#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary-deep-blue p-2 rounded-lg">
            <Briefcase className="text-white" size={24} />
          </div>
          <span className={`text-2xl font-bold ${isScrolled ? 'text-primary-deep-blue' : 'text-white'}`}>
            JobCons
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={(e) => {
                if (link.path.includes('#')) {
                  e.preventDefault();
                  scrollToSection(link.path);
                }
              }}
              className={`font-semibold hover:text-accent-orange transition-colors ${
                isScrolled ? 'text-primary-deep-blue' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button className="btn btn-primary">Book Consultation</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X size={28} className={isScrolled ? 'text-primary-deep-blue' : 'text-white'} />
          ) : (
            <Menu size={28} className={isScrolled ? 'text-primary-deep-blue' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden animate-fade-in">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={(e) => {
                  if (link.path.includes('#')) {
                    e.preventDefault();
                    scrollToSection(link.path);
                  } else {
                    setIsOpen(false);
                  }
                }}
                className="text-primary-deep-blue font-semibold hover:text-accent-orange"
              >
                {link.name}
              </a>
            ))}
            <button className="btn btn-primary w-full">Book Consultation</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
