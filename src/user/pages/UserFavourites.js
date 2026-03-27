import React, { useState, useEffect } from 'react';
import UserNavbar from '../components/UserNavbar';
import BookCard from '../components/BookCard';
import { userGetFavourites } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const page = { minHeight: '100vh', background: 'var(--user-bg)' };
const content = { maxWidth: '1200px', margin: '0 auto', padding: '36px 24px' };
const titleStyle = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--user-text)', marginBottom: '28px' };
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' };
const toast = (ok) => ({ position: 'fixed', bottom: '24px', right: '24px', background: ok ? '#27ae60' : '#e74c3c', color: '#fff', padding: '14px 24px', borderRadius: '8px', zIndex: 300, fontSize: '14px' });

export default function UserFavourites() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);

  const showMsg = (text, ok = true) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 3000); };

  const fetchFavs = async () => {
    setLoading(true);
    try {
      const res = await userGetFavourites(getStudentId());
      setBooks(res.data);
    } catch { showMsg('Failed to load favourites', false); }
    setLoading(false);
  };

  useEffect(() => { fetchFavs(); }, []);

  const handleFavToggle = (bookId) => {
    setBooks(prev => prev.filter(b => b._id !== bookId));
  };

  return (
    <div style={page}>
      <UserNavbar />
      <div style={content}>
        <h1 style={titleStyle}>★ My Favourites</h1>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>Loading…</div>
        ) : books.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>☆</div>
            <p>No favourites yet. Add books from the dashboard!</p>
          </div>
        ) : (
          <div style={grid}>
            {books.map(b => (
              <BookCard key={b._id} book={b} onFavToggle={handleFavToggle} showMsg={showMsg} />
            ))}
          </div>
        )}
      </div>
      {msg && <div style={toast(msg.ok)}>{msg.ok ? '✅' : '❌'} {msg.text}</div>}
    </div>
  );
}
