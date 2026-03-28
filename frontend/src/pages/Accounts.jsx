import React, { useState, useEffect } from "react";
import Sidebar from "../api/sidebar.jsx";
import {
  FiUserPlus,
  FiShield,
  FiUserX,
  FiTrash2,
  FiRefreshCcw,
  FiEye,
  FiEdit,
} from "react-icons/fi";

// ✅ MODALS
import {
  ViewUserModal,
  EditUserModal,
  ArchiveUserModal,
  AddUserModal,
} from "../components/overlays/UserModals.jsx";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [view, setView] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  // ✅ MODALS
  const [selectedUser, setSelectedUser] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showNewModal, setShowNewModal] = useState(false);

  // 🔁 FETCH USERS (WITH DETAILS)
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/users?status=${view}`
      );
      const data = await res.json();

      // ✅ ensure detail exists
      const normalized = data.map((u) => ({
        ...u,
        detail: u.detail || {},
      }));

      setUsers(normalized);
    } catch (err) {
      console.error(err);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [view]);

  // 🗃 ARCHIVE
  const handleArchive = async (id) => {
    if (!confirm("Archive this user?")) return;

    setActionLoading(id);
    try {
      await fetch(`http://127.0.0.1:8000/api/users/${id}/archive`, {
        method: "POST",
      });
      fetchUsers();
    } catch {
      alert("Failed to archive user");
    } finally {
      setActionLoading(null);
    }
  };

  // ♻️ RESTORE
  const handleRestore = async (id) => {
    if (!confirm("Restore this user?")) return;

    setActionLoading(id);
    try {
      await fetch(`http://127.0.0.1:8000/api/users/${id}/restore`, {
        method: "POST",
      });
      fetchUsers();
    } catch {
      alert("Failed to restore user");
    } finally {
      setActionLoading(null);
    }
  };

  // 🗑 DELETE
  const handleDelete = async (id) => {
    if (!confirm("Delete permanently?")) return;

    setActionLoading(id);
    try {
      await fetch(`http://127.0.0.1:8000/api/users/${id}`, {
        method: "DELETE",
      });
      fetchUsers();
    } catch {
      alert("Failed to delete user");
    } finally {
      setActionLoading(null);
    }
  };

  // 🔍 SEARCH (SAFE)
  const filteredUsers = users.filter((user) => {
    const email = user.email?.toLowerCase() || "";
    const role = user.detail?.role?.toLowerCase() || "";
    const name = `${user.first_name || ""} ${user.last_name || ""}`.toLowerCase();

    return (
      email.includes(searchQuery.toLowerCase()) ||
      role.includes(searchQuery.toLowerCase()) ||
      name.includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 border-r border-slate-700 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* HEADER */}
        <header className="bg-gray-900/80 backdrop-blur border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <FiShield className="text-cyan-500 text-xl" />
            <h2 className="text-lg font-semibold">Access Control</h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setView("active")}
              className={`px-3 py-1 rounded text-xs ${
                view === "active" ? "bg-cyan-600" : "text-slate-400"
              }`}
            >
              ACTIVE
            </button>

            <button
              onClick={() => setView("archived")}
              className={`px-3 py-1 rounded text-xs ${
                view === "archived" ? "bg-rose-600" : "text-slate-400"
              }`}
            >
              ARCHIVED
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-6 flex-1 overflow-y-auto">
          {/* TOP */}
          <div className="flex justify-between mb-4">
            <h1 className="text-xl font-bold">
              {view === "active" ? "Users" : "Archived Users"}
            </h1>

            <button
              onClick={() => setShowNewModal(true)}
              className="bg-cyan-600 px-4 py-2 rounded text-xs flex items-center gap-2"
            >
              <FiUserPlus /> Add
            </button>
          </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search..."
            className="mb-4 w-full p-2 bg-slate-800 rounded text-sm"
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* TABLE */}
          <table className="w-full bg-[#111827] border border-slate-700 text-sm">
            <thead>
              <tr className="text-slate-400">
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Role</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center p-4">
                    Loading...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center p-4">
                    No users found
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="border-t border-slate-700">
                    <td className="p-2">
                      {user.name || ""}
                    </td>

                    <td className="p-2">{user.email || "-"}</td>

                    <td className="p-2">
                      {user.detail?.role || "-"}
                    </td>

                    <td className="p-2">
                      {user.deleted_at ? "Archived" : "Active"}
                    </td>

                    <td className="p-2 flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setShowViewModal(true);
                        }}
                        className="bg-blue-600 p-1 rounded"
                      >
                        <FiEye />
                      </button>

                      {view === "active" && (
                        <>
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowEditModal(true);
                            }}
                            className="bg-green-600 p-1 rounded"
                          >
                            <FiEdit />
                          </button>

                          <button
                            onClick={() => handleArchive(user.id)}
                            className="bg-rose-600 p-1 rounded"
                          >
                            <FiUserX />
                          </button>
                        </>
                      )}

                      {view === "archived" && (
                        <>
                          <button
                            onClick={() => handleRestore(user.id)}
                            className="bg-cyan-600 p-1 rounded"
                          >
                            <FiRefreshCcw />
                          </button>

                          <button
                            onClick={() => handleDelete(user.id)}
                            className="bg-red-700 p-1 rounded"
                          >
                            <FiTrash2 />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </main>
      </div>

      {/* MODALS */}
      <ViewUserModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        user={selectedUser}
      />

      <EditUserModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={selectedUser}
      />

      <AddUserModal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
      />
    </div>
  );
}

export default UserManagement;