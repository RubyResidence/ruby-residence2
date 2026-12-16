
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  UserPlus,
  LogIn,
  Wallet,
  Bell,
  Wrench,
  Users,
  DoorOpen,
  ClipboardList,
  ShieldCheck,
  Check,
  ReceiptText,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const gettingStarted = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Register for a RubyResidence account using your personal details and the information provided by apartment management.",
  },
  {
    number: "02",
    icon: LogIn,
    title: "Access Your Dashboard",
    description:
      "Log in securely to access your personal apartment information and the services available to you.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Stay Connected",
    description:
      "View your bills, receive announcements, check your room information and communicate with apartment management.",
  },
];

const tenantFeatures = [
  {
    icon: ReceiptText,
    title: "View Your Bills",
    description:
      "Access your rent and other apartment charges, check outstanding balances and keep track of your payments.",
  },
  {
    icon: DoorOpen,
    title: "Room Information",
    description:
      "View your room allocation and access important information related to your apartment stay.",
  },
  {
    icon: Bell,
    title: "Receive Announcements",
    description:
      "Stay informed about apartment updates, important notices and messages from management.",
  },
  {
    icon: Wrench,
    title: "Report Maintenance Issues",
    description:
      "Send maintenance requests and let management know when something in your living space needs attention.",
  },
];

const managementFeatures = [
  "Register and manage tenant information",
  "Assign rooms and monitor occupancy",
  "Manage rent bills and payment records",
  "Share announcements with residents",
  "Receive and follow up on maintenance requests",
];

