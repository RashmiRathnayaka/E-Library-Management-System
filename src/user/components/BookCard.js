import React from 'react';
import { getCoverUrl, getPdfUrl, userDownloadBook, userToggleFavourite, userTrackRead } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const CATEGORY_COLORS = {
  Fiction: '#2d5016', 'Non-Fiction': '#1a3a5c', Science: '#1d6b4e',
  History: '#8b4513', Technology: '#1a1a5c', Business: '#5c1a4e',
  Arts: '#6b2fa0', Medicine: '#c0392b', Philosophy: '#2c3050',
  Education: '#1a6b5c', Biography: '#5c4a1a', 'Self-Help': '#2d5016',
  General: '#3a3a3a', Other: '#4a4a4a'
};

export default function BookCard({ book, onFavToggle, showMsg }) {
  const handleRead = async () => {
    try {
      await userTrackRead(book._id, getStudentId());
      window.open(getPdfUrl(book.filePath), '_blank');
    } catch { showMsg('Could not open book', false); }
  };

  const handleDownload = async () => {
    try {
      const res = await userDownloadBook(book._id, getStudentId());
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url; a.download = book.fileName || book.bookName + '.pdf'; a.click();
      window.URL.revokeObjectURL(url);
      showMsg('Download started!');
    } catch (e) { showMsg(e.response?.data?.message || 'Download failed', false); }
  };

  const handleFav = async () => {
    try {
      await userToggleFavourite(book._id, getStudentId());
      onFavToggle(book._id);
    } catch { showMsg('Could not update favourite', false); }
  };

  const limitReached = book.downloadCount >= book.downloadLimit;
  const coverUrl = getCoverUrl(book.coverImage);
  const catColor = CATEGORY_COLORS[book.category] || '#3a3a3a';

  return (
    <div style={{
      background: 'var(--user-card)', border: '1px solid var(--user-border)',
      borderRadius: '14px', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      transition: 'box-shadow 0.2s, transform 0.2s', cursor: 'default'
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.13)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>

      {/* Cover Image */}
      <div style={{ height: '180px', background: catColor, position: 'relative', overflow: 'hidden' }}>
        {coverUrl ? (
          <img src={coverUrl} alt={book.bookName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span style={{ fontSize: '40px' }}>📖</span>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', fontFamily: "'Playfair Display', serif", textAlign: 'center', padding: '0 12px' }}>{book.bookName}</span>
          </div>
        )}
        {/* Fav button overlay */}
        <button onClick={handleFav} style={{
          position: 'absolute', top: '8px', right: '8px',
          background: book.isFavourite ? 'rgba(201,168,76,0.9)' : 'rgba(0,0,0,0.4)',
          border: 'none', borderRadius: '50%', width: '32px', height: '32px',
          cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} title={book.isFavourite ? 'Remove from favourites' : 'Add to favourites'}>
          {book.isFavourite ? '★' : '☆'}
        </button>
        {/* Category badge */}
        {book.category && (
          <div style={{
            position: 'absolute', bottom: '8px', left: '8px',
            background: 'rgba(0,0,0,0.6)', color: '#fff',
            padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600
          }}>{book.category}</div>
        )}
      </div>

      <div style={{ padding: '16px', flex: 1 }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '15px', fontWeight: 700, color: 'var(--user-text)', marginBottom: '5px', lineHeight: 1.3 }}>{book.bookName}</h3>
        <p style={{ color: 'var(--user-muted)', fontSize: '13px', marginBottom: '12px' }}>by {book.authorName}</p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{ background: 'rgba(45,80,22,0.08)', color: 'var(--user-accent)', padding: '2px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>
            📥 {book.downloadCount}/{book.downloadLimit}
          </span>
          {limitReached && <span style={{ background: 'rgba(231,76,60,0.1)', color: '#e74c3c', padding: '2px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>Limit Reached</span>}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', padding: '0 16px 16px' }}>
        <button style={{
          flex: 1, background: 'var(--user-accent)', color: '#fff', border: 'none',
          borderRadius: '8px', padding: '9px 6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer'
        }} onClick={handleRead}>📖 Read</button>
        <button style={{
          flex: 1, background: limitReached ? '#e5e2d9' : '#f0f5e8',
          color: limitReached ? '#bbb' : 'var(--user-accent)',
          border: 'none', borderRadius: '8px', padding: '9px 6px', fontSize: '12px', fontWeight: 600,
          cursor: limitReached ? 'not-allowed' : 'pointer'
        }} onClick={handleDownload} disabled={limitReached}>⬇ Save</button>
      </div>
    </div>
  );
}
