'use client';

import { useState } from 'react';

export default function LeadMagnetForm() {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, email })
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div style={{ padding: '2rem', background: 'rgba(0,0,0,0.3)', borderRadius: '20px', maxWidth: '600px', margin: '0 auto', border: '1px solid #00f0ff' }}>
        <h3 style={{ color: '#00f0ff', marginBottom: '1rem' }}>Audit Initiated! 🚀</h3>
        <p style={{ color: 'white' }}>We are analyzing <strong>{url}</strong> right now. Your detailed technical report will arrive at <strong>{email}</strong> in the next 5 minutes.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', maxWidth: '600px', margin: '0 auto', flexWrap: 'wrap' }}>
        <input 
          type="url" 
          required 
          placeholder="https://yourwebsite.com" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ flex: '1', padding: '1rem 1.5rem', borderRadius: '50px', border: 'none', outline: 'none', minWidth: '200px', color: '#1a1a1a' }} 
        />
        <input 
          type="email" 
          required 
          placeholder="Your Email Address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: '1', padding: '1rem 1.5rem', borderRadius: '50px', border: 'none', outline: 'none', minWidth: '200px', color: '#1a1a1a' }} 
        />
        <button type="submit" disabled={status === 'loading'} className="cta-button" style={{ background: 'var(--bg-dark)', boxShadow: 'none', opacity: status === 'loading' ? 0.7 : 1 }}>
          {status === 'loading' ? 'Analyzing...' : 'Get My Audit'}
        </button>
        {status === 'error' && <p style={{ width: '100%', color: '#ff3366', marginTop: '1rem' }}>Something went wrong. Please try again.</p>}
    </form>
  );
}
