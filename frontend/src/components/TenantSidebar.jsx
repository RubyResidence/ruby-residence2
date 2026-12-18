import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ReceiptText,
  Bell,
  Wrench,
  UserRound,
  LogOut,
  X,
  House,
} from "lucide-react";

function TenantSidebar({ isOpen, onClose, onLogout }) {
  const navigation = [
    {
      label: "Dashboard",
      path: "/tenant-dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Bills",
      path: "/tenant-bills",
      icon: ReceiptText,
    },
    {
      label: "Notices",
      path: "/tenant-notices",
      icon: Bell,
    },
    {
      label: "Maintenance",
      path: "/tenant-maintenance",
      icon: Wrench,
    },
    {
      label: "My Profile",
      path: "/tenant-profile",
      icon: UserRound,
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#E5DCD1] bg-[#F1EEE8] transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* BRAND HEADER */}
        <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-[#E5DCD1] bg-white px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#523B32] text-[#E5B98F]">
              <House size={19} strokeWidth={1.8} />
            </div>

            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#110E0B]">
                ruby<span className="text-[#A46A3C]">residence.</span>
              </h2>

              <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[#91877F]">
                Tenant portal
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#523B32] transition hover:bg-[#F5F4F1] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto px-5 py-8">
          <div className="mb-5 flex items-center justify-between px-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91877F]">
              Your residence
            </p>

            <div className="h-px w-8 bg-[#D8C6B5]" />
          </div>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3.5 px-3 py-3.5 text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#523B32] font-medium text-white shadow-sm"
                        : "text-[#6E6259] hover:bg-[#E8E0D6] hover:text-[#523B32]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute bottom-2 left-0 top-2 w-[3px] bg-[#D5A16E]" />
                      )}

                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className={
                          isActive
                            ? "text-[#E5B98F]"
                            : "text-[#A46A3C] transition group-hover:text-[#523B32]"
                        }
                      />

                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* RESIDENCE NOTE */}
          <div className="mt-10 border border-[#E0D3C5] bg-[#EAE3DA] p-4">
            <div className="flex items-center gap-2 text-[#A46A3C]">
              <House size={16} />

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em]">
                Your home
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#6E6259]">
              Your residence information and everyday apartment services,
              all in one place.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="shrink-0 border-t border-[#E0D6CB] bg-[#EAE5DE] p-5">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 px-3 py-3 text-sm text-[#6E6259] transition hover:bg-white hover:text-red-700"
          >
            <LogOut size={18} />
            Sign out
          </button>

          <div className="mt-4 flex items-center justify-between border-t border-[#DCD1C5] pt-4">
            <p className="text-[10px] text-[#91877F]">
              RubyResidence © 2026
            </p>

            <span className="h-2 w-2 rounded-full bg-[#A46A3C]" />
          </div>
        </div>
      </aside>
    </>
  );
}

export default TenantSidebar;