import { useEffect, useState } from "react";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 lg:px-16 py-4 transition-all duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-md shadow-md" : "bg-black"
      }`}
    >
      {/* Logo + Name */}
      <div className="flex items-center gap-3">
        <div className="text-white w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold shrink-0">
          PS
        </div>
        <div>
          <h1 className="text-base font-semibold text-white leading-tight">Pyara Singh</h1>
          <p className="text-xs text-gray-400 tracking-wide">Code · Build · Improve</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
        <a href="#home" className="nav-link">Home</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#projects" className="nav-link">Projects</a>
        <a href="#skills" className="nav-link">Skills</a>
        <a href="#resume" className="nav-link">Resume</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
