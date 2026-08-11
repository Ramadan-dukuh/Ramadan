import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ scrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = ['about', 'experience', 'certifications', 'skills', 'projects', 'contact'];

  const handleNavClick = (section) => {
    scrollToSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#212A3D]/95 backdrop-blur-sm z-40 transition-all duration-300">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <img src="/logo2.png" alt="Kidding Web Logo" className='w-35' />

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="relative group transition-all duration-300 capitalize"
              >
                <span className="text-[#EFF5E4]/70 hover:text-[#EFF5E4] transition-colors">
                  {section}
                </span>
                <span className="absolute -bottom-1 left-0 h-0.5 bg-[#EFF5E4] transition-all duration-300 w-0 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-[#EFF5E4] focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className="block w-full text-left px-3 py-2 rounded-md text-[#EFF5E4]/80 hover:text-[#EFF5E4] hover:bg-[#EFF5E4]/10 transition-colors"
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;