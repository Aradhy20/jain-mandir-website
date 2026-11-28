import React, { useState, useEffect } from 'react';
import client from '../api/client';
import {
    Users,
    Plus,
    Edit2,
    Trash2,
    Shield,
    ShieldCheck,
    KeyRound,
    Ban,
    CheckCircle2,
    X,
} from 'lucide-react';

const ROLE_OPTIONS = [
    { value: 'super_admin', label: 'Super Admin — Full System, Users, Audit Logs, Cache & All Content' },
    { value: 'admin', label: 'Admin (Trustee) — Full Content, Media & Library Management' },
    { value: 'editor', label: 'Editor — Create & Edit Blogs, News, Events, Videos & Library' },
    { value: 'auditor', label: 'Auditor — Read-Only Stats, Activity Logs & Content Preview' },
    { value: 'user', label: 'Revoked / Basic User — No Admin Dashboard Access' },
];

const ROLE_BADGES = {
    super_admin: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    admin: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    editor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    auditor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    user: 'bg-white/10 text-white/50 border-white/15',
};

const ROLE_LABELS = {
    super_admin: 'Super Admin',
    admin: 'Admin',
    editor: 'Editor',
    auditor: 'Auditor (Read-Only)',
    user: 'No CMS Access',
};

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [summary, setSummary] = useState({
        total_users: 0,
        super_admins: 0,
        admins: 0,
        editors: 0,
        auditors: 0,
        suspended_or_basic: 0,
        active_sessions: 0,
    });
    const [roleFilter, setRoleFilter] = useState('all');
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
            if (res.data?.summary) setSummary(res.data.summary);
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
                    if (res.data?.summary) setSummary(res.data.summary);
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
                if (active) setLoading(false);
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
                setActionMsg(`Updated account ${formData.email}`);
            } else {
                await client.post('/admin/users', formData);
                setActionMsg(`Created new ${ROLE_LABELS[formData.role] || formData.role} account for ${formData.email}`);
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

    const handleToggleAccess = async (user) => {
        setErrorMsg(null);
        setActionMsg(null);
        try {
            const res = await client.post(`/admin/users/${user.id}/toggle-access`);
            setActionMsg(res.data?.message || `Updated access for ${user.email}`);
            await fetchUsers();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to toggle access.');
        }
    };

    const handleRevokeSessions = async (user) => {
        setErrorMsg(null);
        setActionMsg(null);
        try {
            const res = await client.post(`/admin/users/${user.id}/revoke-sessions`);
            setActionMsg(res.data?.message || `Revoked active sessions for ${user.email}`);
            await fetchUsers();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Failed to revoke sessions.');
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Permanently delete user "${user.name}" (${user.email})?`)) {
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

    const filteredUsers = users.filter((u) => {
        if (roleFilter === 'all') return true;
        if (roleFilter === 'suspended') return !u.is_admin;
        return u.role === roleFilter && u.is_admin;
    });

    if (loading) {
        return <div className="p-8 text-white/60">Loading user accounts &amp; access control...</div>;
    }

    if (forbidden) {
        return (
            <div className="p-8 max-w-2xl mx-auto">
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-300 flex items-start gap-4">
                    <Shield size={24} className="shrink-0 mt-0.5" />
                    <div>
                        <h2 className="text-lg font-bold text-white mb-1">Super Admin Access Required</h2>
                        <p className="text-sm text-white/70">
                            Only Super Administrators can manage CMS user accounts, roles, and active sessions.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                        <Users className="text-amber-400" size={28} />
                        Users, Roles &amp; Access Control
                    </h1>
                    <p className="text-sm text-white/50 mt-1">
                        Create Super Admins, Trustees (Admins), Content Editors, or Read-Only Auditors, and manage active sessions.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openAddModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm transition-colors shrink-0"
                >
                    <Plus size={18} />
                    Add New Account
                </button>
            </div>

            {/* Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { label: 'Total Accounts', val: summary.total_users, cls: 'text-white' },
                    { label: 'Super Admins', val: summary.super_admins, cls: 'text-amber-400' },
                    { label: 'Admins', val: summary.admins, cls: 'text-blue-400' },
                    { label: 'Editors', val: summary.editors, cls: 'text-emerald-400' },
                    { label: 'Auditors', val: summary.auditors, cls: 'text-purple-400' },
                    { label: 'Active Tokens', val: summary.active_sessions, cls: 'text-cyan-400' },
                ].map((c) => (
                    <div key={c.label} className="bg-[#111111] border border-white/10 rounded-xl p-3.5">
                        <p className={`text-2xl font-bold ${c.cls}`}>{c.val}</p>
                        <p className="text-xs text-white/45 mt-0.5">{c.label}</p>
                    </div>
                ))}
            </div>

            {/* Role Filter Tabs */}
            <div className="flex flex-wrap gap-2">
                {[
                    { key: 'all', label: 'All Accounts' },
                    { key: 'super_admin', label: 'Super Admin' },
                    { key: 'admin', label: 'Admin' },
                    { key: 'editor', label: 'Editor' },
                    { key: 'auditor', label: 'Auditor' },
                    { key: 'suspended', label: 'Suspended / Revoked' },
                ].map((tab) => (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => setRoleFilter(tab.key)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                            roleFilter === tab.key
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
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
                                <th className="py-3.5 px-5">Status</th>
                                <th className="py-3.5 px-5">Sessions</th>
                                <th className="py-3.5 px-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm">
                            {filteredUsers.map((u) => (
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
                                            {ROLE_LABELS[u.role] || u.role}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5">
                                        {u.is_admin ? (
                                            <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                                                <CheckCircle2 size={13} /> Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-xs text-red-400">
                                                <Ban size={13} /> Suspended
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-4 px-5 text-xs text-white/60">
                                        {u.active_sessions || 0} active
                                    </td>
                                    <td className="py-4 px-5 text-right">
                                        <div className="inline-flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(u)}
                                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                                                title="Edit account & role"
                                            >
                                                <Edit2 size={15} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleRevokeSessions(u)}
                                                className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-colors"
                                                title="Force logout (revoke all tokens)"
                                            >
                                                <KeyRound size={15} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleToggleAccess(u)}
                                                className="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 transition-colors"
                                                title={u.is_admin ? 'Suspend CMS access' : 'Restore CMS access'}
                                            >
                                                <Ban size={15} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(u)}
                                                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                                                title="Delete account"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-8 text-center text-white/40">
                                        No accounts match the selected filter.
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
                                {editingUser ? 'Edit CMS Account' : 'Create CMS Account'}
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
                                    placeholder="e.g. Trustee / Content Editor"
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
                                <label className="block text-xs font-medium text-white/60 mb-1.5">Account Role &amp; Access Level</label>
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
                                    {saving ? 'Saving...' : editingUser ? 'Save Changes' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
