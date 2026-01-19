import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useContent } from "@/hooks/useContent";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { content: headerContent, loading } = useContent("header");
  
  // Default logo URL if no content from database
  const logoUrl = headerContent?.content?.logo_url || "https://api.builder.io/api/v1/image/assets/TEMP/481a3dfcd6426ca697796f9caf4b8dad69c8e6e0?width=299";

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Support", path: "/support" },
  ];

  return (
    <header className="relative w-full border-b border-neutral-200 bg-white z-50">
      <div className="max-w-[1440px] mx-auto h-20 px-6 md:px-12 lg:px-24 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="z-50">
          <img
            src={logoUrl}
            alt="HR Nexus Logo"
            className="w-32 md:w-[149.47px] h-auto flex-shrink-0"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-jakarta text-base font-medium transition-colors hover:text-nexus-600 ${
                isActive(link.path) ? "text-neutral-900" : "text-neutral-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <button className="flex py-3 px-6 justify-center items-center rounded-xl bg-nexus-600 hover:bg-nexus-700 transition-all shadow-md active:scale-95">
            <span className="text-white text-center font-jakarta text-base font-medium">
              Sign Up For Free
            </span>
          </button>
        </div>

        {/* Mobile Menu Toggle (Hamburger) */}
        <button 
          className="lg:hidden p-2 z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-0.5 w-full bg-black transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-full bg-black transition-all ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-black transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`lg:hidden absolute top-20 left-0 w-full bg-white border-b border-neutral-200 transition-all duration-300 ease-in-out overflow-hidden ${
        isMenuOpen ? "max-h-[500px] opacity-100 py-8" : "max-h-0 opacity-0 py-0"
      }`}>
        <nav className="flex flex-col items-center gap-6 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`font-jakarta text-lg font-medium ${
                isActive(link.path) ? "text-nexus-600" : "text-neutral-500"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full mt-4 flex py-4 px-6 justify-center items-center rounded-xl bg-nexus-600 text-white font-jakarta text-lg font-medium">
            Sign Up For Free
          </button>
        </nav>
      </div>
    </header>
  );
}