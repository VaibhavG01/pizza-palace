import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Offers', path: '/offers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-surface shadow-lg py-2 py-4' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold font-serif text-white tracking-widest uppercase flex items-center gap-2">
              <span className="text-primary text-3xl">P</span>izza <span className="text-secondary text-3xl">P</span>alace
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `text-sm uppercase tracking-wide font-medium transition-colors duration-200 hover:text-secondary ${isActive ? 'text-secondary font-bold' : 'text-gray-300'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/booking" className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded-full transition-transform hover:scale-105 font-bold tracking-wide shadow-lg shadow-primary/30">
              Book a Table
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-secondary focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-surface absolute top-full left-0 w-full shadow-xl rounded-b-2xl overflow-hidden border-t border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => 
                  `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'bg-primary/20 text-secondary' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link 
              to="/booking" 
              onClick={() => setIsOpen(false)}
              className="block mt-4 text-center bg-primary hover:bg-red-700 text-white px-4 py-3 rounded-full font-bold"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
