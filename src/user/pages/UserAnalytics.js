import React, { useState, useEffect } from 'react';
import UserNavbar from '../components/UserNavbar';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { userGetMostRead, userGetDownloadOverTime, userGetReadingOverTime } from '../../shared/api';

const studentIdKey = 'elibrary_student_id';
const getStudentId = () => localStorage.getItem(studentIdKey) || 'UNKNOWN';

const page = { minHeight: '100vh', background: 'var(--user-bg)' };
const content = { maxWidth: '1100px', margin: '0 auto', padding: '36px 24px' };
const pageTitle = { fontFamily: "'Playfair Display', serif", fontSize: '28px', color: 'var(--user-text)', marginBottom: '32px' };
const chartCard = { background: 'var(--user-surface)', border: '1px solid var(--user-border)', borderRadius: '14px', padding: '28px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' };
const chartTitle = { fontFamily: "'Playfair Display', serif", fontSize: '18px', color: 'var(--user-text)', marginBottom: '6px' };
const chartSub = { color: 'var(--user-muted)', fontSize: '13px', marginBottom: '24px' };

const COLORS = ['#2d5016', '#4a7c2f', '#6aab3e', '#8fd55b', '#b5e888', '#c9a84c', '#e8c66b', '#f5d98a', '#fceab3', '#fff8e1'];

export default function UserAnalytics() {
  const [mostRead, setMostRead] = useState([]);
  const [dlOverTime, setDlOverTime] = useState([]);
  const [readOverTime, setReadOverTime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sid = getStudentId();
    Promise.all([
      userGetMostRead(),
      userGetDownloadOverTime(sid),
      userGetReadingOverTime(sid)
    ]).then(([mr, dl, rd]) => {
      setMostRead(mr.data.map(d => ({ name: d._id, count: d.count })));
      setDlOverTime(dl.data.map(d => ({ date: d._id, count: d.count })));
      setReadOverTime(rd.data.map(d => ({ date: d._id, count: d.count })));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={page}><UserNavbar />
      <div style={{ textAlign: 'center', padding: '120px', color: 'var(--user-muted)' }}>Loading analytics…</div>
    </div>
  );

  return (
    <div style={page}>
      <UserNavbar />
      <div style={content}>
        <h1 style={pageTitle}>📊 Analytics</h1>

        {/* Chart 1: Most Read Books */}
        <div style={chartCard}>
          <h2 style={chartTitle}>Most Read Books</h2>
          <p style={chartSub}>Top books by total read count across all students</p>
          {mostRead.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--user-muted)' }}>No read activity yet.</div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mostRead} margin={{ top: 4, right: 16, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--user-border)" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--user-muted)' }} angle={-35} textAnchor="end" interval={0} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--user-muted)' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--user-surface)', border: '1px solid var(--user-border)', borderRadius: '8px', fontSize: '13px' }}
                  formatter={(v) => [v, 'Reads']}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {mostRead.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Chart 2: Download Activity Over Time */}
        <div style={chartCard}>
          <h2 style={chartTitle}>Your Download Activity (Last 30 Days)</h2>
          <p style={chartSub}>Number of books you downloaded per day</p>
          {dlOverTime.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--user-muted)' }}>No download activity in the last 30 days.</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dlOverTime} margin={{ top: 4, right: 16, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--user-border)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--user-muted)' }} angle={-25} textAnchor="end" />
                <YAxis tick={{ fontSize: 12, fill: 'var(--user-muted)' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--user-surface)', border: '1px solid var(--user-border)', borderRadius: '8px', fontSize: '13px' }}
                  formatter={(v) => [v, 'Downloads']}
                />
                <Line type="monotone" dataKey="count" stroke="var(--user-accent2)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--user-accent2)' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Chart 3: Reading Activity Over Time */}
        <div style={chartCard}>
          <h2 style={chartTitle}>Your Reading Activity (Last 30 Days)</h2>
          <p style={chartSub}>Number of books you read per day</p>
          {readOverTime.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--user-muted)' }}>No reading activity in the last 30 days.</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={readOverTime} margin={{ top: 4, right: 16, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--user-border)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--user-muted)' }} angle={-25} textAnchor="end" />
                <YAxis tick={{ fontSize: 12, fill: 'var(--user-muted)' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: 'var(--user-surface)', border: '1px solid var(--user-border)', borderRadius: '8px', fontSize: '13px' }}
                  formatter={(v) => [v, 'Reads']}
                />
                <Line type="monotone" dataKey="count" stroke="var(--user-accent)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--user-accent)' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
