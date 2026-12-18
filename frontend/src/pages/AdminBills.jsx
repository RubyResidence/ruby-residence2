
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ReceiptText,
  CheckCircle2,
  Clock3,
  AlertCircle,
  RefreshCw,
  Menu,
  Plus,
  X,
  Home,
  Wallet,
  CalendarDays,
  Save,
  Banknote,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const currentMonth = new Date().getMonth() + 1;
const currentYear = new Date().getFullYear();

const initialBillForm = {
  room_number: "",
  billing_month: String(currentMonth),
  billing_year: String(currentYear),
  issued_date: today(),
  due_date: "",
  rent: "",
  water: "",
  garbage: "",
};

function AdminBills() {
  const navigate = useNavigate();

  const [bills, setBills] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [showBillModal, setShowBillModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [selectedBill, setSelectedBill] = useState(null);

  const [billForm, setBillForm] = useState(initialBillForm);

  const [paymentForm, setPaymentForm] = useState({
    payment_method: "mpesa",
    payment_reference: "",
    payment_date: today(),
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchBills();
  }, []);

  // ------------------------------------------
  // LOAD BILLING DATA
  // ------------------------------------------

  const fetchBills = async () => {
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        navigate("/login", { replace: true });
        return;
      }

      const { data: adminProfile, error: adminError } =
        await supabase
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

      // Load rooms.
      const { data: roomData, error: roomError } =
        await supabase
          .from("rooms")
          .select("room_number")
          .order("room_number");

      if (roomError) throw roomError;

      // Load bills with automatically calculated display status.
      const { data: billData, error: billError } =
        await supabase
          .from("bills_with_status")
          .select("*")
          .order("issued_date", { ascending: false });

      if (billError) throw billError;

      setRooms(roomData || []);
      setBills(billData || []);
    } catch (err) {
      console.error("Unable to load bills:", err);
      setError(err.message || "Unable to load billing records.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------
  // BILL FORM
  // ------------------------------------------

  const updateBillForm = (field, value) => {
    setBillForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const totalAmount =
    (Number(billForm.rent) || 0) +
    (Number(billForm.water) || 0) +
    (Number(billForm.garbage) || 0);

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      minimumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const monthName = (month) => {
    return new Date(2000, Number(month) - 1, 1)
      .toLocaleString("en", { month: "long" });
  };

  const handleCreateBill = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!billForm.room_number) {
      setError("Please select a room.");
      return;
    }

    if (!billForm.due_date) {
      setError("Please select a due date.");
      return;
    }

    if (billForm.due_date < billForm.issued_date) {
      setError("The due date cannot be before the issued date.");
      return;
    }

    if (totalAmount <= 0) {
      setError("Enter at least one charge amount.");
      return;
    }

    setSaving(true);

    try {
      const { error: insertError } = await supabase
        .from("bills")
        .insert({
          room_number: billForm.room_number,
          billing_month: Number(billForm.billing_month),
          billing_year: Number(billForm.billing_year),
          issued_date: billForm.issued_date,
          due_date: billForm.due_date,
          rent: Number(billForm.rent) || 0,
          water: Number(billForm.water) || 0,
          garbage: Number(billForm.garbage) || 0,
          status: "pending",
        });

      if (insertError) throw insertError;

      setShowBillModal(false);
      setBillForm(initialBillForm);
      setSuccess("Room bill created successfully.");

      await fetchBills();
    } catch (err) {
      console.error("Bill creation error:", err);

      if (err.code === "23505") {
        setError(
          "A bill already exists for this room and billing period."
        );
      } else {
        setError(err.message || "Unable to create the bill.");
      }
    } finally {
      setSaving(false);
    }
  };

  // ------------------------------------------
  // PAYMENT FORM
  // ------------------------------------------

  const openPaymentModal = (bill) => {
    setSelectedBill(bill);

    setPaymentForm({
      payment_method: "mpesa",
      payment_reference: "",
      payment_date: today(),
    });

    setError("");
    setSuccess("");
    setShowPaymentModal(true);
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();

    if (!selectedBill) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const { error: paymentError } = await supabase
        .from("bill_payments")
        .insert({
          bill_id: selectedBill.id,
          amount: Number(selectedBill.total),
          payment_method: paymentForm.payment_method,
          payment_reference:
            paymentForm.payment_reference.trim() || null,
          payment_date: paymentForm.payment_date,
          recorded_by: authData.user.id,
        });

      if (paymentError) throw paymentError;

      setShowPaymentModal(false);
      setSelectedBill(null);
      setSuccess("Full bill payment recorded successfully.");

      await fetchBills();
    } catch (err) {
      console.error("Payment recording error:", err);
      setError(err.message || "Unable to record payment.");
    } finally {
      setSaving(false);
    }
  };

  // ------------------------------------------
  // BILL STATISTICS
  // ------------------------------------------

  const counts = useMemo(() => {
    const pending = bills.filter(
      (bill) => bill.display_status === "pending"
    );

    const paid = bills.filter(
      (bill) => bill.display_status === "paid"
    );

    const overdue = bills.filter(
      (bill) => bill.display_status === "overdue"
    );

    return {
      all: bills.length,
      pending: pending.length,
      paid: paid.length,
      overdue: overdue.length,

      outstanding: pending.reduce(
        (sum, bill) => sum + Number(bill.total),
        0
      ) + overdue.reduce(
        (sum, bill) => sum + Number(bill.total),
        0
      ),

      collected: paid.reduce(
        (sum, bill) => sum + Number(bill.total),
        0
      ),
    };
  }, [bills]);

  // ------------------------------------------
  // SEARCH AND FILTER
  // ------------------------------------------

  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const status = bill.display_status || bill.status;

      const matchesTab =
        activeTab === "all" || status === activeTab;

      const room = bill.room_number?.toLowerCase() || "";

      const period =
        `${monthName(bill.billing_month)} ${bill.billing_year}`
          .toLowerCase();

      const matchesSearch =
        room.includes(search.toLowerCase()) ||
        period.includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [bills, activeTab, search]);

  // ------------------------------------------
  // STATUS STYLES
  // ------------------------------------------

  const statusStyle = (status) => {
    if (status === "paid") {
      return "bg-green-50 text-green-700";
    }

    if (status === "overdue") {
      return "bg-red-50 text-red-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  const tabs = [
    { id: "all", label: "All bills" },
    { id: "pending", label: "Pending" },
    { id: "paid", label: "Paid" },
    { id: "overdue", label: "Overdue" },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  // ------------------------------------------
  // REUSABLE INPUT STYLE
  // ------------------------------------------

  const inputClass =
    "w-full border border-[#D8D0C7] bg-[#FAF9F7] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#523B32]";

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <main className="min-h-screen lg:ml-[270px]">

        {/* HEADER */}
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
                Financial management
              </p>
              <h1 className="mt-1 text-xl font-semibold md:text-2xl">
                Billing & Payments
              </h1>
            </div>
          </div>

          <button
            onClick={fetchBills}
            disabled={loading}
            className="flex items-center gap-2 border border-[#D8D0C7] px-4 py-2 text-sm hover:bg-[#F5F4F1] disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-9">

          {/* INTRODUCTION */}
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm text-[#81766D]">
                Room billing and collections
              </p>

              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                Manage room bills.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#81766D]">
                Create monthly rent and utility bills, track
                outstanding balances and record full payments.
              </p>
            </div>

            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setBillForm(initialBillForm);
                setShowBillModal(true);
              }}
              className="flex items-center justify-center gap-2 bg-[#523B32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3E2C25]"
            >
              <Plus size={17} />
              Create bill
            </button>
          </div>

          {/* STATISTICS */}
          <div className="mb-8 grid grid-cols-2 gap-3 xl:grid-cols-4">

            {[
              {
                label: "Total bills",
                value: counts.all,
                icon: ReceiptText,
              },
              {
                label: "Pending bills",
                value: counts.pending,
                icon: Clock3,
              },
              {
                label: "Overdue bills",
                value: counts.overdue,
                icon: AlertCircle,
              },
              {
                label: "Paid bills",
                value: counts.paid,
                icon: CheckCircle2,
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

          {/* FINANCIAL SUMMARY */}
          <div className="mb-8 grid gap-3 md:grid-cols-2">
            <div className="border border-[#E5E0D8] bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="bg-[#F5F0EA] p-3 text-[#A46A3C]">
                  <Wallet size={20} />
                </div>

                <div>
                  <p className="text-sm text-[#81766D]">
                    Total outstanding
                  </p>
                  <p className="mt-1 text-xl font-semibold">
                    {loading ? "—" : formatMoney(counts.outstanding)}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-[#E5E0D8] bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="bg-[#F5F0EA] p-3 text-[#A46A3C]">
                  <Banknote size={20} />
                </div>

                <div>
                  <p className="text-sm text-[#81766D]">
                    Total collected
                  </p>
                  <p className="mt-1 text-xl font-semibold">
                    {loading ? "—" : formatMoney(counts.collected)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FEEDBACK */}
          {error && !showBillModal && !showPaymentModal && (
            <div className="mb-5 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* BILL DIRECTORY */}
          <section className="border border-[#E5E0D8] bg-white">

            <div className="border-b border-[#E5E0D8] p-5 md:p-7">

              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <h3 className="text-lg font-semibold">
                    Bills directory
                  </h3>

                  <p className="mt-1 text-sm text-[#81766D]">
                    View monthly bills and manage room payments.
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
                    placeholder="Search room or billing period..."
                    className="w-full border border-[#D8D0C7] bg-[#FAF9F7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A46A3C]"
                  />
                </div>
              </div>

              {/* FILTER TABS */}
              <div className="mt-7 flex gap-6 overflow-x-auto border-b border-[#E5E0D8]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 border-b-2 pb-3 text-sm transition ${
                      activeTab === tab.id
                        ? "border-[#A46A3C] font-semibold text-[#523B32]"
                        : "border-transparent text-[#81766D] hover:text-[#523B32]"
                    }`}
                  >
                    {tab.label}

                    <span className="ml-2 text-xs">
                      ({tab.id === "all" ? counts.all : counts[tab.id]})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* BILL RECORDS */}
            {loading ? (
              <div className="p-12 text-center text-sm text-[#81766D]">
                Loading billing records...
              </div>
            ) : filteredBills.length === 0 ? (
              <div className="p-12 text-center">
                <ReceiptText
                  size={34}
                  className="mx-auto mb-4 text-[#A46A3C]"
                />

                <h4 className="font-semibold">
                  No bills found
                </h4>

                <p className="mt-2 text-sm text-[#81766D]">
                  Create your first room bill or change your search.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] text-left">

                  <thead className="bg-[#FAF9F7] text-xs uppercase tracking-wider text-[#81766D]">
                    <tr>
                      <th className="px-6 py-4 font-medium">Room</th>
                      <th className="px-6 py-4 font-medium">Billing period</th>
                      <th className="px-6 py-4 font-medium">Issued</th>
                      <th className="px-6 py-4 font-medium">Due date</th>
                      <th className="px-6 py-4 font-medium">Total</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#EEEAE5]">
                    {filteredBills.map((bill) => {
                      const status =
                        bill.display_status || bill.status;

                      return (
                        <tr
                          key={bill.id}
                          className="hover:bg-[#FAF9F7]"
                        >
                          <td className="px-6 py-5">
                            <span className="flex items-center gap-2 text-sm font-medium">
                              <Home
                                size={15}
                                className="text-[#A46A3C]"
                              />
                              {bill.room_number}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <p className="text-sm font-medium">
                              {monthName(bill.billing_month)}{" "}
                              {bill.billing_year}
                            </p>
                          </td>

                          <td className="px-6 py-5 text-sm text-[#81766D]">
                            {formatDate(bill.issued_date)}
                          </td>

                          <td className="px-6 py-5 text-sm text-[#81766D]">
                            {formatDate(bill.due_date)}
                          </td>

                          <td className="px-6 py-5 text-sm font-semibold">
                            {formatMoney(bill.total)}
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(status)}`}
                            >
                              {status}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            {status === "pending" ||
                            status === "overdue" ? (
                              <button
                                onClick={() => openPaymentModal(bill)}
                                className="bg-[#523B32] px-3 py-2 text-xs font-medium text-white hover:bg-[#3E2C25]"
                              >
                                Record payment
                              </button>
                            ) : (
                              <span className="text-xs text-green-700">
                                Payment received
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="border-t border-[#E5E0D8] px-6 py-4 text-xs text-[#81766D]">
              Showing {filteredBills.length} of {bills.length} bills
            </div>
          </section>
        </div>
      </main>

      {/* ================================== */}
      {/* CREATE BILL MODAL                  */}
      {/* ================================== */}

      {showBillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#E5E0D8] p-5 md:p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                  Financial management
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  Create new bill
                </h3>
              </div>

              <button
                onClick={() => setShowBillModal(false)}
                className="p-2 hover:bg-[#F5F4F1]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateBill}>
              <div className="space-y-6 p-5 md:p-7">

                {error && (
                  <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* BILL DETAILS */}
                <div>
                  <h4 className="mb-4 text-sm font-semibold text-[#523B32]">
                    Bill details
                  </h4>

                  <div className="grid gap-4 sm:grid-cols-2">

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Room number *
                      </label>

                      <select
                        required
                        value={billForm.room_number}
                        onChange={(e) =>
                          updateBillForm("room_number", e.target.value)
                        }
                        className={inputClass}
                      >
                        <option value="">Select a room</option>

                        {rooms.map((room) => (
                          <option
                            key={room.room_number}
                            value={room.room_number}
                          >
                            {room.room_number}
                          </option>
                        ))}
                      </select>

                      {rooms.length === 0 && (
                        <p className="mt-2 text-xs text-red-600">
                          No rooms found. Add rooms before creating bills.
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>
                        Billing month *
                      </label>

                      <select
                        required
                        value={billForm.billing_month}
                        onChange={(e) =>
                          updateBillForm("billing_month", e.target.value)
                        }
                        className={inputClass}
                      >
                        {Array.from({ length: 12 }, (_, index) => (
                          <option key={index + 1} value={index + 1}>
                            {monthName(index + 1)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Billing year *
                      </label>

                      <select
                        required
                        value={billForm.billing_year}
                        onChange={(e) =>
                          updateBillForm("billing_year", e.target.value)
                        }
                        className={inputClass}
                      >
                        {Array.from(
                          { length: 11 },
                          (_, index) => currentYear - 5 + index
                        ).map((year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Issued date *
                      </label>

                      <input
                        type="date"
                        required
                        value={billForm.issued_date}
                        onChange={(e) =>
                          updateBillForm("issued_date", e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Due date *
                      </label>

                      <input
                        type="date"
                        required
                        min={billForm.issued_date}
                        value={billForm.due_date}
                        onChange={(e) =>
                          updateBillForm("due_date", e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* BILL CHARGES */}
                <div>
                  <h4 className="mb-4 text-sm font-semibold text-[#523B32]">
                    Bill breakdown
                  </h4>

                  <div className="space-y-4">

                    {[
                      {
                        label: "Rent",
                        field: "rent",
                        description: "Monthly room rent",
                      },
                      {
                        label: "Water",
                        field: "water",
                        description: "Water charges",
                      },
                      {
                        label: "Garbage",
                        field: "garbage",
                        description: "Garbage collection charges",
                      },
                    ].map((item) => (
                      <div
                        key={item.field}
                        className="grid grid-cols-2 items-center gap-3"
                      >
                        <div>
                          <p className="text-sm font-medium">
                            {item.label}
                          </p>

                          <p className="mt-1 text-xs text-[#91877F]">
                            {item.description}
                          </p>
                        </div>

                        <div>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={billForm[item.field]}
                            onChange={(e) =>
                              updateBillForm(item.field, e.target.value)
                            }
                            placeholder="0.00"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TOTAL */}
                <div className="border border-[#E5E0D8] bg-[#FAF9F7] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">
                        Total bill amount
                      </p>

                      <p className="mt-1 text-xs text-[#81766D]">
                        Rent + Water + Garbage
                      </p>
                    </div>

                    <p className="text-xl font-semibold text-[#A46A3C]">
                      {formatMoney(totalAmount)}
                    </p>
                  </div>
                </div>

                <div className="bg-[#F5F0EA] p-4 text-sm text-[#523B32]">
                  <p className="font-medium">
                    One full payment required
                  </p>

                  <p className="mt-1 text-xs leading-5">
                    This bill will be shared with approved tenants
                    assigned to the selected room. The full amount
                    must be paid in one transaction.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E5E0D8] p-5 sm:flex-row md:px-7">
                <button
                  type="button"
                  onClick={() => setShowBillModal(false)}
                  className="border border-[#D8D0C7] px-5 py-3 text-sm hover:bg-[#F5F4F1]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || rooms.length === 0}
                  className="flex items-center justify-center gap-2 bg-[#523B32] px-5 py-3 text-sm text-white hover:bg-[#3E2C25] disabled:opacity-50"
                >
                  <Save size={16} />
                  {saving ? "Saving..." : "Create bill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================== */}
      {/* RECORD PAYMENT MODAL               */}
      {/* ================================== */}

      {showPaymentModal && selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#E5E0D8] p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                  Payment recording
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  Record full payment
                </h3>
              </div>

              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-2 hover:bg-[#F5F4F1]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleRecordPayment}>
              <div className="space-y-5 p-5">

                {error && (
                  <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="bg-[#FAF9F7] p-5">
                  <p className="text-sm text-[#81766D]">
                    {selectedBill.room_number} ·{" "}
                    {monthName(selectedBill.billing_month)}{" "}
                    {selectedBill.billing_year}
                  </p>

                  <p className="mt-2 text-xs text-[#81766D]">
                    Full amount payable
                  </p>

                  <p className="mt-1 text-2xl font-semibold text-[#A46A3C]">
                    {formatMoney(selectedBill.total)}
                  </p>
                </div>

                <div>
                  <label className={labelClass}>
                    Payment method *
                  </label>

                  <select
                    required
                    value={paymentForm.payment_method}
                    onChange={(e) =>
                      setPaymentForm((previous) => ({
                        ...previous,
                        payment_method: e.target.value,
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="mpesa">M-Pesa</option>
                    <option value="cash">Cash</option>
                    <option value="bank_transfer">Bank transfer</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Transaction/reference number
                  </label>

                  <input
                    type="text"
                    value={paymentForm.payment_reference}
                    onChange={(e) =>
                      setPaymentForm((previous) => ({
                        ...previous,
                        payment_reference: e.target.value,
                      }))
                    }
                    placeholder="Enter transaction reference"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Payment date *
                  </label>

                  <input
                    type="date"
                    required
                    max={today()}
                    value={paymentForm.payment_date}
                    onChange={(e) =>
                      setPaymentForm((previous) => ({
                        ...previous,
                        payment_date: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div className="border border-[#E5E0D8] bg-[#F5F0EA] p-4 text-sm text-[#523B32]">
                  The system will record the complete amount and
                  automatically mark this bill as Paid.
                  Partial payments are not accepted.
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E5E0D8] p-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="border border-[#D8D0C7] px-5 py-3 text-sm hover:bg-[#F5F4F1]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 bg-[#523B32] px-5 py-3 text-sm text-white hover:bg-[#3E2C25] disabled:opacity-50"
                >
                  <CheckCircle2 size={16} />
                  {saving ? "Recording..." : "Confirm full payment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBills;
