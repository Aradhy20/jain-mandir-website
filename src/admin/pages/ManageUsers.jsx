import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Users, Plus, Edit2, Trash2, Shield, ShieldCheck, X } from 'lucide-react';

const ROLE_OPTIONS = [
    { value: 'editor', label: 'Editor (Manage & Edit All Content)' },
    { value: 'admin', label: 'Admin (Full Content & CMS Access)' },
    { value: 'super_admin', label: 'Super Admin (Full Access + User Management)' },
];

const ROLE_BADGES = {
    super_admin: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    admin: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    editor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    user: 'bg-white/10 text-white/50 border-white/15',
};

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [forbidden, setForbidden] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [saving, setSaving] = useState(false);
    const [actionMsg, setActionMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'editor',
    });

    const fetchUsers = async () => {
        try {
            const res = await client.get('/admin/users');
            setUsers(res.data?.users || []);
            setForbidden(false);
        } catch (err) {
            if (err.response?.status === 403) {
                setForbidden(true);
            } else {
                setErrorMsg(err.response?.data?.message || 'Failed to load users.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        client.get('/admin/users')
            .then((res) => {
                if (active) {
                    setUsers(res.data?.users || []);
                    setForbidden(false);
                }
            })
            .catch((err) => {
                if (active) {
                    if (err.response?.status === 403) {
                        setForbidden(true);
                    } else {
                        setErrorMsg(err.response?.data?.message || 'Failed to load users.');
                    }
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });
        return () => { active = false; };
    }, []);

    const openAddModal = () => {
        setEditingUser(null);
        setFormData({ name: '', email: '', password: '', role: 'editor' });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            password: '',
            role: user.role || 'admin',
        });
        setErrorMsg(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setErrorMsg(null);
        setActionMsg(null);

        try {
            if (editingUser) {
                const payload = {
                    name: formData.name,
                    email: formData.email,
                    role: formData.role,
                };
                if (formData.password.trim()) {
                    payload.password = formData.password;
                }
                await client.put(`/admin/users/${editingUser.id}`, payload);
                setActionMsg(`Updated user ${formData.email}`);
            } else {
                await client.post('/admin/users', formData);
                setActionMsg(`Created new CMS user ${formData.email}`);
            }
            setIsModalOpen(false);
            await fetchUsers();
        } catch (err) {
            const validationErrors = err.response?.data?.errors;
            if (validationErrors) {
                setErrorMsg(Object.values(validationErrors).flat().join(' '));
            } else {
                setErrorMsg(err.response?.data?.message || 'Failed to save user.');
            }
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Delete user "${user.name}" (${user.email})? They will lose CMS access immediately.`)) {
            return;
        }
        setErrorMsg(null);
        setActionMsg(null);
        try {
            await client.delete(`/admin/users/${user.id}`);
            setActionMsg(`Deleted user ${user.email}`);
            await fetchUsers();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to delete user.');
        }
    };

    if (loading) {
        return <div className="p-8 text-white/60">Loading user accounts...</div>;
    }

    if (forbidden) {
        return (
            <div className="p-8 max-w-2xl mx-auto">
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-300 flex items-start gap-4">
                    <Shield size={24} className="shrink-0 mt-0.5" />
                    <div>
                        <h2 className="text-lg font-bold text-white mb-1">Super Admin Access Required</h2>
                        <p className="text-sm text-white/70">
                            Only Super Administrators can add, edit, or remove CMS user accounts. You can still manage all website content from the sidebar.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                        <Users className="text-amber-400" size={28} />
                        Users &amp; Roles
                    </h1>
                    <p className="text-sm text-white/50 mt-1">
                        Add team members to the CMS dashboard to manage content, events, videos, and library records.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openAddModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm transition-colors shrink-0"
                >
                    <Plus size={18} />
                    Add New User
                </button>
            </div>

            {actionMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-3 rounded-xl text-sm">
                    {actionMsg}
                </div>
            )}
            {errorMsg && !isModalOpen && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm">
                    {errorMsg}
                </div>
            )}

            <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/40 bg-white/[0.02]">
                                <th className="py-3.5 px-5">User</th>
                                <th className="py-3.5 px-5">Email</th>
                                <th className="py-3.5 px-5">Role</th>
                                <th className="py-3.5 px-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm">
                            {users.map((u) => (
                                <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="py-4 px-5 font-medium text-white flex items-center gap-2.5">
                                        {u.is_super_admin ? (
                                            <ShieldCheck size={16} className="text-amber-400 shrink-0" />
                                        ) : (
                                            <Shield size={16} className="text-white/40 shrink-0" />
                                        )}
                                        <span>{u.name}</span>
                                    </td>
                                    <td className="py-4 px-5 text-white/70">{u.email}</td>
                                    <td className="py-4 px-5">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                                ROLE_BADGES[u.role] || ROLE_BADGES.user
                                            }`}
                                        >
                                            {u.role === 'super_admin'
                                                ? 'Super Admin'
                                                : u.role === 'admin'
                                                ? 'Admin'
                                                : u.role === 'editor'
                                                ? 'Editor'
                                                : 'User'}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(u)}
                                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                                                title="Edit user"
                                            >
                                                <Edit2 size={15} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(u)}
                                                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                                                title="Delete user"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="py-8 text-center text-white/40">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-md p-6 space-y-5 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white">
                                {editingUser ? 'Edit CMS User' : 'Add New CMS User'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {errorMsg && (
                            <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-3.5 py-2.5 rounded-xl text-xs">
                                {errorMsg}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-white/60 mb-1.5">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                                    placeholder="e.g. Content Manager"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-white/60 mb-1.5">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                                    placeholder="staff@jambudweephastinapur.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-white/60 mb-1.5">
                                    {editingUser ? 'New Password (leave blank to keep current)' : 'Password (min 8 characters)'}
                                </label>
                                <input
                                    type="password"
                                    required={!editingUser}
                                    minLength={editingUser ? undefined : 8}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-white/60 mb-1.5">Role &amp; Permissions</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                                >
                                    {ROLE_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-white/70"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm disabled:opacity-50"
                                >
                                    {saving ? 'Saving...' : editingUser ? 'Save Changes' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
