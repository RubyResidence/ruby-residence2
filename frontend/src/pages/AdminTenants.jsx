
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  CheckCircle2,
  Clock3,
  XCircle,
  Check,
  X,
  RefreshCw,
  Menu,
  Mail,
  Phone,
  Home,
  CalendarDays,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

function AdminTenants() {
  const navigate = useNavigate();

  const [tenants, setTenants] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchTenants();
  }, []);

  const fetchTenants = async () => {
    setLoading(true);
    setError("");

    try {
      // Confirm that the logged-in user is an approved administrator.
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        navigate("/login", { replace: true });
        return;
      }

      const { data: adminProfile, error: adminError } = await supabase
        .from("profiles")
        .select("role, approval_status")
        .eq("id", authData.user.id)
        .single();

      if (
        adminError ||
        adminProfile?.role !== "admin" ||
        adminProfile?.approval_status !== "approved"
      ) {
        navigate("/login", { replace: true });
        return;
      }

      // Retrieve all tenant profiles.
      const { data: profiles, error: profileError } = await supabase
        .from("profiles")
        .select(
          "id, first_name, last_name, email, approval_status, created_at"
        )
        .eq("role", "tenant")
        .order("created_at", { ascending: false });

      if (profileError) throw profileError;

      // Retrieve the corresponding tenant details.
      const tenantIds = (profiles || []).map((tenant) => tenant.id);

      let details = [];

      if (tenantIds.length > 0) {
        const { data, error: detailsError } = await supabase
          .from("tenant_details")
          .select(
            "tenant_id, phone, room_number, tenant_type, move_in_date"
          )
          .in("tenant_id", tenantIds);

        if (detailsError) throw detailsError;

        details = data || [];
      }

      // Combine profile and tenant information.
      const combinedTenants = (profiles || []).map((tenant) => ({
        ...tenant,
        details: details.find(
          (item) => item.tenant_id === tenant.id
        ),
      }));

      setTenants(combinedTenants);
    } catch (err) {
      console.error("Unable to load tenants:", err);
      setError(err.message || "Unable to load tenant records.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (tenantId, status) => {
    const action = status === "approved" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this tenant?`
    );

    if (!confirmed) return;

    setActionId(tenantId);
    setError("");
    setSuccess("");

    try {
      const { error: approvalError } = await supabase.rpc(
        "set_tenant_approval",
        {
          p_tenant_id: tenantId,
          p_status: status,
        }
      );

      if (approvalError) throw approvalError;

      setSuccess(
        status === "approved"
          ? "Tenant approved successfully."
          : "Tenant registration rejected."
      );

      await fetchTenants();
    } catch (err) {
      console.error("Approval error:", err);
      setError(err.message || "Unable to update tenant approval.");
    } finally {
      setActionId(null);
    }
  };

  const counts = useMemo(() => ({
    all: tenants.length,
    approved: tenants.filter(
      (tenant) => tenant.approval_status === "approved"
    ).length,
    pending: tenants.filter(
      (tenant) => tenant.approval_status === "pending"
    ).length,
    rejected: tenants.filter(
      (tenant) => tenant.approval_status === "rejected"
    ).length,
  }), [tenants]);

  const filteredTenants = useMemo(() => {
    return tenants.filter((tenant) => {
      const matchesTab =
        activeTab === "all" ||
        tenant.approval_status === activeTab;

      const fullName =
        `${tenant.first_name} ${tenant.last_name}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        tenant.email?.toLowerCase().includes(search.toLowerCase()) ||
        tenant.details?.room_number
          ?.toLowerCase()
          .includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [tenants, activeTab, search]);

  const statusStyle = (status) => {
    if (status === "approved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "pending") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-red-50 text-red-700";
  };

  const tabs = [
    { id: "all", label: "All tenants", icon: Users },
    { id: "approved", label: "Approved", icon: CheckCircle2 },
    { id: "pending", label: "Pending approval", icon: Clock3 },
    { id: "rejected", label: "Rejected", icon: XCircle },
  ];

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <main className="min-h-screen lg:ml-[270px]">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-[#E5E0D8] bg-white px-5 py-5 md:px-9">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-[#F5F4F1] lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                Apartment management
              </p>
              <h1 className="mt-1 text-xl font-semibold md:text-2xl">
                Tenants
              </h1>
            </div>
          </div>

          <button
            onClick={fetchTenants}
            disabled={loading}
            className="flex items-center gap-2 border border-[#D8D0C7] px-4 py-2 text-sm hover:bg-[#F5F4F1] disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-9">
          {/* Introduction */}
          <div className="mb-8">
            <p className="text-sm text-[#81766D]">People & registrations</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
              Manage your tenants.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#81766D]">
              View tenant registrations, review pending applications and
              manage access to RubyResidence.
            </p>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Total tenants",
                value: counts.all,
                icon: Users,
              },
              {
                label: "Approved",
                value: counts.approved,
                icon: CheckCircle2,
              },
              {
                label: "Pending approval",
                value: counts.pending,
                icon: Clock3,
              },
              {
                label: "Rejected",
                value: counts.rejected,
                icon: XCircle,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="border border-[#E5E0D8] bg-white p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-[#81766D]">
                      {item.label}
                    </span>
                    <Icon size={19} className="text-[#A46A3C]" />
                  </div>

                  <p className="text-3xl font-semibold tabular-nums">
                    {loading ? "—" : item.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Feedback */}
          {error && (
            <div className="mb-5 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Tenant management */}
          <section className="border border-[#E5E0D8] bg-white">
            <div className="border-b border-[#E5E0D8] p-5 md:p-7">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <h3 className="text-lg font-semibold">
                    Tenant directory
                  </h3>
                  <p className="mt-1 text-sm text-[#81766D]">
                    Review and manage registered apartment tenants.
                  </p>
                </div>

                <div className="relative w-full lg:max-w-sm">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91877F]"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, email or room..."
                    className="w-full border border-[#D8D0C7] bg-[#FAF9F7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A46A3C]"
                  />
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-7 flex gap-5 overflow-x-auto border-b border-[#E5E0D8]">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex shrink-0 items-center gap-2 border-b-2 pb-3 text-sm transition ${
                        active
                          ? "border-[#A46A3C] font-semibold text-[#523B32]"
                          : "border-transparent text-[#81766D] hover:text-[#523B32]"
                      }`}
                    >
                      <Icon size={16} />
                      {tab.label}
                      <span className="text-xs">
                        ({counts[tab.id]})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tenant records */}
            {loading ? (
              <div className="p-12 text-center text-sm text-[#81766D]">
                Loading tenant records...
              </div>
            ) : filteredTenants.length === 0 ? (
              <div className="p-12 text-center">
                <Users
                  size={32}
                  className="mx-auto mb-4 text-[#A46A3C]"
                />
                <h4 className="font-semibold">No tenants found</h4>
                <p className="mt-2 text-sm text-[#81766D]">
                  No registrations match your current search or filter.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-[#FAF9F7] text-xs uppercase tracking-wider text-[#81766D]">
                    <tr>
                      <th className="px-6 py-4 font-medium">Tenant</th>
                      <th className="px-6 py-4 font-medium">Contact</th>
                      <th className="px-6 py-4 font-medium">Room</th>
                      <th className="px-6 py-4 font-medium">Tenant type</th>
                      <th className="px-6 py-4 font-medium">Move-in date</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#EEEAE5]">
                    {filteredTenants.map((tenant) => (
                      <tr
                        key={tenant.id}
                        className="hover:bg-[#FAF9F7]"
                      >
                        <td className="px-6 py-5">
                          <p className="font-medium">
                            {tenant.first_name} {tenant.last_name}
                          </p>
                          <p className="mt-1 text-xs text-[#91877F]">
                            Registered {formatDate(tenant.created_at)}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail size={14} className="text-[#A46A3C]" />
                            {tenant.email}
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-xs text-[#81766D]">
                            <Phone size={13} />
                            {tenant.details?.phone || "Not provided"}
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm">
                          <span className="flex items-center gap-2">
                            <Home size={15} className="text-[#A46A3C]" />
                            {tenant.details?.room_number || "—"}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm capitalize">
                          {tenant.details?.tenant_type || "—"}
                        </td>

                        <td className="px-6 py-5 text-sm">
                          <span className="flex items-center gap-2">
                            <CalendarDays
                              size={14}
                              className="text-[#A46A3C]"
                            />
                            {formatDate(tenant.details?.move_in_date)}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(
                              tenant.approval_status
                            )}`}
                          >
                            {tenant.approval_status}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          {tenant.approval_status === "pending" ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  handleApproval(tenant.id, "approved")
                                }
                                disabled={actionId === tenant.id}
                                title="Approve tenant"
                                className="flex items-center gap-1 bg-[#523B32] px-3 py-2 text-xs text-white hover:bg-[#3E2C25] disabled:opacity-50"
                              >
                                <Check size={14} />
                                Approve
                              </button>

                              <button
                                onClick={() =>
                                  handleApproval(tenant.id, "rejected")
                                }
                                disabled={actionId === tenant.id}
                                title="Reject tenant"
                                className="flex items-center gap-1 border border-red-200 px-3 py-2 text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                              >
                                <X size={14} />
                                Reject
                              </button>
                            </div>
                          ) : tenant.approval_status === "rejected" ? (
                            <button
                              onClick={() =>
                                handleApproval(tenant.id, "approved")
                              }
                              disabled={actionId === tenant.id}
                              className="text-xs font-medium text-[#A46A3C] underline underline-offset-4 disabled:opacity-50"
                            >
                              Approve tenant
                            </button>
                          ) : (
                            <span className="text-xs text-[#91877F]">
                              Approved
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="border-t border-[#E5E0D8] px-6 py-4 text-xs text-[#81766D]">
              Showing {filteredTenants.length} of {tenants.length} tenants
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminTenants;
