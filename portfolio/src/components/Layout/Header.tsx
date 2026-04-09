import { useEffect, useState } from "react";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex items-center px-12 py-6 transition-all duration-300 ${
        scrolled
          ? "bg-black/60 backdrop-blur-md shadow-md"
          : "bg-black"
      }`}
    >

      {/* Logo + Name */}
      <div className="pl-28 flex items-center gap-3">
        <div className="text-white w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold">
          PS
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Pyara Singh
          </h1>
          <p className="text-sm text-gray-400 mt-1 tracking-wide">
            Code · Build · Improve
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex gap-24 text-2xl font-medium text-gray-300 ml-100">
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