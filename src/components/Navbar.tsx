import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChefHat, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { toggleCart, getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/gourmandises', label: 'Nos Gourmandises' },
    { path: '/a-propos', label: 'À Propos' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-brown-800 font-serif">Délice de Zahra</span>
              <span className="text-xs text-brown-600 -mt-1">Pâtisserie & Gourmandise</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-sm font-medium transition-colors duration-300 hover:text-rose-400 ${
                  location.pathname === item.path
                    ? 'text-rose-500'
                    : isScrolled ? 'text-brown-700' : 'text-brown-800'
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-rose-400 rounded-full"></span>
                )}
              </Link>
            ))}
            
            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className={`relative p-2 rounded-lg hover:bg-rose-100 transition-colors duration-200 ${
                isScrolled ? 'text-brown-700' : 'text-brown-800'
              }`}
            >
              <ShoppingBag className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-rose-100 transition-colors duration-200"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-brown-700" />
            ) : (
              <Menu className="w-6 h-6 text-brown-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-rose-200 shadow-lg">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-rose-500 bg-rose-50'
                      : 'text-brown-700 hover:text-rose-400 hover:bg-rose-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Cart Button */}
              <button
                onClick={() => {
                  toggleCart();
                  setIsOpen(false);
                }}
                className="flex items-center justify-between w-full py-2 px-3 rounded-lg text-sm font-medium text-brown-700 hover:text-rose-400 hover:bg-rose-50 transition-colors duration-200"
              >
                <span>Panier</span>
                <div className="flex items-center space-x-2">
                  {getTotalItems() > 0 && (
                    <span className="w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                      {getTotalItems()}
                    </span>
                  )}
                  <ShoppingBag className="w-5 h-5" />
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;