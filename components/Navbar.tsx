
import React from 'react';
import { Section } from '../types';

interface NavButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ label, isActive, onClick }) => {
  const activeClasses = 'bg-brand-navy text-white';
  const inactiveClasses = 'bg-white text-brand-navy hover:bg-brand-navy hover:text-white hover:-translate-y-px';

  return (
    <button
      onClick={onClick}
      className={`py-2 px-5 rounded-full font-semibold transition-all duration-300 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
};

interface NavbarProps {
  activeSection: Section;
  onNavClick: (section: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const navItems = [
    { id: Section.Home, label: 'Home' },
    { id: Section.Learn, label: 'Learn' },
    { id: Section.Quiz, label: 'Quiz' },
    { id: Section.Discuss, label: 'Discuss' },
    { id: Section.Admin, label: 'Admin' },
  ];

  return (
    <nav className="bg-gradient-to-r from-brand-orange to-brand-red shadow-lg sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center py-3">
          <div className="text-2xl font-bold text-white mb-3 md:mb-0">
            Indian Constitution
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {navItems.map(item => (
              <NavButton
                key={item.id}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={() => onNavClick(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
