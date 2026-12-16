
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  UserRound,
  Database,
  LockKeyhole,
  Bell,
  Mail,
  FileText,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const policySections = [
  {
    number: "01",
    icon: UserRound,
    title: "Information We Collect",
    content:
      "To provide apartment management services, RubyResidence may collect information such as your name, email address, phone number, account details and apartment-related information.",
    details: [
      "Personal identification and contact information.",
      "Tenant registration and room allocation details.",
      "Rent bills, payment records and outstanding balances.",
      "Messages, maintenance requests and other communications.",
    ],
  },
  {
    number: "02",
    icon: Database,
    title: "How We Use Your Information",
    content:
      "The information collected is intended to support the daily operations of RubyResidence and improve communication between tenants and apartment management.",
    details: [
      "Creating and managing tenant accounts.",
      "Preparing and managing rent bills and payment records.",
      "Managing room allocations and occupancy information.",
      "Sharing apartment announcements and important updates.",
      "Responding to tenant enquiries and maintenance requests.",
    ],
  },
  {
    number: "03",
    icon: Bell,
    title: "Communication and Notifications",
    content:
      "RubyResidence may use your contact details to communicate important information concerning your apartment and account.",
    details: [
      "Rent and payment-related updates.",
      "Apartment announcements and notices.",
      "Responses to enquiries and maintenance requests.",
      "Other important information relating to apartment management.",
    ],
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Information Protection",
    content:
      "We aim to protect personal information against unauthorized access, misuse, alteration or disclosure through appropriate administrative and technical safeguards.",
    details: [
      "Access to information should be limited to authorized users.",
      "Account credentials should be kept confidential.",
      "Appropriate safeguards should be maintained when handling tenant records.",
    ],
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Information Sharing",
    content:
      "Tenant information should only be accessed or shared where necessary for legitimate apartment management purposes, with appropriate authorization or where required by law.",
    details: [
      "Information may be accessed by authorized apartment management personnel.",
      "Information may be disclosed where legally required.",
      "Personal information should not be sold to third parties.",
    ],
  },
  {
    number: "06",
    icon: FileText,
    title: "Your Privacy Rights",
    content:
      "You may contact apartment management to ask about the personal information held about you and request appropriate changes or corrections.",
    details: [
      "Request access to your personal information.",
      "Ask for inaccurate information to be corrected.",
      "Raise concerns about how your information is handled.",
      "Make requests relating to your personal information, subject to applicable law.",
    ],
  },
];

function PrivacyPolicy() {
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
                  YOUR PRIVACY MATTERS
                </p>

                <h1 className="mt-6 text-5xl font-medium leading-[1.08] tracking-tight text-[#110E0B] md:text-6xl lg:text-7xl">
                  Your Information.
                  <br />
                  Your Trust.
                  <br />
                  <span className="text-[#A46A3C]">Our Responsibility.</span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-8 text-[#77716B] md:text-base">
                  At RubyResidence, we understand the importance of keeping
                  your personal and apartment information private. This
                  policy explains how information is handled when you use
                  our apartment management platform.
                </p>

                <div className="mt-8 flex items-center gap-3 text-sm text-[#625C55]">
                  <ShieldCheck size={20} className="text-[#A46A3C]" />
                  <span>Privacy and responsible information handling</span>
                </div>
              </div>

              <div className="animate-hero-enter relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90"
                  alt="Elegant and peaceful apartment interior"
                  className="h-[380px] w-full object-cover md:h-[500px]"
                />

                <div className="absolute -bottom-6 left-5 bg-[#110E0B] p-6 text-white md:-left-8">
                  <ShieldCheck size={27} className="text-[#C18A5C]" />
                  <p className="mt-4 text-lg font-medium">
                    Your privacy comes first.
                  </p>
                  <p className="mt-2 text-xs text-[#AAA19A]">
                    A more responsible way to manage apartment information.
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
                PRIVACY POLICY
              </p>

              <h2 className="mt-5 text-3xl font-medium leading-tight text-[#110E0B] md:text-4xl">
                Understanding How Your Information Is Handled.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-[#625C55] md:text-base">
                RubyResidence is designed to support communication between
                tenants and apartment management. Using the platform may
                involve sharing personal, account and apartment-related
                information.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#625C55] md:text-base">
                This Privacy Policy describes the information that may be
                collected, the purposes for which it may be used and the
                measures intended to protect it.
              </p>

              <p className="mt-5 text-xs leading-7 text-[#77716B]">
                Please read this policy carefully before using the platform.
              </p>
            </div>
          </div>
        </section>

        {/* POLICY CONTENT */}
        <section className="px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1100px]">
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                THE DETAILS
              </p>

              <h2 className="mt-5 text-3xl font-medium text-[#110E0B] md:text-4xl">
                Our Privacy Principles.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#77716B]">
                These principles explain how RubyResidence intends to
                handle information throughout the apartment management
                experience.
              </p>
            </div>

            <div className="space-y-0">
              {policySections.map((section) => {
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
                NEED CLARIFICATION?
              </p>

              <h2 className="mt-6 text-4xl font-medium leading-tight md:text-5xl">
                Questions About Your Privacy?
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#AAA19A]">
                If you have questions, concerns or requests relating to
                your personal information, you can get in touch with
                apartment management.
              </p>
            </div>

            <div className="border-t border-[#3A322D] pt-8 lg:border-l lg:border-t-0 lg:pl-12">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#29231E] text-[#C18A5C]">
                  <Mail size={22} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#AAA19A]">
                    CONTACT US
                  </p>
                  <a
                    href="/contact"
                    className="mt-2 inline-flex items-center gap-2 text-lg font-medium hover:text-[#C18A5C]"
                  >
                    Contact Apartment Management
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
              A Residence Built on Trust and Connection.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#77716B]">
              We believe that better apartment management begins with
              clear communication and responsible handling of information.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
