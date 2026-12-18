
import { useEffect, useState } from "react";
import {
  UserRound,
  ShieldCheck,
  LockKeyhole,
  Save,
  Eye,
  EyeOff,
  CalendarDays,
  Home,
  Mail,
  Phone,
  Menu,
} from "lucide-react";

import TenantSidebar from "../components/TenantSidebar";
import { supabase } from "../lib/supabase";

function TenantProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [profile, setProfile] = useState(null);
  const [tenantDetails, setTenantDetails] = useState(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error("Please log in to view your profile.");
      }

      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select(
            "id, first_name, last_name, email, role, approval_status, created_at"
          )
          .eq("id", user.id)
          .single();

      if (profileError) throw profileError;

      const { data: detailsData, error: detailsError } =
        await supabase
          .from("tenant_details")
          .select("phone, room_number, tenant_type, move_in_date")
          .eq("tenant_id", user.id)
          .maybeSingle();

      if (detailsError) throw detailsError;

      setProfile(profileData);
      setTenantDetails(detailsData);

      setFirstName(profileData.first_name || "");
      setLastName(profileData.last_name || "");
      setPhone(detailsData?.phone || "");
    } catch (err) {
      setError(err.message || "Unable to load your profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      if (!firstName.trim() || !lastName.trim()) {
        throw new Error("First name and last name are required.");
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      if (tenantDetails) {
        const { error: detailsError } = await supabase
          .from("tenant_details")
          .update({
            phone: phone.trim(),
          })
          .eq("tenant_id", user.id);

        if (detailsError) throw detailsError;
      }

      setProfile((previous) => ({
        ...previous,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
      }));

      setTenantDetails((previous) =>
        previous
          ? { ...previous, phone: phone.trim() }
          : previous
      );

      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update your profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please complete all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Your new password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Your new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError(
        "Your new password must be different from your current password."
      );
      return;
    }

    setPasswordSaving(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user?.email) {
        throw new Error(
          "Unable to verify your account. Please log in again."
        );
      }

      // Verify the current password.
      const { error: verifyError } =
        await supabase.auth.signInWithPassword({
          email: user.email,
          password: currentPassword,
        });

      if (verifyError) {
        throw new Error("Your current password is incorrect.");
      }

      // Update password through Supabase Authentication.
      const { error: updateError } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (updateError) throw updateError;

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setMessage("Your password has been changed successfully.");
    } catch (err) {
      setError(err.message || "Unable to change your password.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-GB",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const inputStyle =
    "w-full rounded-lg border border-[#E5E0D8] bg-white px-4 py-3 text-sm text-[#110E0B] outline-none transition focus:border-[#A46A3C]";

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#523B32]";

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F4F1]">
        <TenantSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="min-h-screen lg:ml-[270px]">
          <header className="flex h-[82px] items-center gap-4 border-b border-[#EAE7E0] bg-white px-5 md:px-10">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[#E5DCD1] text-[#523B32] hover:bg-[#F1EEE8] lg:hidden"
            >
              <Menu size={21} />
            </button>

            <h1 className="text-lg font-semibold text-[#110E0B]">
              My Profile
            </h1>
          </header>

          <div className="p-8">
            <p className="text-sm text-[#7B7169]">
              Loading your profile...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#110E0B]">
      {/* TENANT SIDEBAR */}
      <TenantSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-h-screen lg:ml-[270px]">

        {/* PAGE HEADER */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#EAE7E0] bg-white px-5 md:px-10">

          <div className="flex items-center gap-4">

            {/* TABLET AND MOBILE HAMBURGER */}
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
              <p className="text-xs uppercase tracking-[0.2em] text-[#A46A3C]">
                Account
              </p>

              <h1 className="mt-1 text-lg font-semibold">
                My Profile
              </h1>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE7E0] text-[#523B32]">
            <UserRound size={19} />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="mx-auto max-w-6xl px-5 py-9 md:px-10">

          {/* INTRODUCTION */}
          <div className="mb-8">
            <p className="text-sm text-[#A46A3C]">
              Your account
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Personal Profile
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#7B7169]">
              Manage your personal information, view your
              apartment details and keep your account secure.
            </p>
          </div>

          {/* SUCCESS MESSAGE */}
          {message && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
              {message}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-7 xl:grid-cols-[1.5fr_1fr]">

            {/* PERSONAL INFORMATION */}
            <section className="overflow-hidden rounded-xl border border-[#EAE7E0] bg-white">

              <div className="border-b border-[#EAE7E0] px-6 py-5">
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F4F1] text-[#A46A3C]">
                    <UserRound size={19} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Personal Information
                    </h3>

                    <p className="mt-1 text-xs text-[#8A8179]">
                      Update your personal contact details.
                    </p>
                  </div>

                </div>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="space-y-5 p-6"
              >

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label className={labelStyle}>
                      First Name
                    </label>

                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) =>
                        setFirstName(e.target.value)
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Last Name
                    </label>

                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) =>
                        setLastName(e.target.value)
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                </div>

                <div>
                  <label className={labelStyle}>
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      type="email"
                      value={profile?.email || ""}
                      readOnly
                      className={`${inputStyle} cursor-not-allowed bg-[#F8F7F5] pl-11 text-[#8A8179]`}
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#9A9189]">
                    Your registered email cannot be changed here.
                  </p>
                </div>

                <div>
                  <label className={labelStyle}>
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      className={`${inputStyle} pl-11`}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="flex justify-end border-t border-[#EAE7E0] pt-5">

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#523B32] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#6A4B3E] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                </div>
              </form>
            </section>

            {/* APARTMENT INFORMATION */}
            <section className="overflow-hidden rounded-xl border border-[#EAE7E0] bg-white">

              <div className="border-b border-[#EAE7E0] px-6 py-5">
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F4F1] text-[#A46A3C]">
                    <Home size={19} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Apartment Information
                    </h3>

                    <p className="mt-1 text-xs text-[#8A8179]">
                      Your registered residence details.
                    </p>
                  </div>

                </div>
              </div>

              <div className="space-y-5 p-6">

                <div>
                  <p className="text-xs text-[#8A8179]">
                    Room Number
                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {tenantDetails?.room_number || "Not assigned"}
                  </p>
                </div>

                <div className="border-t border-[#F0EDE8] pt-4">
                  <p className="text-xs text-[#8A8179]">
                    Tenant Type
                  </p>

                  <p className="mt-2 text-sm font-medium capitalize">
                    {tenantDetails?.tenant_type || "Not provided"}
                  </p>
                </div>

                <div className="border-t border-[#F0EDE8] pt-4">
                  <div className="flex items-center gap-2 text-[#8A8179]">
                    <CalendarDays size={15} />

                    <p className="text-xs">
                      Move-in Date
                    </p>
                  </div>

                  <p className="mt-2 text-sm font-medium">
                    {formatDate(tenantDetails?.move_in_date)}
                  </p>
                </div>

                <div className="border-t border-[#F0EDE8] pt-4">
                  <p className="text-xs text-[#8A8179]">
                    Account Status
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      profile?.approval_status === "approved"
                        ? "bg-green-50 text-green-700"
                        : profile?.approval_status === "rejected"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {profile?.approval_status || "Unknown"}
                  </span>
                </div>

                <div className="border-t border-[#F0EDE8] pt-4">
                  <div className="flex items-center gap-2 text-[#8A8179]">
                    <ShieldCheck size={16} />

                    <p className="text-xs">
                      Account Role
                    </p>
                  </div>

                  <p className="mt-2 text-sm font-medium capitalize">
                    {profile?.role || "Tenant"}
                  </p>
                </div>

              </div>
            </section>

          </div>

          {/* ACCOUNT SECURITY */}
          <section className="mt-7 overflow-hidden rounded-xl border border-[#EAE7E0] bg-white">

            <div className="border-b border-[#EAE7E0] px-6 py-5">
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F4F1] text-[#A46A3C]">
                  <LockKeyhole size={19} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Account Security
                  </h3>

                  <p className="mt-1 text-xs text-[#8A8179]">
                    Change your password to protect your account.
                  </p>
                </div>

              </div>
            </div>

            <form
              onSubmit={handleChangePassword}
              className="grid gap-5 p-6 md:grid-cols-2"
            >

              {/* CURRENT PASSWORD */}
              <div>
                <label className={labelStyle}>
                  Current Password
                </label>

                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) =>
                      setCurrentPassword(e.target.value)
                    }
                    className={`${inputStyle} pr-12`}
                    placeholder="Enter current password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowCurrent(!showCurrent)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8179]"
                    aria-label="Toggle current password visibility"
                  >
                    {showCurrent ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* NEW PASSWORD */}
              <div>
                <label className={labelStyle}>
                  New Password
                </label>

                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    className={`${inputStyle} pr-12`}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8179]"
                    aria-label="Toggle new password visibility"
                  >
                    {showNew ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#9A9189]">
                  Use at least 8 characters.
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="md:col-span-2">
                <label className={labelStyle}>
                  Confirm New Password
                </label>

                <div className="relative max-w-xl">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    className={`${inputStyle} pr-12`}
                    placeholder="Confirm your new password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirm(!showConfirm)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8179]"
                    aria-label="Toggle password confirmation visibility"
                  >
                    {showConfirm ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* CHANGE PASSWORD BUTTON */}
              <div className="flex justify-start border-t border-[#EAE7E0] pt-5 md:col-span-2">

                <button
                  type="submit"
                  disabled={passwordSaving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#523B32] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#6A4B3E] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LockKeyhole size={16} />

                  {passwordSaving
                    ? "Updating..."
                    : "Change Password"}
                </button>

              </div>
            </form>
          </section>

        </div>
      </main>
    </div>
  );
}

export default TenantProfile;
