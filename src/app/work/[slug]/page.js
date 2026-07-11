import { getCaseStudyData, getSortedCaseStudiesData } from '@/lib/mdx';
import Link from 'next/link';
import ClientEffects from '@/components/ClientEffects';
import './case-study.css'; // We will add a small css file for the markdown content

export async function generateStaticParams() {
  const caseStudies = getSortedCaseStudiesData();
  return caseStudies.map((cs) => ({
    slug: cs.slug,
  }));
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const caseStudyData = await getCaseStudyData(slug);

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
            <Link href="/work" className="cta-outline magnetic" style={{ display: 'inline-block', padding: '0.5rem 1rem' }}>← Back to Work</Link>
        </div>
      </nav>

      <main style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '100vh', position: 'relative', zIndex: 10 }}>
        <article className="container case-study-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="section-label">Case Study</span>
            <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem', fontSize: '3rem' }}>{caseStudyData.title}</h1>
            
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                    <strong style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Client</strong>
                    <span style={{ color: 'white' }}>{caseStudyData.client}</span>
                </div>
                <div>
                    <strong style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.9rem', marginBottom: '0.2rem' }}>ROI Delivered</strong>
                    <span style={{ background: 'linear-gradient(90deg, #00f0ff, #ff007f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 'bold' }}>+{caseStudyData.revenueIncrease}</span>
                </div>
            </div>

            <div dangerouslySetInnerHTML={{ __html: caseStudyData.contentHtml }} />

            <div style={{ marginTop: '5rem', padding: '3rem', background: 'rgba(0,0,0,0.3)', borderRadius: '20px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.8rem' }}>Ready for these kinds of results?</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Let's engineer a high-converting platform for your brand.</p>
                <Link href="/#pricing" className="cta-button">View Our Pricing</Link>
            </div>
        </article>
      </main>
    </>
  );
}
