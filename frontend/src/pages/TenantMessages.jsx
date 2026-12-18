
import { useEffect, useState } from "react";
import {
  Menu,
  MessageSquareText,
  Mail,
  CalendarDays,
  Clock3,
  RefreshCw,
  Inbox,
  CheckCircle2,
  Hourglass,
  MessageCircle,
} from "lucide-react";

import TenantSidebar from "../components/TenantSidebar";
import { supabase } from "../lib/supabase";

function TenantMessages() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tenantEmail, setTenantEmail] = useState("");

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    setLoading(true);
    setError("");

    try {
      // Get the currently logged-in user
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        window.location.href = "/login";
        return;
      }

      // Verify tenant account
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role, approval_status")
        .eq("id", session.user.id)
        .maybeSingle();

      if (profileError) throw profileError;

      if (
        profile?.role !== "tenant" ||
        profile?.approval_status !== "approved"
      ) {
        window.location.href = "/login";
        return;
      }

      // Get registered email from authenticated account
      const email = session.user.email;

      if (!email) {
        throw new Error("Your account email could not be found.");
      }

      setTenantEmail(email);

      // Fetch messages using the tenant's email address
      const { data, error: messagesError } = await supabase
        .from("contact_messages")
        .select(
          "id, name, email, subject, message, status, admin_reply, created_at, updated_at"
        )
        .ilike("email", email)
        .order("created_at", { ascending: false });

      if (messagesError) throw messagesError;

      setMessages(data || []);

      // Keep the selected message updated after refreshing
      if (selectedMessage) {
        const updated = (data || []).find(
          (item) => item.id === selectedMessage.id
        );

        setSelectedMessage(updated || null);
      }
    } catch (err) {
      setError(err.message || "Unable to load your messages.");
    } finally {
      setLoading(false);
    }
  }

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-KE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function formatStatus(status) {
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";
    return "New";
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

  const repliedCount = messages.filter(
    (message) => message.admin_reply?.trim()
  ).length;

  const awaitingCount = messages.length - repliedCount;

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <TenantSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-h-screen w-full lg:ml-[270px] lg:w-[calc(100%-270px)]">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E5E0D8] bg-[#F5F4F1]/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="border border-[#DDD5CA] p-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#A46A3C]">
                Tenant communication
              </p>

              <h1 className="text-lg font-semibold">
                My Messages
              </h1>
            </div>
          </div>

          <button
            onClick={fetchMessages}
            disabled={loading}
            className="flex items-center gap-2 border border-[#DDD5CA] px-3 py-2 text-xs transition hover:bg-[#EAE7E0] disabled:opacity-50"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <div className="px-5 py-8 sm:px-8 lg:px-10">

          {/* Introduction */}
          <section className="mb-9">
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#A46A3C]">
              Your correspondence
            </p>

            <h2 className="max-w-xl text-3xl font-light leading-tight sm:text-4xl">
              Your voice matters.
              <span className="font-semibold">
                {" "}We're listening.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[#77716B]">
              Keep track of the enquiries you've sent to RubyResidence
              and read responses from the administration.
            </p>
          </section>

          {/* Account email */}
          {tenantEmail && (
            <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#77716B]">
              <Mail size={14} className="text-[#A46A3C]" />
              Messages associated with:
              <span className="font-semibold text-[#523B32]">
                {tenantEmail}
              </span>
            </div>
          )}

          {/* Summary */}
          <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">

            <div className="border border-[#E5E0D8] bg-white p-5">
              <p className="text-xs text-[#77716B]">
                Messages sent
              </p>

              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {messages.length}
              </p>
            </div>

            <div className="border border-[#E5E0D8] bg-white p-5">
              <p className="text-xs text-[#77716B]">
                Replies received
              </p>

              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {repliedCount}
              </p>
            </div>

            <div className="col-span-2 border border-[#E5E0D8] bg-[#EAE7E0] p-5 sm:col-span-1">
              <p className="text-xs text-[#77716B]">
                Awaiting a reply
              </p>

              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {awaitingCount}
              </p>
            </div>
          </section>

          {error && (
            <div className="mb-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Main content */}
          <section className="grid items-start gap-6 xl:grid-cols-[0.9fr_1.1fr]">

            {/* Message history */}
            <div className="border border-[#E5E0D8] bg-white">

              <div className="border-b border-[#E5E0D8] p-5">
                <h3 className="font-semibold">
                  Your correspondence
                </h3>

                <p className="mt-1 text-xs text-[#8A8279]">
                  Messages you have sent to the administration.
                </p>
              </div>

              {loading ? (
                <div className="p-10 text-center text-sm text-[#77716B]">
                  Loading your messages...
                </div>
              ) : messages.length === 0 ? (
                <div className="px-6 py-14 text-center">
                  <Inbox
                    size={32}
                    className="mx-auto mb-4 text-[#A46A3C]"
                  />

                  <h4 className="font-medium">
                    No messages yet
                  </h4>

                  <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-[#8A8279]">
                    When you contact the RubyResidence administration
                    using your registered email address, your messages
                    and their replies will appear here.
                  </p>
                </div>
              ) : (
                <div className="max-h-[620px] overflow-y-auto">
                  {messages.map((message) => (
                    <button
                      key={message.id}
                      onClick={() => setSelectedMessage(message)}
                      className={`w-full border-b border-[#EEEAE5] p-5 text-left transition hover:bg-[#FAF9F7] ${
                        selectedMessage?.id === message.id
                          ? "border-l-[3px] border-l-[#A46A3C] bg-[#F8F5F0]"
                          : ""
                      }`}
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold">
                          {message.subject}
                        </p>

                        <span
                          className={`shrink-0 px-2 py-1 text-[10px] ${statusStyle(
                            message.status
                          )}`}
                        >
                          {formatStatus(message.status)}
                        </span>
                      </div>

                      <p className="line-clamp-2 text-xs leading-5 text-[#77716B]">
                        {message.message}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[10px] text-[#999087]">
                          {formatDate(message.created_at)}
                        </span>

                        <span
                          className={`text-[10px] ${
                            message.admin_reply
                              ? "font-medium text-[#A46A3C]"
                              : "text-[#999087]"
                          }`}
                        >
                          {message.admin_reply
                            ? "Reply received"
                            : "Awaiting reply"}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected message */}
            <div className="border border-[#E5E0D8] bg-white">

              {!selectedMessage ? (
                <div className="flex min-h-[500px] flex-col items-center justify-center p-8 text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFE9]">
                    <MessageSquareText
                      size={28}
                      className="text-[#A46A3C]"
                    />
                  </div>

                  <h3 className="text-lg font-medium">
                    Your message details
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#8A8279]">
                    Select one of your messages to view what you sent
                    and any response from the administration.
                  </p>
                </div>
              ) : (
                <>
                  <div className="border-b border-[#E5E0D8] p-5">

                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                      Correspondence details
                    </p>

                    <h3 className="mt-2 text-xl font-medium">
                      {selectedMessage.subject}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#8A8279]">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={14} />
                        {formatDate(selectedMessage.created_at)}
                      </span>

                      <span
                        className={`px-2 py-1 ${statusStyle(
                          selectedMessage.status
                        )}`}
                      >
                        {formatStatus(selectedMessage.status)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-6 p-5 sm:p-6">

                    {/* Original message */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <Mail
                          size={16}
                          className="text-[#A46A3C]"
                        />

                        <h4 className="text-sm font-semibold">
                          Your original message
                        </h4>
                      </div>

                      <div className="whitespace-pre-wrap bg-[#F8F6F2] p-5 text-sm leading-7 text-[#514A43]">
                        {selectedMessage.message}
                      </div>
                    </div>

                    {/* Administrator response */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <MessageCircle
                          size={17}
                          className="text-[#A46A3C]"
                        />

                        <h4 className="text-sm font-semibold">
                          Administration's reply
                        </h4>
                      </div>

                      {selectedMessage.admin_reply?.trim() ? (
                        <div className="border border-[#D9C6B2] bg-[#F7F1E9] p-5">

                          <div className="mb-3 flex items-center gap-2 text-[#A46A3C]">
                            <CheckCircle2 size={16} />

                            <span className="text-xs font-semibold">
                              Response received
                            </span>
                          </div>

                          <p className="whitespace-pre-wrap text-sm leading-7 text-[#514A43]">
                            {selectedMessage.admin_reply}
                          </p>
                        </div>
                      ) : (
                        <div className="border border-dashed border-[#D9CFC3] bg-[#FAF9F7] p-6 text-center">

                          <Hourglass
                            size={24}
                            className="mx-auto mb-3 text-[#A46A3C]"
                          />

                          <p className="text-sm font-medium">
                            No reply just yet
                          </p>

                          <p className="mt-2 text-xs leading-6 text-[#8A8279]">
                            Your message has been received. The
                            administration will respond here once
                            they have reviewed your enquiry.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-[#EEEAE5] pt-4">
                      <p className="flex items-center gap-2 text-xs text-[#8A8279]">
                        <Clock3 size={14} />

                        Submitted on {formatDate(selectedMessage.created_at)}
                      </p>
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

export default TenantMessages;
