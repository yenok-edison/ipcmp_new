import { Link, useLocation } from 'react-router-dom';
import { Music, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Modal from "../components/Modal";
import ContactForm from "../components/ContactForm";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/courses', label: 'Courses' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#fdfbe8] shadow-lg'
            : 'bg-[#fdfbe8]/95 backdrop-blur-md'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
             <div className="flex items-center gap-6">
                {/* Left Logo */}
                <Link to="/" className="flex items-center group">
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/images/ipcmplogo.png"
                      alt="Logo"
                      className="w-32 h-32 object-contain"
                    />
                  </div>
                </Link>

                {/* Right Logo */}
                <Link
                  to="https://museemusical.education/"
                  className="flex items-center group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/images/museelogo.png"
                      alt="Logo"
                      className="w-32 h-32 object-contain"
                    />
                  </div>
                </Link>
              </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium transition-colors duration-300 relative group ${
                    location.pathname === link.path
                      ? 'text-yellow-500'
                      : 'text-charcoal-700 hover:text-yellow-500'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-yellow-500 transition-all duration-300 ${
                      location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                </Link>
              ))}
              {/* <Link
                to="/contact"
                className="bg-yellow-400 text-charcoal-900 px-6 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Apply Now
              </Link> */}
              <button
                  onClick={() => setOpenModal(true)}
                  className="bg-yellow-400 text-charcoal-900 px-6 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  Apply Now
                </button>

                <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
                  <h2 className="text-3xl font-extrabold text-charcoal-900 mb-6">
                    Send Us a Message
                  </h2>

                  <ContactForm />
                </Modal>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-charcoal-900 hover:bg-yellow-100 rounded-lg transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 animate-fade-in">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-base font-medium px-4 py-2 rounded-lg transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'bg-yellow-400 text-charcoal-900'
                        : 'text-charcoal-700 hover:bg-yellow-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  className="bg-yellow-400 text-charcoal-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-300 text-center"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

  );
}
