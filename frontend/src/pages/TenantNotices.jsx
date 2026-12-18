
import { useEffect, useState } from "react";
import {
  Bell,
  Search,
  CalendarDays,
  X,
  Info,
  Wrench,
  CreditCard,
  AlertCircle,
  Megaphone,
  ArrowUpRight,
  LoaderCircle,
  Menu,
} from "lucide-react";

import TenantSidebar from "../components/TenantSidebar";
import { supabase } from "../lib/supabase";

const categories = [
  { value: "general", label: "General", icon: Info },
  { value: "maintenance", label: "Maintenance", icon: Wrench },
  { value: "payment", label: "Payment", icon: CreditCard },
  { value: "emergency", label: "Emergency", icon: AlertCircle },
];

const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

function TenantNotices() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedNotice, setSelectedNotice] = useState(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Please log in to view your notices.");
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role, approval_status")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (
        profile?.role !== "tenant" ||
        profile?.approval_status !== "approved"
      ) {
        throw new Error(
          "Your account must be approved before you can view notices."
        );
      }

      const { data, error: noticesError } = await supabase
        .from("notices")
        .select("*")
        .eq("status", "published")
        .lte("publish_at", new Date().toISOString())
        .order("publish_at", { ascending: false });

      if (noticesError) throw noticesError;

      setNotices(data || []);
    } catch (err) {
      setError(err.message || "Unable to load notices.");
    } finally {
      setLoading(false);
    }
  };

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.message.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "all" ||
      notice.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategory = (value) =>
    categories.find((item) => item.value === value) || categories[0];

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">

      {/* TENANT SIDEBAR */}
      <TenantSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-h-screen lg:ml-[270px]">

        {/* HEADER */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#EAE7E0] bg-white px-5 sm:px-8">

          <div className="flex items-center gap-4">

            {/* MOBILE AND TABLET HAMBURGER */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#E5DCD1] text-[#523B32] transition hover:bg-[#F1EEE8] lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A46A3C]">
                Resident portal
              </p>

              <h1 className="text-lg font-semibold">
                Notices
              </h1>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
            <Bell size={19} />
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

          {/* INTRODUCTION */}
          <section className="mb-8">
            <p className="mb-2 text-sm font-medium text-[#A46A3C]">
              Stay informed
            </p>

            <h2 className="text-3xl font-semibold tracking-tight">
              Apartment Notices
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77716B]">
              Important updates, announcements and information
              from your apartment administration.
            </p>
          </section>

          {/* NOTICE SUMMARY */}
          <section className="mb-8 flex flex-col gap-4 border border-[#EAE7E0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                <Megaphone size={23} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Apartment announcements
                </p>

                <p className="mt-1 text-xs text-[#99918A]">
                  Stay up to date with what's happening around your residence.
                </p>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-2xl font-semibold">
                {notices.length}
              </p>

              <p className="text-xs text-[#99918A]">
                Published notices
              </p>
            </div>
          </section>

          {/* SEARCH */}
          <section className="mb-6">
            <div className="relative max-w-xl">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#99918A]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search announcements..."
                className="w-full border border-[#EAE7E0] bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#A46A3C]"
              />
            </div>
          </section>

          {/* CATEGORIES */}
          <section className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2.5 text-xs font-medium transition ${
                activeCategory === "all"
                  ? "bg-[#523B32] text-white"
                  : "border border-[#EAE7E0] bg-white text-[#77716B] hover:bg-[#EAE7E0]"
              }`}
            >
              All notices
            </button>

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.value}
                  onClick={() => setActiveCategory(category.value)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition ${
                    activeCategory === category.value
                      ? "bg-[#523B32] text-white"
                      : "border border-[#EAE7E0] bg-white text-[#77716B] hover:bg-[#EAE7E0]"
                  }`}
                >
                  <Icon size={14} />
                  {category.label}
                </button>
              );
            })}
          </section>

          {/* NOTICES LIST */}
          <section className="border border-[#EAE7E0] bg-white">
            <div className="flex items-center justify-between border-b border-[#EAE7E0] px-5 py-5">
              <div>
                <h3 className="font-semibold">
                  Latest announcements
                </h3>

                <p className="mt-1 text-xs text-[#99918A]">
                  Information shared by your administrator
                </p>
              </div>

              <span className="text-xs text-[#99918A]">
                {filteredNotices.length} found
              </span>
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-sm text-[#77716B]">
                <LoaderCircle size={20} className="animate-spin" />
                Loading announcements...
              </div>
            ) : error ? (
              <div className="px-5 py-16 text-center">
                <AlertCircle
                  size={30}
                  className="mx-auto mb-3 text-red-500"
                />

                <p className="text-sm text-red-600">
                  {error}
                </p>

                <button
                  onClick={fetchNotices}
                  className="mt-4 text-sm font-semibold text-[#A46A3C] hover:underline"
                >
                  Try again
                </button>
              </div>
            ) : filteredNotices.length === 0 ? (
              <div className="px-5 py-20 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                  <Bell size={25} />
                </div>

                <h3 className="font-semibold">
                  {notices.length === 0
                    ? "No announcements yet"
                    : "No matching notices"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#99918A]">
                  {notices.length === 0
                    ? "There are currently no published announcements from your apartment administrator."
                    : "Try a different search term or category."}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EAE7E0]">
                {filteredNotices.map((notice) => {
                  const category = getCategory(notice.category);
                  const Icon = category.icon;

                  return (
                    <button
                      key={notice.id}
                      onClick={() => setSelectedNotice(notice)}
                      className="group flex w-full items-start gap-4 p-5 text-left transition hover:bg-[#FCFBF9] sm:p-6"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold transition group-hover:text-[#A46A3C]">
                            {notice.title}
                          </h4>

                          {notice.category === "emergency" && (
                            <span className="bg-red-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-red-700">
                              Important
                            </span>
                          )}
                        </div>

                        <p className="mb-3 line-clamp-2 text-sm leading-6 text-[#77716B]">
                          {notice.message}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#99918A]">
                          <span>{category.label}</span>

                          <span className="flex items-center gap-1">
                            <CalendarDays size={13} />
                            {formatDate(notice.publish_at)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 hidden text-[#A46A3C] sm:block">
                        <ArrowUpRight size={19} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* NOTICE DETAILS MODAL */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#EAE7E0] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                  <Bell size={19} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#A46A3C]">
                    Apartment announcement
                  </p>

                  <p className="text-sm font-semibold">
                    Notice details
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedNotice(null)}
                aria-label="Close notice details"
                className="flex h-9 w-9 items-center justify-center bg-[#F5F4F1] text-[#77716B] hover:text-black"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="bg-[#F5F4F1] px-3 py-1.5 text-xs font-medium text-[#523B32]">
                  {getCategory(selectedNotice.category).label}
                </span>

                {selectedNotice.category === "emergency" && (
                  <span className="bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
                    Important announcement
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-semibold leading-tight tracking-tight">
                {selectedNotice.title}
              </h2>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#99918A]">
                <CalendarDays size={15} />
                Published {formatDate(selectedNotice.publish_at)}
              </div>

              <div className="my-6 border-t border-[#EAE7E0]" />

              <p className="whitespace-pre-wrap text-sm leading-8 text-[#5F5953]">
                {selectedNotice.message}
              </p>

              <div className="mt-8 border-t border-[#EAE7E0] pt-5">
                <p className="text-xs text-[#99918A]">
                  For further clarification, please contact your apartment administrator.
                </p>

                <button
                  onClick={() => setSelectedNotice(null)}
                  className="mt-5 bg-[#523B32] px-6 py-3 text-sm font-medium text-white hover:bg-[#3d2b25]"
                >
                  Close notice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TenantNotices;
