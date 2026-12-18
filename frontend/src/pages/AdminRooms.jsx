
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  CheckCircle2,
  DoorOpen,
  DoorClosed,
  RefreshCw,
  Menu,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  Save,
  UserRound,
  Mail,
  Phone,
  Home,
  Building2,
} from "lucide-react";

import AdminSidebar from "../components/AdminSidebar";
import { supabase } from "../lib/supabase";

function AdminRooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [roomForm, setRoomForm] = useState({
    room_number: "",
    description: "",
    max_occupants: "",
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  // FETCH ROOMS AND TENANT INFORMATION
  const fetchRooms = async () => {
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        navigate("/login", { replace: true });
        return;
      }

      // Verify administrator access.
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

      // Fetch rooms.
      const { data: roomData, error: roomError } =
        await supabase
          .from("rooms")
          .select("*")
          .order("room_number", { ascending: true });

      if (roomError) throw roomError;

      // Fetch tenant profiles.
      const { data: profiles, error: profileError } =
        await supabase
          .from("profiles")
          .select(
            "id, first_name, last_name, email, approval_status"
          )
          .eq("role", "tenant");

      if (profileError) throw profileError;

      // Fetch tenant details.
      const { data: details, error: detailsError } =
        await supabase
          .from("tenant_details")
          .select(
            "tenant_id, phone, room_number, tenant_type, move_in_date"
          );

      if (detailsError) throw detailsError;

      // Combine tenant profiles and details.
      const combinedTenants = (profiles || []).map((tenant) => ({
        ...tenant,
        details: (details || []).find(
          (item) => item.tenant_id === tenant.id
        ),
      }));

      // Attach tenants to their respective rooms.
      const combinedRooms = (roomData || []).map((room) => {
        const assignedTenants = combinedTenants.filter(
          (tenant) =>
            tenant.details?.room_number?.trim().toLowerCase() ===
            room.room_number.trim().toLowerCase()
        );

        const approvedTenants = assignedTenants.filter(
          (tenant) => tenant.approval_status === "approved"
        );

        return {
          ...room,
          tenants: approvedTenants,
          assignedTenants,
          occupantCount: approvedTenants.length,
        };
      });

      setRooms(combinedRooms);
    } catch (err) {
      console.error("Unable to load rooms:", err);
      setError(err.message || "Unable to load room records.");
    } finally {
      setLoading(false);
    }
  };

  // ROOM STATISTICS
  const counts = useMemo(() => {
    const occupied = rooms.filter(
      (room) => room.occupantCount > 0
    ).length;

    const vacant = rooms.length - occupied;

    const totalOccupants = rooms.reduce(
      (total, room) => total + room.occupantCount,
      0
    );

    const totalCapacity = rooms.reduce(
      (total, room) => total + (room.max_occupants || 0),
      0
    );

    const occupancyRate =
      totalCapacity > 0
        ? Math.round((totalOccupants / totalCapacity) * 100)
        : null;

    return {
      all: rooms.length,
      occupied,
      vacant,
      full: rooms.filter(
        (room) =>
          room.max_occupants &&
          room.occupantCount >= room.max_occupants
      ).length,
      occupancyRate,
    };
  }, [rooms]);

  // FILTER AND SEARCH
  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const isOccupied = room.occupantCount > 0;

      const isFull =
        room.max_occupants &&
        room.occupantCount >= room.max_occupants;

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "occupied" && isOccupied) ||
        (activeTab === "vacant" && !isOccupied) ||
        (activeTab === "full" && isFull);

      const searchText = search.toLowerCase();

      const matchesSearch =
        room.room_number.toLowerCase().includes(searchText) ||
        room.description?.toLowerCase().includes(searchText) ||
        room.assignedTenants.some((tenant) =>
          `${tenant.first_name} ${tenant.last_name}`
            .toLowerCase()
            .includes(searchText)
        );

      return matchesTab && matchesSearch;
    });
  }, [rooms, activeTab, search]);

  // FORM HELPERS
  const openAddForm = () => {
    setEditingRoom(null);
    setRoomForm({
      room_number: "",
      description: "",
      max_occupants: "",
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (room) => {
    setEditingRoom(room);
    setRoomForm({
      room_number: room.room_number,
      description: room.description || "",
      max_occupants: room.max_occupants || "",
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingRoom(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setRoomForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ADD OR UPDATE ROOM
  const handleSaveRoom = async (e) => {
    e.preventDefault();

    const roomNumber = roomForm.room_number.trim();

    if (!roomNumber) {
      setError("Please enter a room number.");
      return;
    }

    const maxOccupants =
      roomForm.max_occupants === ""
        ? null
        : Number(roomForm.max_occupants);

    if (
      maxOccupants !== null &&
      (!Number.isInteger(maxOccupants) || maxOccupants < 1)
    ) {
      setError("Maximum occupants must be a whole number of at least 1.");
      return;
    }

    if (
      editingRoom &&
      maxOccupants !== null &&
      maxOccupants < editingRoom.occupantCount
    ) {
      setError(
        `This room already has ${editingRoom.occupantCount} approved occupant(s). The capacity cannot be lower than the current occupancy.`
      );
      return;
    }

    setActionLoading(true);
    setError("");
    setSuccess("");

    try {
      const roomData = {
        room_number: roomNumber,
        description: roomForm.description.trim() || null,
        max_occupants: maxOccupants,
      };

      if (editingRoom) {
        const { error: updateError } = await supabase
          .from("rooms")
          .update(roomData)
          .eq("id", editingRoom.id);

        if (updateError) throw updateError;

        setSuccess("Room updated successfully.");
      } else {
        const { error: insertError } = await supabase
          .from("rooms")
          .insert([roomData]);

        if (insertError) throw insertError;

        setSuccess("Room added successfully.");
      }

      closeForm();
      await fetchRooms();
    } catch (err) {
      console.error("Room save error:", err);

      if (err.code === "23505") {
        setError("A room with this room number already exists.");
      } else {
        setError(err.message || "Unable to save room.");
      }
    } finally {
      setActionLoading(false);
    }
  };

  // DELETE ROOM
  const handleDeleteRoom = async (room) => {
    if (room.assignedTenants.length > 0) {
      setError(
        "This room has tenant registrations assigned to it. Reassign those tenants before deleting the room."
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${room.room_number}?`
    );

    if (!confirmed) return;

    setActionLoading(true);
    setError("");
    setSuccess("");

    try {
      const { error: deleteError } = await supabase
        .from("rooms")
        .delete()
        .eq("id", room.id);

      if (deleteError) throw deleteError;

      setSuccess(`${room.room_number} deleted successfully.`);
      await fetchRooms();
    } catch (err) {
      console.error("Room deletion error:", err);
      setError(err.message || "Unable to delete room.");
    } finally {
      setActionLoading(false);
    }
  };

  // ROOM STATUS
  const roomStatus = (room) => {
    if (room.max_occupants && room.occupantCount >= room.max_occupants) {
      return {
        label: "Full",
        style: "bg-amber-50 text-amber-700",
      };
    }

    if (room.occupantCount > 0) {
      return {
        label: "Occupied",
        style: "bg-green-50 text-green-700",
      };
    }

    return {
      label: "Vacant",
      style: "bg-gray-100 text-gray-600",
    };
  };

  const tabs = [
    { id: "all", label: "All rooms", value: counts.all, icon: Building2 },
    { id: "occupied", label: "Occupied", value: counts.occupied, icon: CheckCircle2 },
    { id: "vacant", label: "Vacant", value: counts.vacant, icon: DoorClosed },
    { id: "full", label: "Full capacity", value: counts.full, icon: Users },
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
                Apartment management
              </p>

              <h1 className="mt-1 text-xl font-semibold md:text-2xl">
                Houses & Units
              </h1>
            </div>
          </div>

          <button
            onClick={fetchRooms}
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
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm text-[#81766D]">
                Apartment spaces & occupancy
              </p>

              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                Manage your rooms.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#81766D]">
                Keep track of apartment rooms, monitor occupancy and
                manage the tenants assigned to each room.
              </p>
            </div>

            <button
              onClick={openAddForm}
              className="flex w-fit items-center gap-2 bg-[#523B32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3E2C25]"
            >
              <Plus size={17} />
              Add room
            </button>
          </div>

          {/* STATISTICS */}
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Total rooms",
                value: counts.all,
                icon: Building2,
              },
              {
                label: "Occupied rooms",
                value: counts.occupied,
                icon: CheckCircle2,
              },
              {
                label: "Vacant rooms",
                value: counts.vacant,
                icon: DoorOpen,
              },
              {
                label: "Occupancy rate",
                value:
                  counts.occupancyRate === null
                    ? "—"
                    : `${counts.occupancyRate}%`,
                icon: Users,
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

          {/* FEEDBACK */}
          {error && (
            <div className="mb-5 flex items-start justify-between gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <span>{error}</span>
              <button onClick={() => setError("")}>
                <X size={17} />
              </button>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start justify-between gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <span>{success}</span>
              <button onClick={() => setSuccess("")}>
                <X size={17} />
              </button>
            </div>
          )}

          {/* ROOM DIRECTORY */}
          <section className="border border-[#E5E0D8] bg-white">

            {/* DIRECTORY HEADER */}
            <div className="border-b border-[#E5E0D8] p-5 md:p-7">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <h3 className="text-lg font-semibold">
                    Room directory
                  </h3>

                  <p className="mt-1 text-sm text-[#81766D]">
                    View and manage all rooms in RubyResidence.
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
                    placeholder="Search room or tenant..."
                    className="w-full border border-[#D8D0C7] bg-[#FAF9F7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A46A3C]"
                  />
                </div>
              </div>

              {/* FILTER TABS */}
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
                        ({tab.value})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ROOM RECORDS */}
            {loading ? (
              <div className="p-12 text-center text-sm text-[#81766D]">
                Loading room records...
              </div>
            ) : filteredRooms.length === 0 ? (
              <div className="p-12 text-center">
                <Home
                  size={34}
                  className="mx-auto mb-4 text-[#A46A3C]"
                />

                <h4 className="font-semibold">
                  {rooms.length === 0
                    ? "No rooms added yet"
                    : "No rooms found"}
                </h4>

                <p className="mt-2 text-sm text-[#81766D]">
                  {rooms.length === 0
                    ? "Start by adding the rooms available in your apartment."
                    : "No rooms match your current search or filter."}
                </p>

                {rooms.length === 0 && (
                  <button
                    onClick={openAddForm}
                    className="mt-5 inline-flex items-center gap-2 bg-[#523B32] px-4 py-2.5 text-sm text-white hover:bg-[#3E2C25]"
                  >
                    <Plus size={16} />
                    Add your first room
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-[#FAF9F7] text-xs uppercase tracking-wider text-[#81766D]">
                    <tr>
                      <th className="px-6 py-4 font-medium">Room</th>
                      <th className="px-6 py-4 font-medium">Description</th>
                      <th className="px-6 py-4 font-medium">Occupants</th>
                      <th className="px-6 py-4 font-medium">Capacity</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#EEEAE5]">
                    {filteredRooms.map((room) => {
                      const status = roomStatus(room);

                      return (
                        <tr
                          key={room.id}
                          className="hover:bg-[#FAF9F7]"
                        >
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center bg-[#F1EEE8] text-[#A46A3C]">
                                <Home size={19} />
                              </div>

                              <div>
                                <p className="font-medium">
                                  {room.room_number}
                                </p>

                                <p className="mt-1 text-xs text-[#91877F]">
                                  Added{" "}
                                  {new Date(
                                    room.created_at
                                  ).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-5 text-sm text-[#81766D]">
                            {room.description || "No description"}
                          </td>

                          <td className="px-6 py-5">
                            <button
                              onClick={() => setSelectedRoom(room)}
                              className="flex items-center gap-2 text-sm font-medium text-[#523B32] hover:text-[#A46A3C]"
                            >
                              <Users
                                size={15}
                                className="text-[#A46A3C]"
                              />

                              {room.occupantCount}{" "}
                              {room.occupantCount === 1
                                ? "tenant"
                                : "tenants"}

                              <Eye size={14} />
                            </button>
                          </td>

                          <td className="px-6 py-5 text-sm">
                            <span className="font-medium">
                              {room.occupantCount}
                            </span>

                            <span className="text-[#91877F]">
                              {" "} / {room.max_occupants || "—"}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.style}`}
                            >
                              {status.label}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openEditForm(room)}
                                title="Edit room"
                                className="flex h-9 w-9 items-center justify-center border border-[#E5E0D8] text-[#81766D] transition hover:border-[#A46A3C] hover:text-[#A46A3C]"
                              >
                                <Pencil size={15} />
                              </button>

                              <button
                                onClick={() => handleDeleteRoom(room)}
                                disabled={actionLoading}
                                title="Delete room"
                                className="flex h-9 w-9 items-center justify-center border border-[#E5E0D8] text-[#81766D] transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="border-t border-[#E5E0D8] px-6 py-4 text-xs text-[#81766D]">
              Showing {filteredRooms.length} of {rooms.length} rooms
            </div>
          </section>
        </div>
      </main>

      {/* ADD / EDIT ROOM MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-lg bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#E5E0D8] p-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                  Room management
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  {editingRoom ? "Edit room" : "Add a new room"}
                </h3>
              </div>

              <button
                onClick={closeForm}
                className="p-2 text-[#81766D] hover:bg-[#F5F4F1]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveRoom} className="space-y-5 p-6">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Room number *
                </label>

                <input
                  type="text"
                  name="room_number"
                  value={roomForm.room_number}
                  onChange={handleFormChange}
                  placeholder="e.g. Room 01"
                  required
                  className="w-full border border-[#D8D0C7] bg-[#FAF9F7] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Room description
                </label>

                <textarea
                  name="description"
                  value={roomForm.description}
                  onChange={handleFormChange}
                  rows={3}
                  placeholder="Add a short description of this room..."
                  className="w-full resize-none border border-[#D8D0C7] bg-[#FAF9F7] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Maximum occupants
                </label>

                <input
                  type="number"
                  name="max_occupants"
                  value={roomForm.max_occupants}
                  onChange={handleFormChange}
                  min="1"
                  step="1"
                  placeholder="e.g. 2"
                  className="w-full border border-[#D8D0C7] bg-[#FAF9F7] px-4 py-3 text-sm outline-none focus:border-[#A46A3C]"
                />

                <p className="mt-2 text-xs text-[#91877F]">
                  Leave blank if you have not decided the room capacity.
                </p>
              </div>

              {error && (
                <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-[#E5E0D8] pt-5">
                <button
                  type="button"
                  onClick={closeForm}
                  className="border border-[#D8D0C7] px-5 py-2.5 text-sm text-[#625850] hover:bg-[#F5F4F1]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center gap-2 bg-[#523B32] px-5 py-2.5 text-sm text-white hover:bg-[#3E2C25] disabled:opacity-50"
                >
                  <Save size={15} />

                  {actionLoading
                    ? "Saving..."
                    : editingRoom
                      ? "Save changes"
                      : "Add room"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW ROOM TENANTS MODAL */}
      {selectedRoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#E5E0D8] p-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A46A3C]">
                  Room occupants
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  {selectedRoom.room_number}
                </h3>
              </div>

              <button
                onClick={() => setSelectedRoom(null)}
                className="p-2 text-[#81766D] hover:bg-[#F5F4F1]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="bg-[#F5F4F1] p-4">
                  <p className="text-xs text-[#81766D]">
                    Approved occupants
                  </p>

                  <p className="mt-2 text-2xl font-semibold">
                    {selectedRoom.occupantCount}
                  </p>
                </div>

                <div className="bg-[#F5F4F1] p-4">
                  <p className="text-xs text-[#81766D]">
                    Maximum capacity
                  </p>

                  <p className="mt-2 text-2xl font-semibold">
                    {selectedRoom.max_occupants || "—"}
                  </p>
                </div>
              </div>

              <h4 className="mb-4 text-sm font-semibold">
                Tenant assignments
              </h4>

              {selectedRoom.assignedTenants.length === 0 ? (
                <div className="py-8 text-center">
                  <UserRound
                    size={30}
                    className="mx-auto mb-3 text-[#A46A3C]"
                  />

                  <p className="text-sm text-[#81766D]">
                    No tenants have registered for this room.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#EEEAE5]">
                  {selectedRoom.assignedTenants.map((tenant) => (
                    <div
                      key={tenant.id}
                      className="flex items-start justify-between gap-3 py-4"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {tenant.first_name} {tenant.last_name}
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-xs text-[#81766D]">
                          <Mail size={12} />
                          {tenant.email}
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-xs text-[#81766D]">
                          <Phone size={12} />
                          {tenant.details?.phone || "Not provided"}
                        </p>

                        <p className="mt-1 text-xs capitalize text-[#91877F]">
                          {tenant.details?.tenant_type || "Tenant"} ·{" "}
                          {tenant.approval_status}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                          tenant.approval_status === "approved"
                            ? "bg-green-50 text-green-700"
                            : tenant.approval_status === "pending"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-700"
                        }`}
                      >
                        {tenant.approval_status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E5E0D8] p-5 text-right">
              <button
                onClick={() => setSelectedRoom(null)}
                className="bg-[#523B32] px-5 py-2.5 text-sm text-white hover:bg-[#3E2C25]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminRooms;
