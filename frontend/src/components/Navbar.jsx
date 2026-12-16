
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Sun,
  Moon,
  X,
} from "lucide-react";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 mx-auto max-w-[1500px] bg-[#523B32] px-6 py-5 text-[#F5F4F1] shadow-md lg:px-16">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight text-[#F5F4F1]"
        >
          Ruby<span className="text-[#C28B5B]">Residence.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-9 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-[#F5F4F1] transition-colors duration-300 hover:text-[#C28B5B]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            className="rounded-full border border-[#8A7165] p-3 text-[#F5F4F1] transition hover:bg-[#705447]"
          >
            {theme === "light" ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}
          </button>

          {/* Login */}
          <a
            href="/login"
            className="text-sm font-medium text-[#F5F4F1] transition-colors duration-300 hover:text-[#C28B5B]"
          >
            Login
          </a>

          {/* Register */}
          <a
            href="/register"
            className="flex items-center gap-2 whitespace-nowrap bg-[#C28B5B] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#A46A3C]"
          >
            Register
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile, iPad and Tablet Actions */}
        <div className="flex items-center gap-3 lg:hidden">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            className="rounded-full border border-[#8A7165] p-2 text-[#F5F4F1] transition hover:bg-[#705447]"
          >
            {theme === "light" ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}
          </button>

          {/* Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="rounded-full border border-[#8A7165] p-2 text-[#F5F4F1] transition hover:bg-[#705447]"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile and Tablet Dropdown */}
      {menuOpen && (
        <nav className="absolute left-4 right-4 top-full border border-[#8A7165] bg-[#523B32] p-6 text-[#F5F4F1] shadow-xl lg:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium text-[#F5F4F1] transition-colors duration-300 hover:text-[#C28B5B]"
              >
                {link.name}
              </a>
            ))}

            <div className="border-t border-[#8A7165] pt-5">

              <a
                href="/login"
                onClick={closeMenu}
                className="block py-2 text-sm font-medium text-[#F5F4F1] transition-colors duration-300 hover:text-[#C28B5B]"
              >
                Login
              </a>

              <a
                href="/register"
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 bg-[#C28B5B] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#A46A3C]"
              >
                Register
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        </nav>
      )}

    </header>
  );
}

export default Navbar;
