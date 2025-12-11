import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEXT_CONTENT } from '../../data/content';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const textColorClass = scrolled || isHomePage ? 'text-lkt-base' : 'text-white';
  const logoColorClass = scrolled || isHomePage ? 'text-lkt-base' : 'text-white';
  // Убрали голубой ховер, теперь красный
  const hoverColorClass = 'hover:text-lkt-red'; 
  const mobileBtnClass = scrolled || isHomePage ? 'text-lkt-base' : 'text-white';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* ЛОГОТИП */}
        <Link to="/" className={`flex items-center gap-3 text-2xl font-bold tracking-tighter uppercase transition-colors ${logoColorClass}`}>
          {/* Зеленый вайрфрейм */}
          <div className="hidden sm:block border-2 border-emerald-600 border-dashed px-2 py-1 bg-emerald-50 text-emerald-800 text-[10px] font-bold">
            🌿 VECTOR LOGO
          </div>
          <div>
            LKT Group <span className="text-lkt-red">GmbH</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {TEXT_CONTENT.nav.links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-lkt-red text-white px-5 py-2 rounded-sm font-semibold hover:bg-red-700 transition-colors shadow-sm"
          >
            {TEXT_CONTENT.nav.cta}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className={`${mobileBtnClass} transition-colors flex items-center gap-2`}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 w-full shadow-lg"
          >
            <div className="flex flex-col p-6 space-y-4">
              {TEXT_CONTENT.nav.links.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-lkt-base hover:text-lkt-red"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="text-center bg-lkt-red text-white py-3 rounded-sm font-bold"
              >
                {TEXT_CONTENT.nav.cta}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;