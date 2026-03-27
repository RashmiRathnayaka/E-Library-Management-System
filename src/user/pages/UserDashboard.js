import React, { useState, useEffect, useCallback } from 'react';
import UserNavbar from '../components/UserNavbar';
import BookCard from '../components/BookCard';
import { userGetBooks, getCategories } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const page = { minHeight: '100vh', background: 'var(--user-bg)', color: 'var(--user-text)' };
const content = { maxWidth: '1200px', margin: '0 auto', padding: '36px 24px' };
const toast = (ok) => ({
  position: 'fixed', bottom: '24px', right: '24px',
  background: ok ? '#27ae60' : '#e74c3c', color: '#ffffff',
  padding: '14px 24px', borderRadius: '8px', zIndex: 300, fontSize: '14px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
});

export default function UserDashboard() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);

  const showMsg = (text, ok = true) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 3000); };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(['All', ...res.data]);
    } catch { setCategories(['All']); }
  };

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userGetBooks(search, getStudentId(), activeCategory === 'All' ? '' : activeCategory);
      setBooks(res.data);
    } catch { showMsg('Failed to load books', false); }
    setLoading(false);
  }, [search, activeCategory]);

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const handleFavToggle = (bookId) => {
    setBooks(prev => prev.map(b => b._id === bookId ? { ...b, isFavourite: !b.isFavourite } : b));
  };

  return (
    <div style={page}>
      <UserNavbar />
      <div style={content}>
        {/* Hero */}
        <div style={{
          background: 'linear-gradient(135deg, var(--user-accent) 0%, #2d5016 100%)',
          borderRadius: '16px', padding: '40px', marginBottom: '32px', color: '#fff', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: '40px', top: '20px', fontSize: '80px', opacity: 0.15 }}>📚</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', marginBottom: '8px' }}>Welcome to the E-Library</h1>
          <p style={{ opacity: 0.85, fontSize: '15px', marginBottom: '24px' }}>Explore, read, and download books from our digital collection.</p>
          <input placeholder="🔍 Search by book title or author…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              background: 'rgba(44, 40, 40, 0.2)', border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '10px', padding: '12px 18px', fontSize: '14px', color: '#fff',
              outline: 'none', width: '100%', maxWidth: '440px', boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Category filter */}
        {categories.length > 1 && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: '7px 18px', borderRadius: '20px', fontSize: '13px', fontWeight: 600,
                cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                background: activeCategory === cat ? 'var(--user-accent)' : 'var(--user-surface)',
                color: activeCategory === cat ? '#fff' : 'var(--user-muted)',
                boxShadow: activeCategory === cat ? '0 2px 8px rgba(45,80,22,0.25)' : 'none',
                border: activeCategory === cat ? 'none' : '1px solid var(--user-border)'
              }}>{cat}</button>
            ))}
          </div>
        )}

        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', marginBottom: '20px', color: 'var(--user-text)' }}>
          {search ? `Results for "${search}"` : activeCategory !== 'All' ? activeCategory : 'All E-Books'}
          <span style={{ color: 'var(--user-muted)', fontSize: '14px', fontFamily: 'DM Sans', fontWeight: 400, marginLeft: '10px' }}>
            ({books.length} book{books.length !== 1 ? 's' : ''})
          </span>
        </h2>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>Loading books…</div>
        ) : books.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
            <p>No books found.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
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
