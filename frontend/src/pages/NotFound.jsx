
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  House,
  Search,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  const [theme, setTheme] = useState(
    localStorage.getItem("ruby-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-[1500px] px-5 py-10 lg:px-16 lg:py-16">

        {/* 404 CONTENT */}
        <section className="relative grid min-h-[620px] overflow-hidden bg-white shadow-xl lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center px-7 py-16 sm:px-12 lg:px-16">

            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
              <span className="h-px w-10 bg-[#A46A3C]" />
              RubyResidence
            </p>

            <h1 className="text-7xl font-semibold tracking-tight text-[#523B32] sm:text-8xl lg:text-9xl">
              404<span className="text-[#A46A3C]">.</span>
            </h1>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#110E0B] sm:text-4xl">
              Looks like you've
              <span className="block">lost your way.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#77716B] sm:text-base">
              The page you're looking for doesn't exist,
              may have been moved, or is temporarily unavailable.
              Don't worry, let's get you back home.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3 bg-[#523B32] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#A46A3C]"
              >
                <House size={17} />
                Back to Homepage
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 border border-[#DCD8D1] bg-white px-7 py-4 text-sm font-semibold text-[#523B32] transition duration-300 hover:border-[#A46A3C] hover:text-[#A46A3C]"
              >
                Contact Us
                <ArrowUpRight size={17} />
              </Link>

            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-[#EAE7E0] pt-6">
              <Search size={17} className="text-[#A46A3C]" />

              <p className="text-xs leading-5 text-[#77716B]">
                Check the web address or return to our homepage.
              </p>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <section className="relative min-h-[350px] overflow-hidden bg-[#523B32] lg:min-h-full">

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Beautiful RubyResidence inspired apartment interior"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#110E0B]/35" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B]/80 via-transparent to-[#110E0B]/10" />

            <div className="relative flex h-full min-h-[350px] flex-col justify-end p-8 text-white sm:p-12 lg:min-h-[620px]">

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E5B98F]">
                A place to call home
              </p>

              <h3 className="max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
                Every journey should lead you home.
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
                Your apartment information and resident
                services are just a click away.
              </p>

              <div className="mt-7">
                <Link
                  to="/"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-[#E5B98F]"
                >
                  <ArrowLeft size={17} />
                  Explore RubyResidence
                </Link>
              </div>

            </div>
          </section>

        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
