
import { useEffect, useMemo, useState } from "react";
import {
  Menu,
  Search,
  RefreshCw,
  MessageSquareText,
  Mail,
  UserRound,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Send,
  X,
  Inbox,
  ArrowUpRight,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

function AdminMessages() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [reply, setReply] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    checkAdminAndFetch();
  }, []);

  async function checkAdminAndFetch() {
    setLoading(true);
    setError("");

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        window.location.href = "/login";
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .maybeSingle();

      if (profileError) throw profileError;

      if (profile?.role !== "admin") {
        window.location.href = "/";
        return;
      }

      await fetchMessages();
    } catch (err) {
      setError(err.message || "Unable to load messages.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchMessages() {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    setMessages(data || []);

    if (selectedMessage) {
      const updatedSelected = (data || []).find(
        (message) => message.id === selectedMessage.id
      );

      if (updatedSelected) {
        setSelectedMessage(updatedSelected);
        setReply(updatedSelected.admin_reply || "");
      }
    }
  }

  const filteredMessages = useMemo(() => {
    return messages.filter((message) => {
      const matchesFilter =
        filter === "all" || message.status === filter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        message.name?.toLowerCase().includes(searchText) ||
        message.email?.toLowerCase().includes(searchText) ||
        message.subject?.toLowerCase().includes(searchText) ||
        message.message?.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [messages, filter, search]);

  const counts = {
    all: messages.length,
    new: messages.filter((m) => m.status === "new").length,
    in_progress: messages.filter((m) => m.status === "in_progress").length,
    resolved: messages.filter((m) => m.status === "resolved").length,
  };

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function formatTime(date) {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-KE", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function openMessage(message) {
    setSelectedMessage(message);
    setReply(message.admin_reply || "");
    setSuccess("");
    setError("");
  }

  async function saveReply() {
    if (!selectedMessage) return;

    if (!reply.trim()) {
      setError("Please enter a reply before saving.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { error: updateError } = await supabase
        .from("contact_messages")
        .update({
          admin_reply: reply.trim(),
          status:
            selectedMessage.status === "resolved"
              ? "resolved"
              : "in_progress",
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedMessage.id);

      if (updateError) throw updateError;

      setSuccess("Reply saved successfully. Email delivery is not connected yet.");

      await fetchMessages();
    } catch (err) {
      setError(err.message || "Could not save your reply.");
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(status) {
    if (!selectedMessage) return;

    setError("");
    setSuccess("");

    try {
      const { error: updateError } = await supabase
        .from("contact_messages")
        .update({
          status,
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedMessage.id);

      if (updateError) throw updateError;

      setSelectedMessage((current) => ({
        ...current,
        status,
      }));

      setMessages((current) =>
        current.map((message) =>
          message.id === selectedMessage.id
            ? { ...message, status }
            : message
        )
      );

      setSuccess("Message status updated.");
    } catch (err) {
      setError(err.message || "Could not update message status.");
    }
  }

  function statusStyle(status) {
    if (status === "resolved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "in_progress") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-stone-100 text-stone-600";
  }

  function statusLabel(status) {
    if (status === "in_progress") return "In Progress";

    return status?.charAt(0).toUpperCase() + status?.slice(1);
  }

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-h-screen w-full lg:ml-[270px] lg:w-[calc(100%-270px)]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E5E0D8] bg-[#F5F4F1]/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-full border border-[#DDD5CA] p-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#A46A3C]">
                Administration
              </p>
              <h1 className="text-lg font-semibold">Contact Messages</h1>
            </div>
          </div>

          <button
            onClick={fetchMessages}
            className="flex items-center gap-2 border border-[#DDD5CA] px-4 py-2 text-xs font-medium transition hover:bg-[#EAE7E0]"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <div className="px-5 py-8 sm:px-8 lg:px-10">
          {/* Introduction */}
          <section className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#A46A3C]">
                Communication centre
              </p>

              <h2 className="max-w-xl text-3xl font-light leading-tight sm:text-4xl">
                Every message deserves
                <span className="font-semibold"> attention.</span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#77716B]">
                View enquiries from tenants and visitors, manage their
                progress, and prepare your responses.
              </p>
            </div>

            <div className="flex items-center gap-3 border-l-2 border-[#A46A3C] pl-4">
              <MessageSquareText size={24} className="text-[#A46A3C]" />
              <div>
                <p className="text-2xl font-semibold tabular-nums">
                  {messages.length}
                </p>
                <p className="text-xs text-[#77716B]">Total messages</p>
              </div>
            </div>
          </section>

          {/* Summary */}
          <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "All messages",
                value: counts.all,
                filter: "all",
              },
              {
                label: "New",
                value: counts.new,
                filter: "new",
              },
              {
                label: "In progress",
                value: counts.in_progress,
                filter: "in_progress",
              },
              {
                label: "Resolved",
                value: counts.resolved,
                filter: "resolved",
              },
            ].map((item) => (
              <button
                key={item.filter}
                onClick={() => setFilter(item.filter)}
                className={`border p-4 text-left transition sm:p-5 ${
                  filter === item.filter
                    ? "border-[#A46A3C] bg-[#EAE7E0]"
                    : "border-[#E5E0D8] bg-white hover:border-[#A46A3C]"
                }`}
              >
                <p className="text-xs text-[#77716B]">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold tabular-nums">
                  {item.value}
                </p>
              </button>
            ))}
          </section>

          {/* Messages area */}
          <section className="grid items-start gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            {/* Message list */}
            <div className="border border-[#E5E0D8] bg-white">
              <div className="border-b border-[#E5E0D8] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">Inbox</h3>
                  <span className="text-xs text-[#8A8279]">
                    {filteredMessages.length} messages
                  </span>
                </div>

                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999087]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search messages..."
                    className="w-full border border-[#E5E0D8] bg-[#FAF9F7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A46A3C]"
                  />
                </div>
              </div>

              <div className="max-h-[650px] overflow-y-auto">
                {loading ? (
                  <div className="p-10 text-center text-sm text-[#77716B]">
                    Loading messages...
                  </div>
                ) : filteredMessages.length === 0 ? (
                  <div className="p-12 text-center">
                    <Inbox
                      size={30}
                      className="mx-auto mb-3 text-[#AFA69B]"
                    />
                    <p className="font-medium">No messages found</p>
                    <p className="mt-1 text-xs text-[#8A8279]">
                      New contact messages will appear here.
                    </p>
                  </div>
                ) : (
                  filteredMessages.map((message) => (
                    <button
                      key={message.id}
                      onClick={() => openMessage(message)}
                      className={`w-full border-b border-[#EEEAE5] p-5 text-left transition hover:bg-[#FAF9F7] ${
                        selectedMessage?.id === message.id
                          ? "border-l-[3px] border-l-[#A46A3C] bg-[#F8F5F0]"
                          : ""
                      }`}
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {message.name}
                          </p>
                          <p className="mt-1 truncate text-xs text-[#8A8279]">
                            {message.email}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 px-2 py-1 text-[10px] ${statusStyle(
                            message.status
                          )}`}
                        >
                          {statusLabel(message.status)}
                        </span>
                      </div>

                      <p className="mb-1 text-sm font-medium">
                        {message.subject}
                      </p>

                      <p className="line-clamp-2 text-xs leading-5 text-[#77716B]">
                        {message.message}
                      </p>

                      <div className="mt-4 flex items-center justify-between text-[10px] text-[#999087]">
                        <span>{formatDate(message.created_at)}</span>
                        <span className="flex items-center gap-1">
                          Open message <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Message details and reply */}
            <div className="border border-[#E5E0D8] bg-white">
              {!selectedMessage ? (
                <div className="flex min-h-[520px] flex-col items-center justify-center p-8 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFE9]">
                    <MessageSquareText
                      size={27}
                      className="text-[#A46A3C]"
                    />
                  </div>

                  <h3 className="text-lg font-medium">
                    Select a message
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#8A8279]">
                    Choose a message from your inbox to read it and prepare
                    a response.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-[#E5E0D8] p-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                        Message details
                      </p>
                      <h3 className="mt-1 font-semibold">Enquiry</h3>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedMessage(null);
                        setReply("");
                        setError("");
                        setSuccess("");
                      }}
                      className="p-2 text-[#8A8279] hover:bg-[#F3EFE9]"
                      aria-label="Close message"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="space-y-5 p-5 sm:p-6">
                    <div>
                      <p className="text-xs text-[#8A8279]">Subject</p>
                      <h4 className="mt-1 text-xl font-medium">
                        {selectedMessage.subject}
                      </h4>
                    </div>

                    <div className="grid gap-4 border-y border-[#EEEAE5] py-4 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <UserRound
                          size={17}
                          className="text-[#A46A3C]"
                        />
                        <div>
                          <p className="text-[10px] text-[#8A8279]">
                            From
                          </p>
                          <p className="text-xs font-medium">
                            {selectedMessage.name}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail size={17} className="text-[#A46A3C]" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-[#8A8279]">
                            Email address
                          </p>
                          <p className="break-all text-xs font-medium">
                            {selectedMessage.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <CalendarDays
                          size={17}
                          className="text-[#A46A3C]"
                        />
                        <div>
                          <p className="text-[10px] text-[#8A8279]">
                            Date received
                          </p>
                          <p className="text-xs font-medium">
                            {formatDate(selectedMessage.created_at)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock3 size={17} className="text-[#A46A3C]" />
                        <div>
                          <p className="text-[10px] text-[#8A8279]">
                            Time received
                          </p>
                          <p className="text-xs font-medium">
                            {formatTime(selectedMessage.created_at)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#A46A3C]">
                        Message
                      </p>
                      <div className="bg-[#F8F6F2] p-5 text-sm leading-7 text-[#514A43]">
                        {selectedMessage.message}
                      </div>
                    </div>

                    {/* Reply section */}
                    <div className="border-t border-[#EEEAE5] pt-5">
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="font-semibold">Your reply</h4>
                        <span className="text-[10px] text-[#999087]">
                          Admin response
                        </span>
                      </div>

                      <textarea
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        rows={6}
                        placeholder="Write your response to this enquiry here..."
                        className="w-full resize-y border border-[#E5E0D8] bg-[#FAF9F7] p-4 text-sm leading-6 outline-none focus:border-[#A46A3C]"
                      />

                      <p className="mt-2 text-[10px] leading-5 text-[#999087]">
                        Saving a reply stores it in RubyResidence. Email
                        delivery has not been connected yet.
                      </p>

                      {error && (
                        <p className="mt-3 bg-red-50 p-3 text-xs text-red-700">
                          {error}
                        </p>
                      )}

                      {success && (
                        <p className="mt-3 bg-green-50 p-3 text-xs text-green-700">
                          {success}
                        </p>
                      )}

                      <button
                        onClick={saveReply}
                        disabled={saving}
                        className="mt-4 flex w-full items-center justify-center gap-2 bg-[#523B32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3E2B24] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Send size={15} />
                        {saving ? "Saving reply..." : "Save Reply"}
                      </button>

                      <div className="mt-6 border-t border-[#EEEAE5] pt-5">
                        <p className="mb-3 text-xs font-semibold">
                          Update message status
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => updateStatus("new")}
                            className={`border px-3 py-2 text-xs ${
                              selectedMessage.status === "new"
                                ? "border-[#A46A3C] bg-[#F3EFE9]"
                                : "border-[#E5E0D8]"
                            }`}
                          >
                            New
                          </button>

                          <button
                            onClick={() => updateStatus("in_progress")}
                            className={`border px-3 py-2 text-xs ${
                              selectedMessage.status === "in_progress"
                                ? "border-[#A46A3C] bg-[#F3EFE9]"
                                : "border-[#E5E0D8]"
                            }`}
                          >
                            In Progress
                          </button>

                          <button
                            onClick={() => updateStatus("resolved")}
                            className={`border px-3 py-2 text-xs ${
                              selectedMessage.status === "resolved"
                                ? "border-[#A46A3C] bg-[#F3EFE9]"
                                : "border-[#E5E0D8]"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 size={13} />
                              Resolved
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminMessages;
