
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Home,
  CalendarDays,
  UserRound,
  ShieldCheck,
  Bell,
  ReceiptText,
  Wrench,
  ChevronRight,
  ArrowUpRight,
  Mail,
  Phone,
  Clock3,
  Building2,
  RefreshCw,
} from "lucide-react";

import TenantSidebar from "../components/TenantSidebar";
import { supabase } from "../lib/supabase";

function TenantDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchTenantData();
  }, []);

  const fetchTenantData = async () => {
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        navigate("/login", { replace: true });
        return;
      }

      const userId = authData.user.id;

      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select(
            "id, first_name, last_name, email, role, approval_status, created_at"
          )
          .eq("id", userId)
          .single();

      if (profileError) throw profileError;

      if (
        profileData.role !== "tenant" ||
        profileData.approval_status !== "approved"
      ) {
        await supabase.auth.signOut();
        navigate("/login", { replace: true });
        return;
      }

      const { data: detailsData, error: detailsError } =
        await supabase
          .from("tenant_details")
          .select(
            "phone, room_number, tenant_type, move_in_date"
          )
          .eq("tenant_id", userId)
          .maybeSingle();

      if (detailsError) throw detailsError;

      setProfile(profileData);
      setDetails(detailsData);
    } catch (err) {
      console.error("Tenant dashboard error:", err);
      setError(err.message || "Unable to load your dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const initials = profile
    ? `${profile.first_name?.charAt(0) || ""}${profile.last_name?.charAt(0) || ""}`
    : "T";

  const quickLinks = [
    {
      title: "My bills",
      description: "View rent and payment information.",
      icon: ReceiptText,
      path: "/tenant/bills",
    },
    {
      title: "Notices",
      description: "Read the latest residence announcements.",
      icon: Bell,
      path: "/tenant/notices",
    },
    {
      title: "Maintenance",
      description: "Report an issue in your room.",
      icon: Wrench,
      path: "/tenant/maintenance",
    },
    {
      title: "My profile",
      description: "View your personal account information.",
      icon: UserRound,
      path: "/tenant/profile",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <TenantSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <main className="min-h-screen lg:ml-[270px]">

        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#EAE6E0] bg-white/95 px-5 backdrop-blur md:px-9">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#523B32] hover:bg-[#F5F4F1] lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#A46A3C]">
                RubyResidence / Tenant
              </p>
              <h1 className="mt-1 text-lg font-semibold">
                Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">

            <button
              onClick={() => navigate("/tenant/notices")}
              title="View notices"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E0D8] text-[#523B32] transition hover:bg-[#F5F4F1]"
            >
              <Bell size={18} />
            </button>

            <div className="hidden h-8 w-px bg-[#EAE6E0] sm:block" />

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE7E0] text-sm font-semibold text-[#523B32]">
                {initials.toUpperCase()}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {profile
                    ? `${profile.first_name} ${profile.last_name}`
                    : "Tenant"}
                </p>
                <p className="max-w-[160px] truncate text-[11px] text-[#91877F]">
                  {profile?.email || ""}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="mx-auto max-w-[1500px] space-y-7 px-5 py-7 md:px-9 md:py-9">

          {loading ? (
            <div className="flex min-h-[350px] items-center justify-center gap-3 text-sm text-[#81766D]">
              <RefreshCw size={18} className="animate-spin" />
              Loading your residence information...
            </div>
          ) : error ? (
            <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              {error}
              <button
                onClick={fetchTenantData}
                className="ml-3 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : profile ? (
            <>

              {/* PAGE INTRODUCTION */}
              <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                    Your personal space
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                    Welcome back, {profile.first_name}.
                  </h2>

                  <p className="mt-2 text-sm text-[#81766D]">
                    Here's an overview of your RubyResidence account.
                  </p>
                </div>

                <button
                  onClick={fetchTenantData}
                  className="flex w-fit items-center gap-2 border border-[#D8D0C7] bg-white px-4 py-2.5 text-xs font-medium text-[#523B32] transition hover:bg-[#EAE7E0]"
                >
                  <RefreshCw size={14} />
                  Refresh information
                </button>
              </section>

              {/* SUMMARY CARDS */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div className="border border-[#E5E0D8] bg-white p-5 transition hover:border-[#C9B6A5]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#81766D]">
                      My room
                    </span>
                    <Home size={19} className="text-[#A46A3C]" />
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold">
                    {details?.room_number || "—"}
                  </h3>

                  <p className="mt-1 text-xs text-[#91877F]">
                    Your allocated room
                  </p>
                </div>

                <div className="border border-[#E5E0D8] bg-white p-5 transition hover:border-[#C9B6A5]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#81766D]">
                      Tenant category
                    </span>
                    <UserRound size={19} className="text-[#A46A3C]" />
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold capitalize">
                    {details?.tenant_type || "—"}
                  </h3>

                  <p className="mt-1 text-xs text-[#91877F]">
                    Your registration type
                  </p>
                </div>

                <div className="border border-[#E5E0D8] bg-white p-5 transition hover:border-[#C9B6A5]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#81766D]">
                      Move-in date
                    </span>
                    <CalendarDays size={19} className="text-[#A46A3C]" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {formatDate(details?.move_in_date)}
                  </h3>

                  <p className="mt-1 text-xs text-[#91877F]">
                    Your residence start date
                  </p>
                </div>

                <div className="border border-[#E5E0D8] bg-white p-5 transition hover:border-[#C9B6A5]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#81766D]">
                      Account status
                    </span>
                    <ShieldCheck size={19} className="text-[#A46A3C]" />
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold text-[#58765C]">
                    Approved
                  </h3>

                  <p className="mt-1 text-xs text-[#91877F]">
                    Your account is active
                  </p>
                </div>

              </section>

              {/* MAIN FEATURE AND QUICK LINKS */}
              <section className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">

                {/* RESIDENCE OVERVIEW */}
                <div className="relative min-h-[300px] overflow-hidden bg-[#523B32] p-7 text-white md:p-9">

                  <div className="relative z-10 max-w-lg">
                    <div className="flex items-center gap-2 text-[#E5B98F]">
                      <Building2 size={17} />
                      <span className="text-[10px] uppercase tracking-[0.22em]">
                        Residence overview
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold md:text-3xl">
                      Everything about your home, in one place.
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-6 text-[#E5DED8]">
                      Access your apartment information, stay informed
                      about residence updates and manage your tenant
                      services through RubyResidence.
                    </p>

                    <div className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-white/20 pt-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#D7BCA5]">
                          Room allocation
                        </p>
                        <p className="mt-2 text-xl font-semibold">
                          {details?.room_number || "Not assigned"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#D7BCA5]">
                          Move-in
                        </p>
                        <p className="mt-2 text-sm font-semibold">
                          {formatDate(details?.move_in_date)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative geometry */}
                  <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -right-5 -top-9 h-56 w-56 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -bottom-32 right-16 h-64 w-64 rounded-full bg-[#A46A3C]/20 blur-3xl" />

                  <div className="absolute bottom-7 right-7 hidden text-[#E5B98F] md:block">
                    <Home size={76} strokeWidth={0.8} />
                  </div>
                </div>

                {/* QUICK SERVICES */}
                <div className="border border-[#E5E0D8] bg-white p-6 md:p-7">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                        Tenant services
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">
                        Quick access
                      </h3>
                    </div>

                    <ArrowUpRight size={20} className="text-[#A46A3C]" />
                  </div>

                  <div className="mt-5 divide-y divide-[#EEEAE5]">
                    {quickLinks.map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.title}
                          onClick={() => navigate(item.path)}
                          className="group flex w-full items-center gap-3 py-4 text-left transition"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F5F4F1] text-[#A46A3C] transition group-hover:bg-[#EAE7E0]">
                            <Icon size={18} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#110E0B]">
                              {item.title}
                            </p>
                            <p className="mt-1 text-[11px] text-[#91877F]">
                              {item.description}
                            </p>
                          </div>

                          <ChevronRight
                            size={17}
                            className="text-[#A49A91] transition group-hover:translate-x-1 group-hover:text-[#A46A3C]"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

              </section>

              {/* PERSONAL INFORMATION */}
              <section className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">

                <div className="border border-[#E5E0D8] bg-white p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                        Account information
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">
                        Personal details
                      </h3>
                    </div>

                    <UserRound size={21} className="text-[#A46A3C]" />
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#91877F]">Full name</p>
                      <p className="mt-2 text-sm font-medium">
                        {profile.first_name} {profile.last_name}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#91877F]">Email address</p>
                      <p className="mt-2 break-all text-sm font-medium">
                        {profile.email}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#91877F]">Phone number</p>
                      <p className="mt-2 text-sm font-medium">
                        {details?.phone || "Not provided"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#91877F]">Registered on</p>
                      <p className="mt-2 text-sm font-medium">
                        {formatDate(profile.created_at)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ACCOUNT SUPPORT */}
                <div className="border border-[#E5E0D8] bg-white p-6 md:p-7">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                    We're here to help
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    Need assistance?
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#81766D]">
                    Have a question about your room, payments or
                    apartment services? Reach out to your apartment
                    administrator.
                  </p>

                  <button
                    onClick={() => navigate("/contact")}
                    className="mt-6 inline-flex items-center gap-2 border border-[#D8D0C7] px-4 py-3 text-xs font-semibold text-[#523B32] transition hover:bg-[#F5F4F1]"
                  >
                    Contact support
                    <ArrowUpRight size={15} />
                  </button>
                </div>

              </section>

              {/* FOOTER */}
              <footer className="flex flex-col justify-between gap-2 border-t border-[#E5E0D8] py-5 text-[11px] text-[#91877F] sm:flex-row">
                <p>RubyResidence · Your home, managed better.</p>
                <p>Tenant Portal © 2026</p>
              </footer>

            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}

export default TenantDashboard;
