
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
  HelpCircle,
  UserRound,
  Wallet,
  House,
  Bell,
  Wrench,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const faqGroups = [
  {
    title: "Getting Started",
    icon: UserRound,
    questions: [
      {
        question: "What is RubyResidence?",
        answer:
          "RubyResidence is an apartment management platform designed to connect tenants with apartment management. It provides a central place to access rent bills, room information, apartment announcements and other important services.",
      },
      {
        question: "How do I create a RubyResidence account?",
        answer:
          "Visit the Register page and provide the requested information. Follow the registration instructions to create your account. If you are an existing tenant and need assistance, contact apartment management.",
      },
      {
        question: "How do I log in to my account?",
        answer:
          "Visit the Login page and enter your registered account credentials. Once authenticated, you can access the features available to your account.",
      },
      {
        question: "Who can use RubyResidence?",
        answer:
          "RubyResidence is intended for tenants and authorized apartment management personnel. The information and features available depend on the user's assigned account role.",
      },
    ],
  },
  {
    title: "Rent and Payments",
    icon: Wallet,
    questions: [
      {
        question: "Can I view my rent bills online?",
        answer:
          "Yes. The platform is designed to allow tenants to access their rent bills and review relevant payment information through their accounts.",
      },
      {
        question: "Can I check my outstanding balance?",
        answer:
          "Tenants can view available billing and balance information through the bills section of their dashboard. Contact management if you notice any discrepancies.",
      },
      {
        question: "What should I do if my payment information is incorrect?",
        answer:
          "Contact apartment management and provide the relevant payment details or supporting confirmation so that the record can be reviewed.",
      },
      {
        question: "Does RubyResidence automatically collect rent?",
        answer:
          "RubyResidence is designed to help organize billing and payment records. Whether payments can be made directly through the platform depends on the payment features implemented and enabled by apartment management.",
      },
    ],
  },
  {
    title: "Rooms and Apartment Information",
    icon: House,
    questions: [
      {
        question: "Can I view my allocated room?",
        answer:
          "Yes. The platform is intended to provide tenants with access to their assigned room information where those details have been added by apartment management.",
      },
      {
        question: "Can I request a room change?",
        answer:
          "You should contact apartment management to request a room change. Any change is subject to availability and management approval.",
      },
      {
        question: "Can I update my personal information?",
        answer:
          "If your account provides editing options, you can update the available information. For details that cannot be changed directly, contact apartment management.",
      },
    ],
  },
  {
    title: "Announcements and Maintenance",
    icon: Bell,
    questions: [
      {
        question: "Where can I see apartment announcements?",
        answer:
          "Important apartment announcements are intended to appear in the notices or announcements section of your tenant dashboard.",
      },
      {
        question: "How do I report a maintenance issue?",
        answer:
          "Use the maintenance request feature if it is available in your account. Describe the problem clearly so management can review it and arrange appropriate follow-up.",
      },
      {
        question: "What if I have an urgent maintenance problem?",
        answer:
          "For urgent problems that could affect safety or cause immediate damage, contact apartment management directly using the available emergency or office contact details. Do not rely only on a platform submission.",
      },
    ],
  },
  {
    title: "Accounts and Privacy",
    icon: ShieldCheck,
    questions: [
      {
        question: "Is my personal information protected?",
        answer:
          "RubyResidence is intended to handle tenant information responsibly and restrict access to authorized users. You can read our Privacy Policy for more information about how personal information is intended to be handled.",
      },
      {
        question: "What should I do if I forget my password?",
        answer:
          "Use the password recovery option on the login page if it has been enabled. Otherwise, contact apartment management for assistance.",
      },
      {
        question: "Can someone else use my account?",
        answer:
          "Your account is intended for your personal use. Do not share your password or login credentials with other people.",
      },
    ],
  },
];

