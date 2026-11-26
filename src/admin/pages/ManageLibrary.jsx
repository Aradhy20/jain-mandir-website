import React, { useState, useEffect, useCallback } from 'react';
import client from '../api/client';
import {
  BookOpen, Plus, Edit2, Trash2, UploadCloud, FileText, Image as ImageIcon,
  Search, X, CheckCircle2, ShieldCheck, Archive, FileSpreadsheet
} from 'lucide-react';

const EMPTY_FORM = {
  bibliography_number: '',
  hindi_title: '',
  english_title: '',
  transliteration: '',
  alternative_title: '',
  author: 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
  category: 'Vidhans and Ritual Literature',
  language: 'Hindi',
  volume_part: '',
  pages_count: '',
  publisher: 'Veer Gyanoday Granthmala / DJICR Hastinapur',
  description: '',
  bibliography_source_url: 'https://encyclopediaofjainism.com/pujya-gyanmati-mataji-granth-suchi/',
  digital_catalogue_url: '',
  access_mode: 'metadata_only',
  permission_status: 'metadata_only',
  rights_holder: 'Digambar Jain Institute of Cosmographic Research (Hastinapur)',
  license_type: 'Bibliographic Metadata Record',
  attribution: 'Encyclopedia of Jainism Official Granth Suchi',
  status: 'published',
  is_featured: false,
  display_order: 0,
};

