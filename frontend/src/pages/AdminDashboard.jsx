
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  ArrowUpRight,
  Users,
  Building2,
  House,
  KeyRound,
  UserCheck,
  Wallet,
  Receipt,
  CalendarDays,
  ChevronRight,
  Clock3,
  Activity,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

function AdminDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    tenants: 0,
    pending: 0,
    units: null,
    occupied: null,
    vacant: null,
  });

  const [adminName, setAdminName] = useState("Administrator");
  const [recentTenants, setRecentTenants] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);

    try {
      // Get the logged-in administrator
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        navigate("/login");
        return;
      }

      // Verify administrator permissions
      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("first_name, last_name, role, approval_status")
          .eq("id", user.id)
          .single();

      if (profileError) throw profileError;

      if (
        profile.role !== "admin" ||
        profile.approval_status !== "approved"
      ) {
        await supabase.auth.signOut();
        navigate("/login");
        return;
      }

      setAdminName(
        `${profile.first_name || ""} ${profile.last_name || ""}`.trim() ||
        "Administrator"
      );

      // Get tenant count
      const { count: tenantCount, error: tenantError } =
        await supabase
          .from("profiles")
          .select("*", { count: "exact", head: true })
          .eq("role", "tenant");

      if (tenantError) throw tenantError;

      // Get pending registrations
      const { count: pendingCount, error: pendingError } =
        await supabase
          .from("profiles")
          .select("*", { count: "exact", head: true })
          .eq("role", "tenant")
          .eq("approval_status", "pending");

      if (pendingError) throw pendingError;

      // Get recent tenant registrations
      const { data: tenants, error: recentError } =
        await supabase
          .from("profiles")
          .select("id, first_name, last_name, email, approval_status, created_at")
          .eq("role", "tenant")
          .order("created_at", { ascending: false })
          .limit(5);

      if (recentError) throw recentError;

      setStats((previous) => ({
        ...previous,
        tenants: tenantCount || 0,
        pending: pendingCount || 0,
      }));

      setRecentTenants(tenants || []);
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    navigate("/login");
  };

  const overviewStats = [
    {
      title: "Total Tenants",
      value: loading ? "..." : stats.tenants,
      description: "Registered residents",
      icon: Users,
    },
    {
      title: "Total Houses / Units",
      value: "—",
      description: "Unit records not configured",
      icon: Building2,
    },
    {
      title: "Occupied Units",
      value: "—",
      description: "Awaiting unit setup",
      icon: KeyRound,
    },
    {
      title: "Vacant Units",
      value: "—",
      description: "Awaiting unit setup",
      icon: House,
    },
  ];

  const secondaryStats = [
    {
      title: "Pending Approvals",
      value: loading ? "..." : stats.pending,
      icon: UserCheck,
      link: "/admin/approvals",
    },
    {
      title: "Outstanding Bills",
      value: "—",
      icon: Wallet,
      link: "/admin/billing",
    },
    {
      title: "Monthly Expenses",
      value: "—",
      icon: Receipt,
      link: "/admin/expenses",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main content */}
      <main className="min-h-screen lg:ml-[270px]">

        {/* TOP NAVIGATION */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[#E8E3DC] bg-[#F5F4F1]/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#523B32] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                RubyResidence / Administration
              </p>

              <h1 className="mt-1 text-lg font-semibold tracking-tight text-[#110E0B]">
                Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">

            <div className="hidden items-center gap-2 border border-[#E0DAD2] bg-white px-3 py-2 md:flex">
              <Search size={15} className="text-[#91877D]" />

              <input
                type="text"
                placeholder="Search..."
                className="w-32 bg-transparent text-xs outline-none placeholder:text-[#A49A8F]"
              />
            </div>

            <button
              className="relative flex h-10 w-10 items-center justify-center border border-[#E0DAD2] bg-white text-[#523B32] transition hover:border-[#A46A3C]"
              aria-label="Notifications"
            >
              <Bell size={18} />
              {stats.pending > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#A46A3C]" />
              )}
            </button>

            <div className="hidden items-center gap-3 border-l border-[#E0DAD2] pl-4 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5D8CB] text-sm font-semibold text-[#523B32]">
                {adminName.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#110E0B]">
                  {adminName}
                </p>
                <p className="text-[10px] text-[#91877D]">
                  Administrator
                </p>
              </div>
            </div>

          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

          {/* WELCOME SECTION */}
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A46A3C]">
                <span className="h-px w-8 bg-[#A46A3C]" />
                Apartment Overview
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#523B32] sm:text-4xl">
                Welcome back, {adminName.split(" ")[0]}.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#77716B]">
                Here's an overview of your apartment, residents
                and daily management activities.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#77716B]">
              <CalendarDays size={16} className="text-[#A46A3C]" />
              Apartment management overview
            </div>

          </section>

          {/* MAIN STATISTICS */}
          <section className="mb-10">

            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#523B32]">
                Apartment at a glance
              </h3>

              <button
                onClick={fetchDashboardData}
                className="text-xs font-semibold text-[#A46A3C] transition hover:text-[#523B32]"
              >
                Refresh data
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {overviewStats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="border border-[#E8E3DC] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-[#77716B]">
                        {item.title}
                      </p>

                      <div className="flex h-10 w-10 items-center justify-center bg-[#F5F1EC] text-[#A46A3C]">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h4 className="mt-6 text-3xl font-semibold tracking-tight text-[#523B32]">
                      {item.value}
                    </h4>

                    <p className="mt-2 text-xs text-[#91877D]">
                      {item.description}
                    </p>
                  </div>
                );
              })}

            </div>
          </section>

          {/* SECONDARY STATISTICS */}
          <section className="mb-10">

            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#523B32]">
              Management overview
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              {secondaryStats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center justify-between border border-[#E8E3DC] bg-[#EAE7E0] p-5"
                  >
                    <div>
                      <p className="text-xs text-[#77716B]">
                        {item.title}
                      </p>

                      <h4 className="mt-2 text-2xl font-semibold text-[#523B32]">
                        {item.title === "Pending Approvals"
                          ? item.value
                          : item.value}
                      </h4>

                      <button
                        onClick={() => navigate(item.link)}
                        className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#A46A3C] hover:text-[#523B32]"
                      >
                        View details
                        <ArrowUpRight size={14} />
                      </button>
                    </div>

                    <Icon size={27} strokeWidth={1.5} className="text-[#A46A3C]" />
                  </div>
                );
              })}

            </div>
          </section>

          {/* LOWER DASHBOARD */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">

            {/* OCCUPANCY OVERVIEW */}
            <div className="border border-[#E8E3DC] bg-white p-6 xl:col-span-2">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A46A3C]">
                    Residence Overview
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-[#523B32]">
                    Unit occupancy
                  </h3>
                </div>

                <Building2 size={22} className="text-[#A46A3C]" />
              </div>

              <div className="mt-8 flex min-h-[170px] flex-col items-center justify-center border border-dashed border-[#DCD5CC] bg-[#F9F8F6] px-5 text-center">

                <House size={30} strokeWidth={1.3} className="text-[#A46A3C]" />

                <h4 className="mt-4 text-sm font-semibold text-[#523B32]">
                  Unit information not configured
                </h4>

                <p className="mt-2 max-w-xs text-xs leading-6 text-[#91877D]">
                  Add your apartment units to start monitoring
                  occupied, vacant and shared spaces.
                </p>

                <button
                  onClick={() => navigate("/admin/units")}
                  className="mt-4 text-xs font-semibold text-[#A46A3C] hover:text-[#523B32]"
                >
                  Manage units
                  <ArrowUpRight size={13} className="ml-1 inline" />
                </button>

              </div>

            </div>

            {/* RECENT REGISTRATIONS */}
            <div className="border border-[#E8E3DC] bg-white p-6 xl:col-span-3">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A46A3C]">
                    Resident Activity
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-[#523B32]">
                    Recent registrations
                  </h3>
                </div>

                <button
                  onClick={() => navigate("/admin/tenants")}
                  className="flex items-center gap-1 text-xs font-semibold text-[#A46A3C] hover:text-[#523B32]"
                >
                  View all
                  <ChevronRight size={15} />
                </button>

              </div>

              <div className="mt-6">

                {loading ? (
                  <p className="py-10 text-center text-sm text-[#91877D]">
                    Loading registrations...
                  </p>
                ) : recentTenants.length === 0 ? (
                  <div className="py-10 text-center">
                    <Users size={27} className="mx-auto text-[#C3B6A8]" />
                    <p className="mt-3 text-sm text-[#77716B]">
                      No tenant registrations yet.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#EEEAE5]">

                    {recentTenants.map((tenant) => (
                      <div
                        key={tenant.id}
                        className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                      >

                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAE7E0] text-sm font-semibold text-[#523B32]">
                            {tenant.first_name?.charAt(0)?.toUpperCase() || "T"}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-[#523B32]">
                              {tenant.first_name} {tenant.last_name}
                            </p>

                            <p className="mt-1 text-xs text-[#91877D]">
                              {tenant.email}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:justify-end">
                          <span
                            className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                              tenant.approval_status === "approved"
                                ? "bg-[#E7EFE7] text-[#527452]"
                                : tenant.approval_status === "rejected"
                                ? "bg-[#F4E7E3] text-[#9B5548]"
                                : "bg-[#F5EEE3] text-[#A46A3C]"
                            }`}
                          >
                            {tenant.approval_status}
                          </span>

                          <button
                            onClick={() => navigate("/admin/tenants")}
                            className="text-[#A46A3C] hover:text-[#523B32]"
                            aria-label="View tenant"
                          >
                            <ArrowUpRight size={17} />
                          </button>
                        </div>

                      </div>
                    ))}

                  </div>
                )}

              </div>

            </div>

          </section>

          {/* FOOTER */}
          <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E8E3DC] pt-6 sm:flex-row sm:items-center">

            <p className="text-xs text-[#91877D]">
              © {new Date().getFullYear()} RubyResidence. All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#91877D]">
              <Activity size={14} className="text-[#A46A3C]" />
              Apartment Management System
            </div>

          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
