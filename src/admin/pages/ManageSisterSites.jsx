import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { Plus, Edit2, Trash2, X, MapPin, Phone, Globe } from 'lucide-react';

export default function ManageSisterSites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    name_hi: '',
    location: '',
    description: '',
    description_hi: '',
    image_url: '',
    contact_phone: '',
    map_url: '',
    website_url: '',
    sort_order: 0,
    is_published: true,
  });

  const loadSites = async () => {
    try {
      const res = await client.get('/sister-sites');
      setSites(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    client.get('/sister-sites')
      .then((res) => {
        if (active) {
          setSites(res.data || []);
          setLoading(false);
        }
      })
      .catch((e) => {
        console.error(e);
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const openAdd = () => {
    setEditing(null);
    setFormData({
      name: '',
      name_hi: '',
      location: '',
      description: '',
      description_hi: '',
      image_url: '',
      contact_phone: '',
      map_url: '',
      website_url: '',
      sort_order: sites.length + 1,
      is_published: true,
    });
    setIsModalOpen(true);
  };

  const openEdit = (site) => {
    setEditing(site);
    setFormData({
      name: site.name || '',
      name_hi: site.name_hi || '',
      location: site.location || '',
      description: site.description || '',
      description_hi: site.description_hi || '',
      image_url: site.image_url || '',
      contact_phone: site.contact_phone || '',
      map_url: site.map_url || '',
      website_url: site.website_url || '',
      sort_order: site.sort_order ?? 0,
      is_published: Boolean(site.is_published),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await client.put(`/sister-sites/${editing.id}`, formData);
        setMsg('Sister site updated.');
      } else {
        await client.post('/sister-sites', formData);
        setMsg('Sister site created.');
      }
      setIsModalOpen(false);
      loadSites();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Failed to save sister site.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this sister site?')) return;
    try {
      await client.delete(`/sister-sites/${id}`);
      loadSites();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2 text-white">
            <Globe className="text-amber-400" /> Sister Tirth Sites
          </h2>
          <p className="text-white/60 text-sm mt-1">Manage institutional sister tirths displayed under Sister Sites.</p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black font-bold px-4 py-2.5 rounded-xl text-sm"
        >
          <Plus size={16} /> Add Sister Site
        </button>
      </div>

      {msg && <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-200 text-sm">{msg}</div>}

      {loading ? (
        <p className="text-white/60">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sites.map((site) => (
            <div key={site.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-white">{site.name}</h3>
                {site.location && (
                  <p className="text-xs text-amber-300 flex items-center gap-1">
                    <MapPin size={12} /> {site.location}
                  </p>
                )}
                {site.contact_phone && (
                  <p className="text-xs text-white/70 flex items-center gap-1">
                    <Phone size={12} /> {site.contact_phone}
                  </p>
                )}
              </div>
              <div className="flex items-start gap-2 shrink-0">
                <button onClick={() => openEdit(site)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white">
                  <Edit2 size={15} />
                </button>
                <button onClick={() => handleDelete(site.id)} className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-[#18181b] border border-white/15 rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 text-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">{editing ? 'Edit Sister Site' : 'Add Sister Site'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-lg bg-white/10">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-sm">
              <input
                required
                placeholder="Site Name (English)"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                placeholder="Site Name (Hindi)"
                value={formData.name_hi}
                onChange={(e) => setFormData({ ...formData, name_hi: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                placeholder="Location (e.g. Ayodhya, UP)"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <textarea
                required
                rows={3}
                placeholder="Short Description (English)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <textarea
                rows={2}
                placeholder="Short Description (Hindi)"
                value={formData.description_hi}
                onChange={(e) => setFormData({ ...formData, description_hi: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                placeholder="Photo URL (/assets/images/... or https://...)"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                placeholder="Contact Phone"
                value={formData.contact_phone}
                onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                type="url"
                placeholder="Google Maps URL"
                value={formData.map_url}
                onChange={(e) => setFormData({ ...formData, map_url: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <input
                type="url"
                placeholder="Website URL (Optional)"
                value={formData.website_url}
                onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2"
              />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold">
                Save Sister Site
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
