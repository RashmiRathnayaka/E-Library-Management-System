import React, { useState, useEffect } from 'react';
import UserNavbar from '../components/UserNavbar';
import { userGetHistory } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const page = { minHeight: '100vh', background: 'var(--user-bg)' };
const content = { maxWidth: '1000px', margin: '0 auto', padding: '36px 24px' };
const title = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--user-text)', marginBottom: '28px' };
const table = { width: '100%', borderCollapse: 'collapse' };
const th = { background: 'var(--user-surface)', padding: '12px 18px', textAlign: 'left', fontSize: '11px', fontWeight: 700, color: 'var(--user-muted)', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid var(--user-border)' };
const td = { padding: '14px 18px', borderBottom: '1px solid var(--user-border)', fontSize: '14px', color: 'var(--user-text)', verticalAlign: 'middle' };

const fmtDate = (d) => {
  const dt = new Date(d);
  return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) +
    ' ' + dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

const typeChip = (type) => {
  const styles = {
    read: { background: 'rgba(45,80,22,0.1)', color: 'var(--user-accent)' },
    download: { background: 'rgba(139,69,19,0.1)', color: 'var(--user-accent2)' },
    favourite: { background: 'rgba(201,168,76,0.15)', color: 'var(--user-gold)' }
  };
  const icons = { read: '📖', download: '⬇', favourite: '★' };
  return (
    <span style={{ ...styles[type], padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
      {icons[type]} {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  );
};

export default function UserHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    userGetHistory(getStudentId())
      .then(r => setHistory(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? history : history.filter(h => h.activityType === filter);

  const filterBtn = (val, label) => ({
    background: filter === val ? 'var(--user-accent)' : 'var(--user-surface)',
    color: filter === val ? '#fff' : 'var(--user-muted)',
    border: '1px solid var(--user-border)',
    borderRadius: '8px', padding: '8px 18px', cursor: 'pointer',
    fontSize: '13px', fontWeight: 600, transition: 'all 0.2s'
  });

  return (
    <div style={page}>
      <UserNavbar />
      <div style={content}>
        <h1 style={title}>🕘 My Activity History</h1>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {['all', 'read', 'download'].map(v => (
            <button key={v} style={filterBtn(v)} onClick={() => setFilter(v)}>
              {v === 'all' ? 'All' : v === 'read' ? '📖 Reading' : '⬇ Downloads'}
            </button>
          ))}
        </div>

        <div style={{ background: 'var(--user-surface)', borderRadius: '12px', border: '1px solid var(--user-border)', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'var(--user-muted)' }}>Loading history…</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: '80px', textAlign: 'center', color: 'var(--user-muted)' }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>📭</div>
              <p>No activity recorded yet.</p>
            </div>
          ) : (
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>#</th>
                  <th style={th}>Book Name</th>
                  <th style={th}>Activity</th>
                  <th style={th}>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((h, i) => (
                  <tr key={h._id}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--user-bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...td, color: 'var(--user-muted)' }}>{i + 1}</td>
                    <td style={{ ...td, fontWeight: 600 }}>{h.bookName}</td>
                    <td style={td}>{typeChip(h.activityType)}</td>
                    <td style={{ ...td, color: 'var(--user-muted)', fontSize: '13px' }}>{fmtDate(h.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div style={{ marginTop: '14px', color: 'var(--user-muted)', fontSize: '13px' }}>
          {filtered.length} record{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}
