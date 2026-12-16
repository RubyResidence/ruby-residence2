
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  House,
  Wallet,
  Users,
  ShieldCheck,
  Wrench,
  Bell,
  Building2,
  KeyRound,
  Receipt,
  ClipboardList,
  Check,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    number: "01",
    icon: Wallet,
    title: "Rent & Payment Management",
    description:
      "Keep rent bills, payment records and outstanding balances organized. Make it easier for tenants to view what they owe and for administrators to monitor payments.",
    features: [
      "View monthly rent bills.",
      "Keep track of payment records.",
      "Monitor outstanding balances.",
    ],
  },
  {
    number: "02",
    icon: Users,
    title: "Tenant Management",
    description:
      "Keep tenant information organized in one central place. Administrators can manage resident details and maintain accurate tenancy records.",
    features: [
      "Manage tenant information.",
      "Access resident details.",
      "Keep tenancy records organized.",
    ],
  },
  {
    number: "03",
    icon: KeyRound,
    title: "Room Allocation",
    description:
      "Keep track of rooms within the residence, their occupancy and the tenants assigned to them.",
    features: [
      "View room assignments.",
      "Track occupied and available rooms.",
      "Keep room information updated.",
    ],
  },
  {
    number: "04",
    icon: Bell,
    title: "Apartment Announcements",
    description:
      "Make communication easier by sharing important notices and updates with residents through one central platform.",
    features: [
      "Publish apartment announcements.",
      "Share important notices.",
      "Keep residents informed.",
    ],
  },
  {
    number: "05",
    icon: Wrench,
    title: "Maintenance Requests",
    description:
      "Give tenants a convenient way to communicate maintenance concerns and help administrators keep track of issues within the apartment.",
    features: [
      "Submit maintenance concerns.",
      "Communicate issues to management.",
      "Keep track of reported requests.",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Apartment Administration",
    description:
      "Bring essential management activities together, giving administrators a more organized way to oversee the residence.",
    features: [
      "Access central apartment information.",
      "Oversee daily management activities.",
      "Keep important records together.",
    ],
  },
];

