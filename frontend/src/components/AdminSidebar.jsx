
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  KeyRound,
  UserCheck,
  Wallet,
  Receipt,
  Megaphone,
  MessageSquareText,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "APARTMENT MANAGEMENT",
    items: [
      { name: "Tenants", path: "/admin-tenants", icon: Users },
      { name: "Houses & Units", path: "/admin-rooms", icon: Building2 },
      { name: "Occupancy", path: "/admin-occupancy", icon: KeyRound },
      { name: "Approvals", path: "/admin-approvals", icon: UserCheck },
    ],
  },
  {
    title: "FINANCIAL MANAGEMENT",
    items: [
      { name: "Billing & Payments", path: "/admin-bills", icon: Wallet },
      { name: "Expenses", path: "/admin-expenses", icon: Receipt },
      { name: "Reports", path: "/admin-reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      { name: "Notices", path: "/admin-notices", icon: Megaphone },
      {
        name: "Messages",
        path: "/admin-messages",
        icon: MessageSquareText,
      },
    ],
  },
];

function AdminSidebar({ isOpen = true, onClose }) {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      onClose?.();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Sign out failed:", error);
      alert(error.message || "Unable to sign out. Please try again.");
    }
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[270px] flex-col
        border-r border-[#E8E3DC] bg-[#F5F4F1]
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-[#E8E3DC] px-7 py-7">
          <div>
            <h1 className="text-[23px] font-semibold tracking-tight text-[#110E0B]">
              ruby<span className="text-[#A46A3C]">residence.</span>
            </h1>

            <p className="mt-1 text-[10px] uppercase tracking-[2px] text-[#91877D]">
              Administration
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#523B32] hover:bg-[#EAE7E0] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          {navigation.map((section) => (
            <div key={section.title} className="mb-8">
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-[#A49A8F]">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-md px-3 py-3 text-[13px] transition-all ${
                          isActive
                            ? "bg-[#523B32] font-medium text-white shadow-sm"
                            : "text-[#655B52] hover:bg-[#EAE7E0] hover:text-[#110E0B]"
                        }`
                      }
                    >
                      <Icon size={17} strokeWidth={1.8} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-[#E8E3DC] p-4">
          <NavLink
            to="/admin/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded-md px-3 py-3 text-[13px] text-[#655B52] hover:bg-[#EAE7E0]"
          >
            <Settings size={17} />
            Settings
          </NavLink>

          <button
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-3 rounded-md px-3 py-3 text-[13px] text-[#8D5148] hover:bg-[#F0E5E1]"
          >
            <LogOut size={17} />
            Sign out
          </button>

          <div className="mt-4 flex items-center gap-3 border-t border-[#E8E3DC] pt-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5D8CB] text-sm font-semibold text-[#523B32]">
              A
            </div>

            <div>
              <p className="text-[12px] font-semibold text-[#110E0B]">
                Administrator
              </p>
              <p className="text-[10px] text-[#91877D]">
                RubyResidence Admin
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
