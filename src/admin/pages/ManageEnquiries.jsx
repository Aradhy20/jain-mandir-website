import React, { useEffect, useState } from 'react';
import { Search, Trash2, Mail, Phone, Users, Calendar, CheckCircle2, Archive } from 'lucide-react';
import client from '../api/client';

const STATUS_BADGES = {
  new: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  in_review: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  responded: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  archived: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
};

export default function ManageEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await client.get('/admin/enquiries', {
        params: {
          ...(statusFilter !== 'all' ? { status: statusFilter } : {}),
          ...(search.trim() ? { search: search.trim() } : {}),
        },
      });
      setEnquiries(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to load enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await client.patch(`/admin/enquiries/${id}`, { status: nextStatus });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      console.error('Failed to update enquiry status:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await client.delete(`/admin/enquiries/${id}`);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Failed to delete enquiry:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Visitor & Pilgrim Enquiries</h1>
          <p className="text-sm text-gray-400">
            Review pilgrimage, Darshan, and Dharamshala enquiries submitted through the Contact page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchEnquiries();
            }}
            className="relative"
          >
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email..."
              className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </form>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-amber-400"
          >
            <option value="all" className="bg-neutral-900">All Statuses</option>
            <option value="new" className="bg-neutral-900">New</option>
            <option value="in_review" className="bg-neutral-900">In Review</option>
            <option value="responded" className="bg-neutral-900">Responded</option>
            <option value="archived" className="bg-neutral-900">Archived</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-gray-400">Loading visitor enquiries...</div>
      ) : enquiries.length === 0 ? (
        <div className="p-12 text-center bg-white/5 rounded-2xl border border-white/10 text-gray-400">
          No enquiries found matching your filters.
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((item) => (
            <div
              key={item.id}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-bold text-white">{item.name}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      STATUS_BADGES[item.status] || STATUS_BADGES.new
                    }`}
                  >
                    {(item.status || 'new').replace('_', ' ')}
                  </span>
                  {item.visit_purpose && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs bg-white/10 text-amber-200">
                      {item.visit_purpose}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={13} className="text-amber-400" />
                    {item.email}
                  </span>
                  {item.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={13} className="text-amber-400" />
                      {item.phone}
                    </span>
                  )}
                  {item.visitors_count && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} className="text-amber-400" />
                      {item.visitors_count} visitors
                    </span>
                  )}
                  {item.visit_date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-amber-400" />
                      Visit: {item.visit_date}
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-200 leading-relaxed pt-1">{item.message}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStatusChange(item.id, 'responded')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold"
                >
                  <CheckCircle2 size={14} /> Mark Responded
                </button>
                <button
                  type="button"
                  onClick={() => handleStatusChange(item.id, 'archived')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 text-xs font-semibold"
                >
                  <Archive size={14} /> Archive
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete enquiry"
                  className="p-2 rounded-lg bg-red-500/15 hover:bg-red-500/30 text-red-300"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
