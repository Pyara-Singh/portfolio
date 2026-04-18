import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["home", "about", "projects", "skills", "resume", "contact"];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease:  "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 flex items-center px-12 py-6 transition-all duration-300 ${
        scrolled
          ? "bg-black/60 backdrop-blur-md shadow-md"
          : "bg-black"
      }`}
    >
      {/* Logo + Name */}
      <motion.div
        className="pl-28 flex items-center gap-3"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div className="text-white w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold">
          PS
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-white">Pyara Singh</h1>
          <p className="text-sm text-gray-400 mt-1 tracking-wide">
            Code · Build · Improve
          </p>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex gap-24 text-2xl font-medium text-gray-300 ml-100">
        {navLinks.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link}`}
            className="nav-link capitalize"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}

export default Header;
