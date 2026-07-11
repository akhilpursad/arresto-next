'use client';

import { useState } from 'react';

export default function PricingEstimator() {
  const [projectType, setProjectType] = useState(15000);
  const [pageCount, setPageCount] = useState(1);
  const [email, setEmail] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const calculateEstimate = () => {
    let total = projectType;
    if (pageCount > 1) {
      total += (pageCount - 1) * 1500;
    }
    return total;
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Captured Lead Email:', email);
      setIsUnlocked(true);
    }
  };

  return (
    <div className="estimator-container glass-card" style={{ marginTop: '4rem', padding: '3rem', borderRadius: '30px', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transition: 'transform 0.3s', transformStyle: 'preserve-3d' }}>
      <h3 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem', transform: 'translateZ(30px)' }}>Interactive Project Estimator</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', transform: 'translateZ(20px)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Project Type</label>
          <select 
            value={projectType} 
            onChange={(e) => setProjectType(parseInt(e.target.value))}
            style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', outline: 'none', fontSize: '1rem' }}
          >
            <option value={15000}>Landing Page (From R15k)</option>
            <option value={25000}>Multi-Page Website (From R25k)</option>
            <option value={35000}>LMS / Custom Web App (From R35k)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
            Page Count: <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{pageCount}</span>
          </label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={pageCount}
            onChange={(e) => setPageCount(parseInt(e.target.value))}
            style={{ width: '100%', marginTop: '0.5rem' }} 
          />
        </div>
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center', transform: 'translateZ(20px)' }}>
        <p style={{ color: 'var(--text-main)', fontWeight: 'bold', marginBottom: '0.5rem' }}>Every project includes:</p>
        <ul style={{ color: 'var(--text-muted)', listStyleType: 'none', padding: 0, display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.95rem' }}>
          <li><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '0.5rem' }}></i> Advanced SEO Architecture</li>
          <li><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '0.5rem' }}></i> Professional Copywriting</li>
          <li><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '0.5rem' }}></i> Mobile-Responsive Design</li>
        </ul>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', transform: 'translateZ(30px)' }}>
        {!isUnlocked ? (
          <form onSubmit={handleUnlock} style={{ maxWidth: '400px', margin: '0 auto' }}>
             <p style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Enter your email to view your personalized estimate and timeline.</p>
             <input 
               type="email" 
               required
               placeholder="Your Business Email" 
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               style={{ width: '100%', padding: '1rem', borderRadius: '50px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark)', color: 'white', outline: 'none', marginBottom: '1rem', textAlign: 'center' }}
             />
             <button type="submit" className="cta-button" style={{ width: '100%', cursor: 'pointer' }}>Reveal Estimate</button>
          </form>
        ) : (
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Estimated Investment</p>
            <div style={{ fontSize: '3.5rem', fontWeight: '800', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              R{calculateEstimate().toLocaleString()}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}>*This is a rough estimate. Final pricing depends on specific requirements.</p>
            <p style={{ color: 'var(--primary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>We've also sent this estimate to <strong>{email}</strong>.</p>
            
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <a href="https://buy.stripe.com/test_placeholder" target="_blank" rel="noreferrer" className="cta-button" style={{ display: 'inline-block', width: '100%', maxWidth: '400px' }}>
                    Secure Your Project Slot (50% Deposit)
                </a>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1rem' }}>Securely processed via Stripe. Fully refundable within 7 days.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
