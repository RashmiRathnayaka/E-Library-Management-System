import React, { useState, useEffect } from 'react';
import UserNavbar from '../components/UserNavbar';
import { getWeeklyLeaderboard } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const page = { minHeight: '100vh', background: 'var(--user-bg)' };
const content = { maxWidth: '680px', margin: '0 auto', padding: '36px 24px' };
const title = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--user-text)', marginBottom: '8px' };
const sub = { color: 'var(--user-muted)', fontSize: '14px', marginBottom: '32px' };

const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
const rankColors = [
  { bg: 'linear-gradient(135deg, #ffd700 0%, #ffb300 100%)', border: '#f5c518' },
  { bg: 'linear-gradient(135deg, #e8e8e8 0%, #bdbdbd 100%)', border: '#c0c0c0' },
  { bg: 'linear-gradient(135deg, #cd8032 0%, #a0522d 100%)', border: '#cd7f32' },
  { bg: 'var(--user-surface)', border: 'var(--user-border)' },
  { bg: 'var(--user-surface)', border: 'var(--user-border)' },
];

export default function UserLeaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const myId = getStudentId();

  useEffect(() => {
    getWeeklyLeaderboard()
      .then(r => setLeaders(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const getWeekRange = () => {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const mon = new Date(now.setDate(diff));
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    return `${mon.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${sun.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  return (
    <div style={page}>
      <UserNavbar />
      <div style={content}>
        <h1 style={title}>🏆 Top Readers This Week</h1>
        <p style={sub}>Weekly leaderboard · {getWeekRange()} · Resets every Monday</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>Loading leaderboard…</div>
        ) : leaders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--user-muted)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📚</div>
            <p>No readers recorded this week yet.</p>
            <p style={{ marginTop: '8px', fontSize: '13px' }}>Be the first — go read some books!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {leaders.map((l, i) => {
              const isMe = l._id === myId;
              const rc = rankColors[i] || rankColors[3];
              return (
                <div key={l._id} style={{
                  background: rc.bg,
                  border: `2px solid ${rc.border}`,
                  borderRadius: '14px',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  boxShadow: i < 3 ? '0 4px 16px rgba(0,0,0,0.1)' : 'none',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ fontSize: '36px', flexShrink: 0 }}>{medals[i]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontWeight: 700,
                      fontSize: '16px',
                      color: i < 3 ? '#fff' : 'var(--user-text)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      {l._id}
                      {isMe && (
                        <span style={{ background: 'rgba(255,255,255,0.3)', color: '#fff', fontSize: '11px', padding: '2px 8px', borderRadius: '20px', fontWeight: 600 }}>
                          You
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '13px', color: i < 3 ? 'rgba(255,255,255,0.8)' : 'var(--user-muted)', marginTop: '3px' }}>
                      Rank #{i + 1} this week
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: i < 3 ? '#fff' : 'var(--user-accent)', lineHeight: 1 }}>
                      {l.booksRead}
                    </div>
                    <div style={{ fontSize: '12px', color: i < 3 ? 'rgba(255,255,255,0.75)' : 'var(--user-muted)', marginTop: '2px' }}>
                      book{l.booksRead !== 1 ? 's' : ''} read
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {leaders.length > 0 && !leaders.find(l => l._id === myId) && (
          <div style={{ marginTop: '24px', background: 'var(--user-surface)', border: '1px solid var(--user-border)', borderRadius: '10px', padding: '16px 24px', color: 'var(--user-muted)', fontSize: '14px', textAlign: 'center' }}>
            📖 You're not in the top 5 yet this week. Keep reading to climb the rankings!
          </div>
        )}
      </div>
    </div>
  );
}
