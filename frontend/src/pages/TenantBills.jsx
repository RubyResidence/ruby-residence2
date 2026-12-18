
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  UserRound,
  ReceiptText,
  Wallet,
  Clock3,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Home,
  RefreshCw,
  Eye,
  X,
  Banknote,
} from "lucide-react";

import TenantSidebar from "../components/TenantSidebar";
import { supabase } from "../lib/supabase";

function TenantBills() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [profile, setProfile] = useState(null);
  const [roomNumber, setRoomNumber] = useState("");

  const [bills, setBills] = useState([]);
  const [payments, setPayments] = useState([]);

  const [activeTab, setActiveTab] = useState("all");
  const [selectedBill, setSelectedBill] = useState(null);

  useEffect(() => {
    fetchTenantBills();
  }, []);

  // ------------------------------------------
  // LOAD TENANT BILLS
  // ------------------------------------------

  const fetchTenantBills = async () => {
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

      // Verify tenant profile.
      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select("id, first_name, last_name, email, role, approval_status")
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

      // Get tenant's room.
      const { data: detailsData, error: detailsError } =
        await supabase
          .from("tenant_details")
          .select("room_number")
          .eq("tenant_id", userId)
          .maybeSingle();

      if (detailsError) throw detailsError;

      if (!detailsData?.room_number) {
        setProfile(profileData);
        setRoomNumber("");
        setBills([]);
        setPayments([]);
        return;
      }

      setProfile(profileData);
      setRoomNumber(detailsData.room_number);

      // Fetch all bills belonging to the tenant's room.
      const { data: billData, error: billError } =
        await supabase
          .from("bills_with_status")
          .select("*")
          .eq("room_number", detailsData.room_number)
          .order("billing_year", { ascending: false })
          .order("billing_month", { ascending: false });

      if (billError) throw billError;

      const billRecords = billData || [];
      setBills(billRecords);

      // Fetch payments belonging to those bills.
      if (billRecords.length > 0) {
        const billIds = billRecords.map((bill) => bill.id);

        const { data: paymentData, error: paymentError } =
          await supabase
            .from("bill_payments")
            .select(
              "id, bill_id, amount, payment_method, payment_reference, payment_date"
            )
            .in("bill_id", billIds)
            .order("payment_date", { ascending: false });

        if (paymentError) throw paymentError;

        setPayments(paymentData || []);
      } else {
        setPayments([]);
      }
    } catch (err) {
      console.error("Tenant bills error:", err);
      setError(err.message || "Unable to load your bills.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------
  // FORMATTING
  // ------------------------------------------

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      minimumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const monthName = (month) =>
    new Date(2000, Number(month) - 1, 1).toLocaleString(
      "en",
      { month: "long" }
    );

  const statusStyle = (status) => {
    if (status === "paid") {
      return "bg-green-50 text-green-700";
    }

    if (status === "overdue") {
      return "bg-red-50 text-red-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  const statusIcon = (status) => {
    if (status === "paid") return CheckCircle2;
    if (status === "overdue") return AlertCircle;
    return Clock3;
  };

  // ------------------------------------------
  // BILL SUMMARY
  // ------------------------------------------

  const summary = useMemo(() => {
    const pending = bills.filter(
      (bill) => bill.display_status === "pending"
    );

    const overdue = bills.filter(
      (bill) => bill.display_status === "overdue"
    );

    const paid = bills.filter(
      (bill) => bill.display_status === "paid"
    );

    return {
      total: bills.length,
      pending: pending.length,
      overdue: overdue.length,
      paid: paid.length,

      outstanding: [...pending, ...overdue].reduce(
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
  // FILTER BILLS
  // ------------------------------------------

  const filteredBills = bills.filter((bill) => {
    if (activeTab === "all") return true;

    return bill.display_status === activeTab;
  });

  // ------------------------------------------
  // PAYMENT LOOKUP
  // ------------------------------------------

  const getPayment = (billId) =>
    payments.find((payment) => payment.bill_id === billId);

  // ------------------------------------------
  // LOGOUT
  // ------------------------------------------

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  const tabs = [
    { id: "all", label: "All bills", count: summary.total },
    { id: "pending", label: "Pending", count: summary.pending },
    { id: "overdue", label: "Overdue", count: summary.overdue },
    { id: "paid", label: "Paid", count: summary.paid },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">

      <TenantSidebar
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
                Tenant portal
              </p>

              <h1 className="mt-1 text-xl font-semibold md:text-2xl">
                My Bills
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">
                {profile
                  ? `${profile.first_name} ${profile.last_name}`
                  : "Tenant"}
              </p>

              <p className="text-xs text-[#81766D]">
                Resident
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE7E0] text-[#523B32]">
              <UserRound size={20} />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-9">

          {/* INTRODUCTION */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm text-[#81766D]">
                Your apartment finances
              </p>

              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                Your room bills.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#81766D]">
                View your monthly rent and utility charges,
                check payment deadlines and keep track of
                your payment history.
              </p>
            </div>

            <button
              onClick={fetchTenantBills}
              disabled={loading}
              className="flex items-center justify-center gap-2 border border-[#D8D0C7] bg-white px-4 py-3 text-sm hover:bg-[#FAF9F7] disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Refresh bills
            </button>
          </div>

          {/* ROOM INFORMATION */}
          <div className="mb-7 flex items-center gap-4 border border-[#E5E0D8] bg-white p-5">
            <div className="bg-[#F5F0EA] p-3 text-[#A46A3C]">
              <Home size={23} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#81766D]">
                Your assigned room
              </p>

              <p className="mt-1 text-lg font-semibold">
                {roomNumber || "Room not assigned"}
              </p>
            </div>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="py-20 text-center text-sm text-[#81766D]">
              Loading your bills...
            </div>
          ) : error ? (
            <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              <p>{error}</p>

              <button
                onClick={fetchTenantBills}
                className="mt-3 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : !roomNumber ? (
            <div className="border border-[#E5E0D8] bg-white p-10 text-center">
              <Home
                size={35}
                className="mx-auto mb-4 text-[#A46A3C]"
              />

              <h3 className="font-semibold">
                No room assigned
              </h3>

              <p className="mt-2 text-sm text-[#81766D]">
                Your room information has not been added yet.
                Please contact the administrator.
              </p>
            </div>
          ) : (
            <>
              {/* SUMMARY */}
              <div className="mb-8 grid grid-cols-2 gap-3 xl:grid-cols-4">

                {[
                  {
                    label: "Total bills",
                    value: summary.total,
                    icon: ReceiptText,
                  },
                  {
                    label: "Outstanding",
                    value: formatMoney(summary.outstanding),
                    icon: Wallet,
                  },
                  {
                    label: "Overdue",
                    value: summary.overdue,
                    icon: AlertCircle,
                  },
                  {
                    label: "Paid bills",
                    value: summary.paid,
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

                        <Icon
                          size={19}
                          className="text-[#A46A3C]"
                        />
                      </div>

                      <p className="text-xl font-semibold tabular-nums md:text-2xl">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* BILLS DIRECTORY */}
              <section className="border border-[#E5E0D8] bg-white">

                <div className="border-b border-[#E5E0D8] p-5 md:p-7">
                  <h3 className="text-lg font-semibold">
                    Billing history
                  </h3>

                  <p className="mt-1 text-sm text-[#81766D]">
                    All bills issued for your room.
                  </p>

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
                          ({tab.count})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {filteredBills.length === 0 ? (
                  <div className="p-12 text-center">
                    <ReceiptText
                      size={36}
                      className="mx-auto mb-4 text-[#A46A3C]"
                    />

                    <h4 className="font-semibold">
                      No bills available
                    </h4>

                    <p className="mt-2 text-sm text-[#81766D]">
                      {activeTab === "all"
                        ? "Your administrator has not issued any bills for this room yet."
                        : `You do not have any ${activeTab} bills.`}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">

                      <thead className="bg-[#FAF9F7] text-xs uppercase tracking-wider text-[#81766D]">
                        <tr>
                          <th className="px-6 py-4 font-medium">
                            Billing period
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Issued date
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Due date
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Total amount
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Status
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Details
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#EEEAE5]">
                        {filteredBills.map((bill) => {
                          const status =
                            bill.display_status || bill.status;

                          const StatusIcon = statusIcon(status);

                          return (
                            <tr
                              key={bill.id}
                              className="hover:bg-[#FAF9F7]"
                            >
                              <td className="px-6 py-5">
                                <p className="text-sm font-semibold">
                                  {monthName(bill.billing_month)}{" "}
                                  {bill.billing_year}
                                </p>

                                <p className="mt-1 text-xs text-[#81766D]">
                                  {bill.room_number}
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
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(status)}`}
                                >
                                  <StatusIcon size={13} />
                                  {status}
                                </span>
                              </td>

                              <td className="px-6 py-5">
                                <button
                                  onClick={() => setSelectedBill(bill)}
                                  className="flex items-center gap-2 text-sm font-medium text-[#A46A3C] hover:text-[#523B32]"
                                >
                                  <Eye size={16} />
                                  View bill
                                </button>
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

              {/* PAYMENT HISTORY */}
              <section className="mt-8 border border-[#E5E0D8] bg-white">

                <div className="border-b border-[#E5E0D8] p-5 md:p-7">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#F5F0EA] p-3 text-[#A46A3C]">
                      <Banknote size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Payment history
                      </h3>

                      <p className="mt-1 text-sm text-[#81766D]">
                        Payments recorded for your room.
                      </p>
                    </div>
                  </div>
                </div>

                {payments.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#81766D]">
                    No payments have been recorded yet.
                  </div>
                ) : (
                  <div className="divide-y divide-[#EEEAE5]">
                    {payments.map((payment) => {
                      const bill = bills.find(
                        (item) => item.id === payment.bill_id
                      );

                      return (
                        <div
                          key={payment.id}
                          className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                        >
                          <div>
                            <p className="text-sm font-semibold">
                              {bill
                                ? `${monthName(bill.billing_month)} ${bill.billing_year}`
                                : "Room payment"}
                            </p>

                            <p className="mt-1 text-xs capitalize text-[#81766D]">
                              {payment.payment_method.replace("_", " ")}
                              {" · "}
                              {formatDate(payment.payment_date.slice(0, 10))}
                            </p>

                            {payment.payment_reference && (
                              <p className="mt-1 text-xs text-[#81766D]">
                                Reference: {payment.payment_reference}
                              </p>
                            )}
                          </div>

                          <p className="text-base font-semibold text-green-700">
                            {formatMoney(payment.amount)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* BILL DETAIL MODAL */}
              {selectedBill && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                  <div className="my-auto w-full max-w-lg bg-white shadow-xl">

                    <div className="flex items-center justify-between border-b border-[#E5E0D8] p-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                          RubyResidence
                        </p>

                        <h3 className="mt-1 text-xl font-semibold">
                          Bill details
                        </h3>
                      </div>

                      <button
                        onClick={() => setSelectedBill(null)}
                        className="p-2 hover:bg-[#F5F4F1]"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="space-y-5 p-5 md:p-7">

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs text-[#81766D]">
                            Room
                          </p>

                          <p className="mt-1 font-semibold">
                            {selectedBill.room_number}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(selectedBill.display_status || selectedBill.status)}`}
                        >
                          {selectedBill.display_status || selectedBill.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 border-y border-[#E5E0D8] py-4">
                        <div>
                          <p className="text-xs text-[#81766D]">
                            Billing period
                          </p>

                          <p className="mt-1 text-sm font-medium">
                            {monthName(selectedBill.billing_month)}{" "}
                            {selectedBill.billing_year}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-[#81766D]">
                            Issued date
                          </p>

                          <p className="mt-1 text-sm font-medium">
                            {formatDate(selectedBill.issued_date)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-[#81766D]">
                            Due date
                          </p>

                          <p className="mt-1 text-sm font-medium">
                            {formatDate(selectedBill.due_date)}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-4 text-sm font-semibold">
                          Charge breakdown
                        </h4>

                        {[
                          { label: "Rent", amount: selectedBill.rent },
                          { label: "Water", amount: selectedBill.water },
                          { label: "Garbage", amount: selectedBill.garbage },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="flex justify-between border-b border-[#EEEAE5] py-3 text-sm"
                          >
                            <span className="text-[#81766D]">
                              {item.label}
                            </span>

                            <span className="font-medium">
                              {formatMoney(item.amount)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between bg-[#F5F0EA] p-4">
                        <span className="font-semibold">
                          Total amount
                        </span>

                        <span className="text-xl font-semibold text-[#A46A3C]">
                          {formatMoney(selectedBill.total)}
                        </span>
                      </div>

                      {getPayment(selectedBill.id) && (
                        <div className="border border-green-200 bg-green-50 p-4">
                          <p className="text-sm font-semibold text-green-800">
                            Payment received
                          </p>

                          <p className="mt-1 text-xs text-green-700">
                            {formatMoney(getPayment(selectedBill.id).amount)}
                            {" · "}
                            {formatDate(
                              getPayment(selectedBill.id).payment_date.slice(0, 10)
                            )}
                          </p>
                        </div>
                      )}

                      <p className="text-xs leading-5 text-[#81766D]">
                        This is a room bill shared by approved tenants
                        assigned to the room. The full amount is payable
                        as one transaction.
                      </p>
                    </div>

                    <div className="border-t border-[#E5E0D8] p-5">
                      <button
                        onClick={() => setSelectedBill(null)}
                        className="w-full bg-[#523B32] px-5 py-3 text-sm font-medium text-white hover:bg-[#3E2C25]"
                      >
                        Close bill
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default TenantBills;
