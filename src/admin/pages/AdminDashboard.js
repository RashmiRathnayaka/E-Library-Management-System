import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import UploadModal from '../components/UploadModal';
import { adminGetAllBooks, adminUploadBook, adminEditBook, adminDeleteBook, getPdfUrl, getCoverUrl } from '../../shared/api';

const page = { minHeight: '100vh', background: 'var(--admin-bg)', color: 'var(--admin-text)' };
const content = { maxWidth: '1280px', margin: '0 auto', padding: '36px 24px' };
const header = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' };
const pageTitle = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--admin-text)' };
const btnUpload = { background: 'var(--admin-accent)', color: '#000', border: 'none', borderRadius: '8px', padding: '12px 24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' };
const searchInput = { background: 'var(--admin-surface)', border: '1px solid var(--admin-border)', borderRadius: '8px', padding: '10px 16px', color: 'var(--admin-text)', fontSize: '14px', outline: 'none', width: '260px' };
const table = { width: '100%', borderCollapse: 'collapse' };
const th = { background: 'var(--admin-surface)', padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700, color: 'var(--admin-muted)', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid var(--admin-border)' };
const td = { padding: '12px 16px', borderBottom: '1px solid var(--admin-border)', fontSize: '14px', color: 'var(--admin-text)', verticalAlign: 'middle' };
const btnEdit = { background: 'transparent', border: '1px solid var(--admin-accent)', color: 'var(--admin-accent)', borderRadius: '6px', padding: '5px 12px', cursor: 'pointer', fontSize: '12px', marginRight: '6px' };
const btnDel = { background: 'transparent', border: '1px solid #e74c3c', color: '#e74c3c', borderRadius: '6px', padding: '5px 12px', cursor: 'pointer', fontSize: '12px' };
const tag = { background: 'rgba(245,166,35,0.15)', color: 'var(--admin-accent)', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 };
const catTag = { background: 'rgba(255,255,255,0.08)', color: 'var(--admin-muted)', padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 };
const toast = (ok) => ({ position: 'fixed', bottom: '24px', right: '24px', background: ok ? '#27ae60' : '#e74c3c', color: '#fff', padding: '14px 24px', borderRadius: '8px', zIndex: 300, fontSize: '14px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' });

const CATEGORIES = ['All', 'General', 'Fiction', 'Non-Fiction', 'Science', 'History', 'Technology', 'Business', 'Arts', 'Medicine', 'Philosophy', 'Education', 'Biography', 'Self-Help', 'Other'];

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [msg, setMsg] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const navigate = useNavigate();

  const showMsg = (text, ok = true) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 3000); };

  const fetchBooks = useCallback(async () => {
    try {
      const res = await adminGetAllBooks(search, activeCategory === 'All' ? '' : activeCategory);
      setBooks(res.data);
    } catch { showMsg('Failed to load books', false); }
  }, [search, activeCategory]);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const handleUpload = async (fd) => {
    try { await adminUploadBook(fd); showMsg('Book uploaded!'); setShowModal(false); fetchBooks(); }
    catch (e) { showMsg(e.response?.data?.message || 'Upload failed', false); }
  };
  const handleEdit = async (fd) => {
    try { await adminEditBook(editData._id, fd); showMsg('Book updated!'); setShowModal(false); setEditData(null); fetchBooks(); }
    catch (e) { showMsg(e.response?.data?.message || 'Update failed', false); }
  };
  const handleDelete = async (id) => {
    try { await adminDeleteBook(id); showMsg('Book deleted!'); setConfirmDel(null); fetchBooks(); }
    catch { showMsg('Delete failed', false); }
  };

  const fmtSize = (bytes) => {
    if (!bytes) return '—';
    return bytes < 1024 * 1024 ? (bytes / 1024).toFixed(0) + ' KB' : (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div style={page}>
      <AdminNavbar />
      <div style={content}>
        <div style={header}>
          <h1 style={pageTitle}>📚 Manage E-Books</h1>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input style={searchInput} placeholder="🔍 Search title or author…" value={search} onChange={e => setSearch(e.target.value)} />
            <button style={btnUpload} onClick={() => { setEditData(null); setShowModal(true); }}>+ Upload Book</button>
          </div>
        </div>

        {/* Category filter tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
              cursor: 'pointer', border: 'none',
              background: activeCategory === cat ? 'var(--admin-accent)' : 'var(--admin-surface)',
              color: activeCategory === cat ? '#000' : 'var(--admin-muted)',
              border: activeCategory === cat ? 'none' : '1px solid var(--admin-border)'
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ background: 'var(--admin-surface)', borderRadius: '12px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
          {books.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'var(--admin-muted)', fontSize: '16px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
              <p>No books found. Upload your first e-book!</p>
            </div>
          ) : (
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>#</th>
                  <th style={th}>Cover</th>
                  <th style={th}>Book Name</th>
                  <th style={th}>Author</th>
                  <th style={th}>Category</th>
                  <th style={th}>Size</th>
                  <th style={th}>Downloads</th>
                  <th style={th}>Limit</th>
                  <th style={th}>Uploaded</th>
                  <th style={th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b, i) => (
                  <tr key={b._id}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--admin-card)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={td}><span style={tag}>{i + 1}</span></td>
                    <td style={td}>
                      <div style={{ width: '40px', height: '54px', borderRadius: '4px', overflow: 'hidden', background: '#2c3050', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {b.coverImage
                          ? <img src={getCoverUrl(b.coverImage)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : <span style={{ fontSize: '18px' }}>📖</span>}
                      </div>
                    </td>
                    <td style={td}>
                      <a href={getPdfUrl(b.filePath)} target="_blank" rel="noreferrer"
                        style={{ color: 'var(--admin-text)', fontWeight: 600, textDecoration: 'none' }}>
                        {b.bookName}
                      </a>
                    </td>
                    <td style={{ ...td, color: 'var(--admin-muted)' }}>{b.authorName}</td>
                    <td style={td}><span style={catTag}>{b.category || 'General'}</span></td>
                    <td style={{ ...td, color: 'var(--admin-muted)' }}>{fmtSize(b.fileSize)}</td>
                    <td style={td}>{b.downloadCount}</td>
                    <td style={td}>{b.downloadLimit}</td>
                    <td style={{ ...td, color: 'var(--admin-muted)' }}>{new Date(b.uploadedAt).toLocaleDateString()}</td>
                    <td style={td}>
                      <button style={btnEdit} onClick={() => { setEditData(b); setShowModal(true); }}>Edit</button>
                      <button style={btnDel} onClick={() => setConfirmDel(b)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div style={{ marginTop: '14px', color: 'var(--admin-muted)', fontSize: '13px' }}>
          {books.length} book{books.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {showModal && (
        <UploadModal editData={editData} onClose={() => { setShowModal(false); setEditData(null); }} onSubmit={editData ? handleEdit : handleUpload} />
      )}

      {confirmDel && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: 'var(--admin-card)', borderRadius: '12px', padding: '32px', maxWidth: '400px', border: '1px solid var(--admin-border)', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🗑️</div>
            <h3 style={{ color: 'var(--admin-text)', marginBottom: '8px' }}>Delete Book?</h3>
            <p style={{ color: 'var(--admin-muted)', marginBottom: '24px', fontSize: '14px' }}>
              "<strong>{confirmDel.bookName}</strong>" will be permanently removed.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ flex: 1, background: 'transparent', border: '1px solid var(--admin-border)', color: 'var(--admin-muted)', borderRadius: '8px', padding: '10px', cursor: 'pointer' }} onClick={() => setConfirmDel(null)}>Cancel</button>
              <button style={{ flex: 1, background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px', cursor: 'pointer', fontWeight: 700 }} onClick={() => handleDelete(confirmDel._id)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {msg && <div style={toast(msg.ok)}>{msg.ok ? '✅' : '❌'} {msg.text}</div>}
    </div>
  );
}
