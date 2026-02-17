import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', navOrder: 1 },
    { name: 'Login', path: '/login', navOrder: 2 },
    { name: 'Sign Up', path: '/signup', navOrder: 3 },
    { name: 'Dashboard', path: '/dashboard', navOrder: 4 },
  ];

  const sortedLinks = [...navLinks].sort((a, b) => a.navOrder - b.navOrder);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <nav className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <Icon name="Sparkles" className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">HireAI</span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                {sortedLinks.slice(0, 1).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-white/80 hover:text-white transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-4">
                <Link
                  to="/login"
                  className="px-5 py-2.5 text-white/90 hover:text-white font-medium transition-colors duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-white/80 hover:text-white transition-colors duration-300"
              >
                <Icon name={mobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="md:hidden pt-4 pb-2 border-t border-white/10 mt-4">
                <div className="flex flex-col gap-3">
                  {sortedLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white/80 hover:text-white transition-colors duration-300 font-medium py-2"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;