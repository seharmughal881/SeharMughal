import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiGithub, FiLinkedin, FiInstagram, FiMenu, FiX } from "react-icons/fi";
import ContactModal from "./ContactModal";
import ThemeToggle from "../theme/ThemeToggle";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Notes", href: "#notes", comingSoon: true },
  { name: "Contact", href: "#contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/seharmughal881", Icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sehar-mughal-3b295a37b/", Icon: FiLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/sehar.2972/", Icon: FiInstagram },
];

const handleNavClick = (item) => (e) => {
  if (item.comingSoon) {
    e.preventDefault();
    alert("Notes will be added soon!");
  }
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const toggleMenu = () => setIsOpen((v) => !v);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // Header is always out of document flow (absolute → fixed) so toggling
    // stickiness never shifts page content.
    <header
      className={`w-full z-50 top-0 left-0 transition-all duration-300 ${
        isSticky ? "fixed bg-white/95 dark:bg-nav/95 lg:bg-white/80 lg:dark:bg-nav/80 lg:backdrop-blur-md shadow-md" : "absolute"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 25, delay: 0.3 }}
          className="flex items-center"
        >
          <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-violet-600 to-purple-400 dark:from-gray-500 dark:to-gray-100 flex items-center justify-center text-white dark:text-purple-600 font-bold text-lg mr-3">
            S
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-violet-800 to-purple-500 dark:from-gray-300 dark:to-gray-100 bg-clip-text text-transparent">
            Sehar_CodeCraft
          </span>
        </motion.div>

        {/* Navbar (lg+) */}
        <nav className="hidden lg:flex space-x-8">
          {NAV_ITEMS.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={handleNavClick(item)}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.7 + index * 0.2 }}
              className="relative text-gray-800 hover:text-violet-600 dark:text-gray-200 dark:hover:text-violet-400 font-medium transition-colors duration-300 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-violet-600 group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </nav>

        {/* Social Icons + Hire Me (lg+) */}
        <div className="hidden lg:flex items-center space-x-4">
          {SOCIALS.map(({ label, href, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="text-gray-700 hover:text-violet-600 dark:text-gray-300 dark:hover:text-violet-400 transition-colors duration-300"
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}

          <ThemeToggle />

          <motion.button
            onClick={() => setContactFormOpen(true)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 100, damping: 15 }}
            className="ml-4 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white dark:from-gray-400 dark:to-gray-100 dark:text-violet-700 font-bold hover:from-violet-700 hover:to-purple-700 hover:text-white transition-all duration-500"
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-4">
          <ThemeToggle />
          <motion.button
            whileTap={{ scale: 0.7 }}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="text-gray-800 dark:text-gray-300"
          >
            {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.5 }}
        className="lg:hidden overflow-hidden bg-white dark:bg-gray-900 shadow-lg"
        aria-hidden={!isOpen}
      >
        <div className="px-4 py-5 space-y-5">
          <nav className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={(e) => {
                  handleNavClick(item)(e);
                  setIsOpen(false);
                }}
                className="text-gray-800 dark:text-gray-300 font-medium py-2"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  tabIndex={isOpen ? 0 : -1}
                >
                  <Icon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                </a>
              ))}
            </div>

            <button
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setIsOpen(false);
                setContactFormOpen(true);
              }}
              className="mt-4 block w-full px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-violet-400 text-white font-bold"
            >
              Contact Me
            </button>
          </div>
        </div>
      </motion.div>

      <ContactModal open={contactFormOpen} onClose={() => setContactFormOpen(false)} />
    </header>
  );
};

export default Header;
