import React from 'react';
import { useNavigate } from 'react-router-dom';

const HERO_BOOKS = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', color: '#6a7563', emoji: '📑' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', color: '#8b4513', emoji: '📕' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', color: '#1a3a5c', emoji: '📘' },
  { title: 'Atomic Habits', author: 'James Clear', color: '#c9a84c', emoji: '📙' },
  { title: 'The Alchemist', author: 'Paulo Coelho', color: '#6b2fa0', emoji: '📓' },
  { title: 'Thinking Fast & Slow', author: 'Daniel Kahneman', color: '#1d6b4e', emoji: '📒' },
];

const FEATURES = [
  { icon: '📚', title: 'Vast Collection', desc: 'Browse thousands of e-books across all genres and subjects.' },
  { icon: '⭐', title: 'Personal Library', desc: 'Save favourites and build your own curated reading list.' },
  { icon: '📊', title: 'Reading Analytics', desc: 'Track your reading progress with insightful statistics.' },
  { icon: '🏆', title: 'Leaderboards', desc: 'Compete with fellow readers on weekly reading charts.' },
  { icon: '🔍', title: 'Smart Search', desc: 'Find any book instantly by title, author, or category.' },
  { icon: '📥', title: 'Easy Downloads', desc: 'Download PDFs for offline reading anytime, anywhere.' },
];

const CATEGORIES = ['Fiction', 'Science', 'History', 'Technology', 'Business', 'Arts', 'Medicine', 'Philosophy'];

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh', background: '#012409', color: '#e8eaf0', fontFamily: "'DM Sans', sans-serif" }}>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: '#2d5016', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #2c502d',
        padding: '0 40px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', fontWeight: 700, color: '#f5a623' }}>
          📚 E-Library
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/login')} style={{
            background: 'transparent', border: '1px solid #0c2911',
            color: '#e8eaf0', borderRadius: '8px', padding: '8px 20px',
            fontSize: '14px', fontWeight: 500, cursor: 'pointer'
          }}>Sign In</button>
          <button onClick={() => navigate('/register')} style={{
            background: '#f5a623', border: 'none',
            color: '#000', borderRadius: '8px', padding: '8px 20px',
            fontSize: '14px', fontWeight: 700, cursor: 'pointer'
          }}>Get Started</button>
        </div>
      </nav>

      <section style={{
        maxWidth: '1200px', margin: '0 auto', padding: '80px 40px 60px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center'
      }}>
        <div>
          <div style={{
            display: 'inline-block', background: 'rgba(245,166,35,0.15)', color: '#f5a623',
            padding: '6px 16px', borderRadius: '20px', fontSize: '13px',
            fontWeight: 600, marginBottom: '24px', letterSpacing: '0.5px'
          }}>🎓 Digital Learning Platform</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '54px', lineHeight: 1.15, marginBottom: '20px',
            background: 'linear-gradient(135deg, #e8eaf0 30%, #f5a623 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>Your Gateway to Knowledge</h1>
          <p style={{ color: '#8890a4', fontSize: '17px', lineHeight: 1.7, marginBottom: '36px' }}>
            Access thousands of e-books, track your reading journey, and explore curated collections across every subject.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/register')} style={{
              background: 'linear-gradient(135deg, #f5a623, #e08e0b)',
              color: '#000', border: 'none', borderRadius: '10px',
              padding: '14px 32px', fontSize: '16px', fontWeight: 700,
              cursor: 'pointer', boxShadow: '0 4px 20px rgba(245,166,35,0.35)'
            }}>Start Reading Free →</button>
            <button onClick={() => navigate('/user')} style={{
              background: 'rgba(255,255,255,0.06)', color: '#e8eaf0',
              border: '1px solid #2c3050', borderRadius: '10px',
              padding: '14px 32px', fontSize: '16px', fontWeight: 600, cursor: 'pointer'
            }}>Go to Dashboard</button>
          </div>
          <div style={{ marginTop: '40px', display: 'flex', gap: '40px' }}>
            {[['10K+', 'E-Books'], ['500+', 'Authors'], ['50K+', 'Readers']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: '26px', fontWeight: 700, color: '#f5a623', fontFamily: "'Playfair Display', serif" }}>{n}</div>
                <div style={{ color: '#8890a4', fontSize: '13px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
          {HERO_BOOKS.map((book, i) => (
            <div key={i} style={{
              background: book.color, borderRadius: '8px', padding: '20px 14px',
              aspectRatio: '0.65', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              boxShadow: '4px 4px 16px rgba(0,0,0,0.5)',
              transform: i % 2 === 0 ? 'rotate(-1deg)' : 'rotate(1deg)',
              transition: 'transform 0.3s', cursor: 'default'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = i % 2 === 0 ? 'rotate(-1deg)' : 'rotate(1deg)'}
            >
              <div style={{ fontSize: '28px' }}>{book.emoji}</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '12px', color: '#fff', fontWeight: 700, lineHeight: 1.3, marginBottom: '4px' }}>{book.title}</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)' }}>{book.author}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: '#2d5016', borderTop: '1px solid #2c3050', borderBottom: '1px solid #2c3050', padding: '20px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ color: '#8890a4', fontSize: '13px', marginRight: '8px' }}>Categories:</span>
          {CATEGORIES.map(cat => (
            <span key={cat} style={{
              background: 'rgba(245,166,35,0.1)', color: '#f5a623',
              padding: '5px 14px', borderRadius: '20px', fontSize: '13px',
              border: '1px solid rgba(245,166,35,0.2)', fontWeight: 500
            }}>{cat}</span>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '38px', marginBottom: '14px' }}>Everything You Need to Read</h2>
          <p style={{ color: '#8890a4', fontSize: '16px' }}>Powerful tools for every reader.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{
              background: '#143514', border: '1px solid #2c3050',
              borderRadius: '14px', padding: '28px', transition: 'border-color 0.2s, transform 0.2s'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#f5a623'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#2c3050'; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ fontSize: '32px', marginBottom: '14px' }}>{f.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ color: '#8890a4', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        background: 'linear-gradient(135deg, #2d5016 0%, #193905 100%)',
        borderTop: '1px solid #2c3050', padding: '80px 40px', textAlign: 'center'
      }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '42px', marginBottom: '16px' }}>Ready to Start Reading?</h2>
        <p style={{ color: '#8890a4', fontSize: '16px', marginBottom: '36px' }}>Join thousands of readers already exploring the library.</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/register')} style={{
            background: 'linear-gradient(135deg, #f5a623, #e08e0b)',
            color: '#000', border: 'none', borderRadius: '10px',
            padding: '16px 40px', fontSize: '16px', fontWeight: 700, cursor: 'pointer'
          }}>Create Free Account</button>
          <button onClick={() => navigate('/user')} style={{
            background: 'rgba(255,255,255,0.06)', color: '#e8eaf0',
            border: '1px solid #2c3050', borderRadius: '10px',
            padding: '16px 40px', fontSize: '16px', fontWeight: 600, cursor: 'pointer'
          }}>Browse as Guest →</button>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid #2c3050', padding: '24px 40px', textAlign: 'center', color: '#8890a4', fontSize: '13px' }}>
        © 2024 ELibrary — Digital Reading Platform. All rights reserved.
      </footer>
    </div>
  );
}
