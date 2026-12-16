
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  Mail,
  Phone,
  UserRound,
  LockKeyhole,
  House,
  CalendarDays,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";

function Register() {
  const [theme, setTheme] = useState(
    localStorage.getItem("ruby-theme") || "light"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    roomNumber: "",
    tenantType: "",
    moveInDate: "",
    password: "",
    confirmPassword: "",
  });

  // Temporary room list until the backend is connected
  const rooms = [
    "Room 01",
    "Room 02",
    "Room 03",
    "Room 04",
    "Room 05",
    "Room 06",
    "Room 07",
    "Room 08",
  ];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.roomNumber ||
      !formData.tenantType ||
      !formData.moveInDate
    ) {
      setError("Please complete all the required fields.");
      return;
    }

    // Frontend demonstration only.
    // No account is created until the backend API is connected.
    setSubmitted(true);
  };

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#110E0B]";

  const inputStyle =
    "w-full min-w-0 bg-transparent px-3 py-4 text-sm text-[#110E0B] outline-none placeholder:text-[#AAA39C]";

  const inputWrapper =
    "flex items-center border border-[#DCD8D1] bg-[#F9F8F6] px-3 transition focus-within:border-[#A46A3C]";

  const iconStyle = "shrink-0 text-[#A46A3C]";

  const sectionHeading =
    "text-base font-semibold text-[#110E0B]";

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-[1500px] px-5 pb-16 pt-8 lg:px-16 lg:pt-12">
        <div className="grid min-h-[680px] overflow-hidden bg-white shadow-xl lg:grid-cols-2">

          {/* LEFT IMAGE SECTION */}
          <section className="relative min-h-[400px] overflow-hidden bg-[#523B32] lg:min-h-[680px]">

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Elegant apartment interior"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#110E0B]/45" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B]/95 via-[#110E0B]/55 to-[#110E0B]/20" />

            <div className="relative flex min-h-[400px] flex-col justify-between p-7 text-white sm:p-10 lg:min-h-[680px] lg:p-12">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E5B98F]">
                  Join RubyResidence
                </p>
              </div>

              <div className="max-w-md">
                <h1 className="mb-6 text-4xl font-semibold leading-tight tracking-tight drop-shadow-lg sm:text-5xl lg:text-6xl">
                  Make yourself
                  <span className="block text-[#E5B98F]">
                    at home.
                  </span>
                </h1>

                <p className="max-w-sm text-sm leading-7 text-white/90 sm:text-base">
                  Create your tenant account and enjoy a simpler,
                  more organized way to manage your apartment
                  experience.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center border border-white/30 bg-white/10">
                    <ShieldCheck
                      size={21}
                      className="text-[#E5B98F]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Secure tenant access
                    </p>
                    <p className="text-xs text-white/70">
                      Your apartment information in one place.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs tracking-wide text-white/70">
                RubyResidence. Thoughtful apartment living.
              </p>
            </div>
          </section>

          {/* RIGHT REGISTRATION SECTION */}
          <section className="flex items-center justify-center bg-white px-6 py-14 sm:px-10 lg:px-14 xl:px-16">

            {!submitted ? (
              <div className="mx-auto w-full max-w-xl">

                {/* FORM HEADING */}
                <div className="mb-10">
                  <h2 className="text-4xl font-semibold tracking-tight text-[#110E0B]">
                    Create your account.
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#77716B]">
                    Enter your details below to request access
                    to your RubyResidence account.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">

                  {/* PERSONAL INFORMATION */}
                  <div>
                    <div className="mb-5">
                      <h3 className={sectionHeading}>
                        Personal Information
                      </h3>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* FIRST NAME */}
                      <div>
                        <label className={labelStyle}>
                          First Name
                        </label>

                        <div className={inputWrapper}>
                          <UserRound size={18} className={iconStyle} />

                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="First name"
                            className={inputStyle}
                            autoComplete="given-name"
                            required
                          />
                        </div>
                      </div>

                      {/* LAST NAME */}
                      <div>
                        <label className={labelStyle}>
                          Last Name
                        </label>

                        <div className={inputWrapper}>
                          <UserRound size={18} className={iconStyle} />

                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Last name"
                            className={inputStyle}
                            autoComplete="family-name"
                            required
                          />
                        </div>
                      </div>

                      {/* EMAIL */}
                      <div>
                        <label className={labelStyle}>
                          Email Address
                        </label>

                        <div className={inputWrapper}>
                          <Mail size={18} className={iconStyle} />

                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputStyle}
                            autoComplete="email"
                            required
                          />
                        </div>
                      </div>

                      {/* PHONE */}
                      <div>
                        <label className={labelStyle}>
                          Phone Number
                        </label>

                        <div className={inputWrapper}>
                          <Phone size={18} className={iconStyle} />

                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 07XX XXX XXX"
                            className={inputStyle}
                            autoComplete="tel"
                            required
                          />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* APARTMENT INFORMATION */}
                  <div>
                    <div className="mb-5">
                      <h3 className={sectionHeading}>
                        Apartment Information
                      </h3>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* ROOM NUMBER */}
                      <div>
                        <label className={labelStyle}>
                          House / Room Number
                        </label>

                        <div className={inputWrapper}>
                          <House size={18} className={iconStyle} />

                          <select
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleChange}
                            className={`${inputStyle} appearance-none`}
                            required
                          >
                            <option value="">
                              Select your room
                            </option>

                            {rooms.map((room) => (
                              <option key={room} value={room}>
                                {room}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* TENANT TYPE */}
                      <div>
                        <label className={labelStyle}>
                          Tenant Type
                        </label>

                        <div className={inputWrapper}>
                          <select
                            name="tenantType"
                            value={formData.tenantType}
                            onChange={handleChange}
                            className={inputStyle}
                            required
                          >
                            <option value="">
                              Select tenant type
                            </option>
                            <option value="primary">
                              Primary Tenant
                            </option>
                            <option value="additional">
                              Additional Tenant
                            </option>
                          </select>
                        </div>
                      </div>

                      {/* MOVE-IN DATE */}
                      <div className="sm:col-span-2">
                        <label className={labelStyle}>
                          Move-in Date
                        </label>

                        <div className={inputWrapper}>
                          <CalendarDays
                            size={18}
                            className={iconStyle}
                          />

                          <input
                            type="date"
                            name="moveInDate"
                            value={formData.moveInDate}
                            onChange={handleChange}
                            className={inputStyle}
                            required
                          />
                        </div>
                      </div>

                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#77716B]">
                      Select the room where you currently live.
                      Your details will be reviewed by the apartment
                      administrator.
                    </p>
                  </div>

                  {/* ACCOUNT SECURITY */}
                  <div>
                    <div className="mb-5">
                      <h3 className={sectionHeading}>
                        Account Security
                      </h3>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* PASSWORD */}
                      <div>
                        <label className={labelStyle}>
                          Password
                        </label>

                        <div className={inputWrapper}>
                          <LockKeyhole
                            size={18}
                            className={iconStyle}
                          />

                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Minimum 8 characters"
                            className={inputStyle}
                            autoComplete="new-password"
                            minLength={8}
                            required
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowPassword(!showPassword)
                            }
                            className="shrink-0 text-[#A46A3C]"
                            aria-label="Toggle password visibility"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* CONFIRM PASSWORD */}
                      <div>
                        <label className={labelStyle}>
                          Confirm Password
                        </label>

                        <div className={inputWrapper}>
                          <LockKeyhole
                            size={18}
                            className={iconStyle}
                          />

                          <input
                            type={
                              showConfirmPassword ? "text" : "password"
                            }
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm password"
                            className={inputStyle}
                            autoComplete="new-password"
                            required
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword(
                                !showConfirmPassword
                              )
                            }
                            className="shrink-0 text-[#A46A3C]"
                            aria-label="Toggle confirm password visibility"
                          >
                            {showConfirmPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* ERROR MESSAGE */}
                  {error && (
                    <div className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  {/* SUBMIT BUTTON */}
                  <div>
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 bg-[#523B32] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#A46A3C] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Create Tenant Account
                      <ArrowUpRight size={18} />
                    </button>

                    <p className="mt-5 text-center text-sm text-[#77716B]">
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="font-semibold text-[#A46A3C] hover:underline"
                      >
                        Login here
                      </Link>
                    </p>
                  </div>

                  <p className="text-center text-xs leading-5 text-[#77716B]">
                    By registering, you acknowledge that your
                    details will be reviewed by the apartment
                    administrator before access is granted.
                  </p>

                </form>
              </div>
            ) : (

              /* PENDING APPROVAL SCREEN */
              <div className="mx-auto flex min-h-[650px] w-full max-w-md flex-col items-center justify-center text-center">

                <div className="mb-7 flex h-20 w-20 items-center justify-center border border-[#A46A3C]/20 bg-[#A46A3C]/10">
                  <CheckCircle2
                    size={42}
                    className="text-[#A46A3C]"
                  />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                  Registration preview
                </p>

                <h2 className="text-3xl font-semibold tracking-tight text-[#110E0B] sm:text-4xl">
                  Registration submitted!
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#77716B]">
                  Your registration details have passed the
                  frontend checks. In the live system, your
                  account will be sent to the administrator
                  for verification and approval.
                </p>

                <div className="mt-8 w-full border border-[#DCD8D1] bg-[#F9F8F6] p-5 text-left">

                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#110E0B]">
                      Account status
                    </span>

                    <span className="border border-[#A46A3C]/20 bg-[#A46A3C]/10 px-3 py-1 text-xs font-semibold text-[#A46A3C]">
                      Pending approval
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <p className="text-[#77716B]">
                      Tenant:{" "}
                      <span className="font-medium text-[#110E0B]">
                        {formData.firstName} {formData.lastName}
                      </span>
                    </p>

                    <p className="text-[#77716B]">
                      Room:{" "}
                      <span className="font-medium text-[#110E0B]">
                        {formData.roomNumber}
                      </span>
                    </p>

                    <p className="text-[#77716B]">
                      Email:{" "}
                      <span className="font-medium text-[#110E0B]">
                        {formData.email}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-5 text-[#77716B]">
                  Demonstration only: no information has been
                  saved or sent to an administrator yet.
                </p>

                <Link
                  to="/login"
                  className="mt-8 inline-flex items-center justify-center gap-3 bg-[#523B32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#A46A3C]"
                >
                  Go to Login
                  <ArrowUpRight size={18} />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                    setFormData({
                      firstName: "",
                      lastName: "",
                      email: "",
                      phone: "",
                      roomNumber: "",
                      tenantType: "",
                      moveInDate: "",
                      password: "",
                      confirmPassword: "",
                    });
                  }}
                  className="mt-4 text-sm font-medium text-[#A46A3C] hover:underline"
                >
                  Register another tenant
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default Register;
