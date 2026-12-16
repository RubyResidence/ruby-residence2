
import { Camera, Share2, Mail } from "lucide-react";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#110E0B] px-6 pb-8 pt-16 text-white"
    >
      <div className="mx-auto grid max-w-[1300px] gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">

        <div>
          <h3 className="text-2xl font-bold">
            Ruby<span className="text-[#A46A3C]">Residence.</span>
          </h3>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#AAA19A]">
            Making apartment living simpler, more organized
            and more connected. One residence, one community.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="mb-6 text-sm font-semibold">Explore</h4>
          <div className="space-y-4 text-sm text-[#AAA19A]">
            <a href="/privacy-policy" className="block hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="block hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="/faq" className="block hover:text-white transition-colors">
              Frequently Asked Questions
            </a>
          </div>
        </div>

        {/* Your Account */}
        <div>
          <h4 className="mb-6 text-sm font-semibold">Your Account</h4>
          <div className="space-y-4 text-sm text-[#AAA19A]">
            <a href="/login" className="block hover:text-white">Login</a>
            <a href="/register" className="block hover:text-white">Register</a>
          </div>
        </div>

        {/* Connect With Us */}
        <div>
          <h4 className="mb-6 text-sm font-semibold">Connect With Us</h4>
          <div className="flex gap-4 text-[#AAA19A]">
            <a href="#contact" aria-label="Instagram">
              <Camera size={20} />
            </a>
            <a href="#contact" aria-label="Facebook">
              <Share2 size={20} />
            </a>
            <a href="mailto:hello@rubyresidence.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1300px] flex-wrap justify-between gap-4 border-t border-[#3A322D] pt-7 text-xs text-[#91877F]">
        <p>&copy; 2026 RubyResidence. All rights reserved.</p>
        <p>One residence. One connected community.</p>
      </div>
    </footer>
  );
}

export default Footer;