function FAQ() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("ruby-theme") || "light"
  );

  const [openQuestion, setOpenQuestion] = useState("0-0");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const toggleQuestion = (id) => {
    setOpenQuestion((current) => (current === id ? null : id));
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
                  FREQUENTLY ASKED QUESTIONS
                </p>

                <h1 className="mt-6 text-5xl font-medium leading-[1.08] tracking-tight text-[#110E0B] md:text-6xl lg:text-7xl">
                  A Little
                  <br />
                  More Clarity.
                  <br />
                  <span className="text-[#A46A3C]">Right Here.</span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-8 text-[#77716B] md:text-base">
                  Find answers to common questions about using
                  RubyResidence, managing your apartment information,
                  viewing bills and staying connected with management.
                </p>

                <a
                  href="#questions"
                  className="mt-9 inline-flex items-center gap-3 bg-[#110E0B] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#523B32]"
                >
                  Explore Questions
                  <ArrowRight size={17} />
                </a>
              </div>

              <div className="animate-hero-enter relative">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
                  alt="Beautiful modern apartment interior"
                  className="h-[380px] w-full object-cover md:h-[500px]"
                />

                <div className="absolute -bottom-6 left-5 bg-[#110E0B] p-6 text-white md:-left-8">
                  <HelpCircle size={27} className="text-[#C18A5C]" />
                  <p className="mt-4 text-lg font-medium">
                    Here to make things clearer.
                  </p>
                  <p className="mt-2 text-xs text-[#AAA19A]">
                    Helpful information for a better apartment experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-[#EAE7E0] px-6 py-20 lg:px-16 lg:py-24">
          <div className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                NEED SOME HELP?
              </p>

              <h2 className="mt-5 text-3xl font-medium leading-tight text-[#110E0B] md:text-4xl">
                The Answers You Need, All in One Place.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-[#625C55] md:text-base">
                Whether you are getting started, checking your rent
                information or looking for help with your apartment,
                this page covers some of the questions you may have
                when using RubyResidence.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#625C55] md:text-base">
                Browse the topics below and open any question to find
                its answer.
              </p>
            </div>
          </div>
        </section>

        {/* QUESTIONS */}
        <section id="questions" className="px-6 py-24 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1100px]">
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                THE HELP CENTRE
              </p>

              <h2 className="mt-5 text-3xl font-medium text-[#110E0B] md:text-4xl">
                Frequently Asked Questions.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#77716B]">
                Explore the topics below to learn more about your
                account and the services available through RubyResidence.
              </p>
            </div>

            <div className="space-y-16">
              {faqGroups.map((group, groupIndex) => {
                const Icon = group.icon;

                return (
                  <div key={group.title}>
                    <div className="mb-7 flex items-center gap-4 border-b border-[#C8C1B7] pb-5">
                      <div className="flex h-11 w-11 items-center justify-center bg-[#EAE7E0] text-[#A46A3C]">
                        <Icon size={21} strokeWidth={1.5} />
                      </div>

                      <h3 className="text-xl font-medium text-[#110E0B] md:text-2xl">
                        {group.title}
                      </h3>
                    </div>

                    <div>
                      {group.questions.map((item, questionIndex) => {
                        const id = `${groupIndex}-${questionIndex}`;
                        const isOpen = openQuestion === id;

                        return (
                          <div
                            key={item.question}
                            className="border-b border-[#DCD8D1]"
                          >
                            <button
                              type="button"
                              onClick={() => toggleQuestion(id)}
                              aria-expanded={isOpen}
                              className="flex w-full items-center justify-between gap-6 py-6 text-left"
                            >
                              <span className="text-base font-medium leading-7 text-[#110E0B] md:text-lg">
                                {item.question}
                              </span>

                              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C8C1B7] text-[#A46A3C] transition hover:border-[#A46A3C]">
                                {isOpen ? (
                                  <Minus size={17} />
                                ) : (
                                  <Plus size={17} />
                                )}
                              </span>
                            </button>

                            {isOpen && (
                              <div className="max-w-3xl pb-7 pr-10">
                                <p className="text-sm leading-8 text-[#77716B]">
                                  {item.answer}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="bg-[#110E0B] px-6 py-24 text-white lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C18A5C]">
                STILL NEED HELP?
              </p>

              <h2 className="mt-6 text-4xl font-medium leading-tight md:text-5xl">
                We're Just a Message Away.
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#AAA19A]">
                Can't find the answer you are looking for? Reach out
                to apartment management and let us know how we can help.
              </p>
            </div>

            <div className="border-t border-[#3A322D] pt-8 lg:border-l lg:border-t-0 lg:pl-12">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#29231E] text-[#C18A5C]">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#AAA19A]">
                    CONTACT MANAGEMENT
                  </p>

                  <a
                    href="/contact"
                    className="mt-2 inline-flex items-center gap-2 text-lg font-medium hover:text-[#C18A5C]"
                  >
                    Send Us a Message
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
              Making apartment living simpler through better organization,
              communication and connected management.
            </p>

            <a
              href="/"
              className="mt-8 inline-flex items-center gap-3 bg-[#110E0B] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#523B32]"
            >
              Back to Home
              <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default FAQ;
