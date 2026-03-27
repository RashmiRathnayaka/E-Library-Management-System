import React, { useState, useEffect } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { adminGetDownloadHistory } from '../../shared/api';

const page = { minHeight: '100vh', background: 'var(--admin-bg)', color: 'var(--admin-text)' };
const content = { maxWidth: '1100px', margin: '0 auto', padding: '36px 24px' };
const pageTitle = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--admin-text)', marginBottom: '28px' };
const table = { width: '100%', borderCollapse: 'collapse' };
const th = { background: 'var(--admin-surface)', padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 700, color: 'var(--admin-muted)', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid var(--admin-border)' };
const td = { padding: '14px 16px', borderBottom: '1px solid var(--admin-border)', fontSize: '14px', color: 'var(--admin-text)', verticalAlign: 'middle' };

const fmtDate = (d) => {
  const dt = new Date(d);
  return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) +
    ' ' + dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

export default function AdminHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminGetDownloadHistory()
      .then(r => setHistory(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={page}>
      <AdminNavbar />
      <div style={content}>
        <h1 style={pageTitle}>📥 Download History</h1>

        <div style={{ background: 'var(--admin-surface)', borderRadius: '12px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'var(--admin-muted)' }}>Loading…</div>
          ) : history.length === 0 ? (
            <div style={{ padding: '80px', textAlign: 'center', color: 'var(--admin-muted)' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
              <p>No download history yet.</p>
            </div>
          ) : (
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>#</th>
                  <th style={th}>Book Name</th>
                  <th style={th}>Student ID</th>
                  <th style={th}>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={h._id}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--admin-card)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...td, color: 'var(--admin-muted)' }}>{i + 1}</td>
                    <td style={{ ...td, fontWeight: 600 }}>{h.bookName}</td>
                    <td style={td}>
                      <span style={{ background: 'rgba(245,166,35,0.15)', color: 'var(--admin-accent)', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
                        {h.studentId}
                      </span>
                    </td>
                    <td style={{ ...td, color: 'var(--admin-muted)', fontFamily: 'monospace', fontSize: '13px' }}>{fmtDate(h.downloadedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div style={{ marginTop: '14px', color: 'var(--admin-muted)', fontSize: '13px' }}>
          Total: {history.length} download{history.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}
