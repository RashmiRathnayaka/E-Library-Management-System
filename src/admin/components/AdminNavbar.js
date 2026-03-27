import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const styles = {
  nav: { background: 'var(--admin-surface)', borderBottom: '1px solid var(--admin-border)', padding: '0 32px', display: 'flex', alignItems: 'center', height: '64px', position: 'sticky', top: 0, zIndex: 100 },
  logo: { fontFamily: "'Playfair Display', serif", fontSize: '22px', fontWeight: 700, color: 'var(--admin-accent)', marginRight: '40px', letterSpacing: '0.5px', textDecoration: 'none' },
  badge: { background: 'var(--admin-accent)', color: '#000', fontSize: '10px', fontWeight: 700, padding: '2px 7px', borderRadius: '4px', marginLeft: '8px', verticalAlign: 'middle', letterSpacing: '1px' },
  link: { color: 'var(--admin-muted)', textDecoration: 'none', padding: '0 16px', height: '64px', display: 'flex', alignItems: 'center', fontSize: '14px', fontWeight: 500, borderBottom: '2px solid transparent' },
  activeLink: { color: 'var(--admin-accent)', borderBottom: '2px solid var(--admin-accent)' },
  logoutBtn: { marginLeft: 'auto', background: 'transparent', border: '1px solid var(--admin-border)', color: 'var(--admin-muted)', borderRadius: '8px', padding: '7px 16px', fontSize: '13px', cursor: 'pointer' }
};

export default function AdminNavbar() {
  const loc = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => loc.pathname === path;
  const user = (() => { try { return JSON.parse(localStorage.getItem('elibrary_user')); } catch { return null; } })();

  const handleLogout = () => {
    localStorage.removeItem('elibrary_user');
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/admin" style={styles.logo}>📚 ELibrary <span style={styles.badge}>ADMIN</span></Link>
      <Link to="/admin" style={{ ...styles.link, ...(isActive('/admin') ? styles.activeLink : {}) }}>Books</Link>
      <Link to="/admin/history" style={{ ...styles.link, ...(isActive('/admin/history') ? styles.activeLink : {}) }}>Download History</Link>
      {user && <span style={{ marginLeft: '20px', color: 'var(--admin-muted)', fontSize: '13px' }}>👤 {user.name}</span>}
      <button style={styles.logoutBtn} onClick={handleLogout}>Sign Out</button>
    </nav>
  );
}
