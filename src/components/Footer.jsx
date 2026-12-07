import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 mt-40">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">
          {/* Logo and Description */}
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent text-center md:text-left">
           Sehar_CodeCraft 
          </h2>

          {/* Social Links */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-purple-200">
              Connect
            </h3>

            <div className="flex justify-center md:justify-start space-x-4">
              <a
                className="text-gray-300 hover:text-violet-400 transition-colors"
                target="_blank"
                href="https://www.linkedin.com/in/sehar-mughal-3b295a37b/"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>

              <a
                className="text-gray-300 hover:text-violet-400 transition-colors"
                target="_blank"
                href="https://www.instagram.com/sehar.2972/"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>

              <a
                className="text-gray-300 hover:text-violet-400 transition-colors"
                target="_blank"
                href="https://github.com/seharmughal881"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Sehar_CodeCraft. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
