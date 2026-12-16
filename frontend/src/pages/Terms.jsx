
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  FileText,
  UserCheck,
  ShieldCheck,
  Wallet,
  House,
  Bell,
  Wrench,
  Users,
  Scale,
  Mail,
  LockKeyhole,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const termsSections = [
  {
    number: "01",
    icon: FileText,
    title: "Acceptance of Terms",
    content:
      "By accessing or using RubyResidence, you agree to follow these Terms and Conditions. These terms apply to all users of the platform, including tenants and authorized apartment management personnel.",
    details: [
      "You should read and understand these terms before using the platform.",
      "You must use RubyResidence only for its intended apartment management purposes.",
      "If you do not agree with these terms, you should not use the platform.",
    ],
  },
  {
    number: "02",
    icon: UserCheck,
    title: "User Accounts and Registration",
    content:
      "Users may be required to create an account to access RubyResidence services. Account information must be accurate and kept up to date.",
    details: [
      "Provide correct personal and contact information during registration.",
      "Do not create accounts using another person's identity.",
      "Keep your login credentials confidential.",
      "Notify apartment management if you suspect unauthorized account access.",
    ],
  },
  {
    number: "03",
    icon: Wallet,
    title: "Rent and Payment Information",
    content:
      "RubyResidence provides access to apartment billing and payment records to help tenants and management keep financial information organized.",
    details: [
      "Tenants should review their rent bills and payment records regularly.",
      "Payments should follow the amounts and deadlines communicated by apartment management.",
      "Any billing discrepancies should be reported to management for clarification.",
      "Payment records displayed on the platform should be checked against confirmed payments.",
    ],
  },
  {
    number: "04",
    icon: House,
    title: "Room Allocation and Apartment Information",
    content:
      "The platform may display room allocation and other apartment-related information. Room assignments and occupancy decisions remain subject to apartment management approval.",
    details: [
      "Tenants should use only their assigned rooms and authorized apartment facilities.",
      "Room allocation changes must be approved by apartment management.",
      "Users should provide accurate information relating to their apartment stay.",
      "The platform should not be used to make unauthorized room allocation changes.",
    ],
  },
  {
    number: "05",
    icon: Bell,
    title: "Announcements and Communication",
    content:
      "RubyResidence provides communication tools that help management share important apartment updates and keep tenants informed.",
    details: [
      "Tenants are encouraged to check announcements regularly.",
      "Users should communicate respectfully through the platform.",
      "Important apartment notices should be treated seriously.",
      "Users must not misuse communication features to send abusive, misleading or inappropriate messages.",
    ],
  },
  {
    number: "06",
    icon: Wrench,
    title: "Maintenance Requests and Complaints",
    content:
      "Tenants may use available platform features to report maintenance issues and communicate concerns about their living environment.",
    details: [
      "Provide clear and accurate descriptions of reported issues.",
      "Report urgent apartment concerns to management promptly through the appropriate contact channel.",
      "Submitting a request does not automatically mean that a repair has been approved or completed.",
      "Management will review requests and coordinate appropriate follow-up.",
    ],
  },
  {
    number: "07",
    icon: ShieldCheck,
    title: "Responsibilities of Users",
    content:
      "Every user is expected to use RubyResidence responsibly and respect the rights, privacy and information of other users.",
    details: [
      "Do not access another user's account without permission.",
      "Do not attempt to interfere with the operation or security of the platform.",
      "Do not submit false or misleading information.",
      "Respect the privacy of other tenants and apartment management personnel.",
    ],
  },
  {
    number: "08",
    icon: Users,
    title: "Responsibilities of Apartment Management",
    content:
      "Authorized apartment management personnel are responsible for using the platform appropriately to support apartment operations and tenant communication.",
    details: [
      "Maintain accurate tenant and apartment records.",
      "Handle tenant information responsibly.",
      "Review billing records and tenant enquiries appropriately.",
      "Share relevant apartment announcements and updates.",
      "Manage room allocations and maintenance requests through the appropriate processes.",
    ],
  },
  {
    number: "09",
    icon: LockKeyhole,
    title: "Account Access and Suspension",
    content:
      "Access to RubyResidence may be restricted where there is a legitimate security, operational or legal reason to do so.",
    details: [
      "Users should not share their account credentials with unauthorized persons.",
      "Accounts may be temporarily restricted where suspicious activity is identified.",
      "Management should communicate relevant access issues where reasonably possible.",
      "Account access should be handled in accordance with applicable laws and agreements.",
    ],
  },
  {
    number: "10",
    icon: Scale,
    title: "Changes to These Terms",
    content:
      "These Terms and Conditions may be updated as RubyResidence develops or apartment management requirements change.",
    details: [
      "Updated terms should be made available through the platform.",
      "Users are encouraged to review the terms periodically.",
      "Changes will be handled in accordance with applicable legal requirements.",
    ],
  },
];