export default function ManageLibrary() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState({
    total_catalog_records: 0,
    external_digitized_count: 0,
    authorized_pdf_count: 0,
  });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [accessFilter, setAccessFilter] = useState('all');

  const [actionMsg, setActionMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const [uploadPdfBook, setUploadPdfBook] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfRightsHolder, setPdfRightsHolder] = useState('');
  const [pdfLicenseType, setPdfLicenseType] = useState('');
  const [pdfAttribution, setPdfAttribution] = useState('');
  const [authorizeNow, setAuthorizeNow] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [isCsvOpen, setIsCsvOpen] = useState(false);
  const [csvFile, setCsvFile] = useState(null);

  const flashSuccess = (msg) => {
    setActionMsg(msg);
    setErrorMsg(null);
    setTimeout(() => setActionMsg(null), 4000);
  };

  const fetchMeta = useCallback(async () => {
    try {
      const res = await client.get('/library/categories');
      setCategories(res.data?.categories || []);
      if (res.data?.summary) setSummary(res.data.summary);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, []);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, per_page: 20, sort: 'bibliography' };
      if (search.trim()) params.search = search.trim();
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (statusFilter !== 'all') params.status = statusFilter;
      if (accessFilter !== 'all') params.access_mode = accessFilter;

      const res = await client.get('/admin/library/books', { params });
      setBooks(res.data?.data || []);
      setPagination({
        current_page: res.data?.current_page || 1,
        last_page: res.data?.last_page || 1,
        total: res.data?.total || 0,
      });
    } catch (err) {
      console.error('Error loading admin library:', err);
      setErrorMsg('Failed to fetch library catalog.');
    } finally {
      setLoading(false);
    }
  }, [page, search, categoryFilter, statusFilter, accessFilter]);

  useEffect(() => {
    let mounted = true;
    client.get('/library/categories')
      .then((res) => {
        if (!mounted) return;
        setCategories(res.data?.categories || []);
        if (res.data?.summary) setSummary(res.data.summary);
      })
      .catch((err) => console.error('Error fetching categories:', err));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchBooks();
    }, 250);
    return () => clearTimeout(t);
  }, [fetchBooks]);

  const openCreateModal = () => {
    setEditingBook(null);
    setFormData(EMPTY_FORM);
    setErrorMsg(null);
    setIsFormOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      bibliography_number: book.bibliography_number ?? '',
      hindi_title: book.hindi_title || '',
      english_title: book.english_title || '',
      transliteration: book.transliteration || '',
      alternative_title: book.alternative_title || '',
      author: book.author || 'Pujya Ganini Pramukh Shri Gyanmati Mataji',
      category: book.category || 'Vidhans and Ritual Literature',
      language: book.language || 'Hindi',
      volume_part: book.volume_part || '',
      pages_count: book.pages_count ?? '',
      publisher: book.publisher || '',
      description: book.description || '',
      bibliography_source_url: book.bibliography_source_url || '',
      digital_catalogue_url: book.digital_catalogue_url || '',
      access_mode: book.access_mode || 'metadata_only',
      permission_status: book.permission_status || 'metadata_only',
      rights_holder: book.rights_holder || '',
      license_type: book.license_type || '',
      attribution: book.attribution || '',
      status: book.status || 'published',
      is_featured: Boolean(book.is_featured),
      display_order: book.display_order ?? 0,
    });
    setErrorMsg(null);
    setIsFormOpen(true);
  };

  const handleSaveBook = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    const payload = {
      ...formData,
      bibliography_number: formData.bibliography_number === '' ? null : Number(formData.bibliography_number),
      pages_count: formData.pages_count === '' ? null : Number(formData.pages_count),
      display_order: Number(formData.display_order) || 0,
    };

    try {
      if (editingBook) {
        await client.put(`/library/books/${editingBook.id}`, payload);
        flashSuccess('Library record updated.');
      } else {
        await client.post('/library/books', payload);
        flashSuccess('New library record added.');
      }
      setIsFormOpen(false);
      fetchBooks();
      fetchMeta();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Validation failed while saving book.');
    }
  };

  const handleUploadCover = async (bookId, file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('cover', file);
    try {
      await client.post(`/library/books/${bookId}/upload-cover`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      flashSuccess('Book cover uploaded successfully.');
      fetchBooks();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Cover upload failed (only JPG/PNG/WEBP <= 5MB allowed).');
    }
  };

  const openPdfModal = (book) => {
    setUploadPdfBook(book);
    setPdfFile(null);
    setPdfRightsHolder(book.rights_holder || 'Digambar Jain Institute of Cosmographic Research (Hastinapur)');
    setPdfLicenseType(book.license_type || 'Institutional Digital Library Release');
    setPdfAttribution(book.attribution || 'Jambudweep Hastinapur Official Archive');
    setAuthorizeNow(false);
  };

  const handleUploadPdf = async (e) => {
    e.preventDefault();
    if (!uploadPdfBook || !pdfFile) return;
    setUploading(true);
    setErrorMsg(null);

    const fd = new FormData();
    fd.append('pdf', pdfFile);
    fd.append('rights_holder', pdfRightsHolder);
    fd.append('license_type', pdfLicenseType);
    fd.append('attribution', pdfAttribution);
    fd.append('authorize_now', authorizeNow ? '1' : '0');

    try {
      await client.post(`/library/books/${uploadPdfBook.id}/upload-pdf`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      flashSuccess(
        authorizeNow
          ? 'PDF uploaded and authorized for public reading & download.'
          : 'PDF uploaded privately (pending_review; public access kept disabled).'
      );
      setUploadPdfBook(null);
      fetchBooks();
      fetchMeta();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'PDF upload failed. Ensure valid PDF file.');
    } finally {
      setUploading(false);
    }
  };

  const handleAdminPreviewPdf = async (bookId) => {
    try {
      const res = await client.get(`/library/books/${bookId}/preview-pdf`, { responseType: 'blob' });
      const blobUrl = URL.createObjectURL(res.data);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'No private PDF available for preview.');
    }
  };

  const handleArchiveOrDelete = async (book, archiveOnly = true) => {
    const label = archiveOnly ? `Archive "${book.english_title}"?` : `Permanently delete "${book.english_title}" and its stored PDF?`;
    if (!window.confirm(label)) return;
    try {
      await client.delete(`/library/books/${book.id}`, { params: archiveOnly ? { archive_only: 1 } : {} });
      flashSuccess(archiveOnly ? 'Record archived.' : 'Record deleted.');
      fetchBooks();
      fetchMeta();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Action failed.');
    }
  };

  const handleImportCsv = async (e) => {
    e.preventDefault();
    if (!csvFile) return;
    const fd = new FormData();
    fd.append('csv', csvFile);
    try {
      const res = await client.post('/library/import-csv', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      flashSuccess(`CSV imported: ${res.data.created} created, ${res.data.updated} updated, ${res.data.skipped} skipped.`);
      setIsCsvOpen(false);
      setCsvFile(null);
      fetchBooks();
      fetchMeta();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'CSV import failed.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <BookOpen className="text-amber-400" />
            <span>Jain Digital Knowledge Library CMS</span>
          </h2>
          <p className="text-white/60 text-sm mt-1">
            Manage Granth Suchi metadata, rights clearance, authorized PDFs, and Jainebooks reading links.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setIsCsvOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition"
          >
            <FileSpreadsheet size={16} />
            <span>Import CSV</span>
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-bold shadow-lg hover:brightness-110 transition"
          >
            <Plus size={16} />
            <span>Add Book Record</span>
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-xs text-white/50 uppercase font-semibold">Published Catalog</p>
          <p className="text-2xl font-bold text-white mt-1">{summary.total_catalog_records}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-xs text-white/50 uppercase font-semibold">External Jainebooks Links</p>
          <p className="text-2xl font-bold text-amber-400 mt-1">{summary.external_digitized_count}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-xs text-white/50 uppercase font-semibold">Authorized Local PDFs</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{summary.authorized_pdf_count}</p>
        </div>
      </div>

      {actionMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>{actionMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search Hindi / English title or #..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl bg-[#181818] border border-white/10 text-sm text-white focus:outline-none focus:border-amber-500"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <select
          value={accessFilter}
          onChange={(e) => {
            setAccessFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl bg-[#181818] border border-white/10 text-sm text-white focus:outline-none focus:border-amber-500"
        >
          <option value="all">All Access Modes</option>
          <option value="authorized_pdf">Authorized Local PDF</option>
          <option value="external_link_only">External Link Only</option>
          <option value="metadata_only">Metadata Only</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl bg-[#181818] border border-white/10 text-sm text-white focus:outline-none focus:border-amber-500"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-white/50 text-sm">Loading library catalog...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 border-b border-white/10 text-xs uppercase text-white/50">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Title (Hindi / English)</th>
                  <th className="px-4 py-3">Category & Lang</th>
                  <th className="px-4 py-3">Rights & Access</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-3 font-mono text-xs text-amber-400 whitespace-nowrap">
                      {book.bibliography_number ? `#${book.bibliography_number}` : `ID-${book.id}`}
                    </td>
                    <td className="px-4 py-3 min-w-[220px]">
                      <div className="font-semibold text-white">{book.hindi_title}</div>
                      <div className="text-xs text-white/60">{book.english_title}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/70">
                      <div>{book.category}</div>
                      <div className="text-white/40">{book.language}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full font-semibold ${
                          book.access_mode === 'authorized_pdf'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : book.access_mode === 'external_link_only'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {book.access_mode}
                      </span>
                      <div className="text-[11px] text-white/50 mt-1">{book.permission_status}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          book.status === 'published'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : book.status === 'archived'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {book.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <label
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                          title="Upload Cover Image (JPG/PNG/WEBP)"
                        >
                          <ImageIcon size={14} />
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => handleUploadCover(book.id, e.target.files?.[0])}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => openPdfModal(book)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-amber-500/20 text-amber-300"
                          title="Upload Private PDF & Verify Rights"
                        >
                          <UploadCloud size={14} />
                        </button>
                        {book.has_pdf && (
                          <button
                            type="button"
                            onClick={() => handleAdminPreviewPdf(book.id)}
                            className="p-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300"
                            title="Preview Uploaded PDF"
                          >
                            <FileText size={14} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditModal(book)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
                          title="Edit Metadata & Rights"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleArchiveOrDelete(book, true)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-amber-300"
                          title="Archive Record"
                        >
                          <Archive size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleArchiveOrDelete(book, false)}
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                          title="Delete Permanently"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <span>
            Showing page {pagination.current_page} of {pagination.last_page} ({pagination.total} total records)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-white/10 disabled:opacity-30 text-white"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= pagination.last_page}
              onClick={() => setPage((p) => Math.min(pagination.last_page, p + 1))}
              className="px-3 py-1.5 rounded-lg bg-white/10 disabled:opacity-30 text-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Book Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-2xl p-6 space-y-4 my-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingBook ? `Edit Record #${editingBook.id}` : 'Add Library Book Record'}
              </h3>
              <button type="button" onClick={() => setIsFormOpen(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveBook} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">Hindi Title *</label>
                  <input
                    required
                    value={formData.hindi_title}
                    onChange={(e) => setFormData({ ...formData, hindi_title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">English Title *</label>
                  <input
                    required
                    value={formData.english_title}
                    onChange={(e) => setFormData({ ...formData, english_title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#1c1c1c] border border-white/10 text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">Language</label>
                  <input
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">Granth Suchi #</label>
                  <input
                    type="number"
                    value={formData.bibliography_number}
                    onChange={(e) => setFormData({ ...formData, bibliography_number: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">Access Mode</label>
                  <select
                    value={formData.access_mode}
                    onChange={(e) => setFormData({ ...formData, access_mode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#1c1c1c] border border-white/10 text-white"
                  >
                    <option value="metadata_only">metadata_only</option>
                    <option value="external_link_only">external_link_only</option>
                    <option value="authorized_pdf">authorized_pdf</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">Permission Status</label>
                  <select
                    value={formData.permission_status}
                    onChange={(e) => setFormData({ ...formData, permission_status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#1c1c1c] border border-white/10 text-white"
                  >
                    <option value="metadata_only">metadata_only</option>
                    <option value="external_repository">external_repository</option>
                    <option value="authorized">authorized</option>
                    <option value="pending_review">pending_review</option>
                    <option value="restricted">restricted</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">Publication Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#1c1c1c] border border-white/10 text-white"
                  >
                    <option value="published">published</option>
                    <option value="draft">draft</option>
                    <option value="archived">archived</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">Rights Holder</label>
                  <input
                    value={formData.rights_holder}
                    onChange={(e) => setFormData({ ...formData, rights_holder: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">License Type</label>
                  <input
                    value={formData.license_type}
                    onChange={(e) => setFormData({ ...formData, license_type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/60 mb-1">External Reading URL (e.g. Jainebooks)</label>
                <input
                  type="url"
                  value={formData.digital_catalogue_url}
                  onChange={(e) => setFormData({ ...formData, digital_catalogue_url: e.target.value })}
                  placeholder="https://jainebooks.org/books/..."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-white/60 mb-1">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-white/80">
                <input
                  type="checkbox"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                />
                <span>Feature in Homepage / Library Hero Highlights</span>
              </label>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-white/70"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold"
                >
                  {editingBook ? 'Save Changes' : 'Create Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Private PDF & Rights Clearance Modal */}
      {uploadPdfBook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="text-emerald-400" size={18} />
                <span>Upload Private PDF</span>
              </h3>
              <button type="button" onClick={() => setUploadPdfBook(null)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <p className="text-xs text-white/70">
              Publication: <strong className="text-white">{uploadPdfBook.hindi_title}</strong> ({uploadPdfBook.english_title})
            </p>

            <form onSubmit={handleUploadPdf} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs text-white/60 mb-1">PDF File (max 50MB, %PDF- validated) *</label>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  required
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-white/80"
                />
              </div>
              <div>
                <label className="block text-xs text-white/60 mb-1">Rights Holder *</label>
                <input
                  required
                  value={pdfRightsHolder}
                  onChange={(e) => setPdfRightsHolder(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-white/60 mb-1">License Type *</label>
                <input
                  required
                  value={pdfLicenseType}
                  onChange={(e) => setPdfLicenseType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-white/60 mb-1">Attribution Note</label>
                <input
                  value={pdfAttribution}
                  onChange={(e) => setPdfAttribution(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <label className="flex items-start gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                <input
                  type="checkbox"
                  checked={authorizeNow}
                  onChange={(e) => setAuthorizeNow(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  I confirm institutional rights clearance is verified and authorize public online PDF reading + download.
                </span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setUploadPdfBook(null)} className="px-4 py-2 rounded-xl bg-white/5 text-white/70">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Upload PDF'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV Import Modal */}
      {isCsvOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/15 rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">Bulk Import Bibliography CSV</h3>
              <button type="button" onClick={() => setIsCsvOpen(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Columns supported: <code className="text-amber-300">hindi_title, english_title, category, language, bibliography_number, volume_part, pages_count, publisher, digital_catalogue_url</code>. Unknown licenses remain safe <code className="text-white">metadata_only</code> or <code className="text-white">external_link_only</code>.
            </p>
            <form onSubmit={handleImportCsv} className="space-y-4 text-sm">
              <input
                type="file"
                accept=".csv,text/csv"
                required
                onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-white"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsCsvOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 text-white/70">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold">
                  Upload & Import
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
