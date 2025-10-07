import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and brand name */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-white font-bold text-xl">Portfolio</span>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <a href="#home" className="text-white hover:bg-indigo-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                Home
              </a>
              <a href="#certificates" className="text-white hover:bg-indigo-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 scroll-smooth-mt-16">
                Certification
              </a>
              
              <a href="#skills" className="text-white hover:bg-indigo-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                Skills
              </a>
              <a href="#projects" className="text-white hover:bg-indigo-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                Projects
              </a>
              <a href="#experience" className="text-white hover:bg-indigo-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                Experience
              </a>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon when menu is closed */}
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                /* Icon when menu is open */
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-indigo-700">
            <a href="#home" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Home
            </a>
            <a href="#certification" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Certification
            </a>
            <a href="#achievement" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Achievement
            </a>
            <a href="#skills" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Skills
            </a>
            <a href="#projects" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Projects
            </a>
            <a href="#experience" className="text-white hover:bg-indigo-500 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">
              Experience
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;