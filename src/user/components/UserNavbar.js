import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const nav = { background: 'var(--user-surface)', borderBottom: '1px solid var(--user-border)', padding: '0 32px', display: 'flex', alignItems: 'center', height: '64px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 8px rgba(0,0,0,0.05)' };
const logo = { fontFamily: "'Playfair Display', serif", fontSize: '22px', fontWeight: 700, color: 'var(--user-accent)', marginRight: '40px', textDecoration: 'none' };
const link = { color: 'var(--user-muted)', textDecoration: 'none', padding: '0 14px', height: '64px', display: 'flex', alignItems: 'center', fontSize: '14px', fontWeight: 500, borderBottom: '2px solid transparent' };
const activeLink = { color: 'var(--user-accent)', borderBottom: '2px solid var(--user-accent)' };
const studentIdKey = 'elibrary_student_id';

export default function UserNavbar() {
  const loc = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => loc.pathname === path;
  const user = (() => { try { return JSON.parse(localStorage.getItem('elibrary_user')); } catch { return null; } })();

  const [studentId] = useState(() => {
    let id = localStorage.getItem(studentIdKey);
    if (!id) { id = 'STU' + Math.random().toString(36).substr(2, 6).toUpperCase(); localStorage.setItem(studentIdKey, id); }
    return id;
  });

  const handleLogout = () => { localStorage.removeItem('elibrary_user'); navigate('/login'); };

  return (
    <nav style={nav}>
      <Link to="/user" style={logo}>📚 E-Library</Link>
      <Link to="/user" style={{ ...link, ...(isActive('/user') ? activeLink : {}) }}>Dashboard</Link>
      <Link to="/user/favourites" style={{ ...link, ...(isActive('/user/favourites') ? activeLink : {}) }}>Favourites</Link>
      <Link to="/user/analytics" style={{ ...link, ...(isActive('/user/analytics') ? activeLink : {}) }}>Analytics</Link>
      <Link to="/user/history" style={{ ...link, ...(isActive('/user/history') ? activeLink : {}) }}>History</Link>
      <Link to="/user/leaderboard" style={{ ...link, ...(isActive('/user/leaderboard') ? activeLink : {}) }}>Top Readers</Link>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user
          ? <><span style={{ background: 'var(--user-accent)', color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600 }}>🎓 {user.name}</span>
            <button onClick={handleLogout} style={{ background: 'transparent', border: '1px solid var(--user-border)', color: 'var(--user-muted)', borderRadius: '8px', padding: '6px 14px', fontSize: '13px', cursor: 'pointer' }}>Sign Out</button></>
          : <><span style={{ background: 'var(--user-accent)', color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600 }}>🎓 {studentId}</span>
            <Link to="/login" style={{ background: 'transparent', border: '1px solid var(--user-border)', color: 'var(--user-muted)', borderRadius: '8px', padding: '6px 14px', fontSize: '13px', textDecoration: 'none' }}>Sign In</Link></>
        }
      </div>
    </nav>
  );
}
