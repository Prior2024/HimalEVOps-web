"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("agent");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Edit Modal State
  const [editingUser, setEditingUser] = useState<any>(null);
  const [newPassword, setNewPassword] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

  const getToken = () => localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/api/auth/users`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      if (res.ok) setUsers(await res.json());
    } catch (err) {
      console.error("Failed to fetch users");
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // Helper to open / close modal cleanly
  const openEditModal = (u: any) => {
    setEditingUser(u);
    setNewPassword("");
  };

  const closeEditModal = () => {
    setEditingUser(null);
    setNewPassword("");
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(""); setError("");
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${getToken()}` 
        },
        body: JSON.stringify({ full_name: fullName, email, password, role }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(`✅ User ${data.email} created!`);
        setFullName(""); setEmail(""); setPassword("");
        fetchUsers();
      } else {
        setError(data.detail || "Failed to create user");
      }
    } catch (err) { setError("Server error"); } 
    finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_URL}/api/auth/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      if (res.ok) fetchUsers();
    } catch (err) { alert("Failed to delete"); }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/auth/users/${editingUser.id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}` 
        },
        body: JSON.stringify({
          full_name: editingUser.full_name,
          role: editingUser.role,
          is_active: editingUser.is_active,
          password: newPassword || undefined, // Only send if typed
        }),
      });
      if (res.ok) {
        closeEditModal();
        fetchUsers();
      } else {
        const data = await res.json();
        alert(data.detail || "Failed to update");
      }
    } catch (err) { alert("Failed to update"); }
  };

  return (
    <div className="space-y-8 relative">
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Settings</h1>
        <p className="text-gray-400">Manage employee accounts and permissions.</p>
      </div>

      {/* USER LIST TABLE */}
      <div className="bg-[#0A0E1A] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#050814] border-b border-white/10">
            <tr>
              <th className="p-4 text-sm text-gray-400">Name</th>
              <th className="p-4 text-sm text-gray-400">Email</th>
              <th className="p-4 text-sm text-gray-400">Role</th>
              <th className="p-4 text-sm text-gray-400">Status</th>
              <th className="p-4 text-sm text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">{u.full_name}</td>
                <td className="p-4 text-gray-400">{u.email}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    u.role === 'admin' ? 'bg-[#DC143C]/20 text-[#DC143C]' : 'bg-blue-500/20 text-blue-400'
                  }`}>{u.role.toUpperCase()}</span>
                </td>
                <td className="p-4">{u.is_active ? "✅ Active" : "❌ Inactive"}</td>
                <td className="p-4 flex gap-2">
                  <button onClick={() => openEditModal(u)} className="text-blue-400 hover:text-blue-300">Edit</button>
                  <button onClick={() => handleDelete(u.id)} className="text-red-400 hover:text-red-300">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CREATE USER FORM */}
      <div className="bg-[#0A0E1A] border border-white/10 rounded-2xl p-8 max-w-2xl">
        <h2 className="text-xl font-bold mb-4">Create New Employee</h2>
        {message && <div className="mb-4 p-3 bg-green-500/10 text-green-400 rounded-lg">{message}</div>}
        {error && <div className="mb-4 p-3 bg-red-500/10 text-red-400 rounded-lg">{error}</div>}
        <form onSubmit={handleCreate} className="space-y-4">
          <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white" required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white" required />
          <input type="password" placeholder="Temp Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white" required />
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white">
            <option value="agent">Agent</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" disabled={loading} className="bg-[#DC143C] px-6 py-3 rounded-xl font-bold hover:bg-[#003893]">
            {loading ? "Creating..." : "Create User"}
          </button>
        </form>
      </div>

      {/* EDIT MODAL */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-[#0A0E1A] border border-white/10 p-8 rounded-2xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input type="text" value={editingUser.full_name} onChange={(e) => setEditingUser({...editingUser, full_name: e.target.value})} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white" />
              <select value={editingUser.role} onChange={(e) => setEditingUser({...editingUser, role: e.target.value})} className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white">
                <option value="agent">Agent</option>
                <option value="admin">Admin</option>
              </select>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={editingUser.is_active} onChange={(e) => setEditingUser({...editingUser, is_active: e.target.checked})} />
                <label className="text-sm text-gray-400">Account Active</label>
              </div>

              {/* NEW PASSWORD - leave blank to keep current */}
              <input 
                type="password" 
                placeholder="New Password (leave blank to keep current)" 
                value={newPassword} 
                onChange={(e) => setNewPassword(e.target.value)} 
                className="w-full bg-[#050814] border border-white/10 rounded-xl p-4 text-white" 
              />

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-[#DC143C] py-3 rounded-xl font-bold">Save Changes</button>
                <button type="button" onClick={closeEditModal} className="flex-1 bg-white/10 py-3 rounded-xl font-bold">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}