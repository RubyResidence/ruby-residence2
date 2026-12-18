
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  MessageCircle,
  Wrench,
  Send,
  Check,
  LoaderCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../lib/supabase";

function Contact() {
  const [theme, setTheme] = useState(
    localStorage.getItem("ruby-theme") || "light"
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitError("");
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (sending) return;

  setSending(true);
  setSubmitError("");

  try {
    // getSession() safely returns null when nobody is logged in.
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    const user = session?.user || null;
    let tenantId = null;

    // Associate the message with a tenant if applicable.
    if (user) {
      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();

      if (profileError) throw profileError;

      if (profileData?.role === "tenant") {
        tenantId = user.id;
      }
    }

    // Insert the contact message.
    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        tenant_id: tenantId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject,
        message: formData.message.trim(),
      });

    if (insertError) throw insertError;

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (err) {
    console.error("Contact submission error:", err);

    setSubmitError(
      err.message || "Unable to submit your message. Please try again."
    );
  } finally {
    setSending(false);
  }
};


  const contactDetails = [
    {
      icon: Phone,
      title: "Call the management",
      description: "For direct enquiries and apartment assistance.",
      detail: "Contact apartment management",
    },
    {
      icon: Mail,
      title: "Send us an email",
      description: "For questions, requests and general enquiries.",
      detail: "Reach our management team",
    },
    {
      icon: MapPin,
      title: "Visit the apartment",
      description: "Find us at our apartment management office.",
      detail: "Visit RubyResidence",
    },
  ];

  const supportAreas = [
    {
      icon: MessageCircle,
      title: "Tenant enquiries",
      description:
        "Questions about rent, bills, room allocation or your apartment information.",
    },
    {
      icon: Wrench,
      title: "Maintenance requests",
      description:
        "Let the management team know about repairs, faults or other apartment concerns.",
    },
    {
      icon: Clock3,
      title: "General enquiries",
      description:
        "Contact management for information, assistance or suggestions.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B] transition-colors duration-300">

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* HERO SECTION */}
      <section className="px-6 pb-20 pt-10 lg:px-16 lg:pb-28 lg:pt-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <div className="animate-hero-enter">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#A46A3C]">
                Contact RubyResidence
              </p>

              <h1 className="max-w-[650px] text-5xl font-light leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                We're Here
                <br />
                <span className="font-semibold">To Help.</span>
              </h1>

              <p className="mt-8 max-w-[490px] text-base leading-8 text-[#77716B]">
                Whether you are a resident with a question or looking
                for information about our apartment, our management
                team is ready to hear from you.
              </p>

              <a
                href="#contact-form"
                className="mt-9 inline-flex items-center gap-4 bg-[#523B32] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#A46A3C]"
              >
                Send us a message
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="animate-hero-enter relative">
              <div className="aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90"
                  alt="Elegant apartment interior"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-3 max-w-[270px] bg-[#EAE7E0] p-6 sm:-left-8">
                <p className="text-xs uppercase tracking-[0.25em] text-[#A46A3C]">
                  RubyResidence
                </p>
                <p className="mt-3 text-xl font-light leading-relaxed">
                  Better communication.
                  <br />
                  Better apartment living.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="border-y border-[#DCD8D1] px-6 py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1500px]">

          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#A46A3C]">
              Get in touch
            </p>

            <h2 className="text-4xl font-light leading-tight tracking-[-0.04em] sm:text-5xl">
              We'd love to
              <span className="font-semibold"> hear from you.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#77716B]">
              Reach out to the apartment management team through
              any of the contact channels below.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="border-t border-[#C8C1B7] pt-7"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center bg-[#EAE7E0] text-[#A46A3C]">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-medium">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[56px] text-sm leading-7 text-[#77716B]">
                    {item.description}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-[#523B32]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* MESSAGE FORM */}
      <section
        id="contact-form"
        className="px-6 py-20 lg:px-16 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A46A3C]">
              Your message matters
            </p>

            <h2 className="text-4xl font-light leading-tight tracking-[-0.04em] sm:text-5xl">
              Let's start a
              <br />
              <span className="font-semibold">conversation.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#77716B]">
              Have a question, concern or suggestion? Fill in the form
              and tell us how we can help. Our management team is here
              to make apartment living easier.
            </p>

            <div className="mt-12 border-l-2 border-[#A46A3C] pl-6">
              <p className="text-lg font-medium">
                A connected residence starts with communication.
              </p>
              <p className="mt-2 text-sm leading-7 text-[#77716B]">
                We value every message from our residents and visitors.
              </p>
            </div>
          </div>

          <div className="bg-[#EAE7E0] p-7 sm:p-10 lg:p-12">

            {submitted ? (
              <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#523B32] text-white">
                  <Check size={30} />
                </div>

                <h3 className="text-3xl font-light">
                  Thank you for reaching out.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#77716B]">
                  Your message has been successfully saved and
                  submitted to RubyResidence management.
                  Thank you for getting in touch.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex items-center gap-3 border-b border-[#523B32] pb-2 text-sm font-semibold text-[#523B32]"
                >
                  Send another message
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A46A3C]">
                    Contact form
                  </p>

                  <h3 className="mt-3 text-3xl font-light">
                    Send us a message
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-7">

                  {submitError && (
                    <div
                      role="alert"
                      className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em]"
                      >
                        Full name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full border-b border-[#BEB6AC] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#999087] focus:border-[#A46A3C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em]"
                      >
                        Email address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email"
                        className="w-full border-b border-[#BEB6AC] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#999087] focus:border-[#A46A3C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em]"
                    >
                      What is your message about?
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full border-b border-[#BEB6AC] bg-transparent py-3 text-sm outline-none transition focus:border-[#A46A3C]"
                    >
                      <option value="" disabled>
                        Select an enquiry type
                      </option>
                      <option value="Rent and payments">
                        Rent and payments
                      </option>
                      <option value="Room allocation">
                        Room allocation
                      </option>
                      <option value="Maintenance request">
                        Maintenance request
                      </option>
                      <option value="Tenant support">
                        Tenant support
                      </option>
                      <option value="General enquiry">
                        General enquiry
                      </option>
                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em]"
                    >
                      Your message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="w-full resize-none border-b border-[#BEB6AC] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#999087] focus:border-[#A46A3C]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-4 bg-[#523B32] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#A46A3C] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        Sending message...
                        <LoaderCircle size={17} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Submit message
                        <Send size={16} />
                      </>
                    )}
                  </button>

                </form>
              </>
            )}

          </div>
        </div>
      </section>

      {/* SUPPORT SECTION */}
      <section className="bg-[#110E0B] px-6 py-20 text-[#F5F4F1] lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1500px]">

          <div className="mb-14 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#C18A5B]">
              How can we help?
            </p>

            <h2 className="text-4xl font-light leading-tight tracking-[-0.04em] sm:text-5xl">
              Support for every
              <span className="font-semibold">
                {" "}part of apartment living.
              </span>
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {supportAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="border-t border-[#51463D] pt-8"
                >
                  <Icon
                    size={26}
                    strokeWidth={1.4}
                    className="mb-7 text-[#C18A5B]"
                  />

                  <h3 className="text-xl font-medium">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#B8B0A8]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-20 flex flex-col justify-between gap-8 border-t border-[#51463D] pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="text-2xl font-light">
                Better living begins with better management.
              </p>
              <p className="mt-3 text-sm text-[#B8B0A8]">
                RubyResidence - bringing your apartment together.
              </p>
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-3 text-sm font-medium text-[#C18A5B] transition hover:text-white"
            >
              Discover RubyResidence
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>
      </section>

      <Footer />

    </div>
  );
}

export default Contact;