function Terms() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("ruby-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        {/* HERO */}
        <section className="px-6 pb-20 pt-14 lg:px-16 lg:pb-28 lg:pt-20">
          <div className="mx-auto max-w-[1300px]">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
              <div className="animate-hero-enter">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                  PLATFORM GUIDELINES
                </p>

                <h1 className="mt-6 text-5xl font-medium leading-[1.08] tracking-tight text-[#110E0B] md:text-6xl lg:text-7xl">
                  Clear Terms.
                  <br />
                  Shared
                  <br />
                  <span className="text-[#A46A3C]">Responsibilities.</span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-8 text-[#77716B] md:text-base">
                  A better apartment experience starts with understanding
                  how we work together. These terms explain the expectations
                  and responsibilities that guide the use of RubyResidence.
                </p>

                <div className="mt-8 flex items-center gap-3 text-sm text-[#625C55]">
                  <FileText size={20} className="text-[#A46A3C]" />
                  <span>Terms governing the use of RubyResidence</span>
                </div>
              </div>

              <div className="animate-hero-enter relative">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=90"
                  alt="Elegant modern apartment interior"
                  className="h-[380px] w-full object-cover md:h-[500px]"
                />

                <div className="absolute -bottom-6 left-5 bg-[#110E0B] p-6 text-white md:-left-8">
                  <Scale size={27} className="text-[#C18A5C]" />
                  <p className="mt-4 text-lg font-medium">
                    Built on clarity and respect.
                  </p>
                  <p className="mt-2 text-xs text-[#AAA19A]">
                    A connected community starts with shared understanding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-[#EAE7E0] px-6 py-20 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                TERMS & CONDITIONS
              </p>

              <h2 className="mt-5 text-3xl font-medium leading-tight text-[#110E0B] md:text-4xl">
                A Shared Understanding for Better Apartment Management.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-[#625C55] md:text-base">
                RubyResidence is an apartment management platform designed
                to bring tenants and apartment administrators together.
                It provides a central place for managing tenant information,
                bills, room allocations, announcements and maintenance
                communication.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#625C55] md:text-base">
                These terms outline the conditions for accessing and using
                the platform, together with the responsibilities expected
                of its users.
              </p>

              <p className="mt-5 text-xs leading-7 text-[#77716B]">
                Your use of the platform is also subject to applicable
                apartment agreements and laws.
              </p>
            </div>
          </div>
        </section>

        {/* TERMS CONTENT */}
        <section className="px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1100px]">
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                THE AGREEMENT
              </p>

              <h2 className="mt-5 text-3xl font-medium text-[#110E0B] md:text-4xl">
                Terms of Use.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#77716B]">
                The following sections explain the rules and responsibilities
                that apply when using RubyResidence.
              </p>
            </div>

            <div className="space-y-0">
              {termsSections.map((section) => {
                const Icon = section.icon;

                return (
                  <article
                    key={section.number}
                    className="grid gap-6 border-t border-[#DCD8D1] py-10 md:grid-cols-[100px_1fr]"
                  >
                    <div className="flex items-start justify-between md:block">
                      <span className="text-sm tracking-widest text-[#A46A3C]">
                        {section.number}
                      </span>

                      <Icon
                        size={25}
                        strokeWidth={1.4}
                        className="text-[#523B32] md:mt-7"
                      />
                    </div>

                    <div>
                      <h3 className="text-2xl font-medium text-[#110E0B]">
                        {section.title}
                      </h3>

                      <p className="mt-5 text-sm leading-8 text-[#77716B] md:text-base">
                        {section.content}
                      </p>

                      <ul className="mt-6 space-y-4">
                        {section.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-3 text-sm leading-7 text-[#625C55]"
                          >
                            <span className="mt-1 text-[#A46A3C]">—</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="bg-[#110E0B] px-6 py-24 text-white lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C18A5C]">
                NEED MORE INFORMATION?
              </p>

              <h2 className="mt-6 text-4xl font-medium leading-tight md:text-5xl">
                Questions About Our Terms?
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#AAA19A]">
                If you need clarification about using RubyResidence or
                your responsibilities as a tenant, apartment management
                is available to assist.
              </p>
            </div>

            <div className="border-t border-[#3A322D] pt-8 lg:border-l lg:border-t-0 lg:pl-12">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#29231E] text-[#C18A5C]">
                  <Mail size={22} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#AAA19A]">
                    GET IN TOUCH
                  </p>

                  <a
                    href="/contact"
                    className="mt-2 inline-flex items-center gap-2 text-lg font-medium hover:text-[#C18A5C]"
                  >
                    Contact Management
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="bg-[#EAE7E0] px-6 py-20 text-center lg:px-16 lg:py-24">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
              RUBYRESIDENCE
            </p>

            <h2 className="mt-5 text-3xl font-medium leading-tight text-[#110E0B] md:text-4xl">
              One Residence. One Connected Community.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#77716B]">
              Together, we can create a more organized, respectful and
              connected apartment experience.
            </p>

            <a
              href="/login"
              className="mt-8 inline-flex items-center gap-3 bg-[#110E0B] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#523B32]"
            >
              Access Your Account
              <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Terms;
