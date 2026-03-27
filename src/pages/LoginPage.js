import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authLogin } from '../shared/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError('');
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    try {
      const res = await authLogin(form);
      const user = res.data.user;
      localStorage.setItem('elibrary_user', JSON.stringify(user));
      if (user.studentId) localStorage.setItem('elibrary_student_id', user.studentId);
      if (user.role === 'admin') navigate('/admin');
      else navigate('/user');
    } catch (e) {
      setError(e.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', background: '#012409', border: '1px solid #2c3050',
    borderRadius: '8px', padding: '13px 16px', color: '#e8eaf0',
    fontSize: '15px', outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#012409', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '24px',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#f5a623', textDecoration: 'none' }}>
            📚 E-Library
          </Link>
          <h2 style={{ color: '#e8eaf0', fontSize: '22px', marginTop: '16px', fontFamily: "'Playfair Display', serif" }}>Welcome back</h2>
          <p style={{ color: '#8890a4', fontSize: '14px', marginTop: '6px' }}>Sign in to your account to continue</p>
        </div>

        <div style={{ background: '#143514', border: '1px solid #2c3050', borderRadius: '16px', padding: '36px' }}>
          {error && (
            <div style={{ background: 'rgba(231,76,60,0.12)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px' }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', color: '#8890a4', fontSize: '12px', fontWeight: 600, marginBottom: '7px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#f5a623'}
              onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', color: '#8890a4', fontSize: '12px', fontWeight: 600, marginBottom: '7px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange}
              placeholder="Enter your password" style={inputStyle}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              onFocus={e => e.target.style.borderColor = '#f5a623'}
              onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', background: 'linear-gradient(135deg, #f5a623, #e08e0b)',
            color: '#000', border: 'none', borderRadius: '9px', padding: '14px',
            fontSize: '15px', fontWeight: 700, cursor: loading ? 'wait' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}>
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <span style={{ color: '#8890a4', fontSize: '14px' }}>Don't have an account? </span>
            <Link to="/register" style={{ color: '#f5a623', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Create one</Link>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #2c3050', textAlign: 'center' }}>
            <button onClick={() => navigate('/user')} style={{
              background: 'transparent', border: '1px solid #2c3050',
              color: '#8890a4', borderRadius: '8px', padding: '10px 24px',
              fontSize: '13px', cursor: 'pointer', width: '100%'
            }}>Continue as Guest (No Login)</button>
          </div>
        </div>

        <p style={{ textAlign: 'center', color: '#8890a4', fontSize: '12px', marginTop: '20px' }}>
          <Link to="/" style={{ color: '#8890a4', textDecoration: 'none' }}>← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
