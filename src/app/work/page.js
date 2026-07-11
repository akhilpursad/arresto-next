import { getSortedCaseStudiesData } from '@/lib/mdx';
import Link from 'next/link';
import ClientEffects from '@/components/ClientEffects';

export default function WorkPage() {
  const allCaseStudies = getSortedCaseStudiesData();

  return (
    <>
      <ClientEffects />
      
      <nav>
        <div className="logo">ARRESTO.</div>
        <div className="nav-links">
            <Link href="/#services">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/#contact">Contact</Link>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="https://calendly.com" target="_blank" rel="noreferrer" className="book-btn">📅 Book a Free Call</a>
            <Link href="/#contact" className="cta-button magnetic">Start a Project</Link>
        </div>
      </nav>

      <main style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '100vh', position: 'relative', zIndex: 10 }}>
        <div className="container">
            <span className="section-label">Our Work</span>
            <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '4rem', fontSize: '4rem' }}>Featured Case Studies</h1>
            
            <div className="services-grid">
                {allCaseStudies.map(({ slug, date, title, client, revenueIncrease }) => (
                    <Link href={`/work/${slug}`} key={slug} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="card animate" style={{ cursor: 'pointer', transition: 'transform 0.3s', transformStyle: 'preserve-3d' }}>
                            <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)' }}></div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>{title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Client: {client}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ background: 'linear-gradient(90deg, #00f0ff, #ff007f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 'bold' }}>
                                    ROI: +{revenueIncrease}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            {allCaseStudies.length === 0 && (
                <p style={{ color: 'var(--text-muted)' }}>No case studies published yet.</p>
            )}
        </div>
      </main>
    </>
  );
}
