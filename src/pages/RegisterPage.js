import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authRegister } from '../shared/api';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'user', adminCode: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError('');
    if (!form.name || !form.email || !form.password) { setError('Please fill in all required fields.'); return; }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      const res = await authRegister(form);
      const user = res.data.user;
      localStorage.setItem('elibrary_user', JSON.stringify(user));
      if (user.studentId) localStorage.setItem('elibrary_student_id', user.studentId);
      if (user.role === 'admin') navigate('/admin');
      else navigate('/user');
    } catch (e) {
      setError(e.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', background: '#012409', border: '1px solid #2c3050',
    borderRadius: '8px', padding: '13px 16px', color: '#e8eaf0',
    fontSize: '15px', outline: 'none', boxSizing: 'border-box'
  };
  const labelStyle = { display: 'block', color: '#8890a4', fontSize: '12px', fontWeight: 600, marginBottom: '7px', textTransform: 'uppercase', letterSpacing: '0.8px' };

  return (
    <div style={{
      minHeight: '100vh', background: '#012409', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '24px',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#f5a623', textDecoration: 'none' }}>
            📚 E-Library
          </Link>
          <h2 style={{ color: '#e8eaf0', fontSize: '22px', marginTop: '16px', fontFamily: "'Playfair Display', serif" }}>Create your account</h2>
          <p style={{ color: '#8890a4', fontSize: '14px', marginTop: '6px' }}>Join thousands of readers today</p>
        </div>

        <div style={{ background: '#143514', border: '1px solid #2c3050', borderRadius: '16px', padding: '36px' }}>
          {error && (
            <div style={{ background: 'rgba(231,76,60,0.12)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px' }}>
              ⚠️ {error}
            </div>
          )}

          {/* Role selector */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Account Type</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {['user', 'admin'].map(r => (
                <button key={r} onClick={() => setForm(p => ({ ...p, role: r }))} style={{
                  flex: 1, padding: '10px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600,
                  background: form.role === r ? 'rgba(245,166,35,0.15)' : 'transparent',
                  border: form.role === r ? '1px solid #f5a623' : '1px solid #2c3050',
                  color: form.role === r ? '#f5a623' : '#8890a4'
                }}>
                  {r === 'user' ? '🎓 Student' : '🛡️ Admin'}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#f5a623'} onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#f5a623'} onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#f5a623'} onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          <div style={{ marginBottom: form.role === 'admin' ? '16px' : '24px' }}>
            <label style={labelStyle}>Confirm Password</label>
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#f5a623'} onBlur={e => e.target.style.borderColor = '#2c3050'} />
          </div>

          {form.role === 'admin' && (
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Admin Access Code</label>
              <input name="adminCode" value={form.adminCode} onChange={handleChange} placeholder="Enter admin code" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#f5a623'} onBlur={e => e.target.style.borderColor = '#2c3050'} />
              <p style={{ color: '#8890a4', fontSize: '12px', marginTop: '6px' }}>Default code: ADMIN2024</p>
            </div>
          )}

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', background: 'linear-gradient(135deg, #f5a623, #e08e0b)',
            color: '#000', border: 'none', borderRadius: '9px', padding: '14px',
            fontSize: '15px', fontWeight: 700, cursor: loading ? 'wait' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}>
            {loading ? 'Creating account…' : 'Create Account →'}
          </button>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <span style={{ color: '#8890a4', fontSize: '14px' }}>Already have an account? </span>
            <Link to="/login" style={{ color: '#f5a623', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </div>
        </div>

        <p style={{ textAlign: 'center', color: '#8890a4', fontSize: '12px', marginTop: '20px' }}>
          <Link to="/" style={{ color: '#8890a4', textDecoration: 'none' }}>← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