const benefits = [
  "Everything organized in one place",
  "Better communication between tenants and management",
  "Easier access to apartment information",
  "A more organized approach to everyday management",
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
        {eyebrow}
      </p>
      <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight text-[#110E0B] md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-8 text-[#77716B] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function HowItWorks() {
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
        {/* HERO SECTION */}
        <section className="px-6 pb-20 pt-12 lg:px-16 lg:pb-28 lg:pt-16">
          <div className="mx-auto max-w-[1300px]">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="animate-hero-enter">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                  HOW IT WORKS
                </p>

                <h1 className="mt-6 text-5xl font-medium leading-[1.08] tracking-tight text-[#110E0B] md:text-6xl lg:text-7xl">
                  A Simpler Way
                  <br />
                  to Manage
                  <br />
                  <span className="text-[#A46A3C]">Apartment Living.</span>
                </h1>

                <p className="mt-7 max-w-lg text-sm leading-8 text-[#77716B] md:text-base">
                  RubyResidence brings tenants and apartment management
                  together through one organized platform. From rent bills
                  to everyday communication, everything is easier to access
                  and manage.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href="/register"
                    className="inline-flex items-center gap-3 bg-[#110E0B] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#523B32]"
                  >
                    Get Started
                    <ArrowUpRight size={17} />
                  </a>

                  <a
                    href="/login"
                    className="inline-flex items-center gap-3 border border-[#C8C1B7] px-7 py-4 text-sm font-medium text-[#110E0B] transition hover:border-[#A46A3C] hover:text-[#A46A3C]"
                  >
                    Login to Your Account
                    <ArrowRight size={17} />
                  </a>
                </div>
              </div>

              <div className="animate-hero-enter relative">
                <div className="overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
                    alt="Beautiful modern apartment interior"
                    className="h-[400px] w-full object-cover md:h-[540px]"
                  />
                </div>

                <div className="absolute -bottom-7 left-5 max-w-[280px] bg-[#110E0B] p-6 text-white md:left-[-30px]">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C2BFAF]">
                    One residence
                  </p>
                  <p className="mt-3 text-xl font-medium">
                    One connected community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-[#EAE7E0] px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                THE EXPERIENCE
              </p>

              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight text-[#110E0B] md:text-5xl">
                Everything Your Apartment Needs, In One Place.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-[#625C55] md:text-base">
                Managing an apartment involves more than collecting rent.
                It means keeping tenant information organized, handling
                payments, communicating important updates and responding
                to everyday needs.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#625C55] md:text-base">
                RubyResidence brings these activities together in one
                platform, helping tenants stay informed while giving
                management a clearer way to run the residence.
              </p>
            </div>
          </div>
        </section>

        {/* GETTING STARTED */}
        <section className="px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1300px]">
            <SectionHeading
              eyebrow="GETTING STARTED"
              title="Your Journey Starts Here."
              description="Getting started with RubyResidence is simple. Follow these steps to access your apartment information and stay connected."
            />

            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {gettingStarted.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="border-t border-[#C8C1B7] pt-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm tracking-widest text-[#A46A3C]">
                        {step.number}
                      </span>
                      <Icon size={25} strokeWidth={1.4} className="text-[#523B32]" />
                    </div>

                    <h3 className="mt-10 text-2xl font-medium text-[#110E0B]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-[#77716B]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TENANT EXPERIENCE */}
        <section className="bg-[#EAE7E0] px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1300px]">
            <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="FOR OUR RESIDENTS"
                  title="Your Apartment Information, Always Within Reach."
                  description="Your tenant dashboard gives you a convenient place to access important information and stay updated on what is happening in your residence."
                />

                <a
                  href="/login"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#523B32] transition hover:text-[#A46A3C]"
                >
                  Access Your Account
                  <ArrowUpRight size={18} />
                </a>

                <div className="mt-12 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
                    alt="Comfortable and elegant apartment living space"
                    className="h-[270px] w-full object-cover md:h-[340px]"
                  />
                </div>
              </div>

              <div className="space-y-0">
                {tenantFeatures.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex gap-6 border-b border-[#C8C1B7] py-7 first:border-t"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                        <Icon size={22} strokeWidth={1.5} />
                      </div>

                      <div>
                        <p className="text-xs tracking-widest text-[#A46A3C]">
                          0{index + 1}
                        </p>
                        <h3 className="mt-2 text-xl font-medium text-[#110E0B]">
                          {feature.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#77716B]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* MANAGEMENT EXPERIENCE */}
        <section className="bg-[#110E0B] px-6 py-24 text-white lg:px-16 lg:py-32">
          <div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                FOR APARTMENT MANAGEMENT
              </p>

              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                Better Organization.
                <br />
                Clearer Management.
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-8 text-[#AAA19A] md:text-base">
                RubyResidence gives administrators a central place to
                oversee apartment operations, manage resident information
                and keep daily activities organized.
              </p>

              <div className="mt-10 flex items-center gap-5 border-t border-[#3A322D] pt-7">
                <div className="flex h-12 w-12 items-center justify-center bg-[#29231E] text-[#C18A5C]">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-medium">Centralized Administration</p>
                  <p className="mt-1 text-sm text-[#AAA19A]">
                    Important apartment operations in one place.
                  </p>
                </div>
              </div>
            </div>

            <div className="self-center">
              <p className="mb-8 text-xs uppercase tracking-[0.2em] text-[#C18A5C]">
                MANAGEMENT RESPONSIBILITIES
              </p>

              <div className="space-y-6">
                {managementFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-4 border-b border-[#3A322D] pb-6"
                  >
                    <Check size={19} className="mt-1 shrink-0 text-[#C18A5C]" />
                    <p className="text-sm leading-7 text-[#E2DDD7]">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONNECTED EXPERIENCE */}
        <section className="px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1300px]">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85"
                  alt="Modern apartment interior"
                  className="h-[380px] w-full object-cover md:h-[520px]"
                />
              </div>

              <div>
                <SectionHeading
                  eyebrow="WHY RUBYRESIDENCE"
                  title="A More Connected Way of Living."
                  description="When apartment information and communication are organized, everyday management becomes easier for everyone."
                />

                <div className="mt-9 space-y-5">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-4">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAE7E0] text-[#A46A3C]">
                        <Check size={15} />
                      </div>
                      <p className="text-sm text-[#625C55]">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#EAE7E0] px-6 py-24 text-center lg:px-16 lg:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
              GET CONNECTED
            </p>

            <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight text-[#110E0B] md:text-5xl">
              Apartment Living, Made Simpler.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#77716B] md:text-base">
              Be part of a more organized residence. Access your account
              or create one to get started with RubyResidence.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="/register"
                className="inline-flex items-center gap-3 bg-[#110E0B] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#523B32]"
              >
                Register Now
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/login"
                className="inline-flex items-center gap-3 border border-[#C8C1B7] px-8 py-4 text-sm font-medium text-[#110E0B] transition hover:border-[#A46A3C]"
              >
                Login
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HowItWorks;
