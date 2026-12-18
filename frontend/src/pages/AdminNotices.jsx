
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Bell,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Megaphone,
  LoaderCircle,
  Eye,
  EyeOff,
  AlertCircle,
  Wrench,
  CreditCard,
  Info,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

const categories = [
  { value: "general", label: "General", icon: Info },
  { value: "maintenance", label: "Maintenance", icon: Wrench },
  { value: "payment", label: "Payment", icon: CreditCard },
  { value: "emergency", label: "Emergency", icon: AlertCircle },
];

const emptyForm = {
  title: "",
  message: "",
  category: "general",
  status: "draft",
  publish_at: "",
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const toLocalDateTime = (date) => {
  const value = date ? new Date(date) : new Date();
  const offset = value.getTimezoneOffset() * 60000;

  return new Date(value.getTime() - offset)
    .toISOString()
    .slice(0, 16);
};

function AdminNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [form, setForm] = useState(emptyForm);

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
        throw new Error("Please log in to access this page.");
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || profile?.role !== "admin") {
        throw new Error("You are not authorised to manage notices.");
      }

      const { data, error: noticesError } = await supabase
        .from("notices")
        .select("*")
        .order("created_at", { ascending: false });

      if (noticesError) throw noticesError;

      setNotices(data || []);
    } catch (err) {
      setError(err.message || "Unable to load notices.");
    } finally {
      setLoading(false);
    }
  };

  const openCreateForm = () => {
    setEditingNotice(null);
    setForm({
      ...emptyForm,
      publish_at: toLocalDateTime(),
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (notice) => {
    setEditingNotice(notice);

    setForm({
      title: notice.title,
      message: notice.message,
      category: notice.category,
      status: notice.status,
      publish_at: toLocalDateTime(notice.publish_at),
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingNotice(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const noticeData = {
        title: form.title.trim(),
        message: form.message.trim(),
        category: form.category,
        status: form.status,
        publish_at: new Date(form.publish_at).toISOString(),
        updated_at: new Date().toISOString(),
      };

      if (editingNotice) {
        const { error: updateError } = await supabase
          .from("notices")
          .update(noticeData)
          .eq("id", editingNotice.id);

        if (updateError) throw updateError;

        setSuccess("Notice updated successfully.");
      } else {
        const { error: insertError } = await supabase
          .from("notices")
          .insert({
            ...noticeData,
            created_by: user.id,
          });

        if (insertError) throw insertError;

        setSuccess("Notice created successfully.");
      }

      setShowForm(false);
      setEditingNotice(null);
      setForm(emptyForm);

      await fetchNotices();
    } catch (err) {
      setError(err.message || "Unable to save notice.");
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (notice) => {
    const newStatus =
      notice.status === "published" ? "draft" : "published";

    const action =
      newStatus === "published" ? "publish" : "unpublish";

    if (!window.confirm(`Are you sure you want to ${action} this notice?`)) {
      return;
    }

    setError("");
    setSuccess("");

    const { error: updateError } = await supabase
      .from("notices")
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", notice.id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess(
      newStatus === "published"
        ? "Notice published successfully."
        : "Notice moved back to drafts."
    );

    fetchNotices();
  };

  const deleteNotice = async (notice) => {
    if (!window.confirm(`Delete "${notice.title}" permanently?`)) {
      return;
    }

    setError("");
    setSuccess("");

    const { error: deleteError } = await supabase
      .from("notices")
      .delete()
      .eq("id", notice.id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    setSuccess("Notice deleted successfully.");
    fetchNotices();
  };

  const publishedCount = notices.filter(
    (notice) =>
      notice.status === "published" &&
      new Date(notice.publish_at) <= new Date()
  ).length;

  const draftCount = notices.filter(
    (notice) => notice.status === "draft"
  ).length;

  const scheduledCount = notices.filter(
    (notice) =>
      notice.status === "published" &&
      new Date(notice.publish_at) > new Date()
  ).length;

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.message.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || notice.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getStatus = (notice) => {
    if (notice.status === "draft") return "Draft";

    if (new Date(notice.publish_at) > new Date()) {
      return "Scheduled";
    }

    return "Published";
  };

  const getCategoryLabel = (value) =>
    categories.find((item) => item.value === value)?.label || value;

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <AdminSidebar />

      <main className="min-h-screen lg:ml-[270px]">
        <header className="sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-[#EAE7E0] bg-white px-5 sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A46A3C]">
              Administration
            </p>
            <h1 className="text-lg font-semibold">Notices</h1>
          </div>

          <button
            onClick={openCreateForm}
            className="flex items-center gap-2 bg-[#523B32] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d2b25]"
          >
            <Plus size={17} />
            <span className="hidden sm:inline">Create notice</span>
            <span className="sm:hidden">Add</span>
          </button>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm text-[#A46A3C]">
                Communication centre
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">
                Notices & Announcements
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#77716B]">
                Keep residents informed about important apartment
                updates, maintenance and announcements.
              </p>
            </div>
          </div>

          {error && !showForm && (
            <div className="mb-5 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Summary */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-[#EAE7E0] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#77716B]">
                  Total notices
                </span>
                <Bell size={19} className="text-[#A46A3C]" />
              </div>
              <p className="text-3xl font-semibold">{notices.length}</p>
              <p className="mt-2 text-xs text-[#99918A]">
                All announcements
              </p>
            </div>

            <div className="border border-[#EAE7E0] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#77716B]">
                  Published
                </span>
                <Megaphone size={19} className="text-green-700" />
              </div>
              <p className="text-3xl font-semibold">{publishedCount}</p>
              <p className="mt-2 text-xs text-[#99918A]">
                Visible to tenants
              </p>
            </div>

            <div className="border border-[#EAE7E0] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#77716B]">
                  Drafts
                </span>
                <Pencil size={19} className="text-[#A46A3C]" />
              </div>
              <p className="text-3xl font-semibold">{draftCount}</p>
              <p className="mt-2 text-xs text-[#99918A]">
                Not yet published
              </p>
            </div>
          </div>

          {scheduledCount > 0 && (
            <p className="mb-5 text-sm text-[#77716B]">
              {scheduledCount} notice(s) scheduled for a future date.
            </p>
          )}

          {/* Directory */}
          <section className="border border-[#EAE7E0] bg-white">
            <div className="flex flex-col gap-4 border-b border-[#EAE7E0] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold">Notice directory</h3>
                <p className="mt-1 text-xs text-[#99918A]">
                  Manage all apartment announcements
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99918A]"
                />
                <input
                  type="text"
                  placeholder="Search notices..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-[#EAE7E0] bg-[#FAF9F7] py-3 pl-10 pr-3 text-sm outline-none focus:border-[#A46A3C]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-[#EAE7E0] px-5 py-4">
              {[
                { value: "all", label: "All notices" },
                { value: "published", label: "Published" },
                { value: "draft", label: "Drafts" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  className={`px-4 py-2 text-xs font-medium transition ${
                    filter === item.value
                      ? "bg-[#523B32] text-white"
                      : "bg-[#F5F4F1] text-[#77716B] hover:bg-[#EAE7E0]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-sm text-[#77716B]">
                <LoaderCircle className="animate-spin" size={20} />
                Loading notices...
              </div>
            ) : filteredNotices.length === 0 ? (
              <div className="px-5 py-20 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                  <Bell size={24} />
                </div>
                <h3 className="font-medium">No notices found</h3>
                <p className="mt-2 text-sm text-[#99918A]">
                  {notices.length === 0
                    ? "You haven't created any notices yet."
                    : "Try changing your search or filter."}
                </p>
                {notices.length === 0 && (
                  <button
                    onClick={openCreateForm}
                    className="mt-5 text-sm font-semibold text-[#A46A3C] hover:underline"
                  >
                    Create your first notice
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#EAE7E0]">
                {filteredNotices.map((notice) => {
                  const status = getStatus(notice);
                  const CategoryIcon =
                    categories.find(
                      (item) => item.value === notice.category
                    )?.icon || Info;

                  return (
                    <article
                      key={notice.id}
                      className="flex flex-col gap-5 p-5 transition hover:bg-[#FCFBF9] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F5F4F1] text-[#A46A3C]">
                          <CategoryIcon size={20} />
                        </div>

                        <div className="min-w-0">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <h4 className="font-semibold">
                              {notice.title}
                            </h4>

                            <span
                              className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                                status === "Published"
                                  ? "bg-green-50 text-green-700"
                                  : status === "Scheduled"
                                  ? "bg-blue-50 text-blue-700"
                                  : "bg-[#F5F4F1] text-[#77716B]"
                              }`}
                            >
                              {status}
                            </span>
                          </div>

                          <p className="mb-3 max-w-2xl text-sm leading-6 text-[#77716B]">
                            {notice.message}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#99918A]">
                            <span>{getCategoryLabel(notice.category)}</span>
                            <span className="flex items-center gap-1">
                              <CalendarDays size={13} />
                              {formatDate(notice.publish_at)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                        <button
                          onClick={() => toggleStatus(notice)}
                          title={
                            notice.status === "published"
                              ? "Unpublish notice"
                              : "Publish notice"
                          }
                          className="flex h-9 w-9 items-center justify-center border border-[#EAE7E0] text-[#77716B] hover:border-[#A46A3C] hover:text-[#A46A3C]"
                        >
                          {notice.status === "published" ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>

                        <button
                          onClick={() => openEditForm(notice)}
                          title="Edit notice"
                          className="flex h-9 w-9 items-center justify-center border border-[#EAE7E0] text-[#77716B] hover:border-[#A46A3C] hover:text-[#A46A3C]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => deleteNotice(notice)}
                          title="Delete notice"
                          className="flex h-9 w-9 items-center justify-center border border-[#EAE7E0] text-[#77716B] hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {!loading && notices.length > 0 && (
              <div className="border-t border-[#EAE7E0] px-5 py-4 text-xs text-[#99918A]">
                Showing {filteredNotices.length} of {notices.length} notices
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EAE7E0] px-6 py-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A46A3C]">
                  Communication centre
                </p>
                <h3 className="mt-1 text-xl font-semibold">
                  {editingNotice ? "Edit notice" : "Create a notice"}
                </h3>
              </div>

              <button
                onClick={closeForm}
                disabled={saving}
                className="flex h-9 w-9 items-center justify-center bg-[#F5F4F1] text-[#77716B] hover:text-black"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {error && (
                <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Notice title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={150}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="e.g. Water supply interruption"
                  className="w-full border border-[#EAE7E0] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Notice message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write the announcement for your tenants..."
                  className="w-full resize-y border border-[#EAE7E0] px-4 py-3 text-sm leading-6 outline-none focus:border-[#A46A3C]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full border border-[#EAE7E0] bg-white px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                  >
                    {categories.map((category) => (
                      <option
                        key={category.value}
                        value={category.value}
                      >
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Status *
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="w-full border border-[#EAE7E0] bg-white px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                  >
                    <option value="draft">Save as draft</option>
                    <option value="published">Publish</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Publish date and time *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={form.publish_at}
                  onChange={(e) =>
                    setForm({ ...form, publish_at: e.target.value })
                  }
                  className="w-full border border-[#EAE7E0] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                />
                <p className="mt-2 text-xs text-[#99918A]">
                  Published notices become visible to tenants from this date and time.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#EAE7E0] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="border border-[#EAE7E0] px-5 py-3 text-sm font-medium hover:bg-[#F5F4F1]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 bg-[#523B32] px-6 py-3 text-sm font-medium text-white hover:bg-[#3d2b25] disabled:opacity-60"
                >
                  {saving && (
                    <LoaderCircle size={16} className="animate-spin" />
                  )}
                  {saving
                    ? "Saving..."
                    : editingNotice
                    ? "Save changes"
                    : "Create notice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminNotices;