const benefits = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Organized Information",
    description:
      "Keep important tenant, room and payment information together instead of relying on scattered records.",
  },
  {
    number: "02",
    icon: Bell,
    title: "Clear Communication",
    description:
      "Make it easier for tenants and administrators to share updates, notices and important requests.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Centralized Management",
    description:
      "Manage the essential activities of one apartment building through a single convenient platform.",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-medium leading-tight tracking-tight text-[#110E0B] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-[#77716B] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function Services() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("ruby-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <main
      data-theme={theme}
      className="overflow-hidden bg-[#F5F4F1] text-[#110E0B] transition-colors duration-300"
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* SERVICES HERO */}
      <section className="mx-auto max-w-[1500px] px-6 pb-20 pt-12 lg:px-16 lg:pb-28 lg:pt-20">
        <div className="animate-hero-enter">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
            <span className="h-px w-10 bg-[#A46A3C]" />
            Our Services
          </p>

          <div className="grid items-end gap-10 lg:grid-cols-2">
            <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl">
              Everything Your
              <br />
              Residence Needs.
              <br />
              <span className="text-[#A46A3C]">All In One Place.</span>
            </h1>

            <div className="max-w-xl pb-2 lg:justify-self-end">
              <p className="text-base leading-8 text-[#77716B] md:text-lg">
                From rent payments and tenant information to room allocation
                and apartment announcements, RubyResidence brings the
                essential parts of apartment management together in one
                convenient platform.
              </p>

              <a
                href="#our-services"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#A46A3C] pb-2 text-sm font-medium transition hover:text-[#A46A3C]"
              >
                Explore Our Services
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-16 animate-hero-enter">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
            alt="Elegant modern residential apartment interior"
            className="h-[350px] w-full object-cover md:h-[600px]"
          />

          <div className="absolute bottom-0 left-0 max-w-sm bg-[#F5F4F1] p-6 md:p-9">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
              RubyResidence
            </p>
            <h2 className="mt-3 text-2xl font-medium leading-snug">
              One apartment.
              <br />
              Every essential service.
            </h2>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1300px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-16 lg:py-32">
        <div>
          <SectionHeading
            eyebrow="What We Offer"
            title="A simpler approach to managing your residence."
            description="Managing an apartment involves many responsibilities. From keeping rent records to looking after tenant information, every activity plays an important role in keeping the residence organized."
          />

          <p className="mt-6 text-sm leading-8 text-[#77716B]">
            RubyResidence brings these responsibilities into one central
            platform. Instead of handling everyday apartment activities
            separately, administrators and tenants can access the information
            and services they need in one place.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#77716B]">
            Our services are designed around the everyday needs of one
            residential apartment building and the people who live in and
            manage it.
          </p>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
            alt="Bright and elegant apartment living space"
            className="h-[420px] w-full object-cover md:h-[550px]"
          />

          <div className="absolute -bottom-8 right-0 max-w-[260px] bg-[#523B32] p-7 text-white md:-right-6">
            <House size={28} className="text-[#D4B69A]" />
            <p className="mt-5 text-xl font-medium">
              Thoughtful management for everyday apartment living.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN SERVICES */}
      <section
        id="our-services"
        className="px-6 py-24 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="What We Manage"
            title="The essential services your apartment needs."
            description="Every service is designed to support the daily operations of the residence, making information easier to access and apartment responsibilities easier to manage."
          />

          <div className="mt-14 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="border-t border-[#DCD8D1] py-9 transition hover:border-[#A46A3C]"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={28} className="text-[#A46A3C]" />
                    <span className="text-xs text-[#A49D94]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-medium">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#77716B]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <Check
                          size={17}
                          className="mt-1 shrink-0 text-[#A46A3C]"
                        />
                        <span className="text-sm text-[#625C55]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK SECTION */}
      <section className="bg-[#110E0B] px-6 py-24 text-white lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#C2BFAF]">
                One Connected Platform
              </p>

              <h2 className="max-w-xl text-4xl font-medium leading-tight md:text-6xl">
                Different responsibilities. One organized residence.
              </h2>
            </div>

            <div className="flex items-center">
              <p className="text-sm leading-8 text-[#AAA19A] md:text-base">
                RubyResidence connects the different activities involved in
                apartment management. Tenants have a convenient place to
                access their information, while administrators have tools
                to organize the daily operations of the residence.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#3A322D] pt-10 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.number}>
                  <div className="flex items-center justify-between">
                    <Icon size={27} className="text-[#C2BFAF]" />
                    <span className="text-xs text-[#8E837A]">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-medium">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#AAA19A]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TENANTS AND ADMINISTRATORS */}
      <section className="bg-[#EAE7E0] px-6 py-24 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionHeading
            eyebrow="Designed For Everyone"
            title="A better experience for tenants and administrators."
            description="The services offered by RubyResidence support both sides of apartment management, giving each role access to the information and functions it needs."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {/* TENANTS */}
            <div className="bg-[#F5F4F1] p-8 md:p-12">
              <div className="flex h-14 w-14 items-center justify-center bg-[#EAE7E0]">
                <Users size={27} className="text-[#A46A3C]" />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                For Residents
              </p>

              <h3 className="mt-3 text-3xl font-medium">
                Everything you need as a tenant.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#77716B]">
                Access important apartment information, keep track of your
                rent and stay connected with the people managing your
                residence.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "View rent bills and payment information.",
                  "Access personal tenancy details.",
                  "Receive apartment announcements.",
                  "Submit maintenance requests.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-[#A46A3C]"
                    />
                    <span className="text-sm text-[#625C55]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADMINISTRATORS */}
            <div className="bg-[#110E0B] p-8 text-white md:p-12">
              <div className="flex h-14 w-14 items-center justify-center bg-[#29231E]">
                <ShieldCheck size={27} className="text-[#C2BFAF]" />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#C2BFAF]">
                For Administrators
              </p>

              <h3 className="mt-3 text-3xl font-medium">
                More control over apartment operations.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#AAA19A]">
                Manage the people, rooms and records that keep the
                residence running. Bring important responsibilities
                together through one platform.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Manage tenant information.",
                  "Monitor rent bills and payments.",
                  "Organize room allocations.",
                  "Publish announcements and updates.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-[#C2BFAF]"
                    />
                    <span className="text-sm text-[#AAA19A]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW THE SERVICES COME TOGETHER */}
      <section className="mx-auto max-w-[1300px] px-6 py-24 lg:px-16 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="A Connected Experience"
              title="From everyday tasks to better organized living."
              description="RubyResidence brings the important parts of apartment management into a straightforward experience for both residents and administrators."
            />

            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85"
              alt="Warm and welcoming modern apartment interior"
              className="mt-10 h-[300px] w-full object-cover md:h-[390px]"
            />
          </div>

          <div>
            {[
              {
                number: "01",
                title: "Access Information",
                description:
                  "Tenants and administrators can access the apartment information relevant to their roles.",
              },
              {
                number: "02",
                title: "Manage Daily Activities",
                description:
                  "Rent, room allocation, tenant records and maintenance concerns can be handled through one platform.",
              },
              {
                number: "03",
                title: "Stay Connected",
                description:
                  "Announcements and communication help residents and administrators stay informed.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-t border-[#DCD8D1] py-7"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium">{step.title}</h3>
                  <span className="text-xs text-[#A46A3C]">
                    {step.number}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#77716B]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-[#523B32] px-6 py-24 text-center text-white lg:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B69A]">
            The RubyResidence Experience
          </p>

          <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Apartment management, made more organized.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E0D5CC] md:text-base">
            Bring rent management, tenant information, room allocation
            and apartment communication together in one convenient place.
          </p>

          <a
            href="/register"
            className="mt-9 inline-flex items-center gap-3 bg-[#F5F4F1] px-8 py-4 text-sm font-medium text-[#110E0B] transition hover:bg-white"
          >
            Get Started
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Services;
