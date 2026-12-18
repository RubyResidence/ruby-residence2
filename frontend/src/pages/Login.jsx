
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { supabase } from "../lib/supabase";

function Login() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("ruby-theme") || "light"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ruby-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      // Authenticate using Supabase
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        if (loginError.message.toLowerCase().includes("email not confirmed")) {
          throw new Error(
            "Please confirm your email address before logging in."
          );
        }

        throw new Error(
          "Unable to log in. Please check your email and password."
        );
      }

      if (!data.user) {
        throw new Error("Unable to retrieve your account.");
      }

      // Retrieve the user's profile
      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("first_name, last_name, email, role, approval_status")
          .eq("id", data.user.id)
          .single();
      console.log("Logged-in user:", data.user);
      console.log("Profile result:", profile);
      console.log("Profile error:", profileError);

      if (profileError || !profile) {
        await supabase.auth.signOut();

        throw new Error(
          "Your account profile could not be found. Please contact the administrator."
        );
      }

      // Administrator login
      if (profile.role === "admin") {
        if (profile.approval_status !== "approved") {
          await supabase.auth.signOut();

          throw new Error(
            "Your administrator account is not approved."
          );
        }

        navigate("/admin-dashboard", { replace: true });
        return;
      }

      // Tenant login
      if (profile.role === "tenant") {
        if (profile.approval_status === "pending") {
          await supabase.auth.signOut();

          throw new Error(
            "Your registration is awaiting administrator approval. You will be able to log in once your account has been approved."
          );
        }

        if (profile.approval_status === "rejected") {
          await supabase.auth.signOut();

          throw new Error(
            "Your registration has not been approved. Please contact the apartment administrator."
          );
        }

        if (profile.approval_status === "approved") {
          navigate("/tenant-dashboard", { replace: true });
          return;
        }
      }

      // Unknown or invalid role
      await supabase.auth.signOut();

      throw new Error(
        "Your account does not have a valid access role. Please contact the administrator."
      );

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-[1500px] px-5 pb-16 pt-8 lg:px-16 lg:pt-12">

        <div className="grid min-h-[680px] overflow-hidden bg-white shadow-xl lg:grid-cols-2">

          {/* LEFT: APARTMENT IMAGE */}
          <section className="relative min-h-[340px] overflow-hidden bg-[#523B32]">

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Beautiful modern apartment interior"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#110E0B]/45" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B]/95 via-[#110E0B]/55 to-[#110E0B]/25" />

            <div className="relative z-10 flex h-full min-h-[340px] flex-col justify-between p-7 text-white sm:p-10 lg:min-h-[680px] lg:p-14">

              <Link
                to="/"
                className="flex w-fit items-center gap-2 text-sm text-white/80 transition hover:text-[#C28B5B]"
              >
                <ArrowLeft size={17} />
                Back to home
              </Link>

              <div className="max-w-lg pb-4">

                <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#F0C49A] drop-shadow-md">
                  Welcome to RubyResidence
                </p>

                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
                  A place to call
                  <span className="block text-[#E5B98F]">
                    home.
                  </span>
                </h1>

                <p className="mt-6 max-w-md text-sm font-medium leading-7 text-white drop-shadow-md sm:text-base">
                  Your apartment, your information, your community.
                  Everything you need to manage your living experience
                  in one connected place.
                </p>

                <div className="mt-9 flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center border border-white/30 bg-white/10">
                    <ShieldCheck size={21} className="text-[#D6A77D]" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white drop-shadow-md">
                      Your personal tenant space
                    </p>

                    <p className="mt-1 text-xs font-medium text-white/90">
                      Simple. Secure. Connected.
                    </p>
                  </div>

                </div>

              </div>
            </div>
          </section>

          {/* RIGHT: LOGIN FORM */}
          <section className="flex items-center justify-center px-6 py-14 sm:px-12 lg:px-14 xl:px-20">

            <div className="w-full max-w-md">

              <div className="mb-10">

                <h2 className="text-4xl font-semibold tracking-tight text-[#110E0B]">
                  Welcome back.
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#77716B]">
                  Sign in to access your RubyResidence account.
                </p>

              </div>

              <form onSubmit={handleLogin} className="space-y-6">

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#110E0B]"
                  >
                    Email address
                  </label>

                  <div className="flex items-center border border-[#DCD8D1] bg-[#F9F8F6] px-4 transition focus-within:border-[#A46A3C]">

                    <Mail size={18} className="shrink-0 text-[#A46A3C]" />

                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent px-4 py-4 text-sm text-[#110E0B] outline-none placeholder:text-[#AAA39C]"
                    />

                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <div className="mb-2 flex items-center justify-between">

                    <label
                      htmlFor="password"
                      className="text-sm font-medium text-[#110E0B]"
                    >
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-xs font-medium text-[#A46A3C] transition hover:text-[#523B32]"
                    >
                      Forgot password?
                    </Link>

                  </div>

                  <div className="flex items-center border border-[#DCD8D1] bg-[#F9F8F6] px-4 transition focus-within:border-[#A46A3C]">

                    <LockKeyhole size={18} className="shrink-0 text-[#A46A3C]" />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-transparent px-4 py-4 text-sm text-[#110E0B] outline-none placeholder:text-[#AAA39C]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="shrink-0 text-[#77716B] transition hover:text-[#A46A3C]"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <div
                    role="alert"
                    className="border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* LOGIN BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 bg-[#523B32] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#A46A3C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Signing in..." : "Login to your account"}
                  {!loading && <ArrowUpRight size={18} />}
                </button>

              </form>

              {/* REGISTER LINK */}
              <div className="mt-9 border-t border-[#EAE7E0] pt-7 text-center">

                <p className="text-sm text-[#77716B]">
                  Don't have an account yet?
                </p>

                <Link
                  to="/register"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#A46A3C] transition hover:text-[#523B32]"
                >
                  Create an account
                  <ArrowUpRight size={16} />
                </Link>

              </div>

              <p className="mt-10 text-center text-xs leading-6 text-[#AAA39C]">
                RubyResidence · One residence. One connected community.
              </p>

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default Login;
