import React, { useState, useEffect } from 'react';
import { getCoverUrl } from '../../shared/api';

const CATEGORIES = ['General', 'Fiction', 'Non-Fiction', 'Science', 'History', 'Technology',
  'Business', 'Arts', 'Medicine', 'Philosophy', 'Education', 'Biography', 'Self-Help', 'Other'];

const overlay = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '20px' };
const modal = { background: 'var(--admin-card)', borderRadius: '16px', padding: '36px', width: '520px', maxWidth: '95vw', border: '1px solid var(--admin-border)', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', maxHeight: '90vh', overflowY: 'auto' };
const titleStyle = { fontFamily: "'Playfair Display', serif", fontSize: '22px', color: 'var(--admin-text)', marginBottom: '28px' };
const labelStyle = { display: 'block', color: 'var(--admin-muted)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' };
const inputStyle = { width: '100%', background: 'var(--admin-surface)', border: '1px solid var(--admin-border)', borderRadius: '8px', padding: '11px 14px', color: 'var(--admin-text)', fontSize: '14px', outline: 'none', boxSizing: 'border-box' };
const inputErrStyle = { ...inputStyle, border: '1px solid #e74c3c' };
const errMsg = { color: '#e74c3c', fontSize: '12px', marginTop: '4px' };
const group = { marginBottom: '18px' };
const row = { display: 'flex', gap: '12px', marginTop: '24px' };
const btnPrimary = { flex: 1, background: 'var(--admin-accent)', color: '#000', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' };
const btnSecondary = { flex: 1, background: 'transparent', color: 'var(--admin-muted)', border: '1px solid var(--admin-border)', borderRadius: '8px', padding: '12px', fontWeight: 600, fontSize: '14px', cursor: 'pointer' };
const fileBox = { width: '100%', background: 'var(--admin-surface)', border: '2px dashed var(--admin-border)', borderRadius: '8px', padding: '18px', textAlign: 'center', cursor: 'pointer', color: 'var(--admin-muted)', fontSize: '14px' };

export default function UploadModal({ onClose, onSubmit, editData }) {
  const [form, setForm] = useState({ bookName: '', authorName: '', downloadLimit: '', category: 'General' });
  const [pdf, setPdf] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setForm({ bookName: editData.bookName, authorName: editData.authorName, downloadLimit: String(editData.downloadLimit), category: editData.category || 'General' });
      if (editData.coverImage) setCoverPreview(getCoverUrl(editData.coverImage));
    }
  }, [editData]);

  const validate = () => {
    const e = {};
    if (!form.bookName.trim()) e.bookName = 'Book name is required';
    if (!form.authorName.trim()) e.authorName = 'Author name is required';
    if (form.downloadLimit === '' || isNaN(form.downloadLimit) || Number(form.downloadLimit) < 0) e.downloadLimit = 'Valid download limit required';
    if (!editData && !pdf) e.pdf = 'PDF file is required';
    return e;
  };

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const handlePdf = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') { setPdf(file); setErrors(p => ({ ...p, pdf: '' })); }
    else setErrors(p => ({ ...p, pdf: 'Only PDF files allowed' }));
  };

  const handleCover = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setCoverImage(file);
      const reader = new FileReader();
      reader.onload = ev => setCoverPreview(ev.target.result);
      reader.readAsDataURL(file);
    } else {
      setErrors(p => ({ ...p, cover: 'Only image files allowed' }));
    }
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    const fd = new FormData();
    fd.append('bookName', form.bookName.trim());
    fd.append('authorName', form.authorName.trim());
    fd.append('downloadLimit', form.downloadLimit);
    fd.append('category', form.category);
    if (pdf) fd.append('pdf', pdf);
    if (coverImage) fd.append('coverImage', coverImage);
    await onSubmit(fd);
    setLoading(false);
  };

  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal}>
        <h2 style={titleStyle}>{editData ? '✏️ Edit Book' : '📤 Upload New Book'}</h2>

        {/* Cover Image Preview & Upload */}
        <div style={group}>
          <label style={labelStyle}>Book Cover Photo</label>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '90px', height: '120px', borderRadius: '8px', overflow: 'hidden',
              background: 'var(--admin-surface)', border: '1px solid var(--admin-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              {coverPreview
                ? <img src={coverPreview} alt="cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: '28px' }}>📖</span>
              }
            </div>
            <label style={{ ...fileBox, flex: 1 }}>
              {coverImage ? `✅ ${coverImage.name}` : editData?.coverImage ? '📎 Click to replace cover (optional)' : '🖼️ Click to upload cover image\n(JPG, PNG, WEBP)'}
              <input type="file" accept="image/*" onChange={handleCover} style={{ display: 'none' }} />
            </label>
          </div>
          {errors.cover && <p style={errMsg}>{errors.cover}</p>}
        </div>

        <div style={group}>
          <label style={labelStyle}>Book Name</label>
          <input name="bookName" value={form.bookName} onChange={handleChange} placeholder="Enter book title" style={errors.bookName ? inputErrStyle : inputStyle} />
          {errors.bookName && <p style={errMsg}>{errors.bookName}</p>}
        </div>

        <div style={group}>
          <label style={labelStyle}>Author Name</label>
          <input name="authorName" value={form.authorName} onChange={handleChange} placeholder="Enter author name" style={errors.authorName ? inputErrStyle : inputStyle} />
          {errors.authorName && <p style={errMsg}>{errors.authorName}</p>}
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ ...group, flex: 1 }}>
            <label style={labelStyle}>Category</label>
            <select name="category" value={form.category} onChange={handleChange} style={{ ...inputStyle, cursor: 'pointer' }}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ ...group, flex: 1 }}>
            <label style={labelStyle}>Download Limit</label>
            <input name="downloadLimit" type="number" min="0" value={form.downloadLimit} onChange={handleChange} placeholder="e.g. 100" style={errors.downloadLimit ? inputErrStyle : inputStyle} />
            {errors.downloadLimit && <p style={errMsg}>{errors.downloadLimit}</p>}
          </div>
        </div>

        <div style={group}>
          <label style={labelStyle}>PDF File {editData && '(leave empty to keep current)'}</label>
          <label style={{ ...fileBox, ...(errors.pdf ? { borderColor: '#e74c3c' } : {}) }}>
            {pdf ? `✅ ${pdf.name}` : editData ? '📎 Click to replace PDF (optional)' : '📎 Click to select PDF file'}
            <input type="file" accept="application/pdf" onChange={handlePdf} style={{ display: 'none' }} />
          </label>
          {errors.pdf && <p style={errMsg}>{errors.pdf}</p>}
        </div>

        <div style={row}>
          <button style={btnSecondary} onClick={onClose}>Cancel</button>
          <button style={btnPrimary} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving…' : editData ? 'Save Changes' : 'Upload Book'}
          </button>
        </div>
      </div>
    </div>
  );
}
