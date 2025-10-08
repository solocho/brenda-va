import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-background/80 dark:bg-brand-dark-bg/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-heading font-bold text-brand-text-light dark:text-brand-primary flex items-center gap-2">
          <Sparkles className="text-brand-primary" />
          Brenda Callen
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-body font-semibold hover:text-brand-primary transition-colors duration-300 ${
                  isActive ? 'text-brand-primary' : 'text-brand-text-light dark:text-brand-text-dark'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-brand-primary/20 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-background dark:bg-brand-dark-bg pb-4">
          <nav className="flex flex-col items-center space-y-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-body font-semibold text-lg hover:text-brand-primary transition-colors duration-300 ${
                    isActive ? 'text-brand-primary' : 'text-brand-text-light dark:text-brand-text-dark'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;